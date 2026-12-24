import { maskKeys } from '@/staff-telemetry/utils/maskKeys';

const CREDENTIAL_PARAMETER_PATTERN =
  /(^|[-_])(token|signature|sig|key|expires|auth|jwt|policy|credential|secret|password)([-_]|$)|^x-(amz|goog)-|apikey|accesstoken/i;

// Stricter than the text rule, which would take a long file name for a key
const UNBROKEN_WORD_PATTERN = /[a-z0-9]{32,}/gi;

const isCredentialSegment = (segment: string): boolean =>
  /eyJ[\w-]+\.[\w-]+\./.test(segment) ||
  (segment.match(UNBROKEN_WORD_PATTERN) ?? []).some(
    (word) => /\d/.test(word) && /[a-z]/i.test(word),
  ) ||
  // A short segment can only be caught by a known key prefix
  (segment.length < 32 && maskKeys(segment) !== segment);

const scrubImageAddress = (url: URL): string => {
  if (url.pathname.split('/').some(isCredentialSegment)) {
    return '';
  }

  url.username = '';
  url.password = '';
  url.hash = '';

  for (const [name, value] of [...url.searchParams]) {
    if (CREDENTIAL_PARAMETER_PATTERN.test(name)) {
      url.searchParams.delete(name);
    } else if (/^(https?:\/\/|\/)/i.test(value)) {
      // Image resizers take the signed address of the original as a parameter
      url.searchParams.set(name, scrubImageAddress(new URL(value, url.origin)));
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
