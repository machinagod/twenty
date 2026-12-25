import { type ConnectedAccountEntity } from 'src/engine/metadata-modules/connected-account/entities/connected-account.entity';
import { type MessageChannelEntity } from 'src/engine/metadata-modules/message-channel/entities/message-channel.entity';

export type MailboxSyncStatus = Pick<
  MessageChannelEntity,
  | 'id'
  | 'handle'
  | 'isSyncEnabled'
  | 'syncStatus'
  | 'syncStage'
  | 'syncedAt'
  | 'createdAt'
> &
  Pick<
    ConnectedAccountEntity,
    'authFailedAt' | 'authFailedReason' | 'archivedAt'
  >;
