import { Logger } from '@nestjs/common';
import { Test } from '@nestjs/testing';

import { ApiKeyEntity } from 'src/engine/core-modules/api-key/api-key.entity';
import { API_KEY_LAST_USED_AT_WRITE_INTERVAL_MS } from 'src/engine/core-modules/api-key/constants/api-key-last-used-at-write-interval-ms.constant';
import { ApiKeyLastUsedService } from 'src/engine/core-modules/api-key/services/api-key-last-used.service';
import { getWorkspaceScopedRepositoryToken } from 'src/engine/twenty-orm/workspace-scoped-repository/get-workspace-scoped-repository-token.util';

const NOW = new Date('2026-12-29T12:00:00.000Z');
const API_KEY = { id: 'api-key-id', workspaceId: 'workspace-id' };

describe('ApiKeyLastUsedService', () => {
  let service: ApiKeyLastUsedService;
  let update: jest.Mock;
  let warn: jest.SpyInstance;

  beforeEach(async () => {
    jest.useFakeTimers({ now: NOW });
    update = jest.fn().mockResolvedValue({ affected: 1 });
    warn = jest.spyOn(Logger.prototype, 'warn').mockImplementation();

    const module = await Test.createTestingModule({
      providers: [
        ApiKeyLastUsedService,
        {
          provide: getWorkspaceScopedRepositoryToken(ApiKeyEntity),
          useValue: { update },
        },
      ],
    }).compile();

    service = module.get(ApiKeyLastUsedService);
  });

  afterEach(() => {
    jest.useRealTimers();
    warn.mockRestore();
  });

  it('should save the time of use on the key of that workspace', async () => {
    await service.recordUse(API_KEY);

    expect(update).toHaveBeenCalledWith(
      'workspace-id',
      { id: 'api-key-id' },
      expect.objectContaining({ lastUsedAt: NOW }),
    );
  });

  it('should keep updatedAt as it is', async () => {
    await service.recordUse(API_KEY);

    expect(update.mock.calls[0][2].updatedAt()).toBe('"updatedAt"');
  });

  it('should write once for concurrent uses', async () => {
    await Promise.all([service.recordUse(API_KEY), service.recordUse(API_KEY)]);

    expect(update).toHaveBeenCalledTimes(1);
  });

  it('should write again only once the interval has passed', async () => {
    await service.recordUse(API_KEY);

    jest.advanceTimersByTime(API_KEY_LAST_USED_AT_WRITE_INTERVAL_MS - 1);
    await service.recordUse(API_KEY);
    expect(update).toHaveBeenCalledTimes(1);

    jest.advanceTimersByTime(1);
    await service.recordUse(API_KEY);
    expect(update).toHaveBeenCalledTimes(2);
  });

  it('should track each key separately', async () => {
    await service.recordUse(API_KEY);
    await service.recordUse({ ...API_KEY, id: 'other-api-key-id' });

    expect(update).toHaveBeenCalledTimes(2);
  });

  it.each([
    [new Error('connection lost'), 'connection lost'],
    ['timeout', 'timeout'],
  ])(
    'should log a failed write instead of throwing',
    async (error, message) => {
      update.mockRejectedValue(error);

      await expect(service.recordUse(API_KEY)).resolves.toBeUndefined();
      expect(warn).toHaveBeenCalledWith(
        `Failed to record the last use of API key api-key-id: ${message}`,
      );
    },
  );
});
