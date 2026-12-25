import { STANDARD_OBJECTS } from 'twenty-shared/metadata';

export const CHAT_OBJECT_UNIVERSAL_IDENTIFIERS = [
  STANDARD_OBJECTS.inboxThread.universalIdentifier,
  STANDARD_OBJECTS.inboxThreadParticipant.universalIdentifier,
  STANDARD_OBJECTS.inboxThreadTarget.universalIdentifier,
  STANDARD_OBJECTS.agentTurn.universalIdentifier,
  STANDARD_OBJECTS.inboxMessage.universalIdentifier,
  STANDARD_OBJECTS.inboxMessagePart.universalIdentifier,
  STANDARD_OBJECTS.inboxMessageReaction.universalIdentifier,
] as const;
