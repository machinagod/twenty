import { MEMBER_ROLE_UNIVERSAL_IDENTIFIER } from 'twenty-shared/constants';
import { STANDARD_OBJECTS } from 'twenty-shared/metadata';

import { RestoreMemberChatCreateAccessCommand } from 'src/database/commands/upgrade-version-command/2-74/2-74-workspace-command-1798230908970-restore-member-chat-create-access.command';
import { getRegisteredWorkspaceCommandMetadata } from 'src/engine/core-modules/upgrade/decorators/registered-workspace-command.decorator';
import { WorkspaceMigrationBuilderException } from 'src/engine/workspace-manager/workspace-migration/exceptions/workspace-migration-builder-exception';

const WORKSPACE_ID = 'workspace-id';
const APPLICATION_UNIVERSAL_IDENTIFIER = 'custom-application';
const OTHER_ROLE_UNIVERSAL_IDENTIFIER = 'other-role';

const NO_ACCESS = {
  canCreateObjectRecords: false,
  canReadObjectRecords: false,
  canUpdateObjectRecords: false,
  canSoftDeleteObjectRecords: false,
  canDestroyObjectRecords: false,
};

const buildObjectPermission = (overrides: object = {}) => ({
  universalIdentifier: 'member-chat-links',
  applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
  roleUniversalIdentifier: MEMBER_ROLE_UNIVERSAL_IDENTIFIER,
  objectMetadataUniversalIdentifier:
    STANDARD_OBJECTS.inboxThreadTarget.universalIdentifier,
  ...NO_ACCESS,
  ...overrides,
});

describe('RestoreMemberChatCreateAccessCommand', () => {
  let getOrRecompute: jest.Mock;
  let validateBuildAndRunWorkspaceMigration: jest.Mock;
  let command: RestoreMemberChatCreateAccessCommand;

  const mockWorkspace = ({
    objectPermissions,
    canMemberCreateAllObjectRecords = true,
  }: {
    objectPermissions: ReturnType<typeof buildObjectPermission>[];
    canMemberCreateAllObjectRecords?: boolean;
  }) =>
    getOrRecompute.mockResolvedValue({
      flatRoleMaps: {
        byUniversalIdentifier: {
          [MEMBER_ROLE_UNIVERSAL_IDENTIFIER]: {
            canCreateAllObjectRecords: canMemberCreateAllObjectRecords,
          },
          [OTHER_ROLE_UNIVERSAL_IDENTIFIER]: {
            canCreateAllObjectRecords: true,
          },
        },
      },
      flatObjectPermissionMaps: {
        byUniversalIdentifier: Object.fromEntries(
          objectPermissions.map((objectPermission) => [
            objectPermission.universalIdentifier,
            objectPermission,
          ]),
        ),
      },
    });

  const run = (dryRun = false) =>
    command.runOnWorkspace({
      workspaceId: WORKSPACE_ID,
      options: { dryRun },
      index: 0,
      total: 1,
    });

  beforeEach(() => {
    getOrRecompute = jest.fn();
    validateBuildAndRunWorkspaceMigration = jest
      .fn()
      .mockResolvedValue({ status: 'success' });
    command = new RestoreMemberChatCreateAccessCommand(
      {} as never,
      { getOrRecompute } as never,
      { validateBuildAndRunWorkspaceMigration } as never,
    );
  });

  it('sits in the 2.74.1 fork slot so prod runs it after 2.74.0', () => {
    expect(
      getRegisteredWorkspaceCommandMetadata(
        RestoreMemberChatCreateAccessCommand,
      ),
    ).toEqual({ version: '2.74.1', timestamp: 1798230908970 });
  });

  it('gives Member create access and nothing else', async () => {
    mockWorkspace({ objectPermissions: [buildObjectPermission()] });

    await run();

    expect(validateBuildAndRunWorkspaceMigration).toHaveBeenCalledTimes(1);
    expect(validateBuildAndRunWorkspaceMigration).toHaveBeenCalledWith({
      workspaceId: WORKSPACE_ID,
      isSystemBuild: true,
      applicationUniversalIdentifier: APPLICATION_UNIVERSAL_IDENTIFIER,
      allFlatEntityOperationByMetadataName: {
        objectPermission: {
          flatEntityToCreate: [],
          flatEntityToUpdate: [
            {
              ...buildObjectPermission({ canCreateObjectRecords: true }),
              updatedAt: expect.any(String),
            },
          ],
          flatEntityToDelete: [],
        },
      },
    });
  });

  it.each([
    [
      'another role',
      buildObjectPermission({
        roleUniversalIdentifier: OTHER_ROLE_UNIVERSAL_IDENTIFIER,
      }),
    ],
    [
      'an object that is not a chat object',
      buildObjectPermission({
        objectMetadataUniversalIdentifier:
          STANDARD_OBJECTS.message.universalIdentifier,
      }),
    ],
    [
      'an object permission that kept its create access',
      buildObjectPermission({ canCreateObjectRecords: true }),
    ],
    [
      'an object permission someone set by hand',
      buildObjectPermission({ canReadObjectRecords: true }),
    ],
  ])('leaves %s alone', async (_, objectPermission) => {
    mockWorkspace({ objectPermissions: [objectPermission] });

    await run();

    expect(validateBuildAndRunWorkspaceMigration).not.toHaveBeenCalled();
  });

  it('gives nothing when Member cannot create records elsewhere', async () => {
    mockWorkspace({
      objectPermissions: [buildObjectPermission()],
      canMemberCreateAllObjectRecords: false,
    });

    await run();

    expect(validateBuildAndRunWorkspaceMigration).not.toHaveBeenCalled();
  });

  it('writes nothing on a dry run', async () => {
    mockWorkspace({ objectPermissions: [buildObjectPermission()] });

    await run(true);

    expect(validateBuildAndRunWorkspaceMigration).not.toHaveBeenCalled();
  });

  it('fails the upgrade when the migration is rejected', async () => {
    mockWorkspace({ objectPermissions: [buildObjectPermission()] });
    validateBuildAndRunWorkspaceMigration.mockResolvedValue({
      status: 'fail',
      report: {},
    });

    await expect(run()).rejects.toBeInstanceOf(
      WorkspaceMigrationBuilderException,
    );
  });
});
