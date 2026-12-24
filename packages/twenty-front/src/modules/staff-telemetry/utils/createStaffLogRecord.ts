import { type CaptureLogOptions } from '@posthog/types';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { type StaffConsoleMethod } from '@/staff-telemetry/types/StaffConsoleMethod';
import { formatStaffLogArguments } from '@/staff-telemetry/utils/formatStaffLogArguments';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubLogText } from '@/staff-telemetry/utils/scrubLogText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const getBody = (values: unknown[]): string => {
  const text = formatStaffLogArguments(values);

  // The last word of a cut text may be half a secret no pattern recognises
  return scrubLogText(
    text.length > STAFF_LOG_LIMITS.inputLength
      ? text.slice(0, STAFF_LOG_LIMITS.inputLength).replace(/\S+$/, '')
      : text,
  ).slice(0, STAFF_LOG_LIMITS.bodyLength);
};

// Null drops the record: nothing leaves that could not be scrubbed
export const createStaffLogRecord = (
  method: StaffConsoleMethod,
  values: unknown[],
): CaptureLogOptions | null => {
  try {
    const body = getBody(values);

    return body.trim() === ''
      ? null
      : {
          body,
          level: method === 'log' ? 'info' : method,
          attributes: {
            'log.source': `console.${method}`,
            // PostHog would otherwise add the whole address, query included
            'url.full': redactCredentialPath(scrubUrl(window.location.href)),
          },
        };
  } catch {
    return null;
  }
};
