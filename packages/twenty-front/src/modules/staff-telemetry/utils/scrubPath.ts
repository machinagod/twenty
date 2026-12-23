import { redactEmails } from '@/staff-telemetry/utils/redactEmails';

const decodeSafely = (value: string) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

export const scrubPath = (path: string): string =>
  redactEmails(decodeSafely(path.split(/[?#]/)[0])).replace(
    /\/(reset-password|invite)\/[^/]+/g,
    '/$1/redacted',
  );
