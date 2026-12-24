import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { hideText } from '@/staff-telemetry/utils/hideText';

const SECRET_NAME = `[\\w.-]*(?:${STAFF_REPLAY_SECRET_FIELD_PATTERN.source})[\\w.-]*`;

// Over as many lines as it takes to close, or to the end where it never does
const QUOTED_VALUE = ['"', "'", '`']
  .map((quote) => `${quote}(?:[^${quote}\\\\]|\\\\[\\s\\S])*${quote}?`)
  .join('|');

// JSON inside a JSON string, its quotes escaped once or more
const ESCAPED_VALUE = String.raw`(?<slashes>\\+)(?<quote>["'])[\s\S]*?(?:(?<!\\)\k<slashes>\k<quote>|$)`;

const SECRET_VALUE_PATTERNS = [
  // A JSON key. Where its value is an object or a list, the rest is hidden too
  new RegExp(
    `(?<=["']${SECRET_NAME}\\\\*["']\\s*:\\s*)(?:[[{][\\s\\S]*|${ESCAPED_VALUE}|${QUOTED_VALUE}|[^,}\\]\\s]+)`,
    'gi',
  ),
  // The same written as code: a quoted value, or an object or list
  new RegExp(
    `(?<=\\b${SECRET_NAME}\\s*[:=]\\s*)(?:[[{][\\s\\S]*|${ESCAPED_VALUE}|${QUOTED_VALUE})`,
    'gi',
  ),
  /(?<=\b[Bb]asic\s+)(?=[A-Za-z0-9+/]*(?:\d|[a-z][A-Z]|[+/=]))[A-Za-z0-9+/]{8,}={0,2}/g,
];

export const maskSecretValues = (text: string): string =>
  SECRET_VALUE_PATTERNS.reduce(
    (masked, pattern) => masked.replace(pattern, hideText),
    text,
  );
