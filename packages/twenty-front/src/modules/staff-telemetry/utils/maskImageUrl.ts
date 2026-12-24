import { STAFF_REPLAY_KEY_PATTERNS } from '@/staff-telemetry/constants/StaffReplayKeyPatterns';

// Sizing and format options of image resizers. Every other parameter is dropped:
// there is no telling which one signs the address.
const IMAGE_PARAMETERS = new Set([
  'fit',
  'format',
  'h',
  'height',
  'q',
  'quality',
  'url',
  'w',
  'width',
]);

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

const hasCredentialInPath = (pathname: string): boolean => {
  const segments = pathname.split('/').map(decodeSafely);

  // The joined path as well, for the patterns that look at the segment before
  return (
    segments.some(isLongToken) ||
    [...segments, segments.join('/')].some((text) =>
      STAFF_REPLAY_KEY_PATTERNS.some((pattern) => text.search(pattern) !== -1),
    )
  );
};

const scrubImageAddress = (url: URL): string => {
  if (hasCredentialInPath(url.pathname)) {
    return '';
  }

  url.username = '';
  url.password = '';
  url.hash = '';

  for (const [name, value] of [...url.searchParams]) {
    if (!IMAGE_PARAMETERS.has(name.toLowerCase())) {
      url.searchParams.delete(name);
    } else if (name.toLowerCase() === 'url') {
      // Image resizers take the signed address of the original as a parameter
      url.searchParams.set(name, maskImageUrl(new URL(value, url.origin).href));
    }
  }

  return url.href;
};

// Keeps the address playback needs to load the image, without what signs it
export const maskImageUrl = (value: string): string => {
  if (/^data:image\//i.test(value)) {
    return value;
  }

  try {
    const url = new URL(value, window.location.href);

    return url.protocol === 'http:' || url.protocol === 'https:'
      ? scrubImageAddress(url)
      : '';
  } catch {
    return '';
  }
};
