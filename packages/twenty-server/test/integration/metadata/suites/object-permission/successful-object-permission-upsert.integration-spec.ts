import gql from 'graphql-tag';
import { createOneObjectMetadata } from 'test/integration/metadata/suites/object-metadata/utils/create-one-object-metadata.util';
import { deleteOneObjectMetadata } from 'test/integration/metadata/suites/object-metadata/utils/delete-one-object-metadata.util';
import { upsertObjectPermissions } from 'test/integration/metadata/suites/object-permission/utils/upsert-object-permissions.util';
import { createOneRole } from 'test/integration/metadata/suites/role/utils/create-one-role.util';
import { deleteOneRole } from 'test/integration/metadata/suites/role/utils/delete-one-role.util';
import { makeMetadataApiRequest } from 'test/integration/metadata/suites/utils/make-metadata-api-request.util';
import { getAppProviderByClassName } from 'test/integration/utils/get-app-provider-by-class-name.util';
import { jestExpectToBeDefined } from 'test/utils/jest-expect-to-be-defined.util.test';
import { isDefined, isNonEmptyArray } from 'twenty-shared/utils';

import { type WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';
import { SEED_APPLE_WORKSPACE_ID } from 'src/engine/workspace-manager/dev-seeder/core/constants/seeder-workspaces.constant';

describe('Object permission upsert should succeed', () => {
  let createdRoleId: string;
  let customObjectMetadataId: string;
  let systemObjectMetadataId: string;

  beforeAll(async () => {
    const { data: roleData } = await createOneRole({
      expectToFail: false,
      input: {
        label: 'Test Role For Object Permission Success',
        description: 'Role for object permission successful tests',
        icon: 'IconSettings',
        canUpdateAllSettings: false,
        canAccessAllTools: true,
        canReadAllObjectRecords: true,
        canUpdateAllObjectRecords: false,
        canSoftDeleteAllObjectRecords: false,
        canDestroyAllObjectRecords: false,
        canBeAssignedToUsers: true,
        canBeAssignedToAgents: false,
        canBeAssignedToApiKeys: false,
      },
    });

    createdRoleId = roleData?.createOneRole?.id;
    jestExpectToBeDefined(createdRoleId);

    const {
      data: { createOneObject },
    } = await createOneObjectMetadata({
      input: {
        nameSingular: 'testObjectPermissionSuccess',
        namePlural: 'testObjectPermissionSuccesses',
        labelSingular: 'Test Object Permission Success',
        labelPlural: 'Test Object Permission Successes',
        icon: 'IconSettings',
      },
    });

    customObjectMetadataId = createOneObject.id;
    jestExpectToBeDefined(customObjectMetadataId);

    const objectMetadataResponse = await makeMetadataApiRequest({
      query: gql`
        query {
          objects(paging: { first: 1000 }) {
            edges {
              node {
                id
                isSystem
                disabledObjectPermissionActions
              }
            }
          }
        }
      `,
    });
    const edges = objectMetadataResponse.body.data?.objects?.edges ?? [];
    const systemObjectNode = edges.find(
      (edge: {
        node: {
          isSystem: boolean | string;
          disabledObjectPermissionActions: string[] | null;
        };
      }) =>
        (edge.node.isSystem === true ||
          String(edge.node.isSystem) === 'true') &&
        !isNonEmptyArray(edge.node.disabledObjectPermissionActions),
    )?.node;

    jestExpectToBeDefined(systemObjectNode);
    systemObjectMetadataId = systemObjectNode.id;
  });

  afterAll(async () => {
    if (isDefined(createdRoleId)) {
      await deleteOneRole({
        expectToFail: false,
        input: { idToDelete: createdRoleId },
      });
    }
    if (isDefined(customObjectMetadataId)) {
      await deleteOneObjectMetadata({
        expectToFail: false,
        input: { idToDelete: customObjectMetadataId },
      });
    }
  });

  it('should upsert one object permission (create)', async () => {
    const { data } = await upsertObjectPermissions({
      expectToFail: false,
      input: {
        roleId: createdRoleId,
        objectPermissions: [
          {
            objectMetadataId: customObjectMetadataId,
            canReadObjectRecords: true,
            canUpdateObjectRecords: true,
            canSoftDeleteObjectRecords: false,
            canDestroyObjectRecords: false,
          },
        ],
      },
    });

    expect(data?.upsertObjectPermissions).toHaveLength(1);
    expect(data?.upsertObjectPermissions?.[0]).toMatchObject({
      objectMetadataId: customObjectMetadataId,
      canReadObjectRecords: true,
      canUpdateObjectRecords: true,
      canSoftDeleteObjectRecords: false,
      canDestroyObjectRecords: false,
    });
  });

  it('should upsert to update existing object permission flags', async () => {
    const { data } = await upsertObjectPermissions({
      expectToFail: false,
      input: {
        roleId: createdRoleId,
        objectPermissions: [
          {
            objectMetadataId: customObjectMetadataId,
            canReadObjectRecords: true,
            canUpdateObjectRecords: false,
            canSoftDeleteObjectRecords: true,
            canDestroyObjectRecords: false,
          },
        ],
      },
    });

    expect(data?.upsertObjectPermissions).toHaveLength(1);
    expect(data?.upsertObjectPermissions?.[0]).toMatchObject({
      objectMetadataId: customObjectMetadataId,
      canReadObjectRecords: true,
      canUpdateObjectRecords: false,
      canSoftDeleteObjectRecords: true,
      canDestroyObjectRecords: false,
    });
  });

  it('should upsert object permission on a system object', async () => {
    const { data } = await upsertObjectPermissions({
      expectToFail: false,
      input: {
        roleId: createdRoleId,
        objectPermissions: [
          {
            objectMetadataId: systemObjectMetadataId,
            canReadObjectRecords: true,
            canUpdateObjectRecords: false,
            canSoftDeleteObjectRecords: false,
            canDestroyObjectRecords: false,
          },
        ],
      },
    });

    expect(data?.upsertObjectPermissions).toHaveLength(1);
    expect(data?.upsertObjectPermissions?.[0]).toMatchObject({
      objectMetadataId: systemObjectMetadataId,
      canReadObjectRecords: true,
      canUpdateObjectRecords: false,
      canSoftDeleteObjectRecords: false,
      canDestroyObjectRecords: false,
    });
  });

  it('should upsert with read and all write permissions true', async () => {
    const { data } = await upsertObjectPermissions({
      expectToFail: false,
      input: {
        roleId: createdRoleId,
        objectPermissions: [
          {
            objectMetadataId: customObjectMetadataId,
            canReadObjectRecords: true,
            canUpdateObjectRecords: true,
            canSoftDeleteObjectRecords: true,
            canDestroyObjectRecords: true,
          },
        ],
      },
    });

    expect(data?.upsertObjectPermissions).toHaveLength(1);
    expect(data?.upsertObjectPermissions?.[0]).toMatchObject({
      objectMetadataId: customObjectMetadataId,
      canReadObjectRecords: true,
      canUpdateObjectRecords: true,
      canSoftDeleteObjectRecords: true,
      canDestroyObjectRecords: true,
    });
  });

  // Chat objects let a role create records without updating them, and saving any
  // other override of the role resends theirs unchanged
  it('should keep the create flag of an override resent without changing its update flag', async () => {
    const upsertCustomObjectPermission = (canUpdateObjectRecords: boolean) =>
      upsertObjectPermissions({
        expectToFail: false,
        input: {
          roleId: createdRoleId,
          objectPermissions: [
            {
              objectMetadataId: customObjectMetadataId,
              canReadObjectRecords: true,
              canUpdateObjectRecords,
              canSoftDeleteObjectRecords: false,
              canDestroyObjectRecords: false,
            },
          ],
        },
      });
    const findCanCreateObjectRecords = async () => {
      const [{ canCreateObjectRecords }] =
        await globalThis.testDataSource.query(
          `SELECT "canCreateObjectRecords" FROM core."objectPermission"
           WHERE "roleId" = $1 AND "objectMetadataId" = $2`,
          [createdRoleId, customObjectMetadataId],
        );

      return canCreateObjectRecords;
    };

    await upsertCustomObjectPermission(true);
    expect(await findCanCreateObjectRecords()).toBe(true);

    await upsertCustomObjectPermission(false);
    expect(await findCanCreateObjectRecords()).toBe(false);

    await globalThis.testDataSource.query(
      `UPDATE core."objectPermission" SET "canCreateObjectRecords" = true
       WHERE "roleId" = $1 AND "objectMetadataId" = $2`,
      [createdRoleId, customObjectMetadataId],
    );
    await getAppProviderByClassName<WorkspaceCacheService>(
      'WorkspaceCacheService',
    ).invalidateAndRecompute(SEED_APPLE_WORKSPACE_ID, [
      'flatObjectPermissionMaps',
    ]);

    await upsertCustomObjectPermission(false);
    expect(await findCanCreateObjectRecords()).toBe(true);
  });
});
