import { hideText } from '@/staff-telemetry/utils/hideText';

const KEY_PATTERNS = [
  // Invite and password reset links carry their secret in the path
  /(?<=\/(?:invite|reset-password)\/)[^\s/?#"'<>]+/g,
  /(?<=[?&][\w-]*(?:token|key|secret|password|signature|sig|code)=)[^\s&#"'<>]+/gi,
  /eyJ[\w-]+\.[\w-]+\.[\w-]*/g,
  /\b[Bb]earer\s+[\w.~+/=-]+/g,
  /\b(?:sk|pk|rk|whsec|phc|phx|phs|ghp|gho|ghu|ghs|ghr|re|github_pat|glpat|shpat|xox[abposr])_[\w-]{8,}/g,
  /\b(?:sk|glpat|xox[abposr])-[\w-]{16,}/g,
  /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g,
];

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
  KEY_PATTERNS.reduce(
    (masked, pattern) => masked.replace(pattern, hideText),
    text,
  ).replace(LONG_WORD_PATTERN, (word) =>
    isKeyLike(word) ? hideText(word) : word,
  );
