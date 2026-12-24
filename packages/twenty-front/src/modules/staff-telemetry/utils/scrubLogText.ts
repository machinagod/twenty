import { maskBasicCredentials } from '@/staff-telemetry/utils/maskBasicCredentials';
import { maskCardNumbers } from '@/staff-telemetry/utils/maskCardNumbers';
import { maskIbans } from '@/staff-telemetry/utils/maskIbans';
import { maskKeys } from '@/staff-telemetry/utils/maskKeys';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const ABSOLUTE_URL_PATTERN =
  /\b(?:[a-z][a-z0-9+.-]{0,30}:\/\/|data:|blob:)[^\s"'<>\\]+/gi;

// The query or fragment of a relative address, or one written on its own
const RELATIVE_QUERY_PATTERN =
  /(?<=\/[^\s"'<>?#]{0,500})[?#][^\s"'<>\\]*|\?[^\s"'<>\\?=&]+=[^\s"'<>\\]*/g;

const RELATIVE_PATH_PATTERN = /(?<![\w*:/.-])\/[^\s"'<>\\?#]+/g;

// Secrets recognisable by their shape. Named ones never get this far
export const scrubLogText = (text: string): string =>
  maskCardNumbers(maskIbans(maskKeys(maskBasicCredentials(text))))
    .replace(ABSOLUTE_URL_PATTERN, (url) => redactCredentialPath(scrubUrl(url)))
    .replace(RELATIVE_QUERY_PATTERN, '')
    .replace(RELATIVE_PATH_PATTERN, redactCredentialPath);
