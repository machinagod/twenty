import { Command } from 'nest-commander';
import { MEMBER_ROLE_UNIVERSAL_IDENTIFIER } from 'twenty-shared/constants';
import { isDefined } from 'twenty-shared/utils';

import { ProvisionedWorkspaceCommandRunner } from 'src/database/commands/command-runners/provisioned-workspace.command-runner';
import { WorkspaceIteratorService } from 'src/database/commands/command-runners/workspace-iterator.service';
import { type RunOnWorkspaceArgs } from 'src/database/commands/command-runners/workspace.command-runner';
import { CHAT_OBJECT_UNIVERSAL_IDENTIFIERS } from 'src/database/commands/upgrade-version-command/2-74/constants/chat-object-universal-identifiers.constant';
import { RegisteredWorkspaceCommand } from 'src/engine/core-modules/upgrade/decorators/registered-workspace-command.decorator';
import { type FlatObjectPermission } from 'src/engine/metadata-modules/flat-object-permission/types/flat-object-permission.type';
import { WorkspaceCacheService } from 'src/engine/workspace-cache/services/workspace-cache.service';
import { WorkspaceMigrationBuilderException } from 'src/engine/workspace-manager/workspace-migration/exceptions/workspace-migration-builder-exception';
import { WorkspaceMigrationValidateBuildAndRunService } from 'src/engine/workspace-manager/workspace-migration/services/workspace-migration-validate-build-and-run-service';

const CHAT_OBJECT_UNIVERSAL_IDENTIFIER_SET = new Set<string>(
  CHAT_OBJECT_UNIVERSAL_IDENTIFIERS,
);

const grantsNothing = (objectPermission: FlatObjectPermission): boolean =>
  objectPermission.canCreateObjectRecords === false &&
  objectPermission.canReadObjectRecords === false &&
  objectPermission.canUpdateObjectRecords === false &&
  objectPermission.canSoftDeleteObjectRecords === false &&
  objectPermission.canDestroyObjectRecords === false;

// The 2.72.0 switch to chat access rules closed the chat objects to every role
// but left Member able to create in them. Removing those object permissions and
// adding them back through upsertObjectPermissions, whose input has no create
// flag, takes that away, and members can then no longer attach a chat to a record.
@RegisteredWorkspaceCommand('2.74.1', 1798230908970)
@Command({
  name: 'upgrade:2-74-1:restore-member-chat-create-access',
  description:
    'Give Member back the create access to chat objects that saving the role took away',
})
export class RestoreMemberChatCreateAccessCommand extends ProvisionedWorkspaceCommandRunner {
  constructor(
    protected readonly workspaceIteratorService: WorkspaceIteratorService,
    private readonly workspaceCacheService: WorkspaceCacheService,
    private readonly workspaceMigrationValidateBuildAndRunService: WorkspaceMigrationValidateBuildAndRunService,
  ) {
    super(workspaceIteratorService);
  }

  override async runOnWorkspace({
    workspaceId,
    options,
  }: RunOnWorkspaceArgs): Promise<void> {
    const { flatRoleMaps, flatObjectPermissionMaps } =
      await this.workspaceCacheService.getOrRecompute(workspaceId, [
        'flatRoleMaps',
        'flatObjectPermissionMaps',
      ]);
    const memberFlatRole =
      flatRoleMaps.byUniversalIdentifier[MEMBER_ROLE_UNIVERSAL_IDENTIFIER];

    if (
      !isDefined(memberFlatRole) ||
      !memberFlatRole.canCreateAllObjectRecords
    ) {
      return;
    }

    const objectPermissionsToRestore = Object.values(
      flatObjectPermissionMaps.byUniversalIdentifier,
    )
      .filter(isDefined)
      .filter(
        ({ roleUniversalIdentifier, objectMetadataUniversalIdentifier }) =>
          roleUniversalIdentifier === MEMBER_ROLE_UNIVERSAL_IDENTIFIER &&
          CHAT_OBJECT_UNIVERSAL_IDENTIFIER_SET.has(
            objectMetadataUniversalIdentifier,
          ),
      )
      .filter(grantsNothing);

    const objectPermissionsByApplication = new Map<
      string,
      FlatObjectPermission[]
    >();

    for (const objectPermission of objectPermissionsToRestore) {
      const { applicationUniversalIdentifier } = objectPermission;

      objectPermissionsByApplication.set(applicationUniversalIdentifier, [
        ...(objectPermissionsByApplication.get(
          applicationUniversalIdentifier,
        ) ?? []),
        objectPermission,
      ]);
    }

    for (const [
      applicationUniversalIdentifier,
      objectPermissions,
    ] of objectPermissionsByApplication) {
      this.logger.log(
        `${options.dryRun ? '[DRY RUN] ' : ''}Workspace ${workspaceId}: restoring Member's create access to ${objectPermissions.length} chat object(s)`,
      );

      if (options.dryRun) {
        continue;
      }

      const updatedAt = new Date().toISOString();
      const result =
        await this.workspaceMigrationValidateBuildAndRunService.validateBuildAndRunWorkspaceMigration(
          {
            workspaceId,
            isSystemBuild: true,
            applicationUniversalIdentifier,
            allFlatEntityOperationByMetadataName: {
              objectPermission: {
                flatEntityToCreate: [],
                flatEntityToUpdate: objectPermissions.map(
                  (objectPermission) => ({
                    ...objectPermission,
                    canCreateObjectRecords: true,
                    updatedAt,
                  }),
                ),
                flatEntityToDelete: [],
              },
            },
          },
        );

      if (result.status === 'fail') {
        throw new WorkspaceMigrationBuilderException(
          result,
          `Failed to restore Member's create access to chat objects for workspace ${workspaceId}`,
        );
      }
    }
  }
}
