import { maskImageUrl } from '@/staff-telemetry/utils/maskImageUrl';

// An address runs to the next space, so the commas of a data: URL stay in it
const CANDIDATE_PATTERN = /[\s,]*(\S*[^\s,])(\s+[^,]*)?/g;

export const maskImageSourceSet = (sourceSet: string): string =>
  Array.from(sourceSet.matchAll(CANDIDATE_PATTERN), ([, url, descriptor]) => {
    const maskedUrl = maskImageUrl(url);

    return maskedUrl === '' ? '' : `${maskedUrl}${descriptor ?? ''}`;
  })
    .filter((candidate) => candidate !== '')
    .join(', ');
