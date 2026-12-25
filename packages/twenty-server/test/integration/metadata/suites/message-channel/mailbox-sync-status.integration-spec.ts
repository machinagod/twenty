import request from 'supertest';
import { cleanupApplicationAndAppRegistration } from 'test/integration/metadata/suites/application/utils/cleanup-application-and-app-registration.util';
import {
  type ApplicationWithVariable,
  setupApplicationWithVariable,
} from 'test/integration/metadata/suites/application/utils/setup-application-with-variable.util';
import { generateAppleAdminApplicationTokenPair } from 'test/integration/utils/generate-apple-admin-application-token-pair.util';
import { generateApplicationTokenPair } from 'test/integration/utils/generate-application-token-pair.util';
import { SystemPermissionFlag } from 'twenty-shared/constants';
import { isDefined } from 'twenty-shared/utils';

import { MESSAGE_CHANNEL_DATA_SEED_IDS } from 'src/engine/workspace-manager/dev-seeder/core/constants/message-channel-seed-ids.constant';
import { SEED_APPLE_WORKSPACE_ID } from 'src/engine/workspace-manager/dev-seeder/core/constants/seeder-workspaces.constant';
import { CONNECTED_ACCOUNT_DATA_SEED_IDS } from 'src/engine/workspace-manager/dev-seeder/data/constants/connected-account-data-seeds.constant';

const AUTH_FAILED_AT = '2026-11-14T02:00:00.000Z';
const SYNCED_AT = '2026-11-14T01:57:00.000Z';

const getMailboxSyncStatuses = (token: string) =>
  request(`http://localhost:${APP_PORT}`)
    .get('/apps/mailbox-sync-statuses')
    .set('Authorization', `Bearer ${token}`);

const setJaneMailbox = async ({
  syncStatus,
  syncStage,
  syncedAt,
  authFailedAt,
}: {
  syncStatus: string;
  syncStage: string;
  syncedAt: string | null;
  authFailedAt: string | null;
}) => {
  await globalThis.testDataSource.query(
    'UPDATE core."messageChannel" SET "syncStatus" = $1, "syncStage" = $2, "syncedAt" = $3 WHERE id = $4',
    [syncStatus, syncStage, syncedAt, MESSAGE_CHANNEL_DATA_SEED_IDS.JANE],
  );
  await globalThis.testDataSource.query(
    'UPDATE core."connectedAccount" SET "authFailedAt" = $1 WHERE id = $2',
    [authFailedAt, CONNECTED_ACCOUNT_DATA_SEED_IDS.JANE],
  );
};

describe('GET /apps/mailbox-sync-statuses', () => {
  let applicationWithFlag: ApplicationWithVariable;
  let applicationWithoutFlag: ApplicationWithVariable;

  const getAppToken = async ({ id }: ApplicationWithVariable) => {
    const { applicationAccessToken } = await generateApplicationTokenPair({
      workspaceId: SEED_APPLE_WORKSPACE_ID,
      applicationId: id,
    });

    return applicationAccessToken.token;
  };

  beforeAll(async () => {
    [applicationWithFlag, applicationWithoutFlag] = await Promise.all([
      setupApplicationWithVariable({
        name: 'Mailbox Status Reader',
        variableKey: 'UNUSED',
        permissionFlagUniversalIdentifiers: [
          SystemPermissionFlag.READ_PRIVATE_CHANNELS,
        ],
      }),
      setupApplicationWithVariable({
        name: 'Mailbox Status Without Flag',
        variableKey: 'UNUSED',
        permissionFlagUniversalIdentifiers: [],
      }),
    ]);

    await setJaneMailbox({
      syncStatus: 'FAILED_INSUFFICIENT_PERMISSIONS',
      syncStage: 'FAILED',
      syncedAt: SYNCED_AT,
      authFailedAt: AUTH_FAILED_AT,
    });
  }, 120000);

  afterAll(async () => {
    await setJaneMailbox({
      syncStatus: 'NOT_SYNCED',
      syncStage: 'MESSAGE_LIST_FETCH_PENDING',
      syncedAt: null,
      authFailedAt: null,
    });
    await Promise.all(
      [applicationWithFlag, applicationWithoutFlag]
        .filter(isDefined)
        .map(({ universalIdentifier }) =>
          cleanupApplicationAndAppRegistration({
            applicationUniversalIdentifier: universalIdentifier,
          }),
        ),
    );
  });

  it('should return the sync status of every polled mailbox, whoever owns it', async () => {
    const response = await getMailboxSyncStatuses(
      await getAppToken(applicationWithFlag),
    );

    expect(response.status).toBe(200);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: MESSAGE_CHANNEL_DATA_SEED_IDS.JANE,
          handle: 'jane.austen@apple.dev',
          syncStatus: 'FAILED_INSUFFICIENT_PERMISSIONS',
          syncStage: 'FAILED',
          syncedAt: SYNCED_AT,
          authFailedAt: AUTH_FAILED_AT,
          archivedAt: null,
        }),
        expect.objectContaining({
          id: MESSAGE_CHANNEL_DATA_SEED_IDS.TIM,
          handle: 'tim@apple.dev',
          authFailedAt: null,
        }),
      ]),
    );
  });

  it('should leave out email groups, which are never polled, and other workspaces', async () => {
    const response = await getMailboxSyncStatuses(
      await getAppToken(applicationWithFlag),
    );
    const ids = response.body.map(({ id }: { id: string }) => id);

    expect(ids).not.toContain(MESSAGE_CHANNEL_DATA_SEED_IDS.SUPPORT_GROUP);
    expect(
      ids.filter(
        (id: string) =>
          !(Object.values(MESSAGE_CHANNEL_DATA_SEED_IDS) as string[]).includes(
            id,
          ),
      ),
    ).toEqual([]);
  });

  it('should return nothing beyond the status', async () => {
    const response = await getMailboxSyncStatuses(
      await getAppToken(applicationWithFlag),
    );

    expect(Object.keys(response.body[0]).sort()).toEqual([
      'archivedAt',
      'authFailedAt',
      'authFailedReason',
      'createdAt',
      'handle',
      'id',
      'isSyncEnabled',
      'syncStage',
      'syncStatus',
      'syncedAt',
    ]);
  });

  it('should refuse an application without the flag', async () => {
    const response = await getMailboxSyncStatuses(
      await getAppToken(applicationWithoutFlag),
    );

    expect(response.status).toBe(403);
  });

  it('should refuse an application token bound to a member, even with the flag', async () => {
    const { applicationAccessToken } =
      await generateAppleAdminApplicationTokenPair({
        applicationId: applicationWithFlag.id,
      });
    const response = await getMailboxSyncStatuses(applicationAccessToken.token);

    expect(response.status).toBe(403);
  });

  it.each([
    ['a member session', () => APPLE_JANE_ADMIN_ACCESS_TOKEN],
    ['an API key', () => API_KEY_ACCESS_TOKEN],
  ])('should refuse %s', async (_title, getToken) => {
    const response = await getMailboxSyncStatuses(getToken());

    expect(response.status).toBe(403);
  });
});
