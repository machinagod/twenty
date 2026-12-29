import { Injectable, Logger } from '@nestjs/common';

import { isDefined } from 'twenty-shared/utils';

import { ApiKeyEntity } from 'src/engine/core-modules/api-key/api-key.entity';
import { API_KEY_LAST_USED_AT_WRITE_INTERVAL_MS } from 'src/engine/core-modules/api-key/constants/api-key-last-used-at-write-interval-ms.constant';
import { type FlatApiKey } from 'src/engine/core-modules/api-key/types/flat-api-key.type';
import { InjectWorkspaceScopedRepository } from 'src/engine/twenty-orm/workspace-scoped-repository/inject-workspace-scoped-repository.decorator';
import { WorkspaceScopedRepository } from 'src/engine/twenty-orm/workspace-scoped-repository/workspace-scoped-repository';

@Injectable()
export class ApiKeyLastUsedService {
  private readonly logger = new Logger(ApiKeyLastUsedService.name);
  private readonly lastWriteAtByApiKeyId = new Map<string, number>();

  constructor(
    @InjectWorkspaceScopedRepository(ApiKeyEntity)
    private readonly apiKeyRepository: WorkspaceScopedRepository<ApiKeyEntity>,
  ) {}

  // Never throws: a request must not fail because its key's last use could not be saved.
  async recordUse({
    id,
    workspaceId,
  }: Pick<FlatApiKey, 'id' | 'workspaceId'>): Promise<void> {
    const now = Date.now();
    const lastWriteAt = this.lastWriteAtByApiKeyId.get(id);

    if (
      isDefined(lastWriteAt) &&
      now - lastWriteAt < API_KEY_LAST_USED_AT_WRITE_INTERVAL_MS
    ) {
      return;
    }

    // Set before the write so concurrent requests, or a failing database, don't each trigger one.
    this.lastWriteAtByApiKeyId.set(id, now);

    try {
      await this.apiKeyRepository.update(
        workspaceId,
        { id },
        // Using a key is not an edit, so updatedAt keeps its value.
        { lastUsedAt: new Date(now), updatedAt: () => '"updatedAt"' },
      );
    } catch (error) {
      this.logger.warn(
        `Failed to record the last use of API key ${id}: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }
}
