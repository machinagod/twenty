import { hasCredentialInPath } from '@/staff-telemetry/utils/hasCredentialInPath';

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
