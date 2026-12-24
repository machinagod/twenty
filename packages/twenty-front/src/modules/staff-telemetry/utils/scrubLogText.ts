import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { hideText } from '@/staff-telemetry/utils/hideText';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

// Where an unquoted value ends is a guess, and a value can look like a label, so
// nothing after the first secret label is written back
const TEXT_AFTER_SECRET_LABEL_PATTERN = new RegExp(
  `(?<=(?:${STAFF_REPLAY_SECRET_FIELD_PATTERN.source})(?:[\\w.-]*\\s*=|[\\w-]*\\s*:)\\s*)\\S[\\s\\S]*`,
  'i',
);

const ABSOLUTE_URL_PATTERN =
  /\b(?:[a-z][a-z0-9+.-]{0,30}:\/\/|data:|blob:)[^\s"'<>\\]+/gi;

// The query or fragment of a relative address, or one written on its own
const RELATIVE_QUERY_PATTERN =
  /(?<=\/[^\s"'<>?#]{0,500})[?#][^\s"'<>\\]*|\?[^\s"'<>\\?=&]+=[^\s"'<>\\]*/g;

const RELATIVE_PATH_PATTERN = /(?<![\w*:/.-])\/[^\s"'<>\\?#]+/g;

export const scrubLogText = (text: string): string =>
  maskSensitiveText(text)
    .replace(TEXT_AFTER_SECRET_LABEL_PATTERN, hideText)
    .replace(ABSOLUTE_URL_PATTERN, (url) => redactCredentialPath(scrubUrl(url)))
    .replace(RELATIVE_QUERY_PATTERN, '')
    .replace(RELATIVE_PATH_PATTERN, redactCredentialPath);
