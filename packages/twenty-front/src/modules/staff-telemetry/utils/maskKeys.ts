import { STAFF_REPLAY_KEY_PATTERNS } from '@/staff-telemetry/constants/StaffReplayKeyPatterns';
import { hideText } from '@/staff-telemetry/utils/hideText';

const LONG_WORD_PATTERN = /[\w+/=-]{32,}/g;

const UUID_PATTERN =
  /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

// Record ids are UUIDs and stay readable. A slash also makes a path, so a word
// with one needs both letter cases to count as a key.
const isKeyLike = (word: string): boolean => {
  const rest = word.replace(UUID_PATTERN, '');

  return (
    rest.length >= 32 &&
    /\d/.test(rest) &&
    (rest.includes('/')
      ? /[a-z]/.test(rest) && /[A-Z]/.test(rest)
      : /[a-z]/i.test(rest))
  );
};

export const maskKeys = (text: string): string =>
  STAFF_REPLAY_KEY_PATTERNS.reduce(
    (masked, pattern) => masked.replace(pattern, hideText),
    text,
  ).replace(LONG_WORD_PATTERN, (word) =>
    isKeyLike(word) ? hideText(word) : word,
  );
