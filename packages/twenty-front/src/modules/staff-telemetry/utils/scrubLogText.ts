import { maskSecretShapes } from '@/staff-telemetry/utils/maskSecretShapes';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const ABSOLUTE_URL_PATTERN =
  /\b(?:[a-z][a-z0-9+.-]{0,30}:\/\/|data:|blob:)[^\s"'<>\\]+/gi;

// The query or fragment of a relative address, or one written on its own
const RELATIVE_QUERY_PATTERN =
  /(?<=\/[^\s"'<>?#]{0,500})[?#][^\s"'<>\\]*|\?[^\s"'<>\\?=&]+=[^\s"'<>\\]*/g;

// A path also starts after an escape such as a literal \n in encoded text
const RELATIVE_PATH_PATTERN =
  /(?:(?<![\w*:/.-])|(?<=\\[nrtbf]))\/[^\s"'<>\\?#]+/g;

// Secrets recognisable by their shape, and addresses. Named ones never get this far
export const scrubLogText = (text: string): string =>
  maskSecretShapes(text)
    .replace(ABSOLUTE_URL_PATTERN, (url) => redactCredentialPath(scrubUrl(url)))
    .replace(RELATIVE_QUERY_PATTERN, '')
    .replace(RELATIVE_PATH_PATTERN, redactCredentialPath);
