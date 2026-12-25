import { randomUUID } from 'node:crypto';

import { parse } from 'graphql';
import { MEMBER_ROLE_UNIVERSAL_IDENTIFIER } from 'twenty-shared/constants';

import { createOneOperationFactory } from 'test/integration/graphql/utils/create-one-operation-factory.util';
import { destroyOneOperationFactory } from 'test/integration/graphql/utils/destroy-one-operation-factory.util';
import { makeGraphqlApiRequest } from 'test/integration/graphql/utils/make-graphql-api-request.util';
import { upsertObjectPermissions } from 'test/integration/metadata/suites/object-permission/utils/upsert-object-permissions.util';
import { makeMetadataApiRequest } from 'test/integration/metadata/suites/utils/make-metadata-api-request.util';
import { destroyInboxThread } from 'test/integration/utils/destroy-inbox-thread.util';
import { getAppProviderByClassName } from 'test/integration/utils/get-app-provider-by-class-name.util';

import { type RestoreMemberChatCreateAccessCommand } from 'src/database/commands/upgrade-version-command/2-74/2-74-workspace-command-1798230908970-restore-member-chat-create-access.command';
import { CHAT_OBJECT_UNIVERSAL_IDENTIFIERS } from 'src/database/commands/upgrade-version-command/2-74/constants/chat-object-universal-identifiers.constant';
import { type InboxThreadService } from 'src/engine/metadata-modules/ai/ai-chat/services/inbox-thread.service';
import { getWorkspaceSchemaName } from 'src/engine/workspace-datasource/utils/get-workspace-schema-name.util';
import { SEED_APPLE_WORKSPACE_ID } from 'src/engine/workspace-manager/dev-seeder/core/constants/seeder-workspaces.constant';
import { WORKSPACE_MEMBER_DATA_SEED_IDS } from 'src/engine/workspace-manager/dev-seeder/data/constants/workspace-member-data-seeds.constant';

const SCHEMA = getWorkspaceSchemaName(SEED_APPLE_WORKSPACE_ID);

const ATTACH_RECORD = parse(
  'mutation AttachRecord($input: InboxThreadRecordInput!) { attachRecordToInboxThread(input: $input) }',
);

type ObjectPermissionRow = {
  roleId: string;
  roleUniversalIdentifier: string;
  objectMetadataId: string;
  objectUniversalIdentifier: string;
  canCreateObjectRecords: boolean | null;
  canReadObjectRecords: boolean | null;
  canUpdateObjectRecords: boolean | null;
  canSoftDeleteObjectRecords: boolean | null;
  canDestroyObjectRecords: boolean | null;
};

const isMemberChatRow = ({
  roleUniversalIdentifier,
  objectUniversalIdentifier,
}: ObjectPermissionRow) =>
  roleUniversalIdentifier === MEMBER_ROLE_UNIVERSAL_IDENTIFIER &&
  CHAT_OBJECT_UNIVERSAL_IDENTIFIERS.some(
    (universalIdentifier) => universalIdentifier === objectUniversalIdentifier,
  );

const toInput = ({
  objectMetadataId,
  canReadObjectRecords,
  canUpdateObjectRecords,
  canSoftDeleteObjectRecords,
  canDestroyObjectRecords,
}: ObjectPermissionRow) => ({
  objectMetadataId,
  canReadObjectRecords: canReadObjectRecords ?? undefined,
  canUpdateObjectRecords: canUpdateObjectRecords ?? undefined,
  canSoftDeleteObjectRecords: canSoftDeleteObjectRecords ?? undefined,
  canDestroyObjectRecords: canDestroyObjectRecords ?? undefined,
});

describe('2-74-1 workspace command - restore Member create access to chat objects (integration)', () => {
  const companyId = randomUUID();
  const threadId = randomUUID();
  let command: RestoreMemberChatCreateAccessCommand;

  const readObjectPermissions = (): Promise<ObjectPermissionRow[]> =>
    global.testDataSource.query(
      `SELECT r.id AS "roleId", r."universalIdentifier" AS "roleUniversalIdentifier",
              o.id AS "objectMetadataId", o."universalIdentifier" AS "objectUniversalIdentifier",
              p."canCreateObjectRecords", p."canReadObjectRecords", p."canUpdateObjectRecords",
              p."canSoftDeleteObjectRecords", p."canDestroyObjectRecords"
       FROM core."objectPermission" p
       JOIN core."role" r ON r.id = p."roleId"
       JOIN core."objectMetadata" o ON o.id = p."objectMetadataId"
       WHERE p."workspaceId" = $1
       ORDER BY r.id, o.id`,
      [SEED_APPLE_WORKSPACE_ID],
    );

  const attachRecordAsMember = () =>
    makeMetadataApiRequest(
      {
        query: ATTACH_RECORD,
        variables: {
          input: {
            threadId,
            objectNameSingular: 'company',
            recordId: companyId,
          },
        },
      },
      APPLE_JONY_MEMBER_ACCESS_TOKEN,
    );

  const countLinks = async (): Promise<number> =>
    (
      await global.testDataSource.query(
        `SELECT id FROM ${SCHEMA}."inboxThreadTarget" WHERE "threadId" = $1`,
        [threadId],
      )
    ).length;

  const run = (dryRun = false) =>
    command.runOnWorkspace({
      workspaceId: SEED_APPLE_WORKSPACE_ID,
      options: { dryRun },
      index: 0,
      total: 1,
    });

  beforeAll(async () => {
    command = getAppProviderByClassName<RestoreMemberChatCreateAccessCommand>(
      'RestoreMemberChatCreateAccessCommand',
    );
    await makeGraphqlApiRequest(
      createOneOperationFactory({
        objectMetadataSingularName: 'company',
        gqlFields: 'id',
        data: { id: companyId, name: 'Member chat account' },
      }),
    );
    await getAppProviderByClassName<InboxThreadService>(
      'InboxThreadService',
    ).createThread({
      workspaceId: SEED_APPLE_WORKSPACE_ID,
      workspaceMemberId: WORKSPACE_MEMBER_DATA_SEED_IDS.JONY,
      id: threadId,
      title: 'Member chat',
    });
  });

  afterAll(async () => {
    await run();
    await destroyInboxThread({
      threadId,
      token: APPLE_JONY_MEMBER_ACCESS_TOKEN,
    });
    await makeGraphqlApiRequest(
      destroyOneOperationFactory({
        objectMetadataSingularName: 'company',
        gqlFields: 'id',
        recordId: companyId,
      }),
    );
  });

  it('lets members attach a chat to a record again, and leaves every other permission as it was', async () => {
    const before = await readObjectPermissions();
    const memberRows = before.filter(
      ({ roleUniversalIdentifier }) =>
        roleUniversalIdentifier === MEMBER_ROLE_UNIVERSAL_IDENTIFIER,
    );
    const memberChatRows = memberRows.filter(isMemberChatRow);

    expect(memberChatRows).toHaveLength(
      CHAT_OBJECT_UNIVERSAL_IDENTIFIERS.length,
    );
    expect(memberChatRows.map((row) => row.canCreateObjectRecords)).toEqual(
      memberChatRows.map(() => true),
    );

    // What the settings job and the repair after it did on 2026-12-22
    const { roleId } = memberRows[0];

    await upsertObjectPermissions({
      expectToFail: false,
      input: {
        roleId,
        objectPermissions: memberRows
          .filter((row) => !isMemberChatRow(row))
          .map(toInput),
      },
    });
    await upsertObjectPermissions({
      expectToFail: false,
      input: { roleId, objectPermissions: memberRows.map(toInput) },
    });

    const broken = await readObjectPermissions();

    expect(broken).toEqual(
      before.map((row) =>
        isMemberChatRow(row) ? { ...row, canCreateObjectRecords: false } : row,
      ),
    );
    expect((await attachRecordAsMember()).body.errors).toBeDefined();
    expect(await countLinks()).toBe(0);

    await run(true);
    expect(await readObjectPermissions()).toEqual(broken);

    await run();
    expect(await readObjectPermissions()).toEqual(before);
    expect((await attachRecordAsMember()).body).toEqual({
      data: { attachRecordToInboxThread: true },
    });
    expect(await countLinks()).toBe(1);

    await run();
    expect(await readObjectPermissions()).toEqual(before);
  });
});
