import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { hideText } from '@/staff-telemetry/utils/hideText';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

// Log lines are free text, so unlike on screen an unquoted value is masked too
const UNQUOTED_SECRET_PATTERNS = [
  // Everything after the label: a header has schemes, pairs and quotes
  /(?<=(?:authorization|cookie)[\w-]*\s*[:=]\s*)\S[^\n]*/gi,
  new RegExp(
    `(?<=(?:${STAFF_REPLAY_SECRET_FIELD_PATTERN.source})[\\w-]*\\s*[:=]\\s*)(?![\\s"'\`\\\\[{*])(?![\\w-]*(?:authorization|cookie)[\\w-]*\\s*[:=])[^\\s"',;&}\\])]+`,
    'gi',
  ),
];

const ABSOLUTE_URL_PATTERN =
  /\b(?:[a-z][a-z0-9+.-]{0,30}:\/\/|data:|blob:)[^\s"'<>\\]+/gi;

// The query or fragment of a relative address, or one written on its own
const RELATIVE_QUERY_PATTERN =
  /(?<=\/[^\s"'<>?#]{0,500})[?#][^\s"'<>\\]*|\?[^\s"'<>\\?=&]+=[^\s"'<>\\]*/g;

const RELATIVE_PATH_PATTERN = /(?<![\w*:/.-])\/[^\s"'<>\\?#]+/g;

export const scrubLogText = (text: string): string =>
  UNQUOTED_SECRET_PATTERNS.reduce(
    (masked, pattern) => masked.replace(pattern, hideText),
    maskSensitiveText(text),
  )
    .replace(ABSOLUTE_URL_PATTERN, (url) => redactCredentialPath(scrubUrl(url)))
    .replace(RELATIVE_QUERY_PATTERN, '')
    .replace(RELATIVE_PATH_PATTERN, redactCredentialPath);
