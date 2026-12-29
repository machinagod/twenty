import { Test, type TestingModule } from '@nestjs/testing';

import { EnterprisePlanService } from 'src/engine/core-modules/enterprise/services/enterprise-plan.service';
import { TwentyConfigService } from 'src/engine/core-modules/twenty-config/twenty-config.service';
import { createEmptyFlatEntityMaps } from 'src/engine/metadata-modules/flat-entity/constant/create-empty-flat-entity-maps.constant';
import { PrincipalPermissionsReadService } from 'src/engine/permissions/principal-permissions-read.service';
import { RecordPermissionsReadService } from 'src/engine/permissions/record-permissions-read.service';
import { WorkspaceDataSourceService } from 'src/engine/twenty-orm/datasource/workspace-data-source.service';
import { createEmptyRoleIdsByTarget } from 'src/engine/metadata-modules/role-target/utils/create-empty-role-ids-by-target.util';
import { type RecordScopingRulesByRoleId } from 'src/engine/twenty-orm/record-scoping/types/record-scoping-rule.type';
import { getWorkspaceContext } from 'src/engine/twenty-orm/storage/orm-workspace-context.storage';
import { buildSystemAuthContext } from 'src/engine/twenty-orm/utils/build-system-auth-context.util';
import { WorkspaceOrmManager } from 'src/engine/twenty-orm/workspace-orm.manager';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';

describe('workspace context sharing enforcement', () => {
  it.each([true, false])(
    'loads the authenticated workspace without a sharing rollout lookup (lite=%s)',
    async (lite) => {
      const module = await Test.createTestingModule({
        providers: [
          WorkspaceOrmManager,
          { provide: WorkspaceDataSourceService, useValue: {} },
          {
            provide: PrincipalPermissionsReadService,
            useValue: {
              resolvePermissionsPrincipals: jest
                .fn()
                .mockResolvedValue(undefined),
            },
          },
          { provide: RecordPermissionsReadService, useValue: {} },
          {
            provide: EnterprisePlanService,
            useValue: { isValid: jest.fn().mockReturnValue(false) },
          },
          {
            provide: TwentyConfigService,
            useValue: { get: jest.fn().mockReturnValue(false) },
          },
          {
            provide: WorkspaceCacheService,
            useValue: {
              getOrRecompute: jest.fn().mockResolvedValue({
                flatObjectMetadataMaps: createEmptyFlatEntityMaps(),
                flatFieldMetadataOptionMaps: createEmptyFlatEntityMaps(),
                flatRowLevelPermissionPredicateMaps:
                  createEmptyFlatEntityMaps(),
                featureFlagsMap: {},
                billingEntitlements: {},
              }),
            },
          },
        ],
      }).compile();
      const manager = module.get(WorkspaceOrmManager);
      const authContext = buildSystemAuthContext('workspace');
      const context = await manager.executeInWorkspaceContext(
        () => getWorkspaceContext(),
        authContext,
        { lite },
      );
      expect(context.authContext).toBe(authContext);
      expect(
        module.get(WorkspaceCacheService).getOrRecompute,
      ).toHaveBeenCalledTimes(1);
      await module.close();
    },
  );
});

describe('workspace context record scoping', () => {
  const memberOwnerRules: RecordScopingRulesByRoleId = {
    'member-role-id': [
      {
        objectMetadataId: 'opportunity-id',
        logicalOperator: 'AND',
        conditions: [
          {
            column: 'ownerId',
            operator: 'eq',
            currentWorkspaceMemberField: 'id',
          },
        ],
      },
    ],
  };

  const ROLES_PERMISSIONS = {
    'member-role-id': {
      canReadAllRecords: true,
      canUpdateAllRecords: true,
      canSoftDeleteAllRecords: true,
      canDestroyAllRecords: false,
      objects: {},
    },
  };

  const ROLE_IDS_BY_TARGET = {
    ...createEmptyRoleIdsByTarget(),
    userWorkspaceId: { 'user-workspace-id': ['member-role-id'] },
  };

  const ROLES_ACCESS = {
    'admin-role-id': { canUpdateAllSettings: true },
    'member-role-id': { canUpdateAllSettings: false },
  };

  const buildModule = () =>
    Test.createTestingModule({
      providers: [
        WorkspaceOrmManager,
        { provide: WorkspaceDataSourceService, useValue: {} },
        {
          provide: PrincipalPermissionsReadService,
          useValue: {
            resolvePermissionsPrincipals: jest
              .fn()
              .mockResolvedValue(undefined),
          },
        },
        { provide: RecordPermissionsReadService, useValue: {} },
        {
          provide: EnterprisePlanService,
          useValue: { isValid: jest.fn().mockReturnValue(false) },
        },
        {
          provide: TwentyConfigService,
          useValue: { get: jest.fn().mockReturnValue(false) },
        },
        {
          provide: WorkspaceCacheService,
          useValue: {
            getOrRecompute: jest.fn().mockResolvedValue({
              flatObjectMetadataMaps: createEmptyFlatEntityMaps(),
              featureFlagsMap: {},
              billingEntitlements: {},
              recordScopingRulesByRoleId: memberOwnerRules,
              roleIdsByTarget: ROLE_IDS_BY_TARGET,
              rolesAccess: ROLES_ACCESS,
              rolesPermissions: ROLES_PERMISSIONS,
            }),
          },
        },
      ],
    }).compile();

  const loadContext = (module: TestingModule, lite: boolean) =>
    module
      .get(WorkspaceOrmManager)
      .executeInWorkspaceContext(
        () => getWorkspaceContext(),
        buildSystemAuthContext('workspace'),
        { lite },
      );

  it('should expose the cached rules and role maps on a full context', async () => {
    const module = await buildModule();
    const context = await loadContext(module, false);

    expect(context.recordScoping).toEqual({
      rulesByRoleId: memberOwnerRules,
      roleIdsByTarget: ROLE_IDS_BY_TARGET,
      rolesAccess: ROLES_ACCESS,
      rolesPermissions: ROLES_PERMISSIONS,
    });
    expect(
      module.get(WorkspaceCacheService).getOrRecompute,
    ).toHaveBeenCalledWith(
      'workspace',
      expect.arrayContaining([
        'recordScopingRulesByRoleId',
        'roleIdsByTarget',
        'rolesAccess',
        'rolesPermissions',
      ]),
    );
    await module.close();
  });

  it('should not load record scoping for a lite context', async () => {
    const module = await buildModule();
    const context = await loadContext(module, true);

    expect(context.recordScoping).toBeUndefined();
    await module.close();
  });
});
