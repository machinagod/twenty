import { type CaptureLogOptions } from '@posthog/types';
import { isString } from '@sniptt/guards';

import { STAFF_LOG_ADDRESS_PATTERN } from '@/staff-telemetry/constants/StaffLogAddressPattern';
import { STAFF_LOG_HIDDEN_TEXT } from '@/staff-telemetry/constants/StaffLogHiddenText';
import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { type StaffConsoleMethod } from '@/staff-telemetry/types/StaffConsoleMethod';
import { formatStaffLogArguments } from '@/staff-telemetry/utils/formatStaffLogArguments';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubCutLogText } from '@/staff-telemetry/utils/scrubCutLogText';
import { scrubLogText } from '@/staff-telemetry/utils/scrubLogText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const SPLICING_SPECIFIER = /%[sdifoOc]/;

// Null drops the record: nothing leaves that could not be scrubbed
export const createStaffLogRecord = (
  method: StaffConsoleMethod,
  values: unknown[],
): CaptureLogOptions | null => {
  try {
    let mentionsSecret = false;
    let holdsAddress = false;
    const text = formatStaffLogArguments(values, (raw) => {
      mentionsSecret ||= STAFF_REPLAY_SECRET_FIELD_PATTERN.test(raw);
      holdsAddress ||= STAFF_LOG_ADDRESS_PATTERN.test(raw);
    });
    const level = method === 'log' ? 'info' : method;
    const [first] = values;
    const isSpliced =
      values.length > 1 || (isString(first) && SPLICING_SPECIFIER.test(first));

    // Where a named value starts and ends cannot be told in free text, nor what
    // an address joined from pieces holds, so the whole record goes. PostHog
    // adds the full address of the page unless one is given
    if (
      mentionsSecret ||
      STAFF_REPLAY_SECRET_FIELD_PATTERN.test(text) ||
      (isSpliced && holdsAddress)
    ) {
      return {
        body: STAFF_LOG_HIDDEN_TEXT,
        level,
        attributes: { 'url.full': window.location.origin },
      };
    }

    const body = scrubCutLogText(
      text,
      STAFF_LOG_LIMITS.inputLength,
      scrubLogText,
    ).slice(0, STAFF_LOG_LIMITS.bodyLength);

    return body.trim() === ''
      ? null
      : {
          body,
          level,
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
