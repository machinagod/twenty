import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';

// A cut can leave half a secret no pattern recognises: the word it splits goes,
// and after scrubbing so does a margin, for cards and IBANs written with spaces
export const scrubCutLogText = (
  text: string,
  length: number,
  scrub: (value: string) => string,
): string =>
  text.length <= length
    ? scrub(text)
    : scrub(text.slice(0, length).replace(/\S+$/, '')).slice(
        0,
        -STAFF_LOG_LIMITS.cutMargin,
      );
