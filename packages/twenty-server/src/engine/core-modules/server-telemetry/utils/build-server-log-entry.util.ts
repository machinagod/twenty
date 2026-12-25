import { isNonEmptyString, isString } from '@sniptt/guards';

import { type ServerLogEntry } from 'src/engine/core-modules/server-telemetry/types/server-log-entry.type';
import { getErrorType } from 'src/engine/core-modules/server-telemetry/utils/get-error-type.util';
import { scrubServerMessage } from 'src/engine/core-modules/server-telemetry/utils/scrub-server-message.util';

// What the telemetry says about itself must not feed it
const OWN_MESSAGES = /posthog|opentelemetry|otlp/i;
const LOGGER_NAME = /^[A-Z]\w{1,80}$/;

type BuildServerLogEntryArgs = {
  level: ServerLogEntry['level'];
  message: unknown;
  parameters: unknown[];
};

// Nest passes an optional stack, then the logger's name
export const buildServerLogEntry = ({
  level,
  message,
  parameters,
}: BuildServerLogEntryArgs): ServerLogEntry | null => {
  const error = [message, ...parameters].find(
    (candidate): candidate is Error => candidate instanceof Error,
  );
  const text = isString(message) ? message : (error?.message ?? '');

  if (!isNonEmptyString(text.trim()) || OWN_MESSAGES.test(text)) {
    return null;
  }

  const loggerName = parameters[parameters.length - 1];

  return {
    level,
    body: scrubServerMessage(text),
    attributes: {
      ...(isString(loggerName) &&
        LOGGER_NAME.test(loggerName) && { component: loggerName }),
      ...(error && { 'error.type': getErrorType(error.name) }),
    },
  };
};
