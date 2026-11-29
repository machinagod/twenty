import { FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED } from 'twenty-shared/constants';
import { type ObjectRecord } from 'twenty-shared/types';
import { type Repository } from 'typeorm';

import { type CommonRecordVisibilityService } from 'src/engine/api/common/common-record-visibility/common-record-visibility.service';
import { type WorkspaceAuthContext } from 'src/engine/core-modules/auth/types/workspace-auth-context.type';
import { type MessageChannelEntity } from 'src/engine/metadata-modules/message-channel/entities/message-channel.entity';
import { type WorkspaceOrmManager } from 'src/engine/twenty-orm/workspace-orm.manager';
import { ApplyMessagesVisibilityRestrictionsService } from 'src/modules/messaging/common/query-hooks/message/apply-messages-visibility-restrictions.service';

describe('ApplyMessagesVisibilityRestrictionsService', () => {
  let executeInWorkspaceContext: jest.Mock;
  let service: ApplyMessagesVisibilityRestrictionsService;

  const buildMessage = (): ObjectRecord =>
    ({
      id: 'message-1',
      subject: 'Proposta',
      text: 'Corpo da mensagem',
    }) as ObjectRecord;

  const userAuthContext = {
    type: 'user',
    workspace: { id: 'workspace-1' },
    userWorkspaceId: 'uw-rep',
  } as unknown as WorkspaceAuthContext;

  const apiKeyAuthContext = {
    type: 'apiKey',
    workspace: { id: 'workspace-1' },
  } as unknown as WorkspaceAuthContext;

  beforeEach(() => {
    executeInWorkspaceContext = jest.fn().mockResolvedValue([]);
    service = new ApplyMessagesVisibilityRestrictionsService(
      { executeInWorkspaceContext } as unknown as WorkspaceOrmManager,
      {} as CommonRecordVisibilityService,
      {} as Repository<MessageChannelEntity>,
    );
  });

  // Members read messages through their individual role (upstream channel
  // visibility) and the fork's mailbox rule at the ORM chokepoint, so the
  // post-query masking leaves their records alone.
  it('should leave messages untouched for a workspace member', async () => {
    const records = [buildMessage()];

    await service.applyVisibilityRestrictions({
      records,
      authContext: userAuthContext,
    });

    expect(records).toEqual([buildMessage()]);
    expect(executeInWorkspaceContext).not.toHaveBeenCalled();
  });

  it('should mask messages from mailboxes a caller without a user cannot see', async () => {
    const records = [buildMessage()];

    await service.applyVisibilityRestrictions({
      records,
      authContext: apiKeyAuthContext,
    });

    expect(executeInWorkspaceContext).toHaveBeenCalled();
    expect(records[0].subject).toBe(
      FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED,
    );
    expect(records[0].text).toBe(
      FIELD_RESTRICTED_ADDITIONAL_PERMISSIONS_REQUIRED,
    );
  });

  it('should skip records that select no restricted field', async () => {
    await service.applyVisibilityRestrictions({
      records: [{ id: 'message-1' } as ObjectRecord],
      authContext: apiKeyAuthContext,
    });

    expect(executeInWorkspaceContext).not.toHaveBeenCalled();
  });
});
