import { Logger } from '@nestjs/common';

import { type WorkspaceManyOrAllFlatEntityMapsCacheService } from 'src/engine/metadata-modules/flat-entity/services/workspace-many-or-all-flat-entity-maps-cache.service';
import { TRASH_CLEANUP_BATCH_SIZE } from 'src/engine/trash-cleanup/constants/trash-cleanup-batch-size.constant';
import { TrashCleanupService } from 'src/engine/trash-cleanup/services/trash-cleanup.service';
import { type WorkspaceOrmManager } from 'src/engine/twenty-orm/workspace-orm.manager';

const WORKSPACE_ID = 'workspace-id';

const buildRecords = (count: number) =>
  Array.from({ length: count }, (_, index) => ({ id: `record-${index}` }));

const buildRepository = (batches: { id: string }[][]) => ({
  find: jest.fn(async () => batches.shift() ?? []),
  delete: jest.fn(async () => undefined),
});

const buildService = (
  repositoryByObjectName: Record<string, ReturnType<typeof buildRepository>>,
) => {
  const flatEntityMapsCacheService = {
    getOrRecomputeManyOrAllFlatEntityMaps: jest.fn().mockResolvedValue({
      flatObjectMetadataMaps: {
        byUniversalIdentifier: Object.fromEntries(
          Object.keys(repositoryByObjectName).map((nameSingular) => [
            nameSingular,
            { nameSingular },
          ]),
        ),
      },
    }),
  } as unknown as WorkspaceManyOrAllFlatEntityMapsCacheService;

  const workspaceOrmManager = {
    executeInWorkspaceContext: jest.fn((work: () => unknown) => work()),
    getRepositoryWithoutPermissionChecks: jest.fn(
      (objectName: string) => repositoryByObjectName[objectName],
    ),
  } as unknown as WorkspaceOrmManager;

  return new TrashCleanupService(
    flatEntityMapsCacheService,
    workspaceOrmManager,
  );
};

describe('TrashCleanupService', () => {
  beforeEach(() => {
    jest.spyOn(Logger.prototype, 'log').mockImplementation();
    jest.spyOn(Logger.prototype, 'error').mockImplementation();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should clean the remaining objects when one object times out, then report it', async () => {
    const company = buildRepository([buildRecords(2)]);
    const timelineActivity = buildRepository([]);
    const note = buildRepository([buildRecords(3)]);

    timelineActivity.find.mockRejectedValue(new Error('Query read timeout'));

    const service = buildService({ company, timelineActivity, note });

    await expect(
      service.cleanupWorkspaceTrash({
        workspaceId: WORKSPACE_ID,
        trashRetentionDays: 14,
      }),
    ).rejects.toThrow(
      'Trash cleanup incomplete, failed objects: timelineActivity',
    );

    expect(company.delete).toHaveBeenCalledTimes(1);
    expect(timelineActivity.delete).not.toHaveBeenCalled();
    expect(note.delete).toHaveBeenCalledTimes(1);
  });

  it('should look records up once when they fit in one batch', async () => {
    const company = buildRepository([buildRecords(2)]);

    await expect(
      buildService({ company }).cleanupWorkspaceTrash({
        workspaceId: WORKSPACE_ID,
        trashRetentionDays: 14,
      }),
    ).resolves.toBe(2);

    expect(company.find).toHaveBeenCalledTimes(1);
  });

  it('should keep going after a full batch', async () => {
    const company = buildRepository([
      buildRecords(TRASH_CLEANUP_BATCH_SIZE),
      buildRecords(5),
    ]);

    await expect(
      buildService({ company }).cleanupWorkspaceTrash({
        workspaceId: WORKSPACE_ID,
        trashRetentionDays: 14,
      }),
    ).resolves.toBe(TRASH_CLEANUP_BATCH_SIZE + 5);

    expect(company.find).toHaveBeenCalledTimes(2);
  });

  it('should only look up records deleted before the retention cutoff', async () => {
    jest.useFakeTimers().setSystemTime(new Date('2026-01-20T00:10:00.000Z'));

    const company = buildRepository([]);

    await buildService({ company }).cleanupWorkspaceTrash({
      workspaceId: WORKSPACE_ID,
      trashRetentionDays: 14,
    });

    expect(company.find).toHaveBeenCalledWith(
      expect.objectContaining({
        withDeleted: true,
        where: {
          deletedAt: expect.objectContaining({
            value: new Date('2026-01-06T00:00:00.000Z'),
          }),
        },
      }),
    );

    jest.useRealTimers();
  });
});
