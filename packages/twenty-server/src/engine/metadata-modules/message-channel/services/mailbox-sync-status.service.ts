import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';

import { POLLED_MESSAGE_CHANNEL_TYPES } from 'twenty-shared/constants';
import { In, Repository } from 'typeorm';

import { MessageChannelEntity } from 'src/engine/metadata-modules/message-channel/entities/message-channel.entity';
import { type MailboxSyncStatus } from 'src/engine/metadata-modules/message-channel/types/mailbox-sync-status.type';

@Injectable()
export class MailboxSyncStatusService {
  constructor(
    @InjectRepository(MessageChannelEntity)
    private readonly messageChannelRepository: Repository<MessageChannelEntity>,
  ) {}

  async findAll(workspaceId: string): Promise<MailboxSyncStatus[]> {
    const messageChannels = await this.messageChannelRepository.find({
      where: { workspaceId, type: In([...POLLED_MESSAGE_CHANNEL_TYPES]) },
      // Only these columns leave the database: the account row also holds the mailbox credentials.
      select: {
        id: true,
        handle: true,
        isSyncEnabled: true,
        syncStatus: true,
        syncStage: true,
        syncedAt: true,
        createdAt: true,
        connectedAccount: {
          id: true,
          authFailedAt: true,
          authFailedReason: true,
          archivedAt: true,
        },
      },
      relations: { connectedAccount: true },
      order: { createdAt: 'ASC' },
    });

    return messageChannels.map(
      ({
        id,
        handle,
        isSyncEnabled,
        syncStatus,
        syncStage,
        syncedAt,
        createdAt,
        connectedAccount: { authFailedAt, authFailedReason, archivedAt },
      }) => ({
        id,
        handle,
        isSyncEnabled,
        syncStatus,
        syncStage,
        syncedAt,
        createdAt,
        authFailedAt,
        authFailedReason,
        archivedAt,
      }),
    );
  }
}
