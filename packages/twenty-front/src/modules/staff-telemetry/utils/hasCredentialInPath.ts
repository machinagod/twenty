import { STAFF_REPLAY_KEY_PATTERNS } from '@/staff-telemetry/constants/StaffReplayKeyPatterns';

const UUID_PATTERN =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

// The text rule would take a long dashed file name for a key, so an address
// needs an unbroken word, or both letter cases and a digit
const UNBROKEN_WORD_PATTERN = /[a-z0-9]{32,}/gi;

const BASE64_PATTERN = /^[\w+-]+={0,2}$/;

const decodeSafely = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const isLongToken = (segment: string): boolean => {
  const stem = segment
    .replace(/\.[a-z0-9]{1,5}$/i, '')
    .replace(UUID_PATTERN, '');

  return (
    (stem.length >= 32 &&
      BASE64_PATTERN.test(stem) &&
      [/[a-z]/, /[A-Z]/, /\d/].every((pattern) => pattern.test(stem))) ||
    (stem.match(UNBROKEN_WORD_PATTERN) ?? []).some(
      (word) => /\d/.test(word) && /[a-z]/i.test(word),
    )
  );
};

export const hasCredentialInPath = (pathname: string): boolean => {
  const segments = pathname.split('/').map(decodeSafely);

  // The joined path as well, for the patterns that look at the segment before
  return (
    segments.some(isLongToken) ||
    [...segments, segments.join('/')].some((text) =>
      STAFF_REPLAY_KEY_PATTERNS.some((pattern) => text.search(pattern) !== -1),
    )
  );
};
