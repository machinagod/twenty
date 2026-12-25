export default {
    "scalars": [
        1,
        2,
        4,
        9,
        10,
        13,
        15,
        17,
        19,
        30,
        32,
        33,
        40,
        44,
        46,
        53,
        61,
        62,
        63,
        64,
        75,
        84,
        99,
        105,
        118,
        122,
        123,
        125,
        129,
        133,
        138,
        141,
        146,
        154,
        155,
        156,
        157,
        159,
        161,
        168,
        171,
        185,
        191,
        194,
        196,
        243,
        244,
        272,
        276,
        277,
        281,
        293,
        299,
        305,
        309,
        312,
        319,
        336,
        338,
        344,
        346,
        356,
        362,
        369,
        376,
        377,
        378,
        390,
        392,
        410,
        411,
        412,
        413,
        414,
        415,
        417,
        418,
        419,
        422,
        423,
        425,
        430,
        435,
        439,
        448,
        455,
        457,
        460,
        468,
        470,
        471,
        476,
        478,
        481,
        510,
        512,
        513,
        521,
        533,
        534,
        543,
        549,
        571,
        574,
        579,
        590,
        591,
        593,
        595,
        621,
        623,
        625,
        695,
        717,
        724,
        726,
        730,
        741,
        755,
        756,
        758,
        759,
        760,
        762,
        763,
        766,
        767,
        768,
        773,
        775,
        778,
        784,
        785,
        786,
        789,
        790
    ],
    "types": {
        "AccessGroupPropagationProgress": {
            "isInProgress": [
                1
            ],
            "remainingRecordCount": [
                2
            ],
            "totalRecordCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "Boolean": {},
        "Int": {},
        "ActivateWorkspaceInput": {
            "displayName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "String": {},
        "AddAgentChatThreadParticipantsInput": {
            "threadId": [
                621
            ],
            "workspaceMemberIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AddQuerySubscriptionInput": {
            "eventStreamId": [
                4
            ],
            "operationSignature": [
                376
            ],
            "queryId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Agent": {
            "applicationId": [
                621
            ],
            "avatarColor": [
                4
            ],
            "avatarFace": [
                4
            ],
            "avatarShape": [
                4
            ],
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isCustom": [
                1
            ],
            "isPrivate": [
                1
            ],
            "isSystem": [
                1
            ],
            "label": [
                4
            ],
            "modelConfiguration": [
                376
            ],
            "modelId": [
                4
            ],
            "name": [
                4
            ],
            "prompt": [
                4
            ],
            "responseFormat": [
                376
            ],
            "roleId": [
                621
            ],
            "triggers": [
                376
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "AgentChatChannel": {
            "applicationId": [
                621
            ],
            "color": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isAccessible": [
                1
            ],
            "isCustom": [
                1
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "roleIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "Float": {},
        "AgentChatChannelAssignmentFilter": {},
        "AgentChatChannelRole": {
            "canAccessAllAgentChatChannels": [
                1
            ],
            "canAccessAllInboxChannels": [
                1
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AgentChatChannelSummary": {
            "assignedCount": [
                2
            ],
            "assignedToMeCount": [
                2
            ],
            "channelId": [
                621
            ],
            "doneCount": [
                2
            ],
            "mentionedCount": [
                2
            ],
            "needsInputCount": [
                2
            ],
            "openCount": [
                2
            ],
            "snoozedCount": [
                2
            ],
            "unassignedCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "AgentChatChannelThreadFilter": {},
        "AgentChatChannelThreadIds": {
            "endCursor": [
                4
            ],
            "hasNextPage": [
                1
            ],
            "threadIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AgentChatChannelThreadStatus": {},
        "AgentChatEvent": {
            "event": [
                376
            ],
            "threadId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AgentChatInboxAction": {},
        "AgentChatThread": {
            "contextWindowTokens": [
                2
            ],
            "conversationSize": [
                2
            ],
            "createdAt": [
                244
            ],
            "deletedAt": [
                244
            ],
            "id": [
                19
            ],
            "isAssistantParticipant": [
                1
            ],
            "title": [
                4
            ],
            "totalCacheReadTokens": [
                2
            ],
            "totalInputCredits": [
                9
            ],
            "totalInputTokens": [
                2
            ],
            "totalOutputCredits": [
                9
            ],
            "totalOutputTokens": [
                2
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "ID": {},
        "AgentChatThreadParticipant": {
            "archivedAt": [
                244
            ],
            "id": [
                621
            ],
            "isSubscribed": [
                1
            ],
            "lastMentionedAt": [
                244
            ],
            "lastReadAt": [
                244
            ],
            "mentionsResolvedAt": [
                244
            ],
            "snoozedUntil": [
                244
            ],
            "threadId": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "AgentDailyRunCount": {
            "completedRunCount": [
                2
            ],
            "credits": [
                9
            ],
            "day": [
                4
            ],
            "failedRunCount": [
                2
            ],
            "otherRunCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "AgentIdInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AgentMessage": {
            "agentId": [
                621
            ],
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "isBuiltInAssistant": [
                1
            ],
            "parts": [
                24
            ],
            "processedAt": [
                244
            ],
            "reactions": [
                25
            ],
            "role": [
                4
            ],
            "senderApplicationId": [
                621
            ],
            "senderWorkspaceMemberId": [
                621
            ],
            "status": [
                4
            ],
            "threadId": [
                621
            ],
            "turnId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AgentMessagePart": {
            "createdAt": [
                244
            ],
            "errorMessage": [
                4
            ],
            "fileFilename": [
                4
            ],
            "fileId": [
                621
            ],
            "fileMediaType": [
                4
            ],
            "fileUrl": [
                4
            ],
            "id": [
                621
            ],
            "messageId": [
                621
            ],
            "orderIndex": [
                2
            ],
            "providerExecuted": [
                1
            ],
            "providerMetadata": [
                376
            ],
            "reasoningContent": [
                4
            ],
            "sourceDocumentFilename": [
                4
            ],
            "sourceDocumentMediaType": [
                4
            ],
            "sourceDocumentSourceId": [
                4
            ],
            "sourceDocumentTitle": [
                4
            ],
            "sourceUrlSourceId": [
                4
            ],
            "sourceUrlTitle": [
                4
            ],
            "sourceUrlUrl": [
                4
            ],
            "state": [
                4
            ],
            "textContent": [
                4
            ],
            "toolCallId": [
                4
            ],
            "toolInput": [
                376
            ],
            "toolName": [
                4
            ],
            "toolOutput": [
                376
            ],
            "type": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AgentMessageReactionSummary": {
            "agentIds": [
                621
            ],
            "emoji": [
                4
            ],
            "hasAssistantReacted": [
                1
            ],
            "workspaceMemberIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AgentRecentRun": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "status": [
                30
            ],
            "__typename": [
                4
            ]
        },
        "AgentRun": {
            "canReadThread": [
                1
            ],
            "createdAt": [
                244
            ],
            "creatorName": [
                4
            ],
            "creatorSource": [
                4
            ],
            "credits": [
                9
            ],
            "endedAt": [
                244
            ],
            "errorMessage": [
                4
            ],
            "id": [
                621
            ],
            "input": [
                4
            ],
            "inputTokens": [
                2
            ],
            "modelId": [
                4
            ],
            "outputTokens": [
                2
            ],
            "reply": [
                4
            ],
            "startedAt": [
                244
            ],
            "status": [
                30
            ],
            "threadId": [
                621
            ],
            "threadTitle": [
                4
            ],
            "toolNames": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AgentRunInsights": {
            "agentId": [
                621
            ],
            "averageDurationInMs": [
                9
            ],
            "credits": [
                9
            ],
            "dailyRunCounts": [
                21
            ],
            "runCount": [
                2
            ],
            "tokenCount": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "AgentRunSummary": {
            "agentId": [
                621
            ],
            "recentRuns": [
                26
            ],
            "runCountLast14Days": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "AgentTurnStatus": {},
        "AggregateChartConfiguration": {
            "aggregateFieldMetadataId": [
                621
            ],
            "aggregateOperation": [
                32
            ],
            "configurationType": [
                766
            ],
            "description": [
                4
            ],
            "displayDataLabel": [
                1
            ],
            "filter": [
                376
            ],
            "firstDayOfTheWeek": [
                2
            ],
            "label": [
                4
            ],
            "numberFormat": [
                171
            ],
            "prefix": [
                4
            ],
            "ratioAggregateConfig": [
                500
            ],
            "suffix": [
                4
            ],
            "timezone": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AggregateOperations": {},
        "AiChatAssistantMode": {},
        "AiChatAssistantProfile": {
            "avatarColor": [
                4
            ],
            "avatarFace": [
                4
            ],
            "avatarShape": [
                4
            ],
            "displayName": [
                4
            ],
            "isAvatarAnimated": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "AiChatAssistantProfileInput": {
            "avatarColor": [
                4
            ],
            "avatarFace": [
                4
            ],
            "avatarShape": [
                4
            ],
            "displayName": [
                4
            ],
            "isAvatarAnimated": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "AiChatUsage": {
            "consumedValue": [
                125
            ],
            "kind": [
                4
            ],
            "limitValue": [
                125
            ],
            "periodEnd": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "AiChatUserCreditsUsage": {
            "consumedValue": [
                125
            ],
            "limitValue": [
                125
            ],
            "periodEnd": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "AiDataPolicy": {
            "isProductImprovementDataSharingEnabled": [
                1
            ],
            "isZeroDataRetentionRequired": [
                1
            ],
            "requiredDataResidencyRegion": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AiDataPolicyInput": {
            "isProductImprovementDataSharingEnabled": [
                1
            ],
            "isZeroDataRetentionRequired": [
                1
            ],
            "requiredDataResidencyRegion": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AiModelTier": {},
        "AiRunUsage": {
            "inputTokens": [
                2
            ],
            "outputTokens": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "AiSystemPromptPreview": {
            "estimatedTokenCount": [
                2
            ],
            "sections": [
                43
            ],
            "__typename": [
                4
            ]
        },
        "AiSystemPromptSection": {
            "content": [
                4
            ],
            "estimatedTokenCount": [
                2
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AllMetadataName": {},
        "Analytics": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "AnalyticsType": {},
        "ApiConfig": {
            "mutationMaximumAffectedRecords": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "ApiKey": {
            "createdAt": [
                244
            ],
            "expiresAt": [
                244
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "revokedAt": [
                244
            ],
            "role": [
                527
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "ApiKeyForRole": {
            "expiresAt": [
                244
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "revokedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "ApiKeyToken": {
            "token": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AppConnection": {
            "accessToken": [
                4
            ],
            "authFailedAt": [
                4
            ],
            "authFailedReason": [
                4
            ],
            "externalAccountId": [
                4
            ],
            "handle": [
                4
            ],
            "id": [
                19
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "providerName": [
                4
            ],
            "providerType": [
                4
            ],
            "scope": [
                191
            ],
            "scopes": [
                4
            ],
            "userWorkspaceId": [
                4
            ],
            "visibility": [
                4
            ],
            "workspaceMemberId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AppKeyValue": {
            "key": [
                4
            ],
            "scope": [
                53
            ],
            "value": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "AppKeyValueScope": {},
        "AppMessageAttachmentInput": {
            "fileId": [
                621
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AppMessageFolderInput": {
            "externalId": [
                4
            ],
            "isSynced": [
                1
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AppMessageInput": {
            "attachments": [
                54
            ],
            "externalId": [
                4
            ],
            "folderExternalIds": [
                4
            ],
            "isEdited": [
                1
            ],
            "participants": [
                57
            ],
            "receivedAt": [
                244
            ],
            "subject": [
                4
            ],
            "text": [
                4
            ],
            "threadExternalId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AppMessageParticipantInput": {
            "displayName": [
                4
            ],
            "handle": [
                4
            ],
            "personId": [
                621
            ],
            "role": [
                419
            ],
            "workspaceMemberId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "Application": {
            "agents": [
                7
            ],
            "applicationRegistration": [
                101
            ],
            "applicationRegistrationId": [
                621
            ],
            "applicationVariables": [
                104
            ],
            "autoUpgrade": [
                1
            ],
            "availablePackages": [
                376
            ],
            "canBeUninstalled": [
                1
            ],
            "commandMenuItems": [
                184
            ],
            "content": [
                70
            ],
            "createdAt": [
                244
            ],
            "defaultLogicFunctionRole": [
                527
            ],
            "defaultRoleId": [
                4
            ],
            "description": [
                4
            ],
            "frontComponents": [
                326
            ],
            "functionsBaseUrl": [
                4
            ],
            "grantRoleId": [
                621
            ],
            "grantedIframeMediaPermissions": [
                348
            ],
            "healthCheckLogicFunctionId": [
                621
            ],
            "id": [
                621
            ],
            "isUninstallBlockedByOtherWorkspaceInstallations": [
                1
            ],
            "logicFunctions": [
                389
            ],
            "logoFileId": [
                621
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "objects": [
                441
            ],
            "packageJsonChecksum": [
                4
            ],
            "packageJsonFileId": [
                621
            ],
            "pendingPermissions": [
                95
            ],
            "primaryPublicDomainId": [
                621
            ],
            "requestedIframeMediaPermissions": [
                348
            ],
            "requestedRoleId": [
                621
            ],
            "runHealthCheckOnUserPreferences": [
                1
            ],
            "settingsCustomTabFrontComponentId": [
                621
            ],
            "settingsMenuItems": [
                573
            ],
            "universalIdentifier": [
                4
            ],
            "version": [
                4
            ],
            "yarnLockChecksum": [
                4
            ],
            "yarnLockFileId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationAuthorization": {
            "applicationId": [
                621
            ],
            "applicationLogoUrl": [
                4
            ],
            "applicationName": [
                4
            ],
            "applicationUniversalIdentifier": [
                4
            ],
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "lastAuthorizedAt": [
                244
            ],
            "lastUsedAt": [
                244
            ],
            "marketplaceAppUniversalIdentifier": [
                4
            ],
            "scopes": [
                4
            ],
            "userId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationBillingPrice": {
            "amountCents": [
                2
            ],
            "billingPeriod": [
                62
            ],
            "currency": [
                61
            ],
            "label": [
                4
            ],
            "per": [
                64
            ],
            "type": [
                63
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationBillingPriceCurrency": {},
        "ApplicationBillingPricePeriod": {},
        "ApplicationBillingPriceType": {},
        "ApplicationBillingPriceUnit": {},
        "ApplicationCapabilityGrant": {
            "grantedCapabilities": [
                4
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationConnectedAccountDTO": {
            "applicationId": [
                621
            ],
            "archivedAt": [
                244
            ],
            "authFailedAt": [
                244
            ],
            "authFailedReason": [
                4
            ],
            "connectionParameters": [
                496
            ],
            "connectionProviderId": [
                621
            ],
            "createdAt": [
                244
            ],
            "handle": [
                4
            ],
            "handleAliases": [
                4
            ],
            "id": [
                621
            ],
            "isOwnedByCurrentUser": [
                1
            ],
            "lastCredentialsRefreshedAt": [
                244
            ],
            "lastSignedInAt": [
                244
            ],
            "name": [
                4
            ],
            "provider": [
                4
            ],
            "scope": [
                191
            ],
            "scopes": [
                4
            ],
            "updatedAt": [
                244
            ],
            "userWorkspaceId": [
                621
            ],
            "visibility": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationConnectedMemberCount": {
            "applicationId": [
                621
            ],
            "connectedMemberCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationConnectionProvider": {
            "applicationId": [
                4
            ],
            "displayName": [
                4
            ],
            "hasConnectionCheck": [
                1
            ],
            "id": [
                621
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "oauth": [
                69
            ],
            "scope": [
                196
            ],
            "type": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationConnectionProviderOAuthConfig": {
            "isClientCredentialsConfigured": [
                1
            ],
            "scopes": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationContent": {
            "agents": [
                71
            ],
            "commandMenuItems": [
                71
            ],
            "connectionProviders": [
                71
            ],
            "fields": [
                71
            ],
            "frontComponents": [
                71
            ],
            "indexes": [
                71
            ],
            "logicFunctions": [
                71
            ],
            "mcpServers": [
                71
            ],
            "navigationMenuItems": [
                71
            ],
            "objects": [
                71
            ],
            "pageLayoutTabs": [
                71
            ],
            "pageLayouts": [
                71
            ],
            "permissionFlags": [
                71
            ],
            "publicAssets": [
                71
            ],
            "roles": [
                71
            ],
            "skills": [
                71
            ],
            "translations": [
                71
            ],
            "viewFields": [
                71
            ],
            "views": [
                71
            ],
            "workflows": [
                71
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationContentItem": {
            "color": [
                4
            ],
            "count": [
                2
            ],
            "description": [
                4
            ],
            "fieldUniversalIdentifier": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                4
            ],
            "label": [
                4
            ],
            "objectUniversalIdentifier": [
                4
            ],
            "parentLabel": [
                4
            ],
            "parentUniversalIdentifier": [
                4
            ],
            "position": [
                9
            ],
            "tag": [
                4
            ],
            "timeoutSeconds": [
                2
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationExport": {
            "application": [
                73
            ],
            "coverage": [
                74
            ],
            "files": [
                76
            ],
            "manifest": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationExportApplication": {
            "displayName": [
                4
            ],
            "sourceType": [
                99
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationExportCoverageEntry": {
            "metadataName": [
                4
            ],
            "reason": [
                4
            ],
            "status": [
                75
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationExportCoverageStatus": {},
        "ApplicationExportFile": {
            "content": [
                4
            ],
            "encoding": [
                4
            ],
            "folder": [
                4
            ],
            "path": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationFile": {
            "fileFolder": [
                319
            ],
            "path": [
                4
            ],
            "sha256": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationFileCompletionError": {
            "fileId": [
                621
            ],
            "message": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationFileUploadError": {
            "fileFolder": [
                319
            ],
            "filePath": [
                4
            ],
            "message": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationFileUploadRequestInput": {
            "fileFolder": [
                319
            ],
            "filePath": [
                4
            ],
            "size": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationFileUploadTarget": {
            "contentType": [
                4
            ],
            "expiresAt": [
                244
            ],
            "fileFolder": [
                319
            ],
            "fileId": [
                621
            ],
            "filePath": [
                4
            ],
            "uploadUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationHealthCheckAction": {
            "label": [
                4
            ],
            "location": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationHealthCheckResult": {
            "action": [
                82
            ],
            "description": [
                4
            ],
            "status": [
                84
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationHealthStatus": {},
        "ApplicationMonitoring": {
            "activity": [
                86
            ],
            "bucketSizeInSeconds": [
                2
            ],
            "creditUsage": [
                87
            ],
            "creditsUsed": [
                9
            ],
            "failedRunCount": [
                2
            ],
            "functions": [
                88
            ],
            "issues": [
                89
            ],
            "lifecycle": [
                90
            ],
            "lifecycleFailureCount": [
                2
            ],
            "lookbackInHours": [
                2
            ],
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "rateLimitEventCount": [
                2
            ],
            "runCount": [
                2
            ],
            "subscriptions": [
                92
            ],
            "versions": [
                93
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringActivityBucket": {
            "bucketStart": [
                244
            ],
            "errorCount": [
                2
            ],
            "rateLimitedJobCount": [
                2
            ],
            "rateLimitedRequestCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringCreditBucket": {
            "bucketStart": [
                244
            ],
            "creditsUsed": [
                9
            ],
            "operationLabel": [
                4
            ],
            "operationType": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringFunction": {
            "failedRunCount": [
                2
            ],
            "logicFunctionName": [
                4
            ],
            "p95DurationMs": [
                9
            ],
            "runCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringIssue": {
            "affectedInstallCount": [
                2
            ],
            "errorCode": [
                4
            ],
            "eventCount": [
                2
            ],
            "lastSeenAt": [
                244
            ],
            "level": [
                4
            ],
            "logicFunctionName": [
                4
            ],
            "source": [
                4
            ],
            "versions": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringLifecycleBucket": {
            "bucketStart": [
                244
            ],
            "failedCount": [
                2
            ],
            "installCount": [
                2
            ],
            "uninstallCount": [
                2
            ],
            "upgradeCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringSubscriptionPrice": {
            "activeSubscriptionCount": [
                2
            ],
            "amountCents": [
                2
            ],
            "billedQuantity": [
                2
            ],
            "label": [
                4
            ],
            "monthlyRecurringRevenueCents": [
                2
            ],
            "per": [
                64
            ],
            "priceUniversalIdentifier": [
                4
            ],
            "trialingSubscriptionCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringSubscriptions": {
            "activeSubscriptionCount": [
                2
            ],
            "monthlyRecurringRevenueCents": [
                2
            ],
            "prices": [
                91
            ],
            "trialingSubscriptionCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationMonitoringVersion": {
            "activeInstallCount": [
                2
            ],
            "failedRunCount": [
                2
            ],
            "runCount": [
                2
            ],
            "version": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationPendingObjectRecordsPermissions": {
            "canCreateAllRecords": [
                1
            ],
            "canDestroyAllRecords": [
                1
            ],
            "canReadAllRecords": [
                1
            ],
            "canSoftDeleteAllRecords": [
                1
            ],
            "canUpdateAllRecords": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "objectUniversalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationPendingPermissions": {
            "canAccessAllAgentChatChannels": [
                1
            ],
            "canAccessAllInboxChannels": [
                1
            ],
            "canAccessAllTools": [
                1
            ],
            "canUpdateAllSettings": [
                1
            ],
            "permissionFlagUniversalIdentifiers": [
                4
            ],
            "recordsPermissions": [
                96
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationPendingRecordsPermissions": {
            "canCreateAllRecords": [
                1
            ],
            "canDestroyAllRecords": [
                1
            ],
            "canReadAllRecords": [
                1
            ],
            "canSoftDeleteAllRecords": [
                1
            ],
            "canUpdateAllRecords": [
                1
            ],
            "objects": [
                94
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationPreferences": {
            "applicationId": [
                621
            ],
            "connectionProviders": [
                68
            ],
            "settingsMenuItems": [
                573
            ],
            "variables": [
                729
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationRegistration": {
            "createdAt": [
                244
            ],
            "galleryImagesUrls": [
                4
            ],
            "id": [
                621
            ],
            "isConfigured": [
                1
            ],
            "isListed": [
                1
            ],
            "isPreInstalled": [
                1
            ],
            "latestAvailableVersion": [
                4
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "oAuthClientId": [
                4
            ],
            "oAuthRedirectUris": [
                4
            ],
            "oAuthScopes": [
                4
            ],
            "ownerWorkspaceId": [
                621
            ],
            "sourcePackage": [
                4
            ],
            "sourceType": [
                99
            ],
            "universalIdentifier": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationRegistrationSourceType": {},
        "ApplicationRegistrationStats": {
            "activeInstalls": [
                2
            ],
            "autoUpdateEnabled": [
                2
            ],
            "creditsUsedBreakdown": [
                241
            ],
            "mostInstalledVersion": [
                4
            ],
            "suspendedInstalls": [
                2
            ],
            "totalCreditsUsed": [
                9
            ],
            "versionDistribution": [
                739
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationRegistrationSummary": {
            "id": [
                621
            ],
            "latestAvailableVersion": [
                4
            ],
            "logoUrl": [
                4
            ],
            "sourceType": [
                99
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationRegistrationVariable": {
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "id": [
                621
            ],
            "isDeprecated": [
                1
            ],
            "isFilled": [
                1
            ],
            "isRequired": [
                1
            ],
            "isSecret": [
                1
            ],
            "key": [
                4
            ],
            "options": [
                376
            ],
            "type": [
                4
            ],
            "updatedAt": [
                244
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationTokenPair": {
            "applicationAccessToken": [
                110
            ],
            "applicationRefreshToken": [
                110
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationVariable": {
            "description": [
                4
            ],
            "id": [
                621
            ],
            "isDeprecated": [
                1
            ],
            "isRequired": [
                1
            ],
            "isSecret": [
                1
            ],
            "key": [
                4
            ],
            "label": [
                4
            ],
            "options": [
                376
            ],
            "scope": [
                105
            ],
            "type": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ApplicationVariableScope": {},
        "ApprovedAccessDomain": {
            "createdAt": [
                244
            ],
            "domain": [
                4
            ],
            "id": [
                621
            ],
            "isValidated": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ArchiveInboxThreadInput": {
            "threadId": [
                621
            ],
            "workspaceMemberIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "AuthBypassProviders": {
            "google": [
                1
            ],
            "microsoft": [
                1
            ],
            "password": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "AuthProviders": {
            "google": [
                1
            ],
            "magicLink": [
                1
            ],
            "microsoft": [
                1
            ],
            "password": [
                1
            ],
            "sso": [
                548
            ],
            "__typename": [
                4
            ]
        },
        "AuthToken": {
            "expiresAt": [
                244
            ],
            "token": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AuthTokenPair": {
            "accessOrWorkspaceAgnosticToken": [
                110
            ],
            "refreshToken": [
                110
            ],
            "__typename": [
                4
            ]
        },
        "AuthTokens": {
            "tokens": [
                111
            ],
            "__typename": [
                4
            ]
        },
        "AuthorizeApp": {
            "redirectUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AutocompleteResult": {
            "placeId": [
                4
            ],
            "text": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "AvailableWorkspace": {
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "inviteHash": [
                4
            ],
            "loginToken": [
                4
            ],
            "logo": [
                4
            ],
            "personalInviteToken": [
                4
            ],
            "sso": [
                547
            ],
            "workspaceUrls": [
                791
            ],
            "__typename": [
                4
            ]
        },
        "AvailableWorkspaces": {
            "availableWorkspacesForSignIn": [
                115
            ],
            "availableWorkspacesForSignUp": [
                115
            ],
            "__typename": [
                4
            ]
        },
        "AvailableWorkspacesAndAccessTokens": {
            "availableWorkspaces": [
                116
            ],
            "tokens": [
                111
            ],
            "__typename": [
                4
            ]
        },
        "AxisNameDisplay": {},
        "BarChartConfiguration": {
            "aggregateFieldMetadataId": [
                621
            ],
            "aggregateOperation": [
                32
            ],
            "axisNameDisplay": [
                118
            ],
            "color": [
                4
            ],
            "configurationType": [
                766
            ],
            "description": [
                4
            ],
            "displayDataLabel": [
                1
            ],
            "displayLegend": [
                1
            ],
            "filter": [
                376
            ],
            "firstDayOfTheWeek": [
                2
            ],
            "groupMode": [
                122
            ],
            "isCumulative": [
                1
            ],
            "layout": [
                123
            ],
            "numberFormat": [
                171
            ],
            "omitNullValues": [
                1
            ],
            "primaryAxisDateGranularity": [
                455
            ],
            "primaryAxisGroupByFieldMetadataId": [
                621
            ],
            "primaryAxisGroupBySubFieldName": [
                4
            ],
            "primaryAxisManualSortOrder": [
                4
            ],
            "primaryAxisOrderBy": [
                344
            ],
            "rangeMax": [
                9
            ],
            "rangeMin": [
                9
            ],
            "secondaryAxisGroupByDateGranularity": [
                455
            ],
            "secondaryAxisGroupByFieldMetadataId": [
                621
            ],
            "secondaryAxisGroupBySubFieldName": [
                4
            ],
            "secondaryAxisManualSortOrder": [
                4
            ],
            "secondaryAxisOrderBy": [
                344
            ],
            "splitMultiValueFields": [
                1
            ],
            "timezone": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BarChartData": {
            "data": [
                376
            ],
            "formattedToRawLookup": [
                376
            ],
            "groupMode": [
                122
            ],
            "hasTooManyGroups": [
                1
            ],
            "indexBy": [
                4
            ],
            "keys": [
                4
            ],
            "layout": [
                123
            ],
            "series": [
                124
            ],
            "showDataLabels": [
                1
            ],
            "showLegend": [
                1
            ],
            "xAxisLabel": [
                4
            ],
            "yAxisLabel": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BarChartDataInput": {
            "configuration": [
                376
            ],
            "objectMetadataId": [
                621
            ],
            "pageFilterValues": [
                461
            ],
            "widgetId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "BarChartGroupMode": {},
        "BarChartLayout": {},
        "BarChartSeries": {
            "key": [
                4
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BigInt": {},
        "Billing": {
            "billingUrl": [
                4
            ],
            "isBillingEnabled": [
                1
            ],
            "stripePublishableKey": [
                4
            ],
            "trialPeriods": [
                150
            ],
            "__typename": [
                4
            ]
        },
        "BillingApplicationConnectedAccountOwner": {
            "billingSubscriptionItemId": [
                621
            ],
            "connectedAccountCount": [
                2
            ],
            "userWorkspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "BillingCreditOneTimeTopUp": {
            "hostedInvoiceUrl": [
                4
            ],
            "status": [
                129
            ],
            "__typename": [
                4
            ]
        },
        "BillingCreditOneTimeTopUpStatus": {},
        "BillingCustomer": {
            "hasPaymentMethod": [
                1
            ],
            "id": [
                621
            ],
            "stripeCustomerEmail": [
                4
            ],
            "userCreditsFallback": [
                730
            ],
            "__typename": [
                4
            ]
        },
        "BillingEndTrialPeriod": {
            "billingPortalUrl": [
                4
            ],
            "billingSubscriptions": [
                145
            ],
            "currentBillingSubscription": [
                145
            ],
            "hasPaymentMethod": [
                1
            ],
            "status": [
                591
            ],
            "__typename": [
                4
            ]
        },
        "BillingEntitlement": {
            "key": [
                133
            ],
            "value": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "BillingEntitlementKey": {},
        "BillingLicensedProduct": {
            "description": [
                4
            ],
            "images": [
                4
            ],
            "metadata": [
                142
            ],
            "name": [
                4
            ],
            "prices": [
                139
            ],
            "__typename": [
                4
            ]
        },
        "BillingPartnerCode": {
            "isEditable": [
                1
            ],
            "partnerCode": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BillingPaymentIntent": {
            "clientSecret": [
                4
            ],
            "paymentIntentType": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BillingPlan": {
            "baseProducts": [
                134
            ],
            "downgradePlanKeys": [
                138
            ],
            "isCheckoutDefault": [
                1
            ],
            "isSellable": [
                1
            ],
            "planKey": [
                138
            ],
            "resourceCreditProducts": [
                134
            ],
            "upgradePlanKeys": [
                138
            ],
            "__typename": [
                4
            ]
        },
        "BillingPlanKey": {},
        "BillingPriceLicensed": {
            "creditAmount": [
                9
            ],
            "isSellable": [
                1
            ],
            "recurringInterval": [
                590
            ],
            "stripePriceId": [
                4
            ],
            "unitAmount": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "BillingProduct": {
            "description": [
                4
            ],
            "images": [
                4
            ],
            "metadata": [
                142
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BillingProductKey": {},
        "BillingProductMetadata": {
            "isLegacy": [
                4
            ],
            "planKey": [
                138
            ],
            "productKey": [
                141
            ],
            "__typename": [
                4
            ]
        },
        "BillingResourceCreditUsage": {
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "productKey": [
                141
            ],
            "unitPriceCents": [
                9
            ],
            "userCreditsUsed": [
                9
            ],
            "workspaceCreditsExtraGranted": [
                9
            ],
            "workspaceCreditsGranted": [
                9
            ],
            "workspaceCreditsGrantedForSeats": [
                9
            ],
            "workspaceCreditsSeats": [
                2
            ],
            "workspaceCreditsTotalGranted": [
                9
            ],
            "workspaceCreditsUsed": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "BillingSession": {
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "BillingSubscription": {
            "billingSubscriptionItems": [
                147
            ],
            "cancelAt": [
                244
            ],
            "cancelAtPeriodEnd": [
                1
            ],
            "collectionMethod": [
                146
            ],
            "currency": [
                4
            ],
            "currentPeriodEnd": [
                244
            ],
            "hasUserCredits": [
                1
            ],
            "id": [
                621
            ],
            "interval": [
                590
            ],
            "metadata": [
                376
            ],
            "phases": [
                148
            ],
            "status": [
                591
            ],
            "__typename": [
                4
            ]
        },
        "BillingSubscriptionCollectionMethod": {},
        "BillingSubscriptionItem": {
            "applicationLogoUrl": [
                4
            ],
            "applicationName": [
                4
            ],
            "applicationPricePer": [
                64
            ],
            "billingProduct": [
                140
            ],
            "creditAmount": [
                9
            ],
            "hasReachedCurrentPeriodCap": [
                1
            ],
            "id": [
                621
            ],
            "quantity": [
                9
            ],
            "stripePriceId": [
                4
            ],
            "unitAmount": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "BillingSubscriptionSchedulePhase": {
            "end_date": [
                9
            ],
            "items": [
                149
            ],
            "start_date": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "BillingSubscriptionSchedulePhaseItem": {
            "price": [
                4
            ],
            "quantity": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "BillingTrialPeriod": {
            "duration": [
                9
            ],
            "isCreditCardRequired": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "BillingUpdate": {
            "billingSubscriptions": [
                145
            ],
            "currentBillingSubscription": [
                145
            ],
            "__typename": [
                4
            ]
        },
        "BooleanFieldComparison": {
            "is": [
                1
            ],
            "isNot": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "CalendarChannel": {
            "connectedAccount": [
                190
            ],
            "connectedAccountId": [
                621
            ],
            "contactAutoCreationPolicy": [
                154
            ],
            "createdAt": [
                244
            ],
            "excludePrivateEvents": [
                1
            ],
            "handle": [
                4
            ],
            "id": [
                621
            ],
            "isContactAutoCreationEnabled": [
                1
            ],
            "isSyncEnabled": [
                1
            ],
            "syncStage": [
                155
            ],
            "syncStageStartedAt": [
                244
            ],
            "syncStatus": [
                156
            ],
            "syncedAt": [
                244
            ],
            "throttleFailureCount": [
                9
            ],
            "updatedAt": [
                244
            ],
            "visibility": [
                157
            ],
            "__typename": [
                4
            ]
        },
        "CalendarChannelContactAutoCreationPolicy": {},
        "CalendarChannelSyncStage": {},
        "CalendarChannelSyncStatus": {},
        "CalendarChannelVisibility": {},
        "CalendarConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "CalendarEventRecurrenceFrequency": {},
        "CalendarEventRecurrenceInput": {
            "daysOfWeek": [
                161
            ],
            "endDate": [
                4
            ],
            "endOccurrenceCount": [
                2
            ],
            "frequency": [
                159
            ],
            "interval": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "CalendarEventRecurrenceWeekday": {},
        "CallRecordingSummaryConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "CallRecordingTranscriptConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "CampaignAudiencePreviewDTO": {
            "duplicateEmails": [
                2
            ],
            "globallyUnsubscribed": [
                2
            ],
            "hardSuppressed": [
                2
            ],
            "sendable": [
                2
            ],
            "topicUnsubscribed": [
                2
            ],
            "totalMembers": [
                2
            ],
            "trackingRefused": [
                2
            ],
            "withoutEmail": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "CancelMessageCampaignInput": {
            "campaignId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CancelMessageCampaignOutputDTO": {
            "campaignId": [
                4
            ],
            "canceledMessageCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "Captcha": {
            "provider": [
                168
            ],
            "siteKey": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CaptchaDriverType": {},
        "ChannelSyncSuccess": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ChannelVisibilityBypassingRoles": {
            "isAdminRoleIncluded": [
                1
            ],
            "otherRoleCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ChartNumberFormat": {},
        "ChatConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "ChatStreamCatchupChunks": {
            "chunks": [
                376
            ],
            "error": [
                174
            ],
            "maxSeq": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ChatStreamError": {
            "code": [
                4
            ],
            "message": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ChatThreadsConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "CheckUserExist": {
            "availableWorkspacesCount": [
                9
            ],
            "exists": [
                1
            ],
            "isEmailVerified": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ClaimableApplicationRegistration": {
            "author": [
                4
            ],
            "description": [
                4
            ],
            "id": [
                4
            ],
            "isOwned": [
                1
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "sourcePackage": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ClientAiEvaluationModelConfig": {
            "dataResidency": [
                4
            ],
            "description": [
                4
            ],
            "inputCostPerMillionTokens": [
                9
            ],
            "isAvailable": [
                1
            ],
            "isDeprecated": [
                1
            ],
            "label": [
                4
            ],
            "maxCriteriaPerQuestion": [
                9
            ],
            "maxScoreLevels": [
                9
            ],
            "medianLatencyMs": [
                9
            ],
            "modelId": [
                4
            ],
            "outputCostPerMillionTokens": [
                9
            ],
            "providerLabel": [
                4
            ],
            "supportedQuestionTypes": [
                4
            ],
            "zeroDataRetention": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ClientAiModelConfig": {
            "contextWindowTokens": [
                9
            ],
            "costPerTask": [
                9
            ],
            "dataResidency": [
                4
            ],
            "effort": [
                4
            ],
            "efforts": [
                4
            ],
            "inputCostPerMillionTokens": [
                9
            ],
            "intelligenceIndex": [
                9
            ],
            "isBenchmarkInherited": [
                1
            ],
            "isDeprecated": [
                1
            ],
            "label": [
                4
            ],
            "maxOutputTokens": [
                9
            ],
            "modelFamily": [
                435
            ],
            "modelFamilyLabel": [
                4
            ],
            "modelId": [
                4
            ],
            "nativeCapabilities": [
                437
            ],
            "outputCostPerMillionTokens": [
                9
            ],
            "outputTokensPerSecond": [
                9
            ],
            "providerLabel": [
                4
            ],
            "providerName": [
                4
            ],
            "sdkPackage": [
                4
            ],
            "zeroDataRetention": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ClientAiModelTierConfig": {
            "isZeroDataRetentionRequired": [
                1
            ],
            "modelId": [
                4
            ],
            "requiredDataResidencyRegion": [
                4
            ],
            "tier": [
                40
            ],
            "__typename": [
                4
            ]
        },
        "ClientConfig": {
            "aiEvaluationModels": [
                178
            ],
            "aiModelTiers": [
                180
            ],
            "aiModels": [
                179
            ],
            "allowRequestsToTwentyIcons": [
                1
            ],
            "analyticsEnabled": [
                1
            ],
            "api": [
                47
            ],
            "appVersion": [
                4
            ],
            "authProviders": [
                109
            ],
            "billing": [
                126
            ],
            "calendarBookingPageId": [
                4
            ],
            "canManageFeatureFlags": [
                1
            ],
            "captcha": [
                167
            ],
            "defaultSubdomain": [
                4
            ],
            "enterpriseInstanceType": [
                4
            ],
            "frontDomain": [
                4
            ],
            "isAttachmentPreviewEnabled": [
                1
            ],
            "isClickHouseConfigured": [
                1
            ],
            "isCloudflareIntegrationEnabled": [
                1
            ],
            "isCompanyEnrichmentEnabled": [
                1
            ],
            "isConfigVariablesInDbEnabled": [
                1
            ],
            "isCookieSessionEnabled": [
                1
            ],
            "isEmailVerificationRequired": [
                1
            ],
            "isEmailingDomainInDemoMode": [
                1
            ],
            "isGoogleCalendarEnabled": [
                1
            ],
            "isGoogleMessagingEnabled": [
                1
            ],
            "isImapSmtpCaldavEnabled": [
                1
            ],
            "isMicrosoftCalendarEnabled": [
                1
            ],
            "isMicrosoftMessagingEnabled": [
                1
            ],
            "isMultiWorkspaceEnabled": [
                1
            ],
            "isOnboardingAiChatEnabled": [
                1
            ],
            "isWorkspaceSchemaDDLLocked": [
                1
            ],
            "maintenance": [
                182
            ],
            "publicFeatureFlags": [
                494
            ],
            "publicFunctionDomain": [
                4
            ],
            "sentry": [
                568
            ],
            "serverUrl": [
                4
            ],
            "signInPrefilled": [
                1
            ],
            "support": [
                592
            ],
            "webPushVapidPublicKey": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ClientConfigMaintenanceMode": {
            "endAt": [
                244
            ],
            "link": [
                4
            ],
            "startAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "CollectionHash": {
            "collectionName": [
                44
            ],
            "hash": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CommandMenuItem": {
            "applicationId": [
                621
            ],
            "availabilityCoreObjectName": [
                4
            ],
            "availabilityNativePageKey": [
                4
            ],
            "availabilityObjectMetadataId": [
                621
            ],
            "availabilityType": [
                185
            ],
            "conditionalAvailability": [
                376
            ],
            "conditionalAvailabilityExpression": [
                4
            ],
            "conditionalPinned": [
                376
            ],
            "conditionalPinnedExpression": [
                4
            ],
            "coreWorkflowVersionId": [
                621
            ],
            "createdAt": [
                244
            ],
            "engineComponentKey": [
                281
            ],
            "frontComponent": [
                326
            ],
            "frontComponentId": [
                621
            ],
            "hotKeys": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isPinned": [
                1
            ],
            "label": [
                4
            ],
            "navigationTargetObjectMetadataId": [
                621
            ],
            "pageLayoutId": [
                621
            ],
            "payload": [
                186
            ],
            "position": [
                9
            ],
            "shortLabel": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "workflowVersionId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CommandMenuItemAvailabilityType": {},
        "CommandMenuItemPayload": {
            "on_ObjectMetadataCommandMenuItemPayload": [
                447
            ],
            "on_PathCommandMenuItemPayload": [
                479
            ],
            "__typename": [
                4
            ]
        },
        "CompiledEmailDocumentHtml": {
            "html": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CompleteApplicationFileUploadsResult": {
            "errors": [
                78
            ],
            "files": [
                317
            ],
            "__typename": [
                4
            ]
        },
        "ConnectApplicationWithApiKeyInput": {
            "apiKey": [
                4
            ],
            "applicationId": [
                621
            ],
            "providerName": [
                4
            ],
            "reconnectingConnectedAccountId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ConnectedAccountPublicDTO": {
            "applicationId": [
                621
            ],
            "archivedAt": [
                244
            ],
            "authFailedAt": [
                244
            ],
            "authFailedReason": [
                4
            ],
            "connectionParameters": [
                496
            ],
            "connectionProviderId": [
                621
            ],
            "createdAt": [
                244
            ],
            "handle": [
                4
            ],
            "handleAliases": [
                4
            ],
            "id": [
                621
            ],
            "lastCredentialsRefreshedAt": [
                244
            ],
            "lastSignedInAt": [
                244
            ],
            "name": [
                4
            ],
            "provider": [
                4
            ],
            "scope": [
                191
            ],
            "scopes": [
                4
            ],
            "updatedAt": [
                244
            ],
            "userWorkspaceId": [
                621
            ],
            "visibility": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ConnectedAccountScope": {},
        "ConnectedImapSmtpCaldavAccount": {
            "connectionParameters": [
                351
            ],
            "handle": [
                4
            ],
            "id": [
                621
            ],
            "provider": [
                4
            ],
            "userWorkspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ConnectionCheckResult": {
            "connectedAccountId": [
                621
            ],
            "result": [
                83
            ],
            "__typename": [
                4
            ]
        },
        "ConnectionCursor": {},
        "ConnectionParametersInput": {
            "connectionSecurity": [
                272
            ],
            "host": [
                4
            ],
            "password": [
                4
            ],
            "port": [
                9
            ],
            "username": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ConnectionProviderScope": {},
        "CreateAgentChatChannelInput": {
            "color": [
                4
            ],
            "icon": [
                4
            ],
            "name": [
                4
            ],
            "roleIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateAgentInput": {
            "avatarColor": [
                4
            ],
            "avatarFace": [
                4
            ],
            "avatarShape": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "isPrivate": [
                1
            ],
            "label": [
                4
            ],
            "modelConfiguration": [
                376
            ],
            "modelId": [
                4
            ],
            "name": [
                4
            ],
            "prompt": [
                4
            ],
            "responseFormat": [
                376
            ],
            "roleId": [
                621
            ],
            "triggers": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "CreateApiKeyInput": {
            "expiresAt": [
                4
            ],
            "name": [
                4
            ],
            "revokedAt": [
                4
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateAppMessageChannelInput": {
            "connectedAccountId": [
                621
            ],
            "displayName": [
                4
            ],
            "handle": [
                4
            ],
            "messagingProviderUniversalIdentifier": [
                621
            ],
            "participantHandleFieldUniversalIdentifier": [
                621
            ],
            "visibility": [
                415
            ],
            "__typename": [
                4
            ]
        },
        "CreateApplicationFileUploadsResult": {
            "errors": [
                79
            ],
            "targets": [
                81
            ],
            "__typename": [
                4
            ]
        },
        "CreateApplicationRegistration": {
            "applicationRegistration": [
                98
            ],
            "clientSecret": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateApplicationRegistrationInput": {
            "name": [
                4
            ],
            "oAuthRedirectUris": [
                4
            ],
            "oAuthScopes": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateApprovedAccessDomainInput": {
            "domain": [
                4
            ],
            "email": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateCalendarEventInput": {
            "addConferencing": [
                1
            ],
            "attendees": [
                4
            ],
            "connectedAccountId": [
                4
            ],
            "description": [
                4
            ],
            "endsAt": [
                4
            ],
            "isFullDay": [
                1
            ],
            "location": [
                4
            ],
            "recurrence": [
                160
            ],
            "sendInvitations": [
                1
            ],
            "startsAt": [
                4
            ],
            "timeZone": [
                4
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateCalendarEventOutput": {
            "calendarEventId": [
                4
            ],
            "conferenceLink": [
                4
            ],
            "error": [
                4
            ],
            "iCalUid": [
                4
            ],
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "CreateCommandMenuItemInput": {
            "availabilityCoreObjectName": [
                4
            ],
            "availabilityNativePageKey": [
                4
            ],
            "availabilityObjectMetadataId": [
                621
            ],
            "availabilityType": [
                185
            ],
            "conditionalAvailabilityExpression": [
                4
            ],
            "conditionalPinnedExpression": [
                4
            ],
            "coreWorkflowVersionId": [
                621
            ],
            "engineComponentKey": [
                281
            ],
            "frontComponentId": [
                621
            ],
            "hotKeys": [
                4
            ],
            "icon": [
                4
            ],
            "isPinned": [
                1
            ],
            "label": [
                4
            ],
            "navigationTargetObjectMetadataId": [
                621
            ],
            "pageLayoutId": [
                621
            ],
            "payload": [
                376
            ],
            "position": [
                9
            ],
            "shortLabel": [
                4
            ],
            "workflowVersionId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateEmailGroupChannelInput": {
            "displayName": [
                4
            ],
            "handle": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateEmailGroupChannelOutput": {
            "forwardingAddress": [
                4
            ],
            "messageChannel": [
                409
            ],
            "__typename": [
                4
            ]
        },
        "CreateEmailingDomainInput": {
            "domain": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateFieldInput": {
            "defaultValue": [
                376
            ],
            "description": [
                4
            ],
            "formula": [
                376
            ],
            "icon": [
                4
            ],
            "isActive": [
                1
            ],
            "isAuditLogged": [
                1
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isNullable": [
                1
            ],
            "isRemoteCreation": [
                1
            ],
            "isSearchable": [
                1
            ],
            "isSystem": [
                1
            ],
            "isUIEditable": [
                1
            ],
            "isUIReadOnly": [
                1
            ],
            "isUnique": [
                1
            ],
            "label": [
                4
            ],
            "morphRelationsCreationPayload": [
                376
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "options": [
                376
            ],
            "relationCreationPayload": [
                376
            ],
            "settings": [
                376
            ],
            "type": [
                312
            ],
            "__typename": [
                4
            ]
        },
        "CreateFrontComponentInput": {
            "builtComponentChecksum": [
                4
            ],
            "builtComponentPath": [
                4
            ],
            "componentName": [
                4
            ],
            "description": [
                4
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "sourceComponentPath": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateIndexFieldInput": {
            "fieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateIndexInput": {
            "fields": [
                213
            ],
            "indexType": [
                369
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateLogicFunctionFromSourceInput": {
            "cronTriggerSettings": [
                376
            ],
            "databaseEventTriggerSettings": [
                376
            ],
            "description": [
                4
            ],
            "httpRouteTriggerSettings": [
                376
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "serverRouteTriggerSettings": [
                376
            ],
            "source": [
                376
            ],
            "timeoutSeconds": [
                9
            ],
            "toolTriggerSettings": [
                376
            ],
            "universalIdentifier": [
                621
            ],
            "workflowActionTriggerSettings": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "CreateMcpServerInput": {
            "connectionProviderId": [
                621
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "signInScope": [
                196
            ],
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateMessageSuppressionInput": {
            "emailAddress": [
                4
            ],
            "unsubscribeTopicId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateNavigationMenuItemInput": {
            "agentChatChannelId": [
                621
            ],
            "agentId": [
                621
            ],
            "builtInSectionKey": [
                4
            ],
            "color": [
                4
            ],
            "conditionalAvailability": [
                376
            ],
            "folderId": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "inboxChannelId": [
                621
            ],
            "link": [
                4
            ],
            "name": [
                4
            ],
            "nativePageKey": [
                4
            ],
            "pageLayoutId": [
                621
            ],
            "parentId": [
                621
            ],
            "position": [
                9
            ],
            "targetObjectMetadataId": [
                621
            ],
            "targetRecordId": [
                621
            ],
            "type": [
                439
            ],
            "userWorkspaceId": [
                621
            ],
            "viewId": [
                621
            ],
            "visibleItemLimit": [
                2
            ],
            "workflowId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateObjectInput": {
            "color": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isRemote": [
                1
            ],
            "labelPlural": [
                4
            ],
            "labelSingular": [
                4
            ],
            "namePlural": [
                4
            ],
            "nameSingular": [
                4
            ],
            "primaryKeyColumnType": [
                4
            ],
            "primaryKeyFieldMetadataSettings": [
                376
            ],
            "shortcut": [
                4
            ],
            "skipNameField": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "CreateOneFieldMetadataInput": {
            "field": [
                211
            ],
            "__typename": [
                4
            ]
        },
        "CreateOneIndexInput": {
            "index": [
                214
            ],
            "__typename": [
                4
            ]
        },
        "CreateOneObjectInput": {
            "object": [
                219
            ],
            "__typename": [
                4
            ]
        },
        "CreatePageLayoutInput": {
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "type": [
                471
            ],
            "__typename": [
                4
            ]
        },
        "CreatePageLayoutTabInput": {
            "conditionalAvailability": [
                376
            ],
            "layoutMode": [
                470
            ],
            "pageLayoutId": [
                621
            ],
            "position": [
                9
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreatePageLayoutWidgetInput": {
            "conditionalAvailability": [
                376
            ],
            "configuration": [
                376
            ],
            "objectMetadataId": [
                621
            ],
            "pageLayoutTabId": [
                621
            ],
            "position": [
                376
            ],
            "title": [
                4
            ],
            "type": [
                767
            ],
            "__typename": [
                4
            ]
        },
        "CreateRecordExportInput": {
            "fieldMetadataIds": [
                621
            ],
            "filter": [
                376
            ],
            "objectMetadataId": [
                621
            ],
            "orderBy": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "CreateRelatedRecordPathInput": {
            "firstFieldMetadataId": [
                621
            ],
            "isInherent": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "secondFieldMetadataId": [
                621
            ],
            "thirdFieldMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateRoleInput": {
            "canAccessAllAgentChatChannels": [
                1
            ],
            "canAccessAllInboxChannels": [
                1
            ],
            "canAccessAllTools": [
                1
            ],
            "canBeAssignedToAgents": [
                1
            ],
            "canBeAssignedToApiKeys": [
                1
            ],
            "canBeAssignedToUsers": [
                1
            ],
            "canDestroyAllObjectRecords": [
                1
            ],
            "canReadAllObjectRecords": [
                1
            ],
            "canSoftDeleteAllObjectRecords": [
                1
            ],
            "canUpdateAllObjectRecords": [
                1
            ],
            "canUpdateAllSettings": [
                1
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                4
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateSkillInput": {
            "content": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreateUnsubscribeTopicInput": {
            "description": [
                4
            ],
            "name": [
                4
            ],
            "visibility": [
                625
            ],
            "__typename": [
                4
            ]
        },
        "CreateUsageLimitInput": {
            "burstValue": [
                125
            ],
            "limitKind": [
                4
            ],
            "limitValue": [
                125
            ],
            "operationType": [
                717
            ],
            "periodCount": [
                2
            ],
            "periodUnit": [
                4
            ],
            "resourceType": [
                724
            ],
            "spenderId": [
                4
            ],
            "spenderType": [
                4
            ],
            "unit": [
                726
            ],
            "__typename": [
                4
            ]
        },
        "CreateValidationRuleInput": {
            "description": [
                4
            ],
            "errorFieldMetadataId": [
                621
            ],
            "expression": [
                4
            ],
            "icon": [
                4
            ],
            "isActive": [
                1
            ],
            "message": [
                4
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewFieldGroupInput": {
            "id": [
                621
            ],
            "isCollapsedByDefault": [
                1
            ],
            "isVisible": [
                1
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewFieldInput": {
            "aggregateOperation": [
                32
            ],
            "conditionalAvailability": [
                376
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "isCanonical": [
                1
            ],
            "isVisible": [
                1
            ],
            "label": [
                4
            ],
            "position": [
                9
            ],
            "relationScope": [
                750
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "size": [
                9
            ],
            "viewFieldGroupId": [
                621
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewFilterGroupInput": {
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentViewFilterGroupId": [
                621
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewFilterInput": {
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                756
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "viewFilterGroupId": [
                621
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewGroupInput": {
            "fieldValue": [
                4
            ],
            "id": [
                621
            ],
            "isVisible": [
                1
            ],
            "position": [
                9
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewInput": {
            "anyFieldFilterValue": [
                4
            ],
            "calendarEndFieldMetadataId": [
                621
            ],
            "calendarFieldMetadataId": [
                621
            ],
            "calendarLayout": [
                741
            ],
            "groupLoadLimit": [
                2
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isCompact": [
                1
            ],
            "isPrivate": [
                1
            ],
            "kanbanAggregateOperation": [
                32
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                621
            ],
            "kanbanColumnWidth": [
                2
            ],
            "key": [
                758
            ],
            "listPinnedFieldMetadataId": [
                621
            ],
            "mainGroupByFieldMetadataId": [
                621
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "openRecordIn": [
                759
            ],
            "position": [
                9
            ],
            "presetFilter": [
                760
            ],
            "shouldDisplayGroupsAsTabs": [
                1
            ],
            "shouldHideEmptyGroups": [
                1
            ],
            "type": [
                763
            ],
            "__typename": [
                4
            ]
        },
        "CreateViewSortInput": {
            "direction": [
                762
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "CreateWebhookInput": {
            "description": [
                4
            ],
            "id": [
                621
            ],
            "operations": [
                4
            ],
            "roleId": [
                621
            ],
            "secret": [
                4
            ],
            "targetUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "CreditUsedItem": {
            "creditsUsed": [
                9
            ],
            "icon": [
                4
            ],
            "label": [
                4
            ],
            "operation": [
                717
            ],
            "resource": [
                724
            ],
            "__typename": [
                4
            ]
        },
        "CursorPaging": {
            "after": [
                194
            ],
            "before": [
                194
            ],
            "first": [
                2
            ],
            "last": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "DatabaseEventAction": {},
        "DateTime": {},
        "DeleteApprovedAccessDomainInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteOneFieldInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteOneIndexInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteOneObjectInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteRecordScopingRuleInput": {
            "objectMetadataId": [
                621
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteSso": {
            "identityProviderId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteSsoInput": {
            "identityProviderId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteTwoFactorAuthenticationMethod": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "DeleteViewFieldGroupInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteViewFieldInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteViewFilterInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteViewGroupInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeleteViewSortInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DeletedWorkspaceMember": {
            "avatarUrl": [
                4
            ],
            "id": [
                621
            ],
            "name": [
                329
            ],
            "userEmail": [
                4
            ],
            "userWorkspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DestroyViewFieldGroupInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DestroyViewFieldInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DestroyViewFilterInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DestroyViewGroupInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DestroyViewSortInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "DevelopmentApplication": {
            "id": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "DomainRecord": {
            "key": [
                4
            ],
            "status": [
                4
            ],
            "type": [
                4
            ],
            "validationType": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "DomainValidRecords": {
            "domain": [
                4
            ],
            "id": [
                621
            ],
            "isCustomDomainEnabled": [
                1
            ],
            "records": [
                265
            ],
            "__typename": [
                4
            ]
        },
        "DuplicatedDashboard": {
            "createdAt": [
                4
            ],
            "id": [
                621
            ],
            "pageLayoutId": [
                621
            ],
            "position": [
                9
            ],
            "title": [
                4
            ],
            "updatedAt": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "DuplicatedMessageList": {
            "createdAt": [
                4
            ],
            "description": [
                4
            ],
            "id": [
                621
            ],
            "memberCount": [
                9
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "updatedAt": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EditSso": {
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "status": [
                549
            ],
            "type": [
                346
            ],
            "__typename": [
                4
            ]
        },
        "EditSsoInput": {
            "id": [
                621
            ],
            "status": [
                549
            ],
            "__typename": [
                4
            ]
        },
        "EmailAccountConnectionParameters": {
            "CALDAV": [
                195
            ],
            "IMAP": [
                195
            ],
            "SMTP": [
                195
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EmailConnectionSecurity": {},
        "EmailPasswordResetLink": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "EmailThreadConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "EmailingDomain": {
            "createdAt": [
                244
            ],
            "domain": [
                4
            ],
            "id": [
                621
            ],
            "status": [
                276
            ],
            "tenantStatus": [
                277
            ],
            "unsubscribeHostnameStatus": [
                623
            ],
            "updatedAt": [
                244
            ],
            "verificationRecords": [
                736
            ],
            "verifiedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "EmailingDomainStatus": {},
        "EmailingDomainTenantStatus": {},
        "EmailsConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "EmitAppEventInput": {
            "event": [
                4
            ],
            "eventUniversalIdentifier": [
                4
            ],
            "id": [
                4
            ],
            "properties": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "EmitAppEventOutput": {
            "id": [
                4
            ],
            "occurredAt": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EngineComponentKey": {},
        "EnqueueJobInput": {
            "delayMs": [
                2
            ],
            "jobId": [
                4
            ],
            "logicFunctionUniversalIdentifier": [
                4
            ],
            "payload": [
                376
            ],
            "retryLimit": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "EnqueueJobItemInput": {
            "jobId": [
                4
            ],
            "payload": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "EnqueueJobResult": {
            "enqueued": [
                1
            ],
            "jobId": [
                4
            ],
            "logicFunctionUniversalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EnqueueJobsInput": {
            "delayMs": [
                2
            ],
            "jobs": [
                283
            ],
            "limiter": [
                286
            ],
            "logicFunctionUniversalIdentifier": [
                4
            ],
            "payloads": [
                376
            ],
            "retryLimit": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "EnqueueJobsLimiterInput": {
            "durationMs": [
                2
            ],
            "max": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "EnqueueJobsResult": {
            "availableBytes": [
                9
            ],
            "enqueued": [
                1
            ],
            "enqueuedJobsCount": [
                2
            ],
            "jobIds": [
                4
            ],
            "jobs": [
                288
            ],
            "logicFunctionUniversalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EnqueuedJob": {
            "jobId": [
                4
            ],
            "scheduledAt": [
                9
            ],
            "sizeBytes": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "EnterpriseLicenseInfoDTO": {
            "expiresAt": [
                244
            ],
            "isValid": [
                1
            ],
            "licensee": [
                4
            ],
            "subscriptionId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EnterpriseSubscriptionStatusDTO": {
            "cancelAt": [
                244
            ],
            "currentPeriodEnd": [
                244
            ],
            "expiresAt": [
                244
            ],
            "isCancellationScheduled": [
                1
            ],
            "licensee": [
                4
            ],
            "status": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EventLogDateRangeInput": {
            "end": [
                244
            ],
            "start": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "EventLogFieldFilterInput": {
            "field": [
                4
            ],
            "operand": [
                293
            ],
            "values": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EventLogFilterOperand": {},
        "EventLogFiltersInput": {
            "dateRange": [
                291
            ],
            "eventType": [
                4
            ],
            "fieldFilters": [
                292
            ],
            "objectMetadataId": [
                4
            ],
            "recordId": [
                4
            ],
            "userWorkspaceId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EventLogPageInfo": {
            "endCursor": [
                4
            ],
            "hasNextPage": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "EventLogQueryInput": {
            "after": [
                4
            ],
            "filters": [
                294
            ],
            "first": [
                2
            ],
            "table": [
                299
            ],
            "__typename": [
                4
            ]
        },
        "EventLogQueryResult": {
            "pageInfo": [
                295
            ],
            "records": [
                298
            ],
            "totalCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "EventLogRecord": {
            "event": [
                4
            ],
            "isCustom": [
                1
            ],
            "objectMetadataId": [
                4
            ],
            "properties": [
                376
            ],
            "recordId": [
                4
            ],
            "timestamp": [
                244
            ],
            "userId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "EventLogTable": {},
        "EventMetadata": {
            "applicationId": [
                621
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "schema": [
                376
            ],
            "universalIdentifier": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "EventSubscription": {
            "eventStreamId": [
                4
            ],
            "metadataEvents": [
                424
            ],
            "objectRecordEventsWithQueryIds": [
                454
            ],
            "queueJobEvents": [
                379
            ],
            "__typename": [
                4
            ]
        },
        "ExecuteOneLogicFunctionInput": {
            "id": [
                621
            ],
            "payload": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "ExportQueryResultsInput": {
            "query": [
                4
            ],
            "variables": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "FeatureFlag": {
            "key": [
                305
            ],
            "value": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "FeatureFlagKey": {},
        "Field": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "defaultValue": [
                376
            ],
            "description": [
                4
            ],
            "disabledFieldPermissionActions": [
                4
            ],
            "formula": [
                376
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isAuditLogged": [
                1
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isNullable": [
                1
            ],
            "isSearchable": [
                1
            ],
            "isSystem": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "isUIEditable": [
                1
            ],
            "isUIReadOnly": [
                1
            ],
            "isUnique": [
                1
            ],
            "label": [
                4
            ],
            "morphId": [
                621
            ],
            "morphRelations": [
                520
            ],
            "name": [
                4
            ],
            "object": [
                441
            ],
            "objectMetadataId": [
                621
            ],
            "options": [
                376
            ],
            "relation": [
                520
            ],
            "settings": [
                376
            ],
            "type": [
                312
            ],
            "universalIdentifier": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "FieldConfiguration": {
            "configurationType": [
                766
            ],
            "fieldDisplayMode": [
                309
            ],
            "fieldMetadataId": [
                4
            ],
            "isUIEditable": [
                1
            ],
            "nestedRelationFieldMetadataId": [
                4
            ],
            "viewId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "FieldConnection": {
            "edges": [
                310
            ],
            "pageInfo": [
                462
            ],
            "__typename": [
                4
            ]
        },
        "FieldDisplayMode": {},
        "FieldEdge": {
            "cursor": [
                194
            ],
            "node": [
                306
            ],
            "__typename": [
                4
            ]
        },
        "FieldFilter": {
            "and": [
                311
            ],
            "id": [
                622
            ],
            "isActive": [
                152
            ],
            "isSystem": [
                152
            ],
            "isUIEditable": [
                152
            ],
            "isUIReadOnly": [
                152
            ],
            "objectMetadataId": [
                622
            ],
            "or": [
                311
            ],
            "__typename": [
                4
            ]
        },
        "FieldMetadataType": {},
        "FieldPermission": {
            "canReadFieldValue": [
                1
            ],
            "canUpdateFieldValue": [
                1
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "objectMetadataId": [
                621
            ],
            "roleId": [
                621
            ],
            "rowLevelPermissionPredicateGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "FieldPermissionInput": {
            "canReadFieldValue": [
                1
            ],
            "canUpdateFieldValue": [
                1
            ],
            "fieldMetadataId": [
                621
            ],
            "objectMetadataId": [
                621
            ],
            "rowLevelPermissionPredicateGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "FieldRichTextConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "FieldsConfiguration": {
            "configurationType": [
                766
            ],
            "newFieldDefaultVisibility": [
                1
            ],
            "shouldAllowUserToSeeHiddenFields": [
                1
            ],
            "viewId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "File": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "path": [
                4
            ],
            "size": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "FileAttachmentInput": {
            "filename": [
                4
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "FileFolder": {},
        "FileUploadTarget": {
            "contentType": [
                4
            ],
            "expiresAt": [
                244
            ],
            "fileId": [
                621
            ],
            "uploadUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "FileWithSignedUrl": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "path": [
                4
            ],
            "size": [
                9
            ],
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "FilesConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "FindAvailableSSOIDP": {
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "status": [
                549
            ],
            "type": [
                346
            ],
            "workspace": [
                788
            ],
            "__typename": [
                4
            ]
        },
        "FindMessageSuppressionsInput": {
            "limit": [
                2
            ],
            "offset": [
                2
            ],
            "reason": [
                422
            ],
            "searchTerm": [
                4
            ],
            "unsubscribeTopicId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "FormFieldConfiguration": {
            "configurationType": [
                766
            ],
            "fieldMetadataId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "FrontComponent": {
            "applicationFunctionsBaseUrl": [
                4
            ],
            "applicationGrantedCapabilities": [
                4
            ],
            "applicationGrantedIframeMediaPermissions": [
                348
            ],
            "applicationId": [
                621
            ],
            "applicationName": [
                4
            ],
            "applicationTokenPair": [
                103
            ],
            "applicationVariables": [
                376
            ],
            "builtComponentChecksum": [
                4
            ],
            "builtComponentPath": [
                4
            ],
            "componentName": [
                4
            ],
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "frontComponentSharedDependenciesChecksum": [
                4
            ],
            "id": [
                621
            ],
            "isHeadless": [
                1
            ],
            "name": [
                4
            ],
            "sourceComponentPath": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "usesSdkClient": [
                1
            ],
            "widgetAvailability": [
                328
            ],
            "__typename": [
                4
            ]
        },
        "FrontComponentConfiguration": {
            "configurationType": [
                766
            ],
            "frontComponentId": [
                621
            ],
            "headerCommandMenuItemUniversalIdentifiers": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "FrontComponentWidgetAvailability": {
            "objectMetadataId": [
                621
            ],
            "pageLayoutType": [
                471
            ],
            "__typename": [
                4
            ]
        },
        "FullName": {
            "firstName": [
                4
            ],
            "lastName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GenerateInput": {
            "input": [
                542
            ],
            "instructions": [
                4
            ],
            "modelId": [
                4
            ],
            "responseFormat": [
                376
            ],
            "runId": [
                621
            ],
            "scope": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "GenerateResult": {
            "error": [
                4
            ],
            "object": [
                376
            ],
            "runId": [
                621
            ],
            "success": [
                1
            ],
            "text": [
                4
            ],
            "usage": [
                41
            ],
            "__typename": [
                4
            ]
        },
        "GetApiKeyInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "GetAuthorizationUrlForSSO": {
            "authorizationURL": [
                4
            ],
            "id": [
                621
            ],
            "type": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GetAuthorizationUrlForSSOInput": {
            "identityProviderId": [
                621
            ],
            "workspaceInviteHash": [
                4
            ],
            "workspacePersonalInviteToken": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedProgress": {
            "completedStepActionKeys": [
                336
            ],
            "isHidden": [
                1
            ],
            "selectedStepActionKey": [
                336
            ],
            "snoozedUntil": [
                4
            ],
            "steps": [
                337
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedStepActionKey": {},
        "GettingStartedStepDefinition": {
            "actionKey": [
                336
            ],
            "description": [
                4
            ],
            "doneChatThreadId": [
                4
            ],
            "doneDescription": [
                4
            ],
            "doneTitle": [
                4
            ],
            "doneWorkflowId": [
                4
            ],
            "icon": [
                4
            ],
            "iconColor": [
                4
            ],
            "kind": [
                338
            ],
            "prompt": [
                4
            ],
            "promptLabel": [
                4
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedStepKind": {},
        "GettingStartedWorkflow": {
            "versionId": [
                4
            ],
            "workflowId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedWorkflowPreview": {
            "actions": [
                341
            ],
            "stepActionKey": [
                336
            ],
            "trigger": [
                342
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedWorkflowPreviewAction": {
            "title": [
                4
            ],
            "type": [
                768
            ],
            "__typename": [
                4
            ]
        },
        "GettingStartedWorkflowPreviewTrigger": {
            "databaseEventAction": [
                4
            ],
            "title": [
                4
            ],
            "type": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GrantApplicationCapabilitiesInput": {
            "applicationId": [
                621
            ],
            "capabilities": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "GraphOrderBy": {},
        "GridPosition": {
            "column": [
                9
            ],
            "columnSpan": [
                9
            ],
            "row": [
                9
            ],
            "rowSpan": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "IdentityProviderType": {},
        "IframeConfiguration": {
            "configurationType": [
                766
            ],
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "IframeMediaPermission": {
            "camera": [
                1
            ],
            "microphone": [
                1
            ],
            "origin": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "IframeMediaPermissionInput": {
            "camera": [
                1
            ],
            "microphone": [
                1
            ],
            "origin": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ImapSmtpCaldavConnectionSuccess": {
            "connectedAccountId": [
                4
            ],
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "ImapSmtpCaldavPublicConnectionParameters": {
            "CALDAV": [
                352
            ],
            "IMAP": [
                352
            ],
            "SMTP": [
                352
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ImapSmtpCaldavPublicConnectionParams": {
            "connectionSecurity": [
                272
            ],
            "host": [
                4
            ],
            "port": [
                9
            ],
            "username": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Impersonate": {
            "loginToken": [
                110
            ],
            "workspace": [
                792
            ],
            "__typename": [
                4
            ]
        },
        "InboxAttention": {
            "channels": [
                358
            ],
            "directMessages": [
                359
            ],
            "total": [
                355
            ],
            "triage": [
                355
            ],
            "triageCounts": [
                364
            ],
            "__typename": [
                4
            ]
        },
        "InboxAttentionCount": {
            "count": [
                2
            ],
            "level": [
                356
            ],
            "__typename": [
                4
            ]
        },
        "InboxAttentionLevel": {},
        "InboxAttentionPreferences": {
            "member": [
                360
            ],
            "__typename": [
                4
            ]
        },
        "InboxChannelAttention": {
            "channelId": [
                621
            ],
            "count": [
                2
            ],
            "level": [
                356
            ],
            "__typename": [
                4
            ]
        },
        "InboxDirectMessageAttention": {
            "level": [
                356
            ],
            "threadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "InboxPreference": {
            "badge": [
                356
            ],
            "key": [
                362
            ],
            "push": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "InboxPreferenceInput": {
            "badge": [
                356
            ],
            "key": [
                362
            ],
            "push": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "InboxPreferenceKey": {},
        "InboxThreadRecordInput": {
            "objectNameSingular": [
                4
            ],
            "recordId": [
                621
            ],
            "threadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "InboxTriageCounts": {
            "assignedCount": [
                2
            ],
            "assignedToMeCount": [
                2
            ],
            "mentionedCount": [
                2
            ],
            "needsInputCount": [
                2
            ],
            "openCount": [
                2
            ],
            "unassignedCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "Index": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "indexFieldMetadataList": [
                367
            ],
            "indexType": [
                369
            ],
            "indexWhereClause": [
                4
            ],
            "isCustom": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "isUnique": [
                1
            ],
            "name": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "IndexEdge": {
            "cursor": [
                194
            ],
            "node": [
                365
            ],
            "__typename": [
                4
            ]
        },
        "IndexField": {
            "createdAt": [
                244
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "order": [
                9
            ],
            "subFieldName": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "IndexFilter": {
            "and": [
                368
            ],
            "id": [
                622
            ],
            "isCustom": [
                152
            ],
            "or": [
                368
            ],
            "__typename": [
                4
            ]
        },
        "IndexType": {},
        "IngestAppMessagesInput": {
            "messageChannelId": [
                621
            ],
            "messages": [
                56
            ],
            "__typename": [
                4
            ]
        },
        "IngestAppMessagesOutput": {
            "messages": [
                372
            ],
            "__typename": [
                4
            ]
        },
        "IngestedAppMessage": {
            "externalId": [
                4
            ],
            "hasAttachments": [
                1
            ],
            "messageId": [
                621
            ],
            "messageThreadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "InitiateTwoFactorAuthenticationProvisioning": {
            "uri": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "InvalidatePassword": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "InviteSuggestion": {
            "displayName": [
                4
            ],
            "email": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "JSON": {},
        "JSONObject": {},
        "JobState": {},
        "JobStatus": {
            "attemptsMade": [
                2
            ],
            "enqueuedAt": [
                9
            ],
            "failedReason": [
                4
            ],
            "finishedAt": [
                9
            ],
            "jobId": [
                4
            ],
            "progress": [
                2
            ],
            "scheduledAt": [
                9
            ],
            "startedAt": [
                9
            ],
            "state": [
                378
            ],
            "__typename": [
                4
            ]
        },
        "LineChartConfiguration": {
            "aggregateFieldMetadataId": [
                621
            ],
            "aggregateOperation": [
                32
            ],
            "axisNameDisplay": [
                118
            ],
            "color": [
                4
            ],
            "configurationType": [
                766
            ],
            "description": [
                4
            ],
            "displayDataLabel": [
                1
            ],
            "displayLegend": [
                1
            ],
            "filter": [
                376
            ],
            "firstDayOfTheWeek": [
                2
            ],
            "isCumulative": [
                1
            ],
            "isStacked": [
                1
            ],
            "numberFormat": [
                171
            ],
            "omitNullValues": [
                1
            ],
            "primaryAxisDateGranularity": [
                455
            ],
            "primaryAxisGroupByFieldMetadataId": [
                621
            ],
            "primaryAxisGroupBySubFieldName": [
                4
            ],
            "primaryAxisManualSortOrder": [
                4
            ],
            "primaryAxisOrderBy": [
                344
            ],
            "rangeMax": [
                9
            ],
            "rangeMin": [
                9
            ],
            "secondaryAxisGroupByDateGranularity": [
                455
            ],
            "secondaryAxisGroupByFieldMetadataId": [
                621
            ],
            "secondaryAxisGroupBySubFieldName": [
                4
            ],
            "secondaryAxisManualSortOrder": [
                4
            ],
            "secondaryAxisOrderBy": [
                344
            ],
            "splitMultiValueFields": [
                1
            ],
            "timezone": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "LineChartData": {
            "formattedToRawLookup": [
                376
            ],
            "hasTooManyGroups": [
                1
            ],
            "series": [
                384
            ],
            "showDataLabels": [
                1
            ],
            "showLegend": [
                1
            ],
            "xAxisLabel": [
                4
            ],
            "yAxisLabel": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "LineChartDataInput": {
            "configuration": [
                376
            ],
            "objectMetadataId": [
                621
            ],
            "pageFilterValues": [
                461
            ],
            "widgetId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "LineChartDataPoint": {
            "x": [
                4
            ],
            "y": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "LineChartSeries": {
            "data": [
                383
            ],
            "key": [
                4
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ListAppConnectionsInput": {
            "providerName": [
                4
            ],
            "scope": [
                191
            ],
            "userWorkspaceId": [
                4
            ],
            "visibility": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ListAppMessageChannelsInput": {
            "connectedAccountId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ListAppMessageFoldersInput": {
            "messageChannelId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "Location": {
            "lat": [
                9
            ],
            "lng": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "LogicFunction": {
            "applicationId": [
                621
            ],
            "canRunOnDemand": [
                1
            ],
            "createdAt": [
                244
            ],
            "cronTriggerSettings": [
                376
            ],
            "databaseEventTriggerSettings": [
                376
            ],
            "description": [
                4
            ],
            "executionMode": [
                390
            ],
            "handlerName": [
                4
            ],
            "httpRouteTriggerSettings": [
                376
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "runtime": [
                4
            ],
            "serverRouteTriggerSettings": [
                376
            ],
            "sourceHandlerPath": [
                4
            ],
            "timeoutSeconds": [
                9
            ],
            "toolTriggerSettings": [
                376
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "workflowActionTriggerSettings": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "LogicFunctionExecutionMode": {},
        "LogicFunctionExecutionResult": {
            "data": [
                376
            ],
            "duration": [
                9
            ],
            "error": [
                376
            ],
            "logs": [
                4
            ],
            "status": [
                392
            ],
            "__typename": [
                4
            ]
        },
        "LogicFunctionExecutionStatus": {},
        "LogicFunctionIdInput": {
            "id": [
                19
            ],
            "__typename": [
                4
            ]
        },
        "LogicFunctionLogs": {
            "logs": [
                4
            ],
            "name": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "LogicFunctionLogsInput": {
            "applicationId": [
                621
            ],
            "applicationUniversalIdentifier": [
                621
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "LoginToken": {
            "loginToken": [
                110
            ],
            "__typename": [
                4
            ]
        },
        "MarkAppChannelThreadAsReadInput": {
            "messageChannelId": [
                621
            ],
            "messageThreadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceApp": {
            "author": [
                4
            ],
            "category": [
                4
            ],
            "connectUrl": [
                4
            ],
            "description": [
                4
            ],
            "hasMcpServers": [
                1
            ],
            "id": [
                4
            ],
            "isListed": [
                1
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "sourcePackage": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceAppDetail": {
            "aboutDescription": [
                4
            ],
            "author": [
                4
            ],
            "billingPrices": [
                60
            ],
            "billsCredits": [
                1
            ],
            "category": [
                4
            ],
            "connectUrl": [
                4
            ],
            "content": [
                70
            ],
            "defaultRoleUniversalIdentifier": [
                4
            ],
            "description": [
                4
            ],
            "emailSupport": [
                4
            ],
            "galleryImages": [
                4
            ],
            "id": [
                4
            ],
            "installCount": [
                2
            ],
            "isListed": [
                1
            ],
            "issueReportUrl": [
                4
            ],
            "latestAvailableVersion": [
                4
            ],
            "logoUrl": [
                4
            ],
            "manifest": [
                376
            ],
            "name": [
                4
            ],
            "objects": [
                400
            ],
            "pricingDescription": [
                4
            ],
            "requestedCapabilities": [
                4
            ],
            "requestedIframeMediaPermissions": [
                348
            ],
            "roles": [
                401
            ],
            "screenshots": [
                4
            ],
            "sourcePackage": [
                4
            ],
            "sourceType": [
                99
            ],
            "termsUrl": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "websiteUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceAppObject": {
            "labelPlural": [
                4
            ],
            "labelSingular": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceAppRole": {
            "canAccessAllInboxChannels": [
                1
            ],
            "canAccessAllTools": [
                1
            ],
            "canDestroyAllObjectRecords": [
                1
            ],
            "canReadAllObjectRecords": [
                1
            ],
            "canSoftDeleteAllObjectRecords": [
                1
            ],
            "canUpdateAllObjectRecords": [
                1
            ],
            "canUpdateAllSettings": [
                1
            ],
            "description": [
                4
            ],
            "fieldPermissions": [
                402
            ],
            "icon": [
                4
            ],
            "label": [
                4
            ],
            "objectPermissions": [
                403
            ],
            "permissionFlagUniversalIdentifiers": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceAppRoleFieldPermission": {
            "canReadFieldValue": [
                1
            ],
            "canUpdateFieldValue": [
                1
            ],
            "fieldUniversalIdentifier": [
                4
            ],
            "objectUniversalIdentifier": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MarketplaceAppRoleObjectPermission": {
            "canDestroyObjectRecords": [
                1
            ],
            "canReadObjectRecords": [
                1
            ],
            "canSoftDeleteObjectRecords": [
                1
            ],
            "canUpdateObjectRecords": [
                1
            ],
            "objectUniversalIdentifier": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "McpServer": {
            "applicationId": [
                621
            ],
            "connectionProviderId": [
                621
            ],
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "signInScope": [
                196
            ],
            "tools": [
                405
            ],
            "toolsSyncError": [
                4
            ],
            "toolsSyncedAt": [
                244
            ],
            "updatedAt": [
                244
            ],
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "McpServerTool": {
            "annotations": [
                376
            ],
            "description": [
                4
            ],
            "inputSchema": [
                376
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MessageCampaignBodyConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "MessageCampaignDetailsConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "MessageCampaignSendBlockerDTO": {
            "code": [
                4
            ],
            "message": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MessageChannel": {
            "canStartConversation": [
                1
            ],
            "connectedAccount": [
                190
            ],
            "connectedAccountId": [
                621
            ],
            "contactAutoCreationPolicy": [
                410
            ],
            "createdAt": [
                244
            ],
            "displayName": [
                4
            ],
            "excludeGroupEmails": [
                1
            ],
            "excludeNonProfessionalEmails": [
                1
            ],
            "handle": [
                4
            ],
            "id": [
                621
            ],
            "importProgress": [
                2
            ],
            "isContactAutoCreationEnabled": [
                1
            ],
            "isSyncEnabled": [
                1
            ],
            "messageFolderImportPolicy": [
                417
            ],
            "messagingProviderUniversalIdentifier": [
                621
            ],
            "participantHandleFieldUniversalIdentifier": [
                621
            ],
            "pendingGroupEmailsAction": [
                411
            ],
            "syncStage": [
                412
            ],
            "syncStageStartedAt": [
                244
            ],
            "syncStatus": [
                413
            ],
            "syncedAt": [
                244
            ],
            "throttleFailureCount": [
                9
            ],
            "throttleRetryAfter": [
                244
            ],
            "type": [
                414
            ],
            "updatedAt": [
                244
            ],
            "visibility": [
                415
            ],
            "__typename": [
                4
            ]
        },
        "MessageChannelContactAutoCreationPolicy": {},
        "MessageChannelPendingGroupEmailsAction": {},
        "MessageChannelSyncStage": {},
        "MessageChannelSyncStatus": {},
        "MessageChannelType": {},
        "MessageChannelVisibility": {},
        "MessageFolder": {
            "createdAt": [
                244
            ],
            "externalId": [
                4
            ],
            "id": [
                621
            ],
            "isSentFolder": [
                1
            ],
            "isSynced": [
                1
            ],
            "messageChannelId": [
                621
            ],
            "name": [
                4
            ],
            "parentFolderId": [
                4
            ],
            "pendingSyncAction": [
                418
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "MessageFolderImportPolicy": {},
        "MessageFolderPendingSyncAction": {},
        "MessageParticipantRole": {},
        "MessageSuppression": {
            "createdAt": [
                244
            ],
            "emailAddress": [
                4
            ],
            "id": [
                621
            ],
            "reason": [
                422
            ],
            "source": [
                423
            ],
            "unsubscribeTopicId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "MessageSuppressionList": {
            "records": [
                420
            ],
            "totalCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "MessageSuppressionReason": {},
        "MessageSuppressionSource": {},
        "MetadataEvent": {
            "metadataName": [
                4
            ],
            "properties": [
                453
            ],
            "recordId": [
                4
            ],
            "type": [
                425
            ],
            "updatedCollectionHash": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MetadataEventAction": {},
        "MetadataShareDTO": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "sharedWithRoleId": [
                621
            ],
            "sharedWithUserWorkspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "MetadataSharingDTO": {
            "shares": [
                426
            ],
            "__typename": [
                4
            ]
        },
        "MetadataTranslation": {
            "canonicalValue": [
                4
            ],
            "locale": [
                4
            ],
            "metadataName": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "property": [
                4
            ],
            "provenance": [
                430
            ],
            "recordId": [
                621
            ],
            "sourceValue": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MetadataTranslationOverrideInput": {
            "locale": [
                4
            ],
            "property": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MetadataTranslationProvenance": {},
        "MetadataTranslationsInput": {
            "fieldMetadataId": [
                621
            ],
            "locale": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "MinimalMetadata": {
            "collectionHashes": [
                183
            ],
            "objectMetadataItems": [
                433
            ],
            "views": [
                434
            ],
            "__typename": [
                4
            ]
        },
        "MinimalObjectMetadata": {
            "color": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isRemote": [
                1
            ],
            "isSystem": [
                1
            ],
            "labelPlural": [
                4
            ],
            "labelSingular": [
                4
            ],
            "namePlural": [
                4
            ],
            "nameSingular": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "MinimalView": {
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isPrivate": [
                1
            ],
            "key": [
                758
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "position": [
                9
            ],
            "type": [
                763
            ],
            "universalIdentifier": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ModelFamily": {},
        "Mutation": {
            "activateSkill": [
                582,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "activateWorkspace": [
                772,
                {
                    "data": [
                        3,
                        "ActivateWorkspaceInput!"
                    ]
                }
            ],
            "addAgentChatMessageReaction": [
                25,
                {
                    "emoji": [
                        4,
                        "String!"
                    ],
                    "messageId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "addAgentChatThreadParticipants": [
                621,
                {
                    "input": [
                        5,
                        "AddAgentChatThreadParticipantsInput!"
                    ]
                }
            ],
            "addQueryToEventStream": [
                1,
                {
                    "input": [
                        6,
                        "AddQuerySubscriptionInput!"
                    ]
                }
            ],
            "approveApplicationIframeMediaPermissions": [
                58,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ],
                    "approvedIframeMediaPermissions": [
                        349,
                        "[IframeMediaPermissionInput!]!"
                    ]
                }
            ],
            "approveApplicationPendingPermissions": [
                58,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ],
                    "applicationVersion": [
                        4,
                        "String!"
                    ]
                }
            ],
            "archiveInboxThread": [
                1,
                {
                    "input": [
                        107,
                        "ArchiveInboxThreadInput!"
                    ]
                }
            ],
            "assignAgentChatThread": [
                1,
                {
                    "assigneeWorkspaceMemberId": [
                        621
                    ],
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "assignRoleToAgent": [
                1,
                {
                    "agentId": [
                        621,
                        "UUID!"
                    ],
                    "roleId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "assignRoleToApiKey": [
                1,
                {
                    "apiKeyId": [
                        621,
                        "UUID!"
                    ],
                    "roleId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "attachRecordToInboxThread": [
                1,
                {
                    "input": [
                        363,
                        "InboxThreadRecordInput!"
                    ]
                }
            ],
            "authorizeApp": [
                113,
                {
                    "clientId": [
                        4,
                        "String!"
                    ],
                    "codeChallenge": [
                        4
                    ],
                    "issuer": [
                        4
                    ],
                    "redirectUrl": [
                        4,
                        "String!"
                    ],
                    "resource": [
                        4
                    ],
                    "scope": [
                        4
                    ],
                    "state": [
                        4
                    ]
                }
            ],
            "cancelMessageCampaign": [
                166,
                {
                    "input": [
                        165,
                        "CancelMessageCampaignInput!"
                    ]
                }
            ],
            "cancelSwitchBillingInterval": [
                151
            ],
            "cancelSwitchBillingPlan": [
                151
            ],
            "cancelSwitchResourceCreditPrice": [
                151
            ],
            "checkCustomDomainValidRecords": [
                266
            ],
            "checkPublicDomainValidRecords": [
                266,
                {
                    "domain": [
                        4,
                        "String!"
                    ]
                }
            ],
            "checkoutSession": [
                144,
                {
                    "plan": [
                        138,
                        "BillingPlanKey!"
                    ],
                    "recurringInterval": [
                        590,
                        "SubscriptionInterval!"
                    ],
                    "requirePaymentMethod": [
                        1,
                        "Boolean!"
                    ],
                    "successUrlPath": [
                        4
                    ]
                }
            ],
            "claimApplicationRegistrationOwnership": [
                98,
                {
                    "applicationRegistrationId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "completeAppTarballUpload": [
                98,
                {
                    "fileId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "completeApplicationFileUploads": [
                188,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ],
                    "fileIds": [
                        621,
                        "[UUID!]!"
                    ]
                }
            ],
            "completeFileUpload": [
                321,
                {
                    "fileId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "completeNewWorkspaceLogoUpload": [
                321,
                {
                    "fileId": [
                        4,
                        "String!"
                    ],
                    "workspaceId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "completeWorkspaceLogoUpload": [
                321,
                {
                    "fileId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "completeWorkspaceMemberProfilePictureUpload": [
                321,
                {
                    "fileId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "connectApplicationWithApiKey": [
                621,
                {
                    "input": [
                        189,
                        "ConnectApplicationWithApiKeyInput!"
                    ]
                }
            ],
            "createAgentChatChannel": [
                8,
                {
                    "input": [
                        197,
                        "CreateAgentChatChannelInput!"
                    ]
                }
            ],
            "createApiKey": [
                48,
                {
                    "input": [
                        199,
                        "CreateApiKeyInput!"
                    ]
                }
            ],
            "createAppMessageChannel": [
                409,
                {
                    "input": [
                        200,
                        "CreateAppMessageChannelInput!"
                    ]
                }
            ],
            "createApplicationFileUploads": [
                201,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ],
                    "files": [
                        80,
                        "[ApplicationFileUploadRequestInput!]!"
                    ]
                }
            ],
            "createApplicationRegistration": [
                202,
                {
                    "input": [
                        203,
                        "CreateApplicationRegistrationInput!"
                    ]
                }
            ],
            "createApprovedAccessDomain": [
                106,
                {
                    "input": [
                        204,
                        "CreateApprovedAccessDomainInput!"
                    ]
                }
            ],
            "createBillingPaymentMethodSetupIntent": [
                136
            ],
            "createCalendarEvent": [
                206,
                {
                    "input": [
                        205,
                        "CreateCalendarEventInput!"
                    ]
                }
            ],
            "createChatThread": [
                18,
                {
                    "channelId": [
                        621
                    ]
                }
            ],
            "createCommandMenuItem": [
                184,
                {
                    "input": [
                        207,
                        "CreateCommandMenuItemInput!"
                    ]
                }
            ],
            "createDevelopmentApplication": [
                264,
                {
                    "name": [
                        4,
                        "String!"
                    ],
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "createEmailGroupChannel": [
                209,
                {
                    "input": [
                        208,
                        "CreateEmailGroupChannelInput!"
                    ]
                }
            ],
            "createEmailingDomain": [
                275,
                {
                    "input": [
                        210,
                        "CreateEmailingDomainInput!"
                    ]
                }
            ],
            "createFileUpload": [
                320,
                {
                    "fieldMetadataId": [
                        4
                    ],
                    "fieldMetadataUniversalIdentifier": [
                        4
                    ],
                    "fileFolder": [
                        319,
                        "FileFolder!"
                    ],
                    "filename": [
                        4,
                        "String!"
                    ],
                    "size": [
                        9,
                        "Float!"
                    ]
                }
            ],
            "createFrontComponent": [
                326,
                {
                    "input": [
                        212,
                        "CreateFrontComponentInput!"
                    ]
                }
            ],
            "createManyNavigationMenuItems": [
                438,
                {
                    "inputs": [
                        218,
                        "[CreateNavigationMenuItemInput!]!"
                    ]
                }
            ],
            "createManyViewFieldGroups": [
                744,
                {
                    "inputs": [
                        233,
                        "[CreateViewFieldGroupInput!]!"
                    ]
                }
            ],
            "createManyViewFields": [
                743,
                {
                    "inputs": [
                        234,
                        "[CreateViewFieldInput!]!"
                    ]
                }
            ],
            "createManyViewGroups": [
                757,
                {
                    "inputs": [
                        237,
                        "[CreateViewGroupInput!]!"
                    ]
                }
            ],
            "createMcpServer": [
                404,
                {
                    "input": [
                        216,
                        "CreateMcpServerInput!"
                    ]
                }
            ],
            "createMessageSuppression": [
                420,
                {
                    "input": [
                        217,
                        "CreateMessageSuppressionInput!"
                    ]
                }
            ],
            "createNavigationMenuItem": [
                438,
                {
                    "input": [
                        218,
                        "CreateNavigationMenuItemInput!"
                    ]
                }
            ],
            "createNewWorkspaceLogoUpload": [
                320,
                {
                    "filename": [
                        4,
                        "String!"
                    ],
                    "size": [
                        9,
                        "Float!"
                    ],
                    "workspaceId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "createOIDCIdentityProvider": [
                577,
                {
                    "input": [
                        575,
                        "SetupOIDCSsoInput!"
                    ]
                }
            ],
            "createObjectEvent": [
                45,
                {
                    "event": [
                        4,
                        "String!"
                    ],
                    "objectMetadataId": [
                        621,
                        "UUID!"
                    ],
                    "properties": [
                        376
                    ],
                    "recordId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "createOneAgent": [
                7,
                {
                    "input": [
                        198,
                        "CreateAgentInput!"
                    ]
                }
            ],
            "createOneField": [
                306,
                {
                    "input": [
                        220,
                        "CreateOneFieldMetadataInput!"
                    ]
                }
            ],
            "createOneIndex": [
                365,
                {
                    "input": [
                        221,
                        "CreateOneIndexInput!"
                    ]
                }
            ],
            "createOneLogicFunction": [
                389,
                {
                    "input": [
                        215,
                        "CreateLogicFunctionFromSourceInput!"
                    ]
                }
            ],
            "createOneObject": [
                441,
                {
                    "input": [
                        222,
                        "CreateOneObjectInput!"
                    ]
                }
            ],
            "createOneRole": [
                527,
                {
                    "createRoleInput": [
                        228,
                        "CreateRoleInput!"
                    ]
                }
            ],
            "createPageLayout": [
                463,
                {
                    "input": [
                        223,
                        "CreatePageLayoutInput!"
                    ]
                }
            ],
            "createPageLayoutTab": [
                469,
                {
                    "input": [
                        224,
                        "CreatePageLayoutTabInput!"
                    ]
                }
            ],
            "createPageLayoutWidget": [
                472,
                {
                    "input": [
                        225,
                        "CreatePageLayoutWidgetInput!"
                    ]
                }
            ],
            "createPublicDomain": [
                493,
                {
                    "applicationId": [
                        4,
                        "String!"
                    ],
                    "domain": [
                        4,
                        "String!"
                    ]
                }
            ],
            "createRelatedRecordPath": [
                519,
                {
                    "input": [
                        227,
                        "CreateRelatedRecordPathInput!"
                    ]
                }
            ],
            "createSAMLIdentityProvider": [
                577,
                {
                    "input": [
                        576,
                        "SetupSAMLSsoInput!"
                    ]
                }
            ],
            "createSkill": [
                582,
                {
                    "input": [
                        229,
                        "CreateSkillInput!"
                    ]
                }
            ],
            "createSubscriptionPaymentIntent": [
                136,
                {
                    "idempotencyKey": [
                        4,
                        "String!"
                    ],
                    "plan": [
                        138,
                        "BillingPlanKey!"
                    ],
                    "recurringInterval": [
                        590,
                        "SubscriptionInterval!"
                    ],
                    "requirePaymentMethod": [
                        1,
                        "Boolean!"
                    ],
                    "successUrlPath": [
                        4
                    ]
                }
            ],
            "createUnsubscribeTopic": [
                624,
                {
                    "input": [
                        230,
                        "CreateUnsubscribeTopicInput!"
                    ]
                }
            ],
            "createUsageLimit": [
                715,
                {
                    "input": [
                        231,
                        "CreateUsageLimitInput!"
                    ]
                }
            ],
            "createValidationRule": [
                735,
                {
                    "input": [
                        232,
                        "CreateValidationRuleInput!"
                    ]
                }
            ],
            "createView": [
                740,
                {
                    "input": [
                        238,
                        "CreateViewInput!"
                    ]
                }
            ],
            "createViewField": [
                743,
                {
                    "input": [
                        234,
                        "CreateViewFieldInput!"
                    ]
                }
            ],
            "createViewFieldGroup": [
                744,
                {
                    "input": [
                        233,
                        "CreateViewFieldGroupInput!"
                    ]
                }
            ],
            "createViewFilter": [
                753,
                {
                    "input": [
                        236,
                        "CreateViewFilterInput!"
                    ]
                }
            ],
            "createViewFilterGroup": [
                754,
                {
                    "input": [
                        235,
                        "CreateViewFilterGroupInput!"
                    ]
                }
            ],
            "createViewGroup": [
                757,
                {
                    "input": [
                        237,
                        "CreateViewGroupInput!"
                    ]
                }
            ],
            "createViewSort": [
                761,
                {
                    "input": [
                        239,
                        "CreateViewSortInput!"
                    ]
                }
            ],
            "createWebhook": [
                764,
                {
                    "input": [
                        240,
                        "CreateWebhookInput!"
                    ]
                }
            ],
            "deactivateSkill": [
                582,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteAgentChatChannel": [
                1,
                {
                    "channelId": [
                        621,
                        "UUID!"
                    ],
                    "destinationChannelId": [
                        621
                    ]
                }
            ],
            "deleteAppKeyValue": [
                1,
                {
                    "key": [
                        4,
                        "String!"
                    ],
                    "scope": [
                        53
                    ]
                }
            ],
            "deleteAppMessageChannel": [
                409,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteApplicationRegistration": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteApprovedAccessDomain": [
                1,
                {
                    "input": [
                        245,
                        "DeleteApprovedAccessDomainInput!"
                    ]
                }
            ],
            "deleteCommandMenuItem": [
                184,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteConnectedAccount": [
                190,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteCurrentWorkspace": [
                772
            ],
            "deleteEmailGroupChannel": [
                409,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteEmailingDomain": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteFrontComponent": [
                326,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteManyNavigationMenuItems": [
                438,
                {
                    "ids": [
                        621,
                        "[UUID!]!"
                    ]
                }
            ],
            "deleteMcpServer": [
                404,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteMessageSuppression": [
                1,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteNavigationMenuItem": [
                438,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteOneAgent": [
                7,
                {
                    "input": [
                        22,
                        "AgentIdInput!"
                    ]
                }
            ],
            "deleteOneField": [
                306,
                {
                    "input": [
                        246,
                        "DeleteOneFieldInput!"
                    ]
                }
            ],
            "deleteOneIndex": [
                365,
                {
                    "input": [
                        247,
                        "DeleteOneIndexInput!"
                    ]
                }
            ],
            "deleteOneLogicFunction": [
                389,
                {
                    "input": [
                        393,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "deleteOneObject": [
                441,
                {
                    "input": [
                        248,
                        "DeleteOneObjectInput!"
                    ]
                }
            ],
            "deleteOneRole": [
                4,
                {
                    "roleId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deletePublicDomain": [
                1,
                {
                    "domain": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteQueuedChatMessage": [
                1,
                {
                    "messageId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteRecordScopingRule": [
                509,
                {
                    "input": [
                        249,
                        "DeleteRecordScopingRuleInput!"
                    ]
                }
            ],
            "deleteRelatedRecordPath": [
                519,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteSSOIdentityProvider": [
                250,
                {
                    "input": [
                        251,
                        "DeleteSsoInput!"
                    ]
                }
            ],
            "deleteSkill": [
                582,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteTwoFactorAuthenticationMethod": [
                252,
                {
                    "twoFactorAuthenticationMethodId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteUnsubscribeTopic": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteUsageLimit": [
                1,
                {
                    "usageLimitId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteUser": [
                728
            ],
            "deleteUserFromWorkspace": [
                732,
                {
                    "workspaceMemberIdToDelete": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteValidationRule": [
                735,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteView": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteViewField": [
                743,
                {
                    "input": [
                        254,
                        "DeleteViewFieldInput!"
                    ]
                }
            ],
            "deleteViewFieldGroup": [
                744,
                {
                    "input": [
                        253,
                        "DeleteViewFieldGroupInput!"
                    ]
                }
            ],
            "deleteViewFilter": [
                753,
                {
                    "input": [
                        255,
                        "DeleteViewFilterInput!"
                    ]
                }
            ],
            "deleteViewFilterGroup": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "deleteViewGroup": [
                757,
                {
                    "input": [
                        256,
                        "DeleteViewGroupInput!"
                    ]
                }
            ],
            "deleteViewSort": [
                1,
                {
                    "input": [
                        257,
                        "DeleteViewSortInput!"
                    ]
                }
            ],
            "deleteWebhook": [
                764,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "deleteWorkspaceInvitation": [
                4,
                {
                    "appTokenId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyPageLayout": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyPageLayoutTab": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyPageLayoutWidget": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyView": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyViewField": [
                743,
                {
                    "input": [
                        260,
                        "DestroyViewFieldInput!"
                    ]
                }
            ],
            "destroyViewFieldGroup": [
                744,
                {
                    "input": [
                        259,
                        "DestroyViewFieldGroupInput!"
                    ]
                }
            ],
            "destroyViewFilter": [
                753,
                {
                    "input": [
                        261,
                        "DestroyViewFilterInput!"
                    ]
                }
            ],
            "destroyViewFilterGroup": [
                1,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "destroyViewGroup": [
                757,
                {
                    "input": [
                        262,
                        "DestroyViewGroupInput!"
                    ]
                }
            ],
            "destroyViewSort": [
                1,
                {
                    "input": [
                        263,
                        "DestroyViewSortInput!"
                    ]
                }
            ],
            "detachRecordFromInboxThread": [
                1,
                {
                    "input": [
                        363,
                        "InboxThreadRecordInput!"
                    ]
                }
            ],
            "disconnectConnectedAccount": [
                190,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "duplicateDashboard": [
                267,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "duplicateMessageList": [
                268,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "editSSOIdentityProvider": [
                269,
                {
                    "input": [
                        270,
                        "EditSsoInput!"
                    ]
                }
            ],
            "emailPasswordResetLink": [
                273,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "workspaceId": [
                        621
                    ]
                }
            ],
            "emitAppEvent": [
                280,
                {
                    "input": [
                        279,
                        "EmitAppEventInput!"
                    ]
                }
            ],
            "endSubscriptionTrialPeriod": [
                131
            ],
            "enqueueJob": [
                284,
                {
                    "input": [
                        282,
                        "EnqueueJobInput!"
                    ]
                }
            ],
            "enqueueJobs": [
                287,
                {
                    "input": [
                        285,
                        "EnqueueJobsInput!"
                    ]
                }
            ],
            "enrichWorkspaceCompany": [
                776
            ],
            "executeOneLogicFunction": [
                391,
                {
                    "input": [
                        302,
                        "ExecuteOneLogicFunctionInput!"
                    ]
                }
            ],
            "generate": [
                331,
                {
                    "input": [
                        330,
                        "GenerateInput!"
                    ]
                }
            ],
            "generateApiKeyToken": [
                50,
                {
                    "apiKeyId": [
                        621,
                        "UUID!"
                    ],
                    "expiresAt": [
                        4,
                        "String!"
                    ]
                }
            ],
            "generateFrontComponentApplicationTokenPair": [
                103,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "generatePlaygroundToken": [
                110
            ],
            "generateTransientToken": [
                602
            ],
            "generateTwoFactorAuthenticationBackupCodes": [
                616,
                {
                    "otp": [
                        4
                    ]
                }
            ],
            "generateTwoFactorAuthenticationRecoveryCode": [
                618,
                {
                    "otp": [
                        4
                    ],
                    "userId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "getAuthTokensFromLoginToken": [
                112,
                {
                    "loginToken": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAuthTokensFromOTP": [
                112,
                {
                    "captchaToken": [
                        4
                    ],
                    "loginToken": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ],
                    "otp": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAuthTokensFromSSOExchangeToken": [
                112,
                {
                    "ssoExchangeToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAuthTokensFromTwoFactorAuthenticationRecoveryCode": [
                619,
                {
                    "captchaToken": [
                        4
                    ],
                    "loginToken": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ],
                    "recoveryCode": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAuthorizationUrlForSSO": [
                333,
                {
                    "input": [
                        334,
                        "GetAuthorizationUrlForSSOInput!"
                    ]
                }
            ],
            "getLoginTokenFromCredentials": [
                396,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "locale": [
                        4
                    ],
                    "origin": [
                        4,
                        "String!"
                    ],
                    "password": [
                        4,
                        "String!"
                    ],
                    "verifyEmailRedirectPath": [
                        4
                    ]
                }
            ],
            "goBackToPreviousOnboardingStep": [
                458
            ],
            "grantApplicationCapabilities": [
                65,
                {
                    "input": [
                        343,
                        "GrantApplicationCapabilitiesInput!"
                    ]
                }
            ],
            "impersonate": [
                353,
                {
                    "userId": [
                        621,
                        "UUID!"
                    ],
                    "workspaceId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "ingestAppMessages": [
                371,
                {
                    "input": [
                        370,
                        "IngestAppMessagesInput!"
                    ]
                }
            ],
            "initiateOTPProvisioning": [
                373,
                {
                    "loginToken": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ]
                }
            ],
            "initiateOTPProvisioningForAuthenticatedUser": [
                373
            ],
            "installApplication": [
                58,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ],
                    "version": [
                        4
                    ]
                }
            ],
            "installMarketplaceApp": [
                1,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ],
                    "version": [
                        4
                    ]
                }
            ],
            "markAgentChatThreadAsDoneInChannel": [
                1,
                {
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "markAppChannelThreadAsRead": [
                1,
                {
                    "input": [
                        397,
                        "MarkAppChannelThreadAsReadInput!"
                    ]
                }
            ],
            "moveAgentChatThreadToChannel": [
                1,
                {
                    "channelId": [
                        621
                    ],
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "openDirectMessage": [
                621,
                {
                    "workspaceMemberId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "prepareGettingStartedWorkflow": [
                339,
                {
                    "stepActionKey": [
                        336,
                        "GettingStartedStepActionKey!"
                    ]
                }
            ],
            "purchaseCreditOneTimeTopUp": [
                128,
                {
                    "creditAmount": [
                        2,
                        "Int!"
                    ],
                    "idempotencyKey": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "refreshEnterpriseValidityToken": [
                1
            ],
            "releaseEnterpriseServerBinding": [
                289
            ],
            "removeAgentChatMessageReaction": [
                25,
                {
                    "emoji": [
                        4,
                        "String!"
                    ],
                    "messageId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "removeMetadataShare": [
                427,
                {
                    "metadata": [
                        578,
                        "ShareableMetadataInput!"
                    ],
                    "sharedWithRoleId": [
                        621
                    ],
                    "sharedWithUserWorkspaceId": [
                        621
                    ]
                }
            ],
            "removeQueryFromEventStream": [
                1,
                {
                    "input": [
                        522,
                        "RemoveQueryFromEventStreamInput!"
                    ]
                }
            ],
            "removeRecordShare": [
                514,
                {
                    "principal": [
                        511,
                        "RecordSharePrincipalInput!"
                    ],
                    "target": [
                        518,
                        "RecordTargetInput!"
                    ]
                }
            ],
            "removeRoleFromAgent": [
                1,
                {
                    "agentId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "renewApplicationToken": [
                103,
                {
                    "applicationRefreshToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "renewToken": [
                112,
                {
                    "appToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "reopenAgentChatThreadInChannel": [
                1,
                {
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "reportAppConnectionAuthFailure": [
                1,
                {
                    "input": [
                        523,
                        "ReportAppConnectionAuthFailureInput!"
                    ]
                }
            ],
            "resendEmailVerificationToken": [
                524,
                {
                    "affiliatePartnerName": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ]
                }
            ],
            "resendWorkspaceInvitation": [
                564,
                {
                    "appTokenId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "resetAiChatAssistantProfile": [
                34
            ],
            "resetCommandMenuItem": [
                184,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "resetNavigationMenuHomeToDefault": [
                438
            ],
            "resetPageLayoutTabToDefault": [
                469,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "resetPageLayoutToDefault": [
                463,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "resetPageLayoutWidgetToDefault": [
                472,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "resetTimelineActivityType": [
                597,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "retryChatMessage": [
                556,
                {
                    "modelId": [
                        4
                    ],
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "revokeAllOtherUserSessions": [
                2
            ],
            "revokeApiKey": [
                48,
                {
                    "input": [
                        525,
                        "RevokeApiKeyInput!"
                    ]
                }
            ],
            "revokeApplicationAuthorization": [
                1,
                {
                    "applicationAuthorizationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "revokeTwoFactorAuthenticationRecoveryCode": [
                1,
                {
                    "userId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "revokeUserSession": [
                1,
                {
                    "userSessionId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "revokeWorkspaceApplicationAuthorization": [
                1,
                {
                    "applicationAuthorizationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "rotateApplicationRegistrationClientSecret": [
                530,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "runAgent": [
                544,
                {
                    "input": [
                        540,
                        "RunAgentInput!"
                    ]
                }
            ],
            "runApplicationHealthCheck": [
                83,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "runMyApplicationHealthCheck": [
                83,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "runSettingsFormAi": [
                572,
                {
                    "input": [
                        546,
                        "RunSettingsFormAiInput!"
                    ]
                }
            ],
            "saveImapSmtpCaldavAccount": [
                350,
                {
                    "connectionParameters": [
                        271,
                        "EmailAccountConnectionParameters!"
                    ],
                    "handle": [
                        4,
                        "String!"
                    ],
                    "id": [
                        621
                    ]
                }
            ],
            "sendAppChannelMessage": [
                555,
                {
                    "input": [
                        554,
                        "SendAppChannelMessageInput!"
                    ]
                }
            ],
            "sendChatMessage": [
                556,
                {
                    "browsingContext": [
                        376
                    ],
                    "channelId": [
                        621
                    ],
                    "fileAttachments": [
                        318,
                        "[FileAttachmentInput!]"
                    ],
                    "isAssistantMentioned": [
                        1
                    ],
                    "isAssistantParticipant": [
                        1
                    ],
                    "mentionedWorkspaceMemberIds": [
                        621,
                        "[UUID!]"
                    ],
                    "messageId": [
                        621,
                        "UUID!"
                    ],
                    "modelId": [
                        4
                    ],
                    "quotedMessageId": [
                        621
                    ],
                    "recipientWorkspaceMemberIds": [
                        621,
                        "[UUID!]"
                    ],
                    "shouldAssistantReply": [
                        1
                    ],
                    "text": [
                        4,
                        "String!"
                    ],
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "sendEmail": [
                559,
                {
                    "input": [
                        558,
                        "SendEmailInput!"
                    ]
                }
            ],
            "sendInboxMessage": [
                563,
                {
                    "input": [
                        562,
                        "SendInboxMessageInput!"
                    ]
                }
            ],
            "sendInvitations": [
                564,
                {
                    "emails": [
                        4,
                        "[String!]!"
                    ],
                    "roleId": [
                        621
                    ]
                }
            ],
            "sendMessageCampaign": [
                566,
                {
                    "input": [
                        565,
                        "SendMessageCampaignInput!"
                    ]
                }
            ],
            "sendMessageCampaignTest": [
                561,
                {
                    "input": [
                        567,
                        "SendMessageCampaignTestInput!"
                    ]
                }
            ],
            "setAppKeyValue": [
                52,
                {
                    "input": [
                        569,
                        "SetAppKeyValueInput!"
                    ]
                }
            ],
            "setApplicationPrimaryPublicDomain": [
                493,
                {
                    "applicationId": [
                        4,
                        "String!"
                    ],
                    "publicDomainId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "setBillingPartnerCode": [
                135,
                {
                    "partnerCode": [
                        4,
                        "String!"
                    ]
                }
            ],
            "setEnterpriseKey": [
                289,
                {
                    "enterpriseKey": [
                        4,
                        "String!"
                    ]
                }
            ],
            "setInboxAttentionPreferences": [
                732,
                {
                    "input": [
                        570,
                        "SetInboxAttentionPreferencesInput!"
                    ]
                }
            ],
            "setMetadataShare": [
                427,
                {
                    "metadata": [
                        578,
                        "ShareableMetadataInput!"
                    ],
                    "sharedWithRoleId": [
                        621
                    ],
                    "sharedWithUserWorkspaceId": [
                        621
                    ]
                }
            ],
            "setRecordPrivate": [
                514,
                {
                    "isPrivate": [
                        1,
                        "Boolean!"
                    ],
                    "target": [
                        518,
                        "RecordTargetInput!"
                    ]
                }
            ],
            "setRecordShare": [
                514,
                {
                    "accessLevel": [
                        510,
                        "RecordShareAccessLevel!"
                    ],
                    "principal": [
                        511,
                        "RecordSharePrincipalInput!"
                    ],
                    "target": [
                        518,
                        "RecordTargetInput!"
                    ]
                }
            ],
            "setResourceCreditSubscriptionPrice": [
                151,
                {
                    "priceId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "signIn": [
                117,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "locale": [
                        4
                    ],
                    "password": [
                        4,
                        "String!"
                    ],
                    "verifyEmailRedirectPath": [
                        4
                    ]
                }
            ],
            "signOut": [
                1,
                {
                    "refreshToken": [
                        4
                    ]
                }
            ],
            "signUp": [
                117,
                {
                    "affiliatePartnerName": [
                        4
                    ],
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "locale": [
                        4
                    ],
                    "password": [
                        4,
                        "String!"
                    ],
                    "verifyEmailRedirectPath": [
                        4
                    ]
                }
            ],
            "signUpInNewWorkspace": [
                580,
                {
                    "input": [
                        581
                    ]
                }
            ],
            "signUpInWorkspace": [
                580,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "locale": [
                        4
                    ],
                    "password": [
                        4,
                        "String!"
                    ],
                    "verifyEmailRedirectPath": [
                        4
                    ],
                    "workspaceId": [
                        621
                    ],
                    "workspaceInviteHash": [
                        4
                    ],
                    "workspacePersonalInviteToken": [
                        4
                    ]
                }
            ],
            "skipSyncEmailOnboardingStep": [
                459,
                {
                    "isAutoSkipped": [
                        1,
                        "Boolean!"
                    ]
                }
            ],
            "snoozeAgentChatThreadInChannel": [
                1,
                {
                    "snoozedUntil": [
                        244,
                        "DateTime!"
                    ],
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "startAppChannelConversation": [
                555,
                {
                    "input": [
                        584,
                        "StartAppChannelConversationInput!"
                    ]
                }
            ],
            "startChannelSync": [
                169,
                {
                    "connectedAccountId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "startWorkspaceSetupChat": [
                585,
                {
                    "companyContext": [
                        376
                    ],
                    "personContext": [
                        376
                    ]
                }
            ],
            "stopAgentChatStream": [
                1,
                {
                    "threadId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "stopGenerate": [
                1,
                {
                    "input": [
                        586,
                        "StopGenerateInput!"
                    ]
                }
            ],
            "stopImpersonation": [
                587
            ],
            "switchBillingPlan": [
                151,
                {
                    "plan": [
                        138
                    ]
                }
            ],
            "switchSubscriptionInterval": [
                151
            ],
            "syncAppMessageFolders": [
                416,
                {
                    "input": [
                        594,
                        "SyncAppMessageFoldersInput!"
                    ]
                }
            ],
            "syncApplication": [
                787,
                {
                    "dryRun": [
                        1
                    ],
                    "inferDeletionFromMissingEntities": [
                        1
                    ],
                    "manifest": [
                        376,
                        "JSON!"
                    ]
                }
            ],
            "syncMarketplaceCatalog": [
                1
            ],
            "syncMcpServerTools": [
                404,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "trackAnalytics": [
                45,
                {
                    "event": [
                        4
                    ],
                    "name": [
                        4
                    ],
                    "properties": [
                        376
                    ],
                    "type": [
                        46,
                        "AnalyticsType!"
                    ]
                }
            ],
            "transferApplicationRegistrationOwnership": [
                98,
                {
                    "applicationRegistrationId": [
                        4,
                        "String!"
                    ],
                    "targetWorkspaceSubdomain": [
                        4,
                        "String!"
                    ]
                }
            ],
            "triggerAddPeopleToMessageListJob": [
                604,
                {
                    "input": [
                        603,
                        "TriggerAddPeopleToMessageListJobInput!"
                    ]
                }
            ],
            "triggerInstallApplication": [
                608,
                {
                    "input": [
                        605,
                        "TriggerInstallApplicationInput!"
                    ]
                }
            ],
            "triggerInstallApplicationJob": [
                607,
                {
                    "input": [
                        606,
                        "TriggerInstallApplicationJobInput!"
                    ]
                }
            ],
            "triggerUninstallApplication": [
                612,
                {
                    "input": [
                        609,
                        "TriggerUninstallApplicationInput!"
                    ]
                }
            ],
            "triggerUninstallApplicationJob": [
                611,
                {
                    "input": [
                        610,
                        "TriggerUninstallApplicationJobInput!"
                    ]
                }
            ],
            "triggerUpgradeApplication": [
                614,
                {
                    "input": [
                        613,
                        "TriggerUpgradeApplicationInput!"
                    ]
                }
            ],
            "uninstallApplication": [
                1,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "updateAgentChatChannel": [
                8,
                {
                    "channelId": [
                        621,
                        "UUID!"
                    ],
                    "input": [
                        626,
                        "UpdateAgentChatChannelInput!"
                    ]
                }
            ],
            "updateAgentChatThreadChannelInboxState": [
                1,
                {
                    "action": [
                        17,
                        "AgentChatInboxAction!"
                    ],
                    "snoozedUntil": [
                        244
                    ],
                    "threadIds": [
                        621,
                        "[UUID!]!"
                    ]
                }
            ],
            "updateAgentChatThreadInboxState": [
                20,
                {
                    "action": [
                        17,
                        "AgentChatInboxAction!"
                    ],
                    "snoozedUntil": [
                        244
                    ],
                    "threadIds": [
                        621,
                        "[UUID!]!"
                    ]
                }
            ],
            "updateApiKey": [
                48,
                {
                    "input": [
                        628,
                        "UpdateApiKeyInput!"
                    ]
                }
            ],
            "updateAppMessageChannel": [
                409,
                {
                    "input": [
                        629,
                        "UpdateAppMessageChannelInput!"
                    ]
                }
            ],
            "updateApplication": [
                58,
                {
                    "id": [
                        621,
                        "UUID!"
                    ],
                    "input": [
                        630,
                        "UpdateApplicationInput!"
                    ]
                }
            ],
            "updateApplicationRegistration": [
                98,
                {
                    "input": [
                        631,
                        "UpdateApplicationRegistrationInput!"
                    ]
                }
            ],
            "updateApplicationRegistrationVariable": [
                102,
                {
                    "input": [
                        633,
                        "UpdateApplicationRegistrationVariableInput!"
                    ]
                }
            ],
            "updateCalendarChannel": [
                153,
                {
                    "input": [
                        635,
                        "UpdateCalendarChannelInput!"
                    ]
                }
            ],
            "updateCommandMenuItem": [
                184,
                {
                    "input": [
                        637,
                        "UpdateCommandMenuItemInput!"
                    ]
                }
            ],
            "updateEmailGroupChannel": [
                409,
                {
                    "input": [
                        638,
                        "UpdateEmailGroupChannelInput!"
                    ]
                }
            ],
            "updateFrontComponent": [
                326,
                {
                    "input": [
                        640,
                        "UpdateFrontComponentInput!"
                    ]
                }
            ],
            "updateGettingStarted": [
                335,
                {
                    "input": [
                        642,
                        "UpdateGettingStartedInput!"
                    ]
                }
            ],
            "updateInboxNotificationSettings": [
                732,
                {
                    "input": [
                        643,
                        "UpdateInboxNotificationSettingsInput!"
                    ]
                }
            ],
            "updateLabPublicFeatureFlag": [
                304,
                {
                    "input": [
                        644,
                        "UpdateLabPublicFeatureFlagInput!"
                    ]
                }
            ],
            "updateManyNavigationMenuItems": [
                438,
                {
                    "inputs": [
                        657,
                        "[UpdateOneNavigationMenuItemInput!]!"
                    ]
                }
            ],
            "updateManyObjects": [
                441,
                {
                    "inputs": [
                        658,
                        "[UpdateOneObjectInput!]!"
                    ]
                }
            ],
            "updateManyViewGroups": [
                757,
                {
                    "inputs": [
                        684,
                        "[UpdateViewGroupInput!]!"
                    ]
                }
            ],
            "updateMcpServer": [
                404,
                {
                    "input": [
                        647,
                        "UpdateMcpServerInput!"
                    ]
                }
            ],
            "updateMessageChannel": [
                409,
                {
                    "input": [
                        649,
                        "UpdateMessageChannelInput!"
                    ]
                }
            ],
            "updateMessageFolder": [
                416,
                {
                    "input": [
                        651,
                        "UpdateMessageFolderInput!"
                    ]
                }
            ],
            "updateMessageFolders": [
                416,
                {
                    "input": [
                        653,
                        "UpdateMessageFoldersInput!"
                    ]
                }
            ],
            "updateMyUserApplicationVariable": [
                1,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ],
                    "key": [
                        4,
                        "String!"
                    ],
                    "value": [
                        4,
                        "String!"
                    ]
                }
            ],
            "updateNavigationMenuItem": [
                438,
                {
                    "input": [
                        657,
                        "UpdateOneNavigationMenuItemInput!"
                    ]
                }
            ],
            "updateOneAgent": [
                7,
                {
                    "input": [
                        627,
                        "UpdateAgentInput!"
                    ]
                }
            ],
            "updateOneApplicationVariable": [
                1,
                {
                    "applicationId": [
                        621
                    ],
                    "key": [
                        4,
                        "String!"
                    ],
                    "value": [
                        4,
                        "String!"
                    ]
                }
            ],
            "updateOneField": [
                306,
                {
                    "input": [
                        656,
                        "UpdateOneFieldMetadataInput!"
                    ]
                }
            ],
            "updateOneLogicFunction": [
                1,
                {
                    "input": [
                        645,
                        "UpdateLogicFunctionFromSourceInput!"
                    ]
                }
            ],
            "updateOneObject": [
                441,
                {
                    "input": [
                        658,
                        "UpdateOneObjectInput!"
                    ]
                }
            ],
            "updateOneRole": [
                527,
                {
                    "updateRoleInput": [
                        668,
                        "UpdateRoleInput!"
                    ]
                }
            ],
            "updatePageLayout": [
                463,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        661,
                        "UpdatePageLayoutInput!"
                    ]
                }
            ],
            "updatePageLayoutTab": [
                469,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        662,
                        "UpdatePageLayoutTabInput!"
                    ]
                }
            ],
            "updatePageLayoutWidget": [
                472,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        664,
                        "UpdatePageLayoutWidgetInput!"
                    ]
                }
            ],
            "updatePageLayoutWithTabsAndWidgets": [
                463,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        666,
                        "UpdatePageLayoutWithTabsInput!"
                    ]
                }
            ],
            "updatePasswordViaResetToken": [
                374,
                {
                    "newPassword": [
                        4,
                        "String!"
                    ],
                    "passwordResetToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "updateRelatedRecordPath": [
                519,
                {
                    "input": [
                        667,
                        "UpdateRelatedRecordPathInput!"
                    ]
                }
            ],
            "updateSkill": [
                582,
                {
                    "input": [
                        670,
                        "UpdateSkillInput!"
                    ]
                }
            ],
            "updateTabPresence": [
                1,
                {
                    "input": [
                        671,
                        "UpdateTabPresenceInput!"
                    ]
                }
            ],
            "updateTimelineActivityType": [
                597,
                {
                    "input": [
                        672,
                        "UpdateTimelineActivityTypeInput!"
                    ]
                }
            ],
            "updateUnsubscribeTopic": [
                624,
                {
                    "input": [
                        673,
                        "UpdateUnsubscribeTopicInput!"
                    ]
                }
            ],
            "updateUsageLimit": [
                715,
                {
                    "input": [
                        674,
                        "UpdateUsageLimitInput!"
                    ]
                }
            ],
            "updateUserCreditsFallback": [
                130,
                {
                    "userCreditsFallback": [
                        730,
                        "UserCreditsFallback!"
                    ]
                }
            ],
            "updateUserEmail": [
                1,
                {
                    "newEmail": [
                        4,
                        "String!"
                    ],
                    "otp": [
                        4
                    ],
                    "verifyEmailRedirectPath": [
                        4
                    ]
                }
            ],
            "updateValidationRule": [
                735,
                {
                    "input": [
                        675,
                        "UpdateValidationRuleInput!"
                    ]
                }
            ],
            "updateView": [
                740,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        686,
                        "UpdateViewInput!"
                    ]
                }
            ],
            "updateViewField": [
                743,
                {
                    "input": [
                        679,
                        "UpdateViewFieldInput!"
                    ]
                }
            ],
            "updateViewFieldGroup": [
                744,
                {
                    "input": [
                        677,
                        "UpdateViewFieldGroupInput!"
                    ]
                }
            ],
            "updateViewFilter": [
                753,
                {
                    "input": [
                        682,
                        "UpdateViewFilterInput!"
                    ]
                }
            ],
            "updateViewFilterGroup": [
                754,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "input": [
                        681,
                        "UpdateViewFilterGroupInput!"
                    ]
                }
            ],
            "updateViewGroup": [
                757,
                {
                    "input": [
                        684,
                        "UpdateViewGroupInput!"
                    ]
                }
            ],
            "updateViewSort": [
                761,
                {
                    "input": [
                        687,
                        "UpdateViewSortInput!"
                    ]
                }
            ],
            "updateWebhook": [
                764,
                {
                    "input": [
                        689,
                        "UpdateWebhookInput!"
                    ]
                }
            ],
            "updateWorkspace": [
                772,
                {
                    "data": [
                        693,
                        "UpdateWorkspaceInput!"
                    ]
                }
            ],
            "updateWorkspaceAllowedEmbeddingOrigins": [
                772,
                {
                    "data": [
                        691,
                        "UpdateWorkspaceAllowedEmbeddingOriginsInput!"
                    ]
                }
            ],
            "updateWorkspaceIframeMediaPermissions": [
                772,
                {
                    "data": [
                        692,
                        "UpdateWorkspaceIframeMediaPermissionsInput!"
                    ]
                }
            ],
            "updateWorkspaceMemberRole": [
                782,
                {
                    "roleId": [
                        621,
                        "UUID!"
                    ],
                    "workspaceMemberId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "updateWorkspaceMemberSettings": [
                1,
                {
                    "input": [
                        694,
                        "UpdateWorkspaceMemberSettingsInput!"
                    ]
                }
            ],
            "uploadAppTarball": [
                98,
                {
                    "file": [
                        695,
                        "Upload!"
                    ],
                    "universalIdentifier": [
                        4
                    ]
                }
            ],
            "uploadApplicationFile": [
                317,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ],
                    "file": [
                        695,
                        "Upload!"
                    ],
                    "fileFolder": [
                        319,
                        "FileFolder!"
                    ],
                    "filePath": [
                        4,
                        "String!"
                    ]
                }
            ],
            "uploadFilesFieldFileByUniversalIdentifier": [
                321,
                {
                    "fieldMetadataUniversalIdentifier": [
                        4,
                        "String!"
                    ],
                    "file": [
                        695,
                        "Upload!"
                    ]
                }
            ],
            "uploadNewWorkspaceLogo": [
                321,
                {
                    "file": [
                        695,
                        "Upload!"
                    ],
                    "workspaceId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "uploadWorkspaceLogo": [
                321,
                {
                    "file": [
                        695,
                        "Upload!"
                    ]
                }
            ],
            "uploadWorkspaceMemberProfilePicture": [
                321,
                {
                    "file": [
                        695,
                        "Upload!"
                    ]
                }
            ],
            "upsertFieldPermissions": [
                313,
                {
                    "upsertFieldPermissionsInput": [
                        696,
                        "UpsertFieldPermissionsInput!"
                    ]
                }
            ],
            "upsertFieldsWidget": [
                740,
                {
                    "input": [
                        699,
                        "UpsertFieldsWidgetInput!"
                    ]
                }
            ],
            "upsertObjectPermissions": [
                449,
                {
                    "upsertObjectPermissionsInput": [
                        700,
                        "UpsertObjectPermissionsInput!"
                    ]
                }
            ],
            "upsertPermissionFlags": [
                528,
                {
                    "upsertPermissionFlagsInput": [
                        701,
                        "UpsertPermissionFlagsInput!"
                    ]
                }
            ],
            "upsertRecordScopingRule": [
                509,
                {
                    "input": [
                        702,
                        "UpsertRecordScopingRuleInput!"
                    ]
                }
            ],
            "upsertRowLevelPermissionRules": [
                704,
                {
                    "input": [
                        703,
                        "UpsertRowLevelPermissionRulesInput!"
                    ]
                }
            ],
            "upsertViewWidget": [
                740,
                {
                    "input": [
                        705,
                        "UpsertViewWidgetInput!"
                    ]
                }
            ],
            "upsertWebPushSubscription": [
                1,
                {
                    "input": [
                        711,
                        "UpsertWebPushSubscriptionInput!"
                    ]
                }
            ],
            "validateApprovedAccessDomain": [
                106,
                {
                    "input": [
                        733,
                        "ValidateApprovedAccessDomainInput!"
                    ]
                }
            ],
            "verifyEmailAndGetLoginToken": [
                737,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "emailVerificationToken": [
                        4,
                        "String!"
                    ],
                    "origin": [
                        4,
                        "String!"
                    ]
                }
            ],
            "verifyEmailAndGetWorkspaceAgnosticToken": [
                117,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ],
                    "emailVerificationToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "verifyEmailingDomain": [
                275,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "verifyTwoFactorAuthenticationMethodForAuthenticatedUser": [
                738,
                {
                    "otp": [
                        4,
                        "String!"
                    ]
                }
            ],
            "__typename": [
                4
            ]
        },
        "NativeModelCapabilities": {
            "twitterSearch": [
                1
            ],
            "webSearch": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "NavigationMenuItem": {
            "agentChatChannelId": [
                621
            ],
            "agentId": [
                621
            ],
            "applicationId": [
                621
            ],
            "builtInSectionKey": [
                4
            ],
            "color": [
                4
            ],
            "conditionalAvailability": [
                376
            ],
            "createdAt": [
                244
            ],
            "folderId": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "inboxChannelId": [
                621
            ],
            "isActive": [
                1
            ],
            "link": [
                4
            ],
            "name": [
                4
            ],
            "nativePageKey": [
                4
            ],
            "pageLayoutId": [
                621
            ],
            "parentId": [
                621
            ],
            "position": [
                9
            ],
            "targetObjectMetadataId": [
                621
            ],
            "targetRecordId": [
                621
            ],
            "targetRecordIdentifier": [
                502
            ],
            "type": [
                439
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "userWorkspaceId": [
                621
            ],
            "viewId": [
                621
            ],
            "visibleItemLimit": [
                2
            ],
            "workflowId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "NavigationMenuItemType": {},
        "NotesConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "Object": {
            "applicationId": [
                621
            ],
            "color": [
                4
            ],
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "disabledObjectPermissionActions": [
                4
            ],
            "duplicateCriteria": [
                4
            ],
            "fields": [
                444,
                {
                    "filter": [
                        311,
                        "FieldFilter!"
                    ],
                    "paging": [
                        242,
                        "CursorPaging!"
                    ]
                }
            ],
            "fieldsList": [
                306
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "imageIdentifierFieldMetadataId": [
                621
            ],
            "indexMetadataList": [
                365
            ],
            "indexMetadatas": [
                446,
                {
                    "filter": [
                        368,
                        "IndexFilter!"
                    ],
                    "paging": [
                        242,
                        "CursorPaging!"
                    ]
                }
            ],
            "isActive": [
                1
            ],
            "isAuditLogged": [
                1
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isRemote": [
                1
            ],
            "isSearchable": [
                1
            ],
            "isSystem": [
                1
            ],
            "isUICreatable": [
                1
            ],
            "isUIEditable": [
                1
            ],
            "isUIReadOnly": [
                1
            ],
            "labelIdentifierFieldMetadataId": [
                621
            ],
            "labelPlural": [
                4
            ],
            "labelSingular": [
                4
            ],
            "namePlural": [
                4
            ],
            "nameSingular": [
                4
            ],
            "openRecordIn": [
                448
            ],
            "searchFieldMetadataList": [
                551
            ],
            "shortcut": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "ObjectConnection": {
            "edges": [
                443
            ],
            "pageInfo": [
                462
            ],
            "__typename": [
                4
            ]
        },
        "ObjectEdge": {
            "cursor": [
                194
            ],
            "node": [
                441
            ],
            "__typename": [
                4
            ]
        },
        "ObjectFieldsConnection": {
            "edges": [
                310
            ],
            "pageInfo": [
                462
            ],
            "__typename": [
                4
            ]
        },
        "ObjectFilter": {
            "and": [
                445
            ],
            "id": [
                622
            ],
            "isActive": [
                152
            ],
            "isRemote": [
                152
            ],
            "isSearchable": [
                152
            ],
            "isSystem": [
                152
            ],
            "isUICreatable": [
                152
            ],
            "isUIEditable": [
                152
            ],
            "isUIReadOnly": [
                152
            ],
            "or": [
                445
            ],
            "universalIdentifier": [
                622
            ],
            "__typename": [
                4
            ]
        },
        "ObjectIndexMetadatasConnection": {
            "edges": [
                366
            ],
            "pageInfo": [
                462
            ],
            "__typename": [
                4
            ]
        },
        "ObjectMetadataCommandMenuItemPayload": {
            "objectMetadataItemId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ObjectOpenRecordIn": {},
        "ObjectPermission": {
            "canDestroyObjectRecords": [
                1
            ],
            "canReadObjectRecords": [
                1
            ],
            "canSoftDeleteObjectRecords": [
                1
            ],
            "canUpdateObjectRecords": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "restrictedFields": [
                376
            ],
            "rowLevelPermissionPredicateGroups": [
                532
            ],
            "rowLevelPermissionPredicates": [
                531
            ],
            "uneditableFields": [
                621
            ],
            "unreadableFields": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ObjectPermissionInput": {
            "canDestroyObjectRecords": [
                1
            ],
            "canReadObjectRecords": [
                1
            ],
            "canSoftDeleteObjectRecords": [
                1
            ],
            "canUpdateObjectRecords": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ObjectRecordCount": {
            "objectNamePlural": [
                4
            ],
            "totalCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "ObjectRecordEvent": {
            "action": [
                243
            ],
            "objectNameSingular": [
                4
            ],
            "properties": [
                453
            ],
            "recordId": [
                4
            ],
            "userId": [
                4
            ],
            "workspaceMemberId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ObjectRecordEventProperties": {
            "after": [
                376
            ],
            "before": [
                376
            ],
            "diff": [
                376
            ],
            "updatedFields": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ObjectRecordEventWithQueryIds": {
            "objectRecordEvent": [
                452
            ],
            "queryIds": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ObjectRecordGroupByDateGranularity": {},
        "ObjectRecordsPermissions": {
            "canCreateAllRecords": [
                1
            ],
            "canDestroyAllRecords": [
                1
            ],
            "canReadAllRecords": [
                1
            ],
            "canReadSomeRecords": [
                1
            ],
            "canSoftDeleteAllRecords": [
                1
            ],
            "canUpdateAllRecords": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "restrictedFields": [
                376
            ],
            "rowLevelRecordsPermissions": [
                539
            ],
            "uneditableFields": [
                621
            ],
            "unreadableFields": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "OnboardingStatus": {},
        "OnboardingStepNavigation": {
            "onboardingStatus": [
                457
            ],
            "previousOnboardingStatus": [
                457
            ],
            "__typename": [
                4
            ]
        },
        "OnboardingStepSuccess": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "OpenRecordIn": {},
        "PageFilterValueInput": {
            "operand": [
                756
            ],
            "pageLayoutFilterId": [
                621
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PageInfo": {
            "endCursor": [
                194
            ],
            "hasNextPage": [
                1
            ],
            "hasPreviousPage": [
                1
            ],
            "startCursor": [
                194
            ],
            "__typename": [
                4
            ]
        },
        "PageLayout": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "defaultTabToFocusOnMobileAndSidePanelId": [
                621
            ],
            "deletedAt": [
                244
            ],
            "filters": [
                464
            ],
            "id": [
                621
            ],
            "isFirstTabPinned": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "tabs": [
                469
            ],
            "type": [
                471
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "width": [
                478
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutFilter": {
            "bindings": [
                465
            ],
            "defaultValue": [
                466
            ],
            "fieldMetadataId": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "position": [
                9
            ],
            "targetObjectMetadataId": [
                621
            ],
            "type": [
                468
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutFilterBinding": {
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "pageLayoutWidgetId": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutFilterDefaultValue": {
            "operand": [
                756
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutFilterDefaultValueInput": {
            "operand": [
                756
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutFilterType": {},
        "PageLayoutTab": {
            "applicationId": [
                621
            ],
            "conditionalAvailability": [
                376
            ],
            "createdAt": [
                244
            ],
            "deletedAt": [
                244
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isOverridden": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "layoutMode": [
                470
            ],
            "pageLayoutId": [
                621
            ],
            "position": [
                9
            ],
            "title": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "widgets": [
                472
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutTabLayoutMode": {},
        "PageLayoutType": {},
        "PageLayoutWidget": {
            "applicationGrantedIframeMediaPermissions": [
                348
            ],
            "applicationId": [
                621
            ],
            "applicationName": [
                4
            ],
            "conditionalAvailability": [
                376
            ],
            "conditionalAvailabilityExpression": [
                4
            ],
            "conditionalDisplay": [
                376
            ],
            "configuration": [
                765
            ],
            "createdAt": [
                244
            ],
            "deletedAt": [
                244
            ],
            "gridPosition": [
                345
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isOverridden": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "pageLayoutTabId": [
                621
            ],
            "position": [
                475
            ],
            "title": [
                4
            ],
            "type": [
                767
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutWidgetCanvasPosition": {
            "layoutMode": [
                470
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutWidgetGridPosition": {
            "column": [
                2
            ],
            "columnSpan": [
                2
            ],
            "layoutMode": [
                470
            ],
            "row": [
                2
            ],
            "rowSpan": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutWidgetPosition": {
            "on_PageLayoutWidgetCanvasPosition": [
                473
            ],
            "on_PageLayoutWidgetGridPosition": [
                474
            ],
            "on_PageLayoutWidgetVerticalListPosition": [
                477
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutWidgetVerticalListHeightBehavior": {},
        "PageLayoutWidgetVerticalListPosition": {
            "heightBehavior": [
                476
            ],
            "index": [
                2
            ],
            "layoutMode": [
                470
            ],
            "__typename": [
                4
            ]
        },
        "PageLayoutWidth": {},
        "PathCommandMenuItemPayload": {
            "path": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PermissionFlag": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "key": [
                4
            ],
            "label": [
                4
            ],
            "permissionType": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "PermissionFlagType": {},
        "PieChartConfiguration": {
            "aggregateFieldMetadataId": [
                621
            ],
            "aggregateOperation": [
                32
            ],
            "color": [
                4
            ],
            "configurationType": [
                766
            ],
            "dateGranularity": [
                455
            ],
            "description": [
                4
            ],
            "displayCategoryLabel": [
                1
            ],
            "displayDataLabel": [
                1
            ],
            "displayLegend": [
                1
            ],
            "filter": [
                376
            ],
            "firstDayOfTheWeek": [
                2
            ],
            "groupByFieldMetadataId": [
                621
            ],
            "groupBySubFieldName": [
                4
            ],
            "hideEmptyCategory": [
                1
            ],
            "manualSortOrder": [
                4
            ],
            "numberFormat": [
                171
            ],
            "orderBy": [
                344
            ],
            "showCenterMetric": [
                1
            ],
            "splitMultiValueFields": [
                1
            ],
            "timezone": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PieChartData": {
            "centerMetricRawValue": [
                4
            ],
            "data": [
                485
            ],
            "formattedToRawLookup": [
                376
            ],
            "hasTooManyGroups": [
                1
            ],
            "showCenterMetric": [
                1
            ],
            "showDataLabels": [
                1
            ],
            "showLegend": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "PieChartDataInput": {
            "configuration": [
                376
            ],
            "objectMetadataId": [
                621
            ],
            "pageFilterValues": [
                461
            ],
            "widgetId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "PieChartDataItem": {
            "key": [
                4
            ],
            "value": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "PlaceDetailsResult": {
            "city": [
                4
            ],
            "country": [
                4
            ],
            "location": [
                388
            ],
            "postcode": [
                4
            ],
            "state": [
                4
            ],
            "street": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PreviewMessageCampaignAudienceInput": {
            "listId": [
                4
            ],
            "unsubscribeTopicId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PreviewMessageCampaignSendInput": {
            "campaignId": [
                4
            ],
            "scheduledAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "PreviewMessageCampaignSendOutputDTO": {
            "audience": [
                164
            ],
            "blockers": [
                408
            ],
            "__typename": [
                4
            ]
        },
        "PublicApplicationRegistration": {
            "id": [
                621
            ],
            "isClaimingVerifiedClientName": [
                1
            ],
            "isVerified": [
                1
            ],
            "logoUrl": [
                4
            ],
            "name": [
                4
            ],
            "oAuthScopes": [
                4
            ],
            "websiteUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PublicCalendarChannel": {
            "connectedAccount": [
                190
            ],
            "connectedAccountId": [
                621
            ],
            "handle": [
                4
            ],
            "id": [
                621
            ],
            "visibility": [
                157
            ],
            "__typename": [
                4
            ]
        },
        "PublicConnectionParametersOutput": {
            "connectionSecurity": [
                272
            ],
            "host": [
                4
            ],
            "port": [
                9
            ],
            "username": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PublicDomain": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "domain": [
                4
            ],
            "id": [
                621
            ],
            "isValidated": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "PublicFeatureFlag": {
            "key": [
                305
            ],
            "metadata": [
                495
            ],
            "__typename": [
                4
            ]
        },
        "PublicFeatureFlagMetadata": {
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "imagePath": [
                4
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "PublicImapSmtpCaldavConnectionParameters": {
            "CALDAV": [
                492
            ],
            "IMAP": [
                492
            ],
            "SMTP": [
                492
            ],
            "__typename": [
                4
            ]
        },
        "PublicWorkspaceData": {
            "accentColor": [
                4
            ],
            "authBypassProviders": [
                108
            ],
            "authProviders": [
                109
            ],
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "logo": [
                4
            ],
            "uiScale": [
                4
            ],
            "workspaceUrls": [
                791
            ],
            "__typename": [
                4
            ]
        },
        "PublicWorkspaceDataSummary": {
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "logo": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Query": {
            "accessGroupPropagationProgress": [
                0
            ],
            "agentChatChannelRoles": [
                11
            ],
            "agentChatChannelSummaries": [
                12
            ],
            "agentChatChannelThreadIds": [
                14,
                {
                    "after": [
                        4
                    ],
                    "assignment": [
                        10
                    ],
                    "channelId": [
                        621,
                        "UUID!"
                    ],
                    "filter": [
                        13
                    ],
                    "first": [
                        2
                    ],
                    "status": [
                        15
                    ]
                }
            ],
            "agentChatChannels": [
                8
            ],
            "agentRunInsights": [
                28,
                {
                    "agentId": [
                        621,
                        "UUID!"
                    ],
                    "timeZone": [
                        4,
                        "String!"
                    ]
                }
            ],
            "agentRunSummaries": [
                29
            ],
            "agentRuns": [
                27,
                {
                    "agentId": [
                        621,
                        "UUID!"
                    ],
                    "limit": [
                        2,
                        "Int!"
                    ]
                }
            ],
            "aiChatUsage": [
                36
            ],
            "aiChatUserCreditsUsage": [
                37
            ],
            "apiKey": [
                48,
                {
                    "input": [
                        332,
                        "GetApiKeyInput!"
                    ]
                }
            ],
            "apiKeys": [
                48
            ],
            "appConnection": [
                51,
                {
                    "id": [
                        19,
                        "ID!"
                    ]
                }
            ],
            "appConnections": [
                51,
                {
                    "filter": [
                        385
                    ]
                }
            ],
            "appKeyValue": [
                52,
                {
                    "key": [
                        4,
                        "String!"
                    ],
                    "scope": [
                        53
                    ]
                }
            ],
            "appMessageChannels": [
                409,
                {
                    "filter": [
                        386
                    ]
                }
            ],
            "appMessageFolders": [
                416,
                {
                    "filter": [
                        387
                    ]
                }
            ],
            "applicationConnectedAccounts": [
                66,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "applicationConnectionProviders": [
                68,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "applicationCoreGraphqlSchema": [
                4,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "applicationRegistrationTarballUrl": [
                4,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "applicationSdkClientChecksums": [
                550,
                {
                    "applicationId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "barChartData": [
                120,
                {
                    "input": [
                        121,
                        "BarChartDataInput!"
                    ]
                }
            ],
            "billingApplicationConnectedAccountOwners": [
                127
            ],
            "billingPartnerCode": [
                135
            ],
            "billingPlans": [
                137
            ],
            "billingPortalSession": [
                144,
                {
                    "forPaymentMethodUpdate": [
                        1
                    ],
                    "returnUrlPath": [
                        4
                    ]
                }
            ],
            "calendarChannels": [
                491
            ],
            "callRecordingIdForCalendarEvent": [
                621,
                {
                    "calendarEventId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "callRecordingIdForCall": [
                621,
                {
                    "callId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "chatMessages": [
                23,
                {
                    "agentUniversalIdentifier": [
                        621
                    ],
                    "threadId": [
                        621
                    ],
                    "threadKey": [
                        4
                    ]
                }
            ],
            "chatStreamCatchupChunks": [
                173,
                {
                    "agentUniversalIdentifier": [
                        621
                    ],
                    "threadId": [
                        621
                    ],
                    "threadKey": [
                        4
                    ]
                }
            ],
            "chatThread": [
                18,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "checkUserExists": [
                176,
                {
                    "captchaToken": [
                        4
                    ],
                    "email": [
                        4,
                        "String!"
                    ]
                }
            ],
            "checkWorkspaceInviteHashIsValid": [
                781,
                {
                    "inviteHash": [
                        4,
                        "String!"
                    ]
                }
            ],
            "checkWorkspaceSubdomainAvailability": [
                588,
                {
                    "subdomain": [
                        4,
                        "String!"
                    ]
                }
            ],
            "commandMenuItem": [
                184,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "commandMenuItems": [
                184
            ],
            "compileEmailDocumentHtml": [
                187,
                {
                    "body": [
                        4,
                        "String!"
                    ],
                    "shouldPrettify": [
                        1
                    ]
                }
            ],
            "connectionChecks": [
                193,
                {
                    "connectionProviderId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "currentUser": [
                728
            ],
            "currentUserApplicationAuthorizations": [
                59
            ],
            "currentUserSessions": [
                731
            ],
            "currentWorkspace": [
                772
            ],
            "enterpriseCheckoutSession": [
                4,
                {
                    "billingInterval": [
                        4
                    ]
                }
            ],
            "enterprisePortalSession": [
                4,
                {
                    "returnUrlPath": [
                        4
                    ]
                }
            ],
            "enterpriseSubscriptionStatus": [
                290
            ],
            "eventLogs": [
                297,
                {
                    "input": [
                        296,
                        "EventLogQueryInput!"
                    ]
                }
            ],
            "exportApplication": [
                72,
                {
                    "shouldIncludeDependencies": [
                        1
                    ],
                    "shouldIncludeLogicFunctionSources": [
                        1
                    ],
                    "shouldIncludePublicAssets": [
                        1
                    ],
                    "shouldIncludeSourceDependencies": [
                        1
                    ],
                    "shouldIncludeSourceFiles": [
                        1
                    ],
                    "universalIdentifier": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "field": [
                306,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "fields": [
                308,
                {
                    "filter": [
                        311,
                        "FieldFilter!"
                    ],
                    "paging": [
                        242,
                        "CursorPaging!"
                    ]
                }
            ],
            "findApplicationFiles": [
                77,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findApplicationPendingDeferredOperationCount": [
                2,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationByClientId": [
                490,
                {
                    "clientId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationByUniversalIdentifier": [
                98,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findApplicationRegistrationMonitoring": [
                85,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "periodEnd": [
                        244
                    ],
                    "periodStart": [
                        244
                    ]
                }
            ],
            "findApplicationRegistrationStats": [
                100,
                {
                    "id": [
                        4,
                        "String!"
                    ],
                    "periodEnd": [
                        244
                    ],
                    "periodStart": [
                        244
                    ]
                }
            ],
            "findApplicationRegistrationVariables": [
                102,
                {
                    "applicationRegistrationId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findClaimableApplicationRegistration": [
                177,
                {
                    "sourcePackage": [
                        4
                    ],
                    "universalIdentifier": [
                        4
                    ]
                }
            ],
            "findInstallApplicationJobStatus": [
                379,
                {
                    "jobId": [
                        4
                    ],
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findManyAgents": [
                7
            ],
            "findManyApplicationRegistrations": [
                98
            ],
            "findManyApplications": [
                58
            ],
            "findManyEventMetadata": [
                300
            ],
            "findManyLogicFunctions": [
                389
            ],
            "findManyMarketplaceApps": [
                398,
                {
                    "universalIdentifiers": [
                        4,
                        "[String!]"
                    ]
                }
            ],
            "findManyPublicDomains": [
                493
            ],
            "findMarketplaceAppDetail": [
                399,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findOneAgent": [
                7,
                {
                    "input": [
                        22,
                        "AgentIdInput!"
                    ]
                }
            ],
            "findOneApplication": [
                58,
                {
                    "id": [
                        621
                    ],
                    "universalIdentifier": [
                        621
                    ]
                }
            ],
            "findOneApplicationRegistration": [
                98,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findOneLogicFunction": [
                389,
                {
                    "input": [
                        393,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "findUninstallApplicationJobStatus": [
                379,
                {
                    "jobId": [
                        4
                    ],
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findUpgradeApplicationJobStatus": [
                379,
                {
                    "jobId": [
                        4
                    ],
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findWorkspaceAiStats": [
                774
            ],
            "findWorkspaceFromInviteHash": [
                779,
                {
                    "inviteHash": [
                        4,
                        "String!"
                    ]
                }
            ],
            "findWorkspaceInvitations": [
                780
            ],
            "frontComponent": [
                326,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "frontComponents": [
                326
            ],
            "getAddressDetails": [
                486,
                {
                    "placeId": [
                        4,
                        "String!"
                    ],
                    "token": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAiSystemPromptPreview": [
                42
            ],
            "getApiKeyRoles": [
                527
            ],
            "getApprovedAccessDomains": [
                106
            ],
            "getAutoCompleteAddress": [
                114,
                {
                    "address": [
                        4,
                        "String!"
                    ],
                    "country": [
                        4
                    ],
                    "isFieldCity": [
                        1
                    ],
                    "token": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getAvailablePackages": [
                376,
                {
                    "input": [
                        393,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "getConnectedImapSmtpCaldavAccount": [
                192,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "getEmailingDomains": [
                275
            ],
            "getInviteSuggestions": [
                375
            ],
            "getJobs": [
                379,
                {
                    "jobIds": [
                        4,
                        "[String!]!"
                    ]
                }
            ],
            "getLogicFunctionSourceCode": [
                4,
                {
                    "input": [
                        393,
                        "LogicFunctionIdInput!"
                    ]
                }
            ],
            "getPageLayout": [
                463,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutTab": [
                469,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutTabs": [
                469,
                {
                    "pageLayoutId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutWidget": [
                472,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getPageLayoutWidgets": [
                472,
                {
                    "pageLayoutTabId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getPageLayouts": [
                463,
                {
                    "objectMetadataId": [
                        4
                    ],
                    "pageLayoutType": [
                        471
                    ]
                }
            ],
            "getPermissionFlags": [
                480
            ],
            "getPublicWorkspaceDataByDomain": [
                497,
                {
                    "origin": [
                        4
                    ]
                }
            ],
            "getPublicWorkspaceDataById": [
                498,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "getResourceCreditUsage": [
                143
            ],
            "getRole": [
                527,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "getRoles": [
                527
            ],
            "getSSOIdentityProviders": [
                323
            ],
            "getToolIndex": [
                601
            ],
            "getToolInputSchema": [
                376,
                {
                    "toolName": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getUsageAnalytics": [
                712,
                {
                    "input": [
                        713
                    ]
                }
            ],
            "getView": [
                740,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewField": [
                743,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFieldGroup": [
                744,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFieldGroups": [
                744,
                {
                    "viewId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFields": [
                743,
                {
                    "viewId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFilter": [
                753,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFilterGroup": [
                754,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewFilterGroups": [
                754,
                {
                    "viewId": [
                        4
                    ]
                }
            ],
            "getViewFilters": [
                753,
                {
                    "viewId": [
                        4
                    ]
                }
            ],
            "getViewGroup": [
                757,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewGroups": [
                757,
                {
                    "viewId": [
                        4
                    ]
                }
            ],
            "getViewSort": [
                761,
                {
                    "id": [
                        4,
                        "String!"
                    ]
                }
            ],
            "getViewSorts": [
                761,
                {
                    "viewId": [
                        4
                    ]
                }
            ],
            "getViews": [
                740,
                {
                    "objectMetadataId": [
                        4
                    ],
                    "viewTypes": [
                        763,
                        "[ViewType!]"
                    ]
                }
            ],
            "getWorkspaceCreationDefaults": [
                777
            ],
            "gettingStartedProgress": [
                335
            ],
            "gettingStartedWorkflowPreviews": [
                340
            ],
            "githubClaimAuthorizationUrl": [
                4,
                {
                    "applicationRegistrationId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "inboxAttention": [
                354
            ],
            "isApplicationStopped": [
                1,
                {
                    "applicationUniversalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "lineChartData": [
                381,
                {
                    "input": [
                        382,
                        "LineChartDataInput!"
                    ]
                }
            ],
            "listPlans": [
                137
            ],
            "mcpServer": [
                404,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "mcpServers": [
                404
            ],
            "messageSuppressions": [
                421,
                {
                    "input": [
                        324,
                        "FindMessageSuppressionsInput!"
                    ]
                }
            ],
            "metadataSharing": [
                427,
                {
                    "metadata": [
                        578,
                        "ShareableMetadataInput!"
                    ]
                }
            ],
            "metadataTranslations": [
                428,
                {
                    "input": [
                        431,
                        "MetadataTranslationsInput!"
                    ]
                }
            ],
            "minimalMetadata": [
                432
            ],
            "mostlyEmptyFieldMetadataIds": [
                621,
                {
                    "objectMetadataId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "myApplicationPreferences": [
                97
            ],
            "myCalendarChannels": [
                153,
                {
                    "connectedAccountId": [
                        621
                    ]
                }
            ],
            "myConnectedAccounts": [
                190
            ],
            "myMessageChannels": [
                409,
                {
                    "connectedAccountId": [
                        621
                    ]
                }
            ],
            "myMessageFolders": [
                416,
                {
                    "messageChannelId": [
                        621
                    ]
                }
            ],
            "myUserApplicationVariables": [
                783
            ],
            "navigationMenuItem": [
                438,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "navigationMenuItems": [
                438
            ],
            "object": [
                441,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "objectRecordCounts": [
                451
            ],
            "objects": [
                442,
                {
                    "filter": [
                        445,
                        "ObjectFilter!"
                    ],
                    "paging": [
                        242,
                        "CursorPaging!"
                    ]
                }
            ],
            "onlineWorkspaceMemberIds": [
                621
            ],
            "pieChartData": [
                483,
                {
                    "input": [
                        484,
                        "PieChartDataInput!"
                    ]
                }
            ],
            "previewMessageCampaignAudience": [
                164,
                {
                    "input": [
                        487,
                        "PreviewMessageCampaignAudienceInput!"
                    ]
                }
            ],
            "previewMessageCampaignSend": [
                489,
                {
                    "input": [
                        488,
                        "PreviewMessageCampaignSendInput!"
                    ]
                }
            ],
            "publicMarketplaceAppDetail": [
                399,
                {
                    "universalIdentifier": [
                        4,
                        "String!"
                    ]
                }
            ],
            "publicMarketplaceApps": [
                398
            ],
            "recordPermissions": [
                504,
                {
                    "targets": [
                        518,
                        "[RecordTargetInput!]!"
                    ]
                }
            ],
            "recordScopingRules": [
                509,
                {
                    "roleId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "recordSharing": [
                514,
                {
                    "target": [
                        518,
                        "RecordTargetInput!"
                    ]
                }
            ],
            "relatedRecordPaths": [
                519
            ],
            "rolesBypassingChannelVisibility": [
                529
            ],
            "skill": [
                582,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "skills": [
                582
            ],
            "timelineActivityTypes": [
                597
            ],
            "twoFactorAuthenticationBackupCodeStatus": [
                615
            ],
            "twoFactorAuthenticationRecoveryStatus": [
                620,
                {
                    "userId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "unsubscribeTopics": [
                624
            ],
            "usageLimits": [
                715
            ],
            "usageQuotaDefinitions": [
                719
            ],
            "usageQuotaScopeConsumption": [
                721,
                {
                    "input": [
                        722,
                        "UsageQuotaScopeInput!"
                    ]
                }
            ],
            "usageQuotasWithConsumption": [
                723
            ],
            "validatePasswordResetToken": [
                734,
                {
                    "passwordResetToken": [
                        4,
                        "String!"
                    ]
                }
            ],
            "validationRules": [
                735,
                {
                    "objectMetadataId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "validationRulesReadingField": [
                735,
                {
                    "fieldMetadataId": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "webhook": [
                764,
                {
                    "id": [
                        621,
                        "UUID!"
                    ]
                }
            ],
            "webhooks": [
                764
            ],
            "workspaceApplicationAuthorizations": [
                59,
                {
                    "applicationId": [
                        621
                    ]
                }
            ],
            "workspaceApplicationConnectedMemberCounts": [
                67
            ],
            "__typename": [
                4
            ]
        },
        "RatioAggregateConfig": {
            "fieldMetadataId": [
                621
            ],
            "optionValue": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RecordExport": {
            "downloadPath": [
                4
            ],
            "errorMessage": [
                4
            ],
            "filename": [
                4
            ],
            "id": [
                621
            ],
            "progress": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "RecordIdentifier": {
            "id": [
                621
            ],
            "imageIdentifier": [
                4
            ],
            "labelIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RecordPermissionsDTO": {
            "canDelete": [
                1
            ],
            "canRead": [
                1
            ],
            "canSoftDelete": [
                1
            ],
            "canUpdate": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "RecordPermissionsResult": {
            "objectMetadataId": [
                621
            ],
            "permissions": [
                503
            ],
            "recordId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RecordScopingCondition": {
            "column": [
                4
            ],
            "currentWorkspaceMemberField": [
                4
            ],
            "operator": [
                4
            ],
            "relatedRecords": [
                507
            ],
            "staticValue": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "RecordScopingConditionInput": {
            "column": [
                4
            ],
            "currentWorkspaceMemberField": [
                4
            ],
            "operator": [
                4
            ],
            "relatedRecords": [
                508
            ],
            "staticValue": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "RecordScopingRelatedRecords": {
            "conditions": [
                505
            ],
            "logicalOperator": [
                4
            ],
            "matchColumn": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RecordScopingRelatedRecordsInput": {
            "conditions": [
                506
            ],
            "logicalOperator": [
                4
            ],
            "matchColumn": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RecordScopingRule": {
            "conditions": [
                505
            ],
            "id": [
                621
            ],
            "logicalOperator": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RecordShareAccessLevel": {},
        "RecordSharePrincipalInput": {
            "roleId": [
                621
            ],
            "workspaceMemberId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RecordSharePrincipalType": {},
        "RecordShareRowCause": {},
        "RecordSharingDTO": {
            "canManageSharing": [
                1
            ],
            "hasManagedGeneralAccess": [
                1
            ],
            "isPrivate": [
                1
            ],
            "isShareable": [
                1
            ],
            "permissions": [
                503
            ],
            "roles": [
                516
            ],
            "shares": [
                515
            ],
            "__typename": [
                4
            ]
        },
        "RecordSharingGrantDTO": {
            "accessLevel": [
                510
            ],
            "id": [
                19
            ],
            "principalId": [
                621
            ],
            "principalRoleId": [
                621
            ],
            "principalType": [
                512
            ],
            "rowCause": [
                513
            ],
            "__typename": [
                4
            ]
        },
        "RecordSharingRoleDTO": {
            "canRead": [
                1
            ],
            "canUpdate": [
                1
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RecordTableConfiguration": {
            "configurationType": [
                766
            ],
            "isUIEditable": [
                1
            ],
            "recordLimit": [
                2
            ],
            "viewId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RecordTargetInput": {
            "objectMetadataId": [
                621
            ],
            "recordId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RelatedRecordPath": {
            "firstFieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isInherent": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "secondFieldMetadataId": [
                621
            ],
            "thirdFieldMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "Relation": {
            "sourceFieldMetadata": [
                306
            ],
            "sourceObjectMetadata": [
                441
            ],
            "targetFieldMetadata": [
                306
            ],
            "targetObjectMetadata": [
                441
            ],
            "type": [
                521
            ],
            "__typename": [
                4
            ]
        },
        "RelationType": {},
        "RemoveQueryFromEventStreamInput": {
            "eventStreamId": [
                4
            ],
            "queryId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ReportAppConnectionAuthFailureInput": {
            "id": [
                19
            ],
            "reason": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ResendEmailVerificationToken": {
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "RevokeApiKeyInput": {
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RichTextBody": {
            "blocknote": [
                4
            ],
            "markdown": [
                4
            ],
            "tiptap": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Role": {
            "agents": [
                7
            ],
            "apiKeys": [
                49
            ],
            "applicationId": [
                621
            ],
            "areRecordPermissionsEditable": [
                1
            ],
            "canAccessAllAgentChatChannels": [
                1
            ],
            "canAccessAllInboxChannels": [
                1
            ],
            "canAccessAllTools": [
                1
            ],
            "canBeAssignedToAgents": [
                1
            ],
            "canBeAssignedToApiKeys": [
                1
            ],
            "canBeAssignedToUsers": [
                1
            ],
            "canDestroyAllObjectRecords": [
                1
            ],
            "canReadAllObjectRecords": [
                1
            ],
            "canSoftDeleteAllObjectRecords": [
                1
            ],
            "canUpdateAllObjectRecords": [
                1
            ],
            "canUpdateAllSettings": [
                1
            ],
            "description": [
                4
            ],
            "fieldPermissions": [
                313
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isEditable": [
                1
            ],
            "label": [
                4
            ],
            "objectPermissions": [
                449
            ],
            "permissionFlags": [
                528
            ],
            "rowLevelPermissionFieldPermissions": [
                313
            ],
            "rowLevelPermissionPredicateGroups": [
                532
            ],
            "rowLevelPermissionPredicates": [
                531
            ],
            "rowLevelPermissionRules": [
                535
            ],
            "universalIdentifier": [
                621
            ],
            "workspaceMembers": [
                782
            ],
            "__typename": [
                4
            ]
        },
        "RolePermissionFlag": {
            "flag": [
                4
            ],
            "id": [
                621
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RolesBypassingChannelVisibility": {
            "calendarEvents": [
                170
            ],
            "messages": [
                170
            ],
            "__typename": [
                4
            ]
        },
        "RotateClientSecret": {
            "clientSecret": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionPredicate": {
            "fieldMetadataId": [
                4
            ],
            "id": [
                4
            ],
            "objectMetadataId": [
                4
            ],
            "operand": [
                534
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                9
            ],
            "relationFieldMetadataId": [
                4
            ],
            "roleId": [
                4
            ],
            "rowLevelPermissionPredicateGroupId": [
                4
            ],
            "rowLevelPermissionRuleId": [
                4
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "workspaceMemberFieldMetadataId": [
                4
            ],
            "workspaceMemberRelationFieldMetadataId": [
                4
            ],
            "workspaceMemberRelationFilterFieldMetadataId": [
                4
            ],
            "workspaceMemberRelationFilterValues": [
                4
            ],
            "workspaceMemberSubFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionPredicateGroup": {
            "canDestroyRecords": [
                1
            ],
            "canReadRecords": [
                1
            ],
            "canSoftDeleteRecords": [
                1
            ],
            "canUpdateRecords": [
                1
            ],
            "id": [
                4
            ],
            "logicalOperator": [
                533
            ],
            "objectMetadataId": [
                4
            ],
            "parentRowLevelPermissionPredicateGroupId": [
                4
            ],
            "positionInRowLevelPermissionPredicateGroup": [
                9
            ],
            "roleId": [
                4
            ],
            "rowLevelPermissionRuleId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionPredicateGroupLogicalOperator": {},
        "RowLevelPermissionPredicateOperand": {},
        "RowLevelPermissionRule": {
            "canCreateRecords": [
                1
            ],
            "canDestroyRecords": [
                1
            ],
            "canReadRecords": [
                1
            ],
            "canSoftDeleteRecords": [
                1
            ],
            "canUpdateRecords": [
                1
            ],
            "id": [
                621
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionRuleInput": {
            "canCreateRecords": [
                1
            ],
            "canDestroyRecords": [
                1
            ],
            "canReadRecords": [
                1
            ],
            "canSoftDeleteRecords": [
                1
            ],
            "canUpdateRecords": [
                1
            ],
            "id": [
                621
            ],
            "predicateGroups": [
                537
            ],
            "predicates": [
                538
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionRulePredicateGroupInput": {
            "id": [
                621
            ],
            "logicalOperator": [
                533
            ],
            "position": [
                9
            ],
            "predicateGroups": [
                537
            ],
            "predicates": [
                538
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelPermissionRulePredicateInput": {
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                534
            ],
            "position": [
                9
            ],
            "relationFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "workspaceMemberFieldMetadataId": [
                4
            ],
            "workspaceMemberRelationFieldMetadataId": [
                621
            ],
            "workspaceMemberRelationFilterFieldMetadataId": [
                621
            ],
            "workspaceMemberRelationFilterValues": [
                4
            ],
            "workspaceMemberSubFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RowLevelRecordsPermissions": {
            "canCreateRecords": [
                1
            ],
            "canDestroyRecords": [
                1
            ],
            "canReadRecords": [
                1
            ],
            "canSoftDeleteRecords": [
                1
            ],
            "canUpdateRecords": [
                1
            ],
            "predicateGroups": [
                532
            ],
            "predicates": [
                531
            ],
            "ruleId": [
                621
            ],
            "uneditableFields": [
                621
            ],
            "unreadableFields": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RunAgentInput": {
            "additionalInstructions": [
                4
            ],
            "agentUniversalIdentifier": [
                4
            ],
            "input": [
                542
            ],
            "messages": [
                542
            ],
            "prompt": [
                4
            ],
            "responseFormat": [
                376
            ],
            "runAsWorkspaceMemberId": [
                621
            ],
            "thread": [
                545
            ],
            "waitForCompletion": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "RunAgentMessageAttachmentInput": {
            "fileId": [
                621
            ],
            "filename": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RunAgentMessageInput": {
            "attachments": [
                541
            ],
            "content": [
                4
            ],
            "role": [
                543
            ],
            "__typename": [
                4
            ]
        },
        "RunAgentMessageRole": {},
        "RunAgentResult": {
            "error": [
                4
            ],
            "result": [
                376
            ],
            "runId": [
                621
            ],
            "status": [
                4
            ],
            "success": [
                1
            ],
            "threadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "RunAgentThreadInput": {
            "key": [
                4
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "RunSettingsFormAiInput": {
            "form": [
                376
            ],
            "formType": [
                571
            ],
            "messages": [
                542
            ],
            "modelId": [
                4
            ],
            "runId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "SSOConnection": {
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "status": [
                549
            ],
            "type": [
                346
            ],
            "__typename": [
                4
            ]
        },
        "SSOIdentityProvider": {
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "status": [
                549
            ],
            "type": [
                346
            ],
            "__typename": [
                4
            ]
        },
        "SSOIdentityProviderStatus": {},
        "SdkClientChecksums": {
            "core": [
                4
            ],
            "metadata": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SearchField": {
            "createdAt": [
                244
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "position": [
                9
            ],
            "tsVectorFieldMetadataId": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "SendAppChannelMessageAttachmentInput": {
            "id": [
                621
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendAppChannelMessageEmailInput": {
            "bcc": [
                4
            ],
            "body": [
                4
            ],
            "cc": [
                4
            ],
            "inReplyTo": [
                4
            ],
            "subject": [
                4
            ],
            "to": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendAppChannelMessageInput": {
            "attachments": [
                552
            ],
            "email": [
                553
            ],
            "idempotencyKey": [
                621
            ],
            "messageChannelId": [
                621
            ],
            "messageThreadId": [
                621
            ],
            "text": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendAppChannelMessageOutput": {
            "messageId": [
                621
            ],
            "messageThreadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "SendChatMessageResult": {
            "mentionedParticipantWorkspaceMemberIds": [
                621
            ],
            "messageId": [
                4
            ],
            "queued": [
                1
            ],
            "recipientParticipantWorkspaceMemberIds": [
                621
            ],
            "streamId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendEmailAttachmentInput": {
            "id": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendEmailInput": {
            "bcc": [
                4
            ],
            "body": [
                4
            ],
            "cc": [
                4
            ],
            "connectedAccountId": [
                4
            ],
            "draftMessageId": [
                4
            ],
            "files": [
                557
            ],
            "fromHandle": [
                4
            ],
            "inReplyTo": [
                4
            ],
            "subject": [
                4
            ],
            "targetRecord": [
                560
            ],
            "to": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendEmailOutput": {
            "error": [
                4
            ],
            "messageThreadId": [
                4
            ],
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "SendEmailTargetRecordInput": {
            "objectNameSingular": [
                4
            ],
            "recordId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "SendEmailViaDomainOutput": {
            "messageId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SendInboxMessageInput": {
            "assigneeWorkspaceMemberId": [
                621
            ],
            "idempotencyKey": [
                4
            ],
            "inboxChannelUniversalIdentifier": [
                621
            ],
            "text": [
                4
            ],
            "threadKey": [
                4
            ],
            "title": [
                4
            ],
            "toolCall": [
                376
            ],
            "toolCalls": [
                376
            ],
            "workspaceMemberIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "SendInboxMessageResult": {
            "threadId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "SendInvitations": {
            "errors": [
                4
            ],
            "result": [
                780
            ],
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "SendMessageCampaignInput": {
            "campaignId": [
                4
            ],
            "scheduledAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "SendMessageCampaignOutputDTO": {
            "audience": [
                164
            ],
            "campaignId": [
                4
            ],
            "queuedCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "SendMessageCampaignTestInput": {
            "body": [
                4
            ],
            "fromAddress": [
                4
            ],
            "subject": [
                4
            ],
            "toAddress": [
                4
            ],
            "unsubscribeTopicId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Sentry": {
            "dsn": [
                4
            ],
            "environment": [
                4
            ],
            "release": [
                4
            ],
            "tracesSampleRate": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "SetAppKeyValueInput": {
            "key": [
                4
            ],
            "scope": [
                53
            ],
            "value": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "SetInboxAttentionPreferencesInput": {
            "preferences": [
                361
            ],
            "__typename": [
                4
            ]
        },
        "SettingsFormAiFormType": {},
        "SettingsFormAiResult": {
            "error": [
                4
            ],
            "formUpdate": [
                376
            ],
            "object": [
                376
            ],
            "runId": [
                621
            ],
            "success": [
                1
            ],
            "text": [
                4
            ],
            "usage": [
                41
            ],
            "__typename": [
                4
            ]
        },
        "SettingsMenuItem": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "frontComponentId": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "position": [
                9
            ],
            "scope": [
                574
            ],
            "slug": [
                4
            ],
            "title": [
                4
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "SettingsMenuItemScope": {},
        "SetupOIDCSsoInput": {
            "clientID": [
                4
            ],
            "clientSecret": [
                4
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SetupSAMLSsoInput": {
            "certificate": [
                4
            ],
            "fingerprint": [
                4
            ],
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "ssoURL": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SetupSso": {
            "id": [
                621
            ],
            "issuer": [
                4
            ],
            "name": [
                4
            ],
            "status": [
                549
            ],
            "type": [
                346
            ],
            "__typename": [
                4
            ]
        },
        "ShareableMetadataInput": {
            "metadataId": [
                621
            ],
            "metadataName": [
                579
            ],
            "__typename": [
                4
            ]
        },
        "ShareableMetadataName": {},
        "SignUp": {
            "isEmailVerified": [
                1
            ],
            "loginToken": [
                110
            ],
            "workspace": [
                792
            ],
            "__typename": [
                4
            ]
        },
        "SignUpInNewWorkspaceInput": {
            "affiliatePartnerName": [
                4
            ],
            "captchaToken": [
                4
            ],
            "displayName": [
                4
            ],
            "subdomain": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Skill": {
            "applicationId": [
                621
            ],
            "content": [
                4
            ],
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isCustom": [
                1
            ],
            "isSystem": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "StandaloneRichTextConfiguration": {
            "body": [
                526
            ],
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "StartAppChannelConversationInput": {
            "idempotencyKey": [
                621
            ],
            "messageChannelId": [
                621
            ],
            "personId": [
                621
            ],
            "text": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "StartWorkspaceSetupChatResult": {
            "outcome": [
                790
            ],
            "thread": [
                18
            ],
            "__typename": [
                4
            ]
        },
        "StopGenerateInput": {
            "runId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "StopImpersonation": {
            "canRestoreImpersonatorSession": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "SubdomainAvailabilityDTO": {
            "available": [
                1
            ],
            "isValid": [
                1
            ],
            "suggestedSubdomain": [
                4
            ],
            "suggestedSubdomains": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "Subscription": {
            "eventLogsLive": [
                298,
                {
                    "fieldFilters": [
                        292,
                        "[EventLogFieldFilterInput!]"
                    ],
                    "table": [
                        299,
                        "EventLogTable!"
                    ]
                }
            ],
            "exportQueryResults": [
                501,
                {
                    "input": [
                        303,
                        "ExportQueryResultsInput!"
                    ]
                }
            ],
            "exportRecords": [
                501,
                {
                    "input": [
                        226,
                        "CreateRecordExportInput!"
                    ]
                }
            ],
            "logicFunctionLogs": [
                394,
                {
                    "input": [
                        395,
                        "LogicFunctionLogsInput!"
                    ]
                }
            ],
            "onAgentChatEvent": [
                16,
                {
                    "agentUniversalIdentifier": [
                        621
                    ],
                    "runId": [
                        621
                    ],
                    "threadId": [
                        621
                    ],
                    "threadKey": [
                        4
                    ]
                }
            ],
            "onEventSubscription": [
                301,
                {
                    "eventStreamId": [
                        4,
                        "String!"
                    ]
                }
            ],
            "__typename": [
                4
            ]
        },
        "SubscriptionInterval": {},
        "SubscriptionStatus": {},
        "Support": {
            "supportDriver": [
                593
            ],
            "supportFrontChatId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "SupportDriver": {},
        "SyncAppMessageFoldersInput": {
            "folders": [
                55
            ],
            "messageChannelId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "TabPresenceStatus": {},
        "TasksConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "TimelineActivityType": {
            "action": [
                4
            ],
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "emit": [
                598
            ],
            "frontComponentUniversalIdentifier": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "objectUniversalIdentifier": [
                621
            ],
            "replacesTimelineActivityTypeUniversalIdentifier": [
                621
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "TimelineActivityTypeEmit": {
            "objectUniversalIdentifier": [
                621
            ],
            "on": [
                4
            ],
            "through": [
                599
            ],
            "__typename": [
                4
            ]
        },
        "TimelineActivityTypeEmitThrough": {
            "happensAtFieldUniversalIdentifier": [
                621
            ],
            "relationFieldUniversalIdentifier": [
                621
            ],
            "triggerFieldUniversalIdentifiers": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "TimelineConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "ToolIndexEntry": {
            "category": [
                4
            ],
            "description": [
                4
            ],
            "frontComponentId": [
                4
            ],
            "icon": [
                4
            ],
            "inputSchema": [
                376
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "objectName": [
                4
            ],
            "operation": [
                4
            ],
            "widgetName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TransientToken": {
            "transientToken": [
                110
            ],
            "__typename": [
                4
            ]
        },
        "TriggerAddPeopleToMessageListJobInput": {
            "messageListId": [
                621
            ],
            "personFilter": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "TriggerAddPeopleToMessageListJobResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerInstallApplicationInput": {
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerInstallApplicationJobInput": {
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerInstallApplicationJobResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerInstallApplicationResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUninstallApplicationInput": {
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUninstallApplicationJobInput": {
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUninstallApplicationJobResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUninstallApplicationResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUpgradeApplicationInput": {
            "targetVersion": [
                4
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TriggerUpgradeApplicationResult": {
            "jobId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationBackupCodeStatus": {
            "remainingBackupCodeCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationBackupCodes": {
            "backupCodes": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationMethodSummary": {
            "status": [
                4
            ],
            "strategy": [
                4
            ],
            "twoFactorAuthenticationMethodId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationRecoveryCode": {
            "expiresAt": [
                244
            ],
            "recoveryCode": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationRecoveryCodeRedemption": {
            "isTwoFactorAuthenticationReset": [
                1
            ],
            "provisioningUri": [
                4
            ],
            "tokens": [
                111
            ],
            "__typename": [
                4
            ]
        },
        "TwoFactorAuthenticationRecoveryStatus": {
            "hasVerifiedTwoFactorAuthenticationMethod": [
                1
            ],
            "isAwaitingRecoveryEnrollment": [
                1
            ],
            "pendingRecoveryCodeExpiresAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "UUID": {},
        "UUIDFilterComparison": {
            "eq": [
                621
            ],
            "gt": [
                621
            ],
            "gte": [
                621
            ],
            "iLike": [
                621
            ],
            "in": [
                621
            ],
            "is": [
                1
            ],
            "isNot": [
                1
            ],
            "like": [
                621
            ],
            "lt": [
                621
            ],
            "lte": [
                621
            ],
            "neq": [
                621
            ],
            "notILike": [
                621
            ],
            "notIn": [
                621
            ],
            "notLike": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UnsubscribeHostnameStatus": {},
        "UnsubscribeTopic": {
            "createdAt": [
                244
            ],
            "description": [
                4
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "updatedAt": [
                244
            ],
            "visibility": [
                625
            ],
            "__typename": [
                4
            ]
        },
        "UnsubscribeTopicVisibility": {},
        "UpdateAgentChatChannelInput": {
            "color": [
                4
            ],
            "icon": [
                4
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "roleIds": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpdateAgentInput": {
            "avatarColor": [
                4
            ],
            "avatarFace": [
                4
            ],
            "avatarShape": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isPrivate": [
                1
            ],
            "label": [
                4
            ],
            "modelConfiguration": [
                376
            ],
            "modelId": [
                4
            ],
            "name": [
                4
            ],
            "prompt": [
                4
            ],
            "responseFormat": [
                376
            ],
            "roleId": [
                621
            ],
            "triggers": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApiKeyInput": {
            "expiresAt": [
                4
            ],
            "id": [
                621
            ],
            "name": [
                4
            ],
            "revokedAt": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateAppMessageChannelInput": {
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "isSyncEnabled": [
                1
            ],
            "messagingProviderUniversalIdentifier": [
                621
            ],
            "visibility": [
                415
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApplicationInput": {
            "autoUpgrade": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApplicationRegistrationInput": {
            "id": [
                4
            ],
            "update": [
                632
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApplicationRegistrationPayload": {
            "name": [
                4
            ],
            "oAuthRedirectUris": [
                4
            ],
            "oAuthScopes": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApplicationRegistrationVariableInput": {
            "id": [
                4
            ],
            "update": [
                634
            ],
            "__typename": [
                4
            ]
        },
        "UpdateApplicationRegistrationVariablePayload": {
            "description": [
                4
            ],
            "resetValue": [
                1
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateCalendarChannelInput": {
            "id": [
                621
            ],
            "update": [
                636
            ],
            "__typename": [
                4
            ]
        },
        "UpdateCalendarChannelInputUpdates": {
            "contactAutoCreationPolicy": [
                154
            ],
            "excludePrivateEvents": [
                1
            ],
            "isContactAutoCreationEnabled": [
                1
            ],
            "isSyncEnabled": [
                1
            ],
            "visibility": [
                157
            ],
            "__typename": [
                4
            ]
        },
        "UpdateCommandMenuItemInput": {
            "availabilityCoreObjectName": [
                4
            ],
            "availabilityNativePageKey": [
                4
            ],
            "availabilityObjectMetadataId": [
                621
            ],
            "availabilityType": [
                185
            ],
            "engineComponentKey": [
                281
            ],
            "hotKeys": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isPinned": [
                1
            ],
            "label": [
                4
            ],
            "pageLayoutId": [
                621
            ],
            "position": [
                9
            ],
            "shortLabel": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateEmailGroupChannelInput": {
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpdateFieldInput": {
            "defaultValue": [
                376
            ],
            "description": [
                4
            ],
            "formula": [
                376
            ],
            "icon": [
                4
            ],
            "isActive": [
                1
            ],
            "isAuditLogged": [
                1
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isNullable": [
                1
            ],
            "isSearchable": [
                1
            ],
            "isSystem": [
                1
            ],
            "isUIEditable": [
                1
            ],
            "isUIReadOnly": [
                1
            ],
            "isUnique": [
                1
            ],
            "label": [
                4
            ],
            "morphRelationsUpdatePayload": [
                376
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "options": [
                376
            ],
            "settings": [
                376
            ],
            "translations": [
                429
            ],
            "universalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateFrontComponentInput": {
            "id": [
                621
            ],
            "update": [
                641
            ],
            "__typename": [
                4
            ]
        },
        "UpdateFrontComponentInputUpdates": {
            "description": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateGettingStartedInput": {
            "completedStepActionKey": [
                336
            ],
            "completedStepChatThreadId": [
                4
            ],
            "isHidden": [
                1
            ],
            "selectedStepActionKey": [
                336
            ],
            "snoozedUntil": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateInboxNotificationSettingsInput": {
            "isInboxNotificationPreviewEnabled": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UpdateLabPublicFeatureFlagInput": {
            "publicFeatureFlag": [
                4
            ],
            "value": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UpdateLogicFunctionFromSourceInput": {
            "id": [
                621
            ],
            "update": [
                646
            ],
            "__typename": [
                4
            ]
        },
        "UpdateLogicFunctionFromSourceInputUpdates": {
            "cronTriggerSettings": [
                376
            ],
            "databaseEventTriggerSettings": [
                376
            ],
            "description": [
                4
            ],
            "handlerName": [
                4
            ],
            "httpRouteTriggerSettings": [
                376
            ],
            "name": [
                4
            ],
            "sourceHandlerCode": [
                4
            ],
            "sourceHandlerPath": [
                4
            ],
            "timeoutSeconds": [
                9
            ],
            "toolTriggerSettings": [
                376
            ],
            "workflowActionTriggerSettings": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMcpServerInput": {
            "id": [
                621
            ],
            "update": [
                648
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMcpServerInputUpdates": {
            "connectionProviderId": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "signInScope": [
                196
            ],
            "url": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMessageChannelInput": {
            "id": [
                621
            ],
            "update": [
                650
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMessageChannelInputUpdates": {
            "contactAutoCreationPolicy": [
                410
            ],
            "excludeGroupEmails": [
                1
            ],
            "excludeNonProfessionalEmails": [
                1
            ],
            "isContactAutoCreationEnabled": [
                1
            ],
            "isSyncEnabled": [
                1
            ],
            "messageFolderImportPolicy": [
                417
            ],
            "visibility": [
                415
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMessageFolderInput": {
            "id": [
                621
            ],
            "update": [
                652
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMessageFolderInputUpdates": {
            "isSynced": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UpdateMessageFoldersInput": {
            "ids": [
                621
            ],
            "update": [
                652
            ],
            "__typename": [
                4
            ]
        },
        "UpdateNavigationMenuItemInput": {
            "color": [
                4
            ],
            "conditionalAvailability": [
                376
            ],
            "folderId": [
                621
            ],
            "icon": [
                4
            ],
            "isActive": [
                1
            ],
            "link": [
                4
            ],
            "name": [
                4
            ],
            "pageLayoutId": [
                621
            ],
            "parentId": [
                621
            ],
            "position": [
                9
            ],
            "visibleItemLimit": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "UpdateObjectPayload": {
            "color": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "imageIdentifierFieldMetadataId": [
                621
            ],
            "isActive": [
                1
            ],
            "isLabelSyncedWithName": [
                1
            ],
            "isSearchable": [
                1
            ],
            "labelIdentifierFieldMetadataId": [
                621
            ],
            "labelPlural": [
                4
            ],
            "labelSingular": [
                4
            ],
            "namePlural": [
                4
            ],
            "nameSingular": [
                4
            ],
            "openRecordIn": [
                448
            ],
            "shortcut": [
                4
            ],
            "translations": [
                429
            ],
            "__typename": [
                4
            ]
        },
        "UpdateOneFieldMetadataInput": {
            "id": [
                621
            ],
            "update": [
                639
            ],
            "__typename": [
                4
            ]
        },
        "UpdateOneNavigationMenuItemInput": {
            "id": [
                621
            ],
            "update": [
                654
            ],
            "__typename": [
                4
            ]
        },
        "UpdateOneObjectInput": {
            "id": [
                621
            ],
            "update": [
                655
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutFilterBindingInput": {
            "fieldMetadataId": [
                621
            ],
            "pageLayoutWidgetId": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutFilterInput": {
            "bindings": [
                659
            ],
            "defaultValue": [
                467
            ],
            "fieldMetadataId": [
                621
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "label": [
                4
            ],
            "position": [
                9
            ],
            "targetObjectMetadataId": [
                621
            ],
            "type": [
                468
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutInput": {
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "type": [
                471
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutTabInput": {
            "conditionalAvailability": [
                376
            ],
            "icon": [
                4
            ],
            "layoutMode": [
                470
            ],
            "position": [
                9
            ],
            "title": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutTabWithWidgetsInput": {
            "conditionalAvailability": [
                376
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "layoutMode": [
                470
            ],
            "position": [
                9
            ],
            "title": [
                4
            ],
            "widgets": [
                665
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutWidgetInput": {
            "conditionalAvailability": [
                376
            ],
            "configuration": [
                376
            ],
            "isActive": [
                1
            ],
            "objectMetadataId": [
                621
            ],
            "pageLayoutTabId": [
                621
            ],
            "position": [
                376
            ],
            "title": [
                4
            ],
            "type": [
                767
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutWidgetWithIdInput": {
            "conditionalAvailability": [
                376
            ],
            "configuration": [
                376
            ],
            "id": [
                621
            ],
            "objectMetadataId": [
                621
            ],
            "pageLayoutTabId": [
                621
            ],
            "position": [
                376
            ],
            "title": [
                4
            ],
            "type": [
                767
            ],
            "__typename": [
                4
            ]
        },
        "UpdatePageLayoutWithTabsInput": {
            "filters": [
                660
            ],
            "isFirstTabPinned": [
                1
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "tabs": [
                663
            ],
            "type": [
                471
            ],
            "__typename": [
                4
            ]
        },
        "UpdateRelatedRecordPathInput": {
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isInherent": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UpdateRoleInput": {
            "id": [
                621
            ],
            "update": [
                669
            ],
            "__typename": [
                4
            ]
        },
        "UpdateRolePayload": {
            "canAccessAllAgentChatChannels": [
                1
            ],
            "canAccessAllInboxChannels": [
                1
            ],
            "canAccessAllTools": [
                1
            ],
            "canBeAssignedToAgents": [
                1
            ],
            "canBeAssignedToApiKeys": [
                1
            ],
            "canBeAssignedToUsers": [
                1
            ],
            "canDestroyAllObjectRecords": [
                1
            ],
            "canReadAllObjectRecords": [
                1
            ],
            "canSoftDeleteAllObjectRecords": [
                1
            ],
            "canUpdateAllObjectRecords": [
                1
            ],
            "canUpdateAllSettings": [
                1
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "label": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateSkillInput": {
            "content": [
                4
            ],
            "description": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateTabPresenceInput": {
            "status": [
                595
            ],
            "tabId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateTimelineActivityTypeInput": {
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "label": [
                4
            ],
            "translations": [
                429
            ],
            "__typename": [
                4
            ]
        },
        "UpdateUnsubscribeTopicInput": {
            "description": [
                4
            ],
            "id": [
                4
            ],
            "name": [
                4
            ],
            "visibility": [
                625
            ],
            "__typename": [
                4
            ]
        },
        "UpdateUsageLimitInput": {
            "id": [
                621
            ],
            "payload": [
                231
            ],
            "__typename": [
                4
            ]
        },
        "UpdateValidationRuleInput": {
            "id": [
                621
            ],
            "update": [
                676
            ],
            "__typename": [
                4
            ]
        },
        "UpdateValidationRuleInputUpdates": {
            "description": [
                4
            ],
            "errorFieldMetadataId": [
                621
            ],
            "expression": [
                4
            ],
            "icon": [
                4
            ],
            "isActive": [
                1
            ],
            "message": [
                4
            ],
            "name": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFieldGroupInput": {
            "id": [
                621
            ],
            "update": [
                678
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFieldGroupInputUpdates": {
            "isCollapsedByDefault": [
                1
            ],
            "isVisible": [
                1
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFieldInput": {
            "id": [
                621
            ],
            "update": [
                680
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFieldInputUpdates": {
            "aggregateOperation": [
                32
            ],
            "conditionalAvailability": [
                376
            ],
            "isVisible": [
                1
            ],
            "label": [
                4
            ],
            "position": [
                9
            ],
            "relationScope": [
                750
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "size": [
                9
            ],
            "viewFieldGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFilterGroupInput": {
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentViewFilterGroupId": [
                621
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "viewId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFilterInput": {
            "id": [
                621
            ],
            "update": [
                683
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewFilterInputUpdates": {
            "fieldMetadataId": [
                621
            ],
            "operand": [
                756
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "viewFilterGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewGroupInput": {
            "id": [
                621
            ],
            "update": [
                685
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewGroupInputUpdates": {
            "fieldMetadataId": [
                621
            ],
            "fieldValue": [
                4
            ],
            "isVisible": [
                1
            ],
            "position": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewInput": {
            "anyFieldFilterValue": [
                4
            ],
            "calendarEndFieldMetadataId": [
                621
            ],
            "calendarFieldMetadataId": [
                621
            ],
            "calendarLayout": [
                741
            ],
            "groupLoadLimit": [
                2
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isCompact": [
                1
            ],
            "isPrivate": [
                1
            ],
            "kanbanAggregateOperation": [
                32
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                621
            ],
            "kanbanColumnWidth": [
                2
            ],
            "listPinnedFieldMetadataId": [
                621
            ],
            "mainGroupByFieldMetadataId": [
                621
            ],
            "name": [
                4
            ],
            "openRecordIn": [
                759
            ],
            "position": [
                9
            ],
            "shouldDisplayGroupsAsTabs": [
                1
            ],
            "shouldHideEmptyGroups": [
                1
            ],
            "translations": [
                429
            ],
            "type": [
                763
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewSortInput": {
            "id": [
                621
            ],
            "update": [
                688
            ],
            "__typename": [
                4
            ]
        },
        "UpdateViewSortInputUpdates": {
            "direction": [
                762
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWebhookInput": {
            "id": [
                621
            ],
            "update": [
                690
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWebhookInputUpdates": {
            "description": [
                4
            ],
            "operations": [
                4
            ],
            "roleId": [
                621
            ],
            "secret": [
                4
            ],
            "targetUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWorkspaceAllowedEmbeddingOriginsInput": {
            "operation": [
                4
            ],
            "origin": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWorkspaceIframeMediaPermissionsInput": {
            "camera": [
                1
            ],
            "microphone": [
                1
            ],
            "origin": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWorkspaceInput": {
            "accentColor": [
                4
            ],
            "aiAdditionalInstructions": [
                4
            ],
            "aiAgentModelTier": [
                40
            ],
            "aiChatAssistantProfile": [
                35
            ],
            "aiChatDirectMessageAssistantMode": [
                33
            ],
            "aiChatInboxAssistantMode": [
                33
            ],
            "aiChatModelTier": [
                40
            ],
            "aiDataPolicy": [
                39
            ],
            "aiEvaluationModelId": [
                4
            ],
            "aiModelIdByTier": [
                376
            ],
            "allowImpersonation": [
                1
            ],
            "customDomain": [
                4
            ],
            "defaultRoleId": [
                621
            ],
            "displayName": [
                4
            ],
            "editableProfileFields": [
                4
            ],
            "eventLogRetentionDays": [
                9
            ],
            "inviteHash": [
                4
            ],
            "isAutoModelSelectionEnabled": [
                1
            ],
            "isCampaignClickTrackingEnabled": [
                1
            ],
            "isCampaignOpenTrackingEnabled": [
                1
            ],
            "isGoogleAuthBypassEnabled": [
                1
            ],
            "isGoogleAuthEnabled": [
                1
            ],
            "isInternalImportEnabled": [
                1
            ],
            "isInternalMessagesImportEnabled": [
                1
            ],
            "isMicrosoftAuthBypassEnabled": [
                1
            ],
            "isMicrosoftAuthEnabled": [
                1
            ],
            "isPasswordAuthBypassEnabled": [
                1
            ],
            "isPasswordAuthEnabled": [
                1
            ],
            "isPublicInviteLinkEnabled": [
                1
            ],
            "isTwoFactorAuthenticationEnforced": [
                1
            ],
            "logo": [
                4
            ],
            "subdomain": [
                4
            ],
            "trashRetentionDays": [
                9
            ],
            "uiScale": [
                4
            ],
            "workspaceDiscoverability": [
                778
            ],
            "__typename": [
                4
            ]
        },
        "UpdateWorkspaceMemberSettingsInput": {
            "update": [
                376
            ],
            "workspaceMemberId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "Upload": {},
        "UpsertFieldPermissionsInput": {
            "fieldPermissions": [
                314
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertFieldsWidgetFieldInput": {
            "conditionalAvailability": [
                376
            ],
            "fieldMetadataId": [
                621
            ],
            "isVisible": [
                1
            ],
            "position": [
                9
            ],
            "viewFieldId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertFieldsWidgetGroupInput": {
            "fields": [
                697
            ],
            "id": [
                621
            ],
            "isCollapsedByDefault": [
                1
            ],
            "isVisible": [
                1
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UpsertFieldsWidgetInput": {
            "fields": [
                697
            ],
            "groups": [
                698
            ],
            "widgetId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertObjectPermissionsInput": {
            "objectPermissions": [
                450
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertPermissionFlagsInput": {
            "permissionFlagKeys": [
                4
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertRecordScopingRuleInput": {
            "conditions": [
                506
            ],
            "logicalOperator": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertRowLevelPermissionRulesInput": {
            "objectMetadataId": [
                621
            ],
            "roleId": [
                621
            ],
            "rules": [
                536
            ],
            "__typename": [
                4
            ]
        },
        "UpsertRowLevelPermissionRulesResult": {
            "predicateGroups": [
                532
            ],
            "predicates": [
                531
            ],
            "rules": [
                535
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetInput": {
            "view": [
                709
            ],
            "viewFields": [
                706
            ],
            "viewFilterGroups": [
                707
            ],
            "viewFilters": [
                708
            ],
            "viewSorts": [
                710
            ],
            "widgetId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetViewFieldInput": {
            "aggregateOperation": [
                32
            ],
            "fieldMetadataId": [
                621
            ],
            "isVisible": [
                1
            ],
            "position": [
                9
            ],
            "size": [
                9
            ],
            "viewFieldId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetViewFilterGroupInput": {
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentViewFilterGroupId": [
                621
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetViewFilterInput": {
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                756
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "viewFilterGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetViewSettingsInput": {
            "calendarEndFieldMetadataId": [
                621
            ],
            "calendarFieldMetadataId": [
                621
            ],
            "calendarLayout": [
                741
            ],
            "kanbanAggregateOperation": [
                32
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                621
            ],
            "kanbanColumnWidth": [
                2
            ],
            "mainGroupByFieldMetadataId": [
                621
            ],
            "openRecordIn": [
                759
            ],
            "shouldHideEmptyGroups": [
                1
            ],
            "type": [
                763
            ],
            "__typename": [
                4
            ]
        },
        "UpsertViewWidgetViewSortInput": {
            "direction": [
                762
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UpsertWebPushSubscriptionInput": {
            "browserAuthSecret": [
                4
            ],
            "browserPublicKey": [
                4
            ],
            "endpoint": [
                4
            ],
            "vapidPublicKey": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UsageAnalytics": {
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "timeSeries": [
                725
            ],
            "usageByApplication": [
                714
            ],
            "usageByModel": [
                714
            ],
            "usageByOperationType": [
                714
            ],
            "usageByUser": [
                714
            ],
            "userDailyUsage": [
                727
            ],
            "__typename": [
                4
            ]
        },
        "UsageAnalyticsInput": {
            "operationTypes": [
                717
            ],
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "userWorkspaceId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UsageBreakdownItem": {
            "creditsUsed": [
                9
            ],
            "key": [
                4
            ],
            "label": [
                4
            ],
            "userCreditsUsed": [
                9
            ],
            "workspaceCreditsUsed": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UsageLimit": {
            "burstValue": [
                125
            ],
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "limitKind": [
                4
            ],
            "limitValue": [
                125
            ],
            "operationType": [
                717
            ],
            "periodCount": [
                2
            ],
            "periodUnit": [
                4
            ],
            "resourceType": [
                724
            ],
            "spenderId": [
                4
            ],
            "spenderType": [
                4
            ],
            "unit": [
                726
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "UsageLimitOperationDefinition": {
            "allowedUnits": [
                726
            ],
            "operationType": [
                717
            ],
            "__typename": [
                4
            ]
        },
        "UsageOperationType": {},
        "UsageQuotaDefinition": {
            "allowedOperations": [
                716
            ],
            "allowedSpenderTypes": [
                4
            ],
            "limitKind": [
                4
            ],
            "operatorOnlyScopes": [
                720
            ],
            "resourceType": [
                724
            ],
            "__typename": [
                4
            ]
        },
        "UsageQuotaDefinitions": {
            "definitions": [
                718
            ],
            "hasAllowancePeriod": [
                1
            ],
            "isIntraWorkspaceLimitEntitled": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "UsageQuotaOperatorOnlyScope": {
            "operationType": [
                717
            ],
            "periodUnit": [
                4
            ],
            "spenderType": [
                4
            ],
            "unit": [
                726
            ],
            "__typename": [
                4
            ]
        },
        "UsageQuotaScopeConsumption": {
            "consumedValue": [
                125
            ],
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "UsageQuotaScopeInput": {
            "operationType": [
                717
            ],
            "periodUnit": [
                4
            ],
            "resourceType": [
                724
            ],
            "spenderId": [
                4
            ],
            "spenderType": [
                4
            ],
            "unit": [
                726
            ],
            "__typename": [
                4
            ]
        },
        "UsageQuotaWithConsumption": {
            "consumedValue": [
                125
            ],
            "id": [
                621
            ],
            "isEnforced": [
                1
            ],
            "limitValue": [
                125
            ],
            "operationType": [
                717
            ],
            "periodEnd": [
                244
            ],
            "periodStart": [
                244
            ],
            "periodUnit": [
                4
            ],
            "remainingValue": [
                125
            ],
            "resourceType": [
                724
            ],
            "spenderId": [
                4
            ],
            "spenderLabel": [
                4
            ],
            "spenderType": [
                4
            ],
            "unit": [
                726
            ],
            "__typename": [
                4
            ]
        },
        "UsageResourceType": {},
        "UsageTimeSeries": {
            "creditsUsed": [
                9
            ],
            "date": [
                4
            ],
            "workspaceCreditsUsed": [
                9
            ],
            "__typename": [
                4
            ]
        },
        "UsageUnit": {},
        "UsageUserDaily": {
            "dailyUsage": [
                725
            ],
            "userWorkspaceId": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "User": {
            "availableWorkspaces": [
                116
            ],
            "canAccessFullAdminPanel": [
                1
            ],
            "canDeleteUser": [
                1
            ],
            "canImpersonate": [
                1
            ],
            "createdAt": [
                244
            ],
            "currentUserWorkspace": [
                732
            ],
            "currentWorkspace": [
                772
            ],
            "deletedAt": [
                244
            ],
            "deletedWorkspaceMembers": [
                258
            ],
            "disabled": [
                1
            ],
            "email": [
                4
            ],
            "firstName": [
                4
            ],
            "hasPassword": [
                1
            ],
            "id": [
                621
            ],
            "isEmailVerified": [
                1
            ],
            "isWorkspaceCreator": [
                1
            ],
            "lastName": [
                4
            ],
            "locale": [
                4
            ],
            "onboardingStatus": [
                457
            ],
            "previousOnboardingStatus": [
                457
            ],
            "supportUserHash": [
                4
            ],
            "updatedAt": [
                244
            ],
            "userVars": [
                377
            ],
            "userWorkspaces": [
                732
            ],
            "workspaceMember": [
                782
            ],
            "workspaceMembers": [
                782
            ],
            "workspaces": [
                732
            ],
            "__typename": [
                4
            ]
        },
        "UserApplicationVariableValue": {
            "description": [
                4
            ],
            "isDeprecated": [
                1
            ],
            "isRequired": [
                1
            ],
            "isSecret": [
                1
            ],
            "key": [
                4
            ],
            "label": [
                4
            ],
            "options": [
                376
            ],
            "type": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "UserCreditsFallback": {},
        "UserSession": {
            "authProvider": [
                4
            ],
            "city": [
                4
            ],
            "country": [
                4
            ],
            "createdAt": [
                244
            ],
            "expiresAt": [
                244
            ],
            "id": [
                621
            ],
            "ipAddress": [
                4
            ],
            "isCurrent": [
                1
            ],
            "isImpersonating": [
                1
            ],
            "lastActiveAt": [
                244
            ],
            "region": [
                4
            ],
            "userAgent": [
                4
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "UserWorkspace": {
            "createdAt": [
                244
            ],
            "deletedAt": [
                244
            ],
            "id": [
                621
            ],
            "inboxAttentionPreferences": [
                357
            ],
            "inboxNotificationLevel": [
                4
            ],
            "isImpersonating": [
                1
            ],
            "isInboxNotificationPreviewEnabled": [
                1
            ],
            "locale": [
                4
            ],
            "objectRecordsPermissions": [
                456
            ],
            "permissionFlags": [
                481
            ],
            "twoFactorAuthenticationMethodSummary": [
                617
            ],
            "updatedAt": [
                244
            ],
            "user": [
                728
            ],
            "userId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ValidateApprovedAccessDomainInput": {
            "approvedAccessDomainId": [
                621
            ],
            "validationToken": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ValidatePasswordResetToken": {
            "email": [
                4
            ],
            "hasPassword": [
                1
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ValidationRule": {
            "description": [
                4
            ],
            "errorFieldMetadataId": [
                621
            ],
            "expression": [
                4
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "message": [
                4
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "VerificationRecord": {
            "key": [
                4
            ],
            "priority": [
                9
            ],
            "status": [
                4
            ],
            "type": [
                4
            ],
            "value": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "VerifyEmailAndGetLoginToken": {
            "loginToken": [
                110
            ],
            "workspaceUrls": [
                791
            ],
            "__typename": [
                4
            ]
        },
        "VerifyTwoFactorAuthenticationMethod": {
            "backupCodes": [
                4
            ],
            "success": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "VersionDistributionEntry": {
            "count": [
                2
            ],
            "version": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "View": {
            "anyFieldFilterValue": [
                4
            ],
            "applicationId": [
                621
            ],
            "calendarEndFieldMetadataId": [
                621
            ],
            "calendarFieldMetadataId": [
                621
            ],
            "calendarLayout": [
                741
            ],
            "createdAt": [
                244
            ],
            "createdByUserWorkspaceId": [
                621
            ],
            "groupLoadLimit": [
                2
            ],
            "icon": [
                4
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isCompact": [
                1
            ],
            "isCustom": [
                1
            ],
            "isPrivate": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "kanbanAggregateOperation": [
                32
            ],
            "kanbanAggregateOperationFieldMetadataId": [
                621
            ],
            "kanbanColumnWidth": [
                2
            ],
            "key": [
                758
            ],
            "listPinnedFieldMetadataId": [
                621
            ],
            "mainGroupByFieldMetadataId": [
                621
            ],
            "name": [
                4
            ],
            "objectMetadataId": [
                621
            ],
            "openRecordIn": [
                759
            ],
            "position": [
                9
            ],
            "presetFilter": [
                760
            ],
            "shouldDisplayGroupsAsTabs": [
                1
            ],
            "shouldHideEmptyGroups": [
                1
            ],
            "type": [
                763
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "viewFieldGroups": [
                744
            ],
            "viewFields": [
                743
            ],
            "viewFilterGroups": [
                754
            ],
            "viewFilters": [
                753
            ],
            "viewGroups": [
                757
            ],
            "viewSorts": [
                761
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewCalendarLayout": {},
        "ViewConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "ViewField": {
            "aggregateOperation": [
                32
            ],
            "applicationId": [
                621
            ],
            "conditionalAvailability": [
                376
            ],
            "createdAt": [
                244
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isCanonical": [
                1
            ],
            "isOverridden": [
                1
            ],
            "isSystemSideEffect": [
                1
            ],
            "isVisible": [
                1
            ],
            "label": [
                4
            ],
            "position": [
                9
            ],
            "relationScope": [
                745
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "size": [
                9
            ],
            "universalIdentifier": [
                621
            ],
            "updatedAt": [
                244
            ],
            "viewFieldGroupId": [
                621
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldGroup": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "isActive": [
                1
            ],
            "isCollapsedByDefault": [
                1
            ],
            "isOverridden": [
                1
            ],
            "isVisible": [
                1
            ],
            "name": [
                4
            ],
            "position": [
                9
            ],
            "updatedAt": [
                244
            ],
            "viewFields": [
                743
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScope": {
            "aggregateOperation": [
                32
            ],
            "filterGroups": [
                747
            ],
            "filters": [
                746
            ],
            "limit": [
                2
            ],
            "sorts": [
                751
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeFilter": {
            "fieldMetadataId": [
                621
            ],
            "filterGroupId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                756
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeFilterGroup": {
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentFilterGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeFilterGroupInput": {
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentFilterGroupId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeFilterInput": {
            "fieldMetadataId": [
                621
            ],
            "filterGroupId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                756
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "value": [
                376
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeInput": {
            "aggregateOperation": [
                32
            ],
            "filterGroups": [
                748
            ],
            "filters": [
                749
            ],
            "limit": [
                2
            ],
            "sorts": [
                752
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeSort": {
            "direction": [
                762
            ],
            "fieldMetadataId": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ViewFieldRelationScopeSortInput": {
            "direction": [
                762
            ],
            "fieldMetadataId": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "ViewFilter": {
            "createdAt": [
                244
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "operand": [
                756
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "updatedAt": [
                244
            ],
            "value": [
                376
            ],
            "viewFilterGroupId": [
                621
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFilterGroup": {
            "createdAt": [
                244
            ],
            "id": [
                621
            ],
            "logicalOperator": [
                755
            ],
            "parentViewFilterGroupId": [
                621
            ],
            "positionInViewFilterGroup": [
                9
            ],
            "updatedAt": [
                244
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewFilterGroupLogicalOperator": {},
        "ViewFilterOperand": {},
        "ViewGroup": {
            "createdAt": [
                244
            ],
            "fieldValue": [
                4
            ],
            "id": [
                621
            ],
            "isVisible": [
                1
            ],
            "position": [
                9
            ],
            "updatedAt": [
                244
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewKey": {},
        "ViewOpenRecordIn": {},
        "ViewPresetFilter": {},
        "ViewSort": {
            "createdAt": [
                244
            ],
            "direction": [
                762
            ],
            "fieldMetadataId": [
                621
            ],
            "id": [
                621
            ],
            "relationTargetFieldMetadataId": [
                621
            ],
            "subFieldName": [
                4
            ],
            "updatedAt": [
                244
            ],
            "viewId": [
                621
            ],
            "workspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "ViewSortDirection": {},
        "ViewType": {},
        "Webhook": {
            "applicationId": [
                621
            ],
            "createdAt": [
                244
            ],
            "deletedAt": [
                244
            ],
            "description": [
                4
            ],
            "id": [
                621
            ],
            "operations": [
                4
            ],
            "role": [
                527
            ],
            "secret": [
                4
            ],
            "targetUrl": [
                4
            ],
            "updatedAt": [
                244
            ],
            "__typename": [
                4
            ]
        },
        "WidgetConfiguration": {
            "on_AggregateChartConfiguration": [
                31
            ],
            "on_BarChartConfiguration": [
                119
            ],
            "on_CalendarConfiguration": [
                158
            ],
            "on_CallRecordingSummaryConfiguration": [
                162
            ],
            "on_CallRecordingTranscriptConfiguration": [
                163
            ],
            "on_ChatConfiguration": [
                172
            ],
            "on_ChatThreadsConfiguration": [
                175
            ],
            "on_EmailThreadConfiguration": [
                274
            ],
            "on_EmailsConfiguration": [
                278
            ],
            "on_FieldConfiguration": [
                307
            ],
            "on_FieldRichTextConfiguration": [
                315
            ],
            "on_FieldsConfiguration": [
                316
            ],
            "on_FilesConfiguration": [
                322
            ],
            "on_FormFieldConfiguration": [
                325
            ],
            "on_FrontComponentConfiguration": [
                327
            ],
            "on_IframeConfiguration": [
                347
            ],
            "on_LineChartConfiguration": [
                380
            ],
            "on_MessageCampaignBodyConfiguration": [
                406
            ],
            "on_MessageCampaignDetailsConfiguration": [
                407
            ],
            "on_NotesConfiguration": [
                440
            ],
            "on_PieChartConfiguration": [
                482
            ],
            "on_RecordTableConfiguration": [
                517
            ],
            "on_StandaloneRichTextConfiguration": [
                583
            ],
            "on_TasksConfiguration": [
                596
            ],
            "on_TimelineConfiguration": [
                600
            ],
            "on_ViewConfiguration": [
                742
            ],
            "on_WorkflowConfiguration": [
                769
            ],
            "on_WorkflowRunConfiguration": [
                770
            ],
            "on_WorkflowVersionConfiguration": [
                771
            ],
            "__typename": [
                4
            ]
        },
        "WidgetConfigurationType": {},
        "WidgetType": {},
        "WorkflowActionType": {},
        "WorkflowConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "WorkflowRunConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "WorkflowVersionConfiguration": {
            "configurationType": [
                766
            ],
            "__typename": [
                4
            ]
        },
        "Workspace": {
            "accentColor": [
                4
            ],
            "activationStatus": [
                773
            ],
            "aiAdditionalInstructions": [
                4
            ],
            "aiAgentModelTier": [
                40
            ],
            "aiChatAssistantProfile": [
                34
            ],
            "aiChatDirectMessageAssistantMode": [
                33
            ],
            "aiChatInboxAssistantMode": [
                33
            ],
            "aiChatModelTier": [
                40
            ],
            "aiDataPolicy": [
                38
            ],
            "aiEvaluationModelId": [
                4
            ],
            "aiModelIdByTier": [
                376
            ],
            "allowImpersonation": [
                1
            ],
            "allowedEmbeddingOrigins": [
                4
            ],
            "billingCustomer": [
                130
            ],
            "billingEntitlements": [
                132
            ],
            "billingSubscriptions": [
                145
            ],
            "createdAt": [
                244
            ],
            "currentBillingSubscription": [
                145
            ],
            "customDomain": [
                4
            ],
            "databaseSchema": [
                4
            ],
            "defaultRole": [
                527
            ],
            "deletedAt": [
                244
            ],
            "displayName": [
                4
            ],
            "editableProfileFields": [
                4
            ],
            "eventLogRetentionDays": [
                9
            ],
            "featureFlags": [
                304
            ],
            "hasValidEnterpriseValidityToken": [
                1
            ],
            "hasValidSignedEnterpriseKey": [
                1
            ],
            "id": [
                621
            ],
            "iframeMediaPermissions": [
                348
            ],
            "installedApplications": [
                58
            ],
            "inviteHash": [
                4
            ],
            "isAutoModelSelectionEnabled": [
                1
            ],
            "isCampaignClickTrackingEnabled": [
                1
            ],
            "isCampaignOpenTrackingEnabled": [
                1
            ],
            "isCustomDomainEnabled": [
                1
            ],
            "isGoogleAuthBypassEnabled": [
                1
            ],
            "isGoogleAuthEnabled": [
                1
            ],
            "isInternalImportEnabled": [
                1
            ],
            "isInternalMessagesImportEnabled": [
                1
            ],
            "isMicrosoftAuthBypassEnabled": [
                1
            ],
            "isMicrosoftAuthEnabled": [
                1
            ],
            "isPasswordAuthBypassEnabled": [
                1
            ],
            "isPasswordAuthEnabled": [
                1
            ],
            "isPublicInviteLinkEnabled": [
                1
            ],
            "isTrialAvailable": [
                1
            ],
            "isTwoFactorAuthenticationEnforced": [
                1
            ],
            "logo": [
                4
            ],
            "logoFileId": [
                621
            ],
            "metadataVersion": [
                9
            ],
            "subdomain": [
                4
            ],
            "trashRetentionDays": [
                9
            ],
            "uiScale": [
                4
            ],
            "updatedAt": [
                244
            ],
            "viewFields": [
                743
            ],
            "viewFilterGroups": [
                754
            ],
            "viewFilters": [
                753
            ],
            "viewGroups": [
                757
            ],
            "viewSorts": [
                761
            ],
            "views": [
                740
            ],
            "workspaceCustomApplication": [
                58
            ],
            "workspaceCustomApplicationId": [
                4
            ],
            "workspaceDiscoverability": [
                778
            ],
            "workspaceMembersCount": [
                9
            ],
            "workspaceUrls": [
                791
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceActivationStatus": {},
        "WorkspaceAiStats": {
            "conversationsCount": [
                2
            ],
            "skillsCount": [
                2
            ],
            "toolsCount": [
                2
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceCompanyEnrichmentOutcome": {},
        "WorkspaceCompanyEnrichmentResult": {
            "enrichment": [
                376
            ],
            "outcome": [
                775
            ],
            "personEnrichment": [
                376
            ],
            "personOutcome": [
                789
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceCreationDefaultsDTO": {
            "displayName": [
                4
            ],
            "subdomain": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceDiscoverability": {},
        "WorkspaceFromInviteHash": {
            "allowImpersonation": [
                1
            ],
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "logo": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceInvitation": {
            "email": [
                4
            ],
            "expiresAt": [
                244
            ],
            "id": [
                621
            ],
            "roleId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceInviteHashValid": {
            "isValid": [
                1
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceMember": {
            "avatarUrl": [
                4
            ],
            "calendarStartDay": [
                2
            ],
            "colorScheme": [
                4
            ],
            "dateFormat": [
                784
            ],
            "id": [
                621
            ],
            "locale": [
                4
            ],
            "name": [
                329
            ],
            "numberFormat": [
                785
            ],
            "openRecordIn": [
                460
            ],
            "roles": [
                527
            ],
            "timeFormat": [
                786
            ],
            "timeZone": [
                4
            ],
            "uiScale": [
                4
            ],
            "userEmail": [
                4
            ],
            "userId": [
                621
            ],
            "userWorkspaceId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceMemberApplicationVariables": {
            "userWorkspaceId": [
                621
            ],
            "variables": [
                729
            ],
            "workspaceMemberId": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceMemberDateFormatEnum": {},
        "WorkspaceMemberNumberFormatEnum": {},
        "WorkspaceMemberTimeFormatEnum": {},
        "WorkspaceMigration": {
            "actions": [
                376
            ],
            "applicationUniversalIdentifier": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceNameAndId": {
            "displayName": [
                4
            ],
            "id": [
                621
            ],
            "__typename": [
                4
            ]
        },
        "WorkspacePersonEnrichmentOutcome": {},
        "WorkspaceSetupChatOutcome": {},
        "WorkspaceUrls": {
            "customUrl": [
                4
            ],
            "subdomainUrl": [
                4
            ],
            "__typename": [
                4
            ]
        },
        "WorkspaceUrlsAndId": {
            "id": [
                621
            ],
            "workspaceUrls": [
                791
            ],
            "__typename": [
                4
            ]
        }
    }
}