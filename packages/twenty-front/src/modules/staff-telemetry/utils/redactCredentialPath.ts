import { hasCredentialInPath } from '@/staff-telemetry/utils/hasCredentialInPath';

// Takes an already scrubbed address: file links carry their token in the path
export const redactCredentialPath = (address: string): string => {
  const origin = /^https?:\/\/[^/]*/i.exec(address)?.[0] ?? '';

  return hasCredentialInPath(address.slice(origin.length))
    ? `${origin}/redacted`
    : address;
};
