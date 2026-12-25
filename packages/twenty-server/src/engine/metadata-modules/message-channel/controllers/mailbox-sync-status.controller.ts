import { Controller, Get, UseFilters, UseGuards } from '@nestjs/common';

import { PermissionFlagType } from 'twenty-shared/constants';
import { ApiPath } from 'twenty-shared/types';

import { type FlatWorkspace } from 'src/engine/core-modules/workspace/types/flat-workspace.type';
import { AuthWorkspace } from 'src/engine/decorators/auth/auth-workspace.decorator';
import { AccessPolicyGuard } from 'src/engine/guards/access-policy.guard';
import { JwtAuthGuard } from 'src/engine/guards/jwt-auth.guard';
import { MailboxSyncStatusService } from 'src/engine/metadata-modules/message-channel/services/mailbox-sync-status.service';
import { type MailboxSyncStatus } from 'src/engine/metadata-modules/message-channel/types/mailbox-sync-status.type';
import { PermissionsRestApiExceptionFilter } from 'src/engine/permissions/utils/permissions-rest-api-exception.filter';

// Fork-only. REST rather than a metadata query so that no generated GraphQL
// client changes, and an upstream sync has one line to replay (the module).
@Controller(`${ApiPath.Apps}/mailbox-sync-statuses`)
@UseGuards(
  JwtAuthGuard,
  AccessPolicyGuard({
    authPrincipals: {
      userSession: false,
      apiKey: false,
      oauthClient: false,
      application: { withUser: false, withoutUser: true },
    },
    requiredPermissionFlags: [PermissionFlagType.READ_PRIVATE_CHANNELS],
  }),
)
@UseFilters(PermissionsRestApiExceptionFilter)
export class MailboxSyncStatusController {
  constructor(
    private readonly mailboxSyncStatusService: MailboxSyncStatusService,
  ) {}

  @Get()
  async findAll(
    @AuthWorkspace() workspace: FlatWorkspace,
  ): Promise<MailboxSyncStatus[]> {
    return this.mailboxSyncStatusService.findAll(workspace.id);
  }
}
