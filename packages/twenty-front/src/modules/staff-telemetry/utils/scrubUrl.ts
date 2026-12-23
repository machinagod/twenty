import { getStaffTelemetryOwnOrigins } from '@/staff-telemetry/utils/getStaffTelemetryOwnOrigins';
import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import { scrubPath } from '@/staff-telemetry/utils/scrubPath';

// Third party paths can name a customer (a logo fetched by company domain), so
// only our own origins keep theirs.
export const scrubUrl = (
  url: string,
  ownOrigins: string[] = getStaffTelemetryOwnOrigins(),
): string => {
  if (url.startsWith('/')) {
    return scrubPath(url);
  }

  if (!/^[a-z][a-z0-9+.-]*:/i.test(url)) {
    return redactEmails(url.split(/[?#]/)[0]);
  }

  try {
    const { protocol, origin, pathname } = new URL(url);

    if (protocol !== 'http:' && protocol !== 'https:') {
      return protocol;
    }

    return ownOrigins.includes(origin)
      ? `${origin}${scrubPath(pathname)}`
      : origin;
  } catch {
    return 'redacted';
  }
};
