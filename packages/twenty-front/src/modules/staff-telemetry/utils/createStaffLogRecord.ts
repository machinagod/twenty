import { type CaptureLogOptions } from '@posthog/types';

import { STAFF_LOG_HIDDEN_TEXT } from '@/staff-telemetry/constants/StaffLogHiddenText';
import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { type StaffConsoleMethod } from '@/staff-telemetry/types/StaffConsoleMethod';
import { formatStaffLogArguments } from '@/staff-telemetry/utils/formatStaffLogArguments';
import { maskSecretShapes } from '@/staff-telemetry/utils/maskSecretShapes';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';
import { scrubLogText } from '@/staff-telemetry/utils/scrubLogText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

// The last word of a cut text may be half a secret no pattern recognises
const cut = (text: string): string =>
  text.length > STAFF_LOG_LIMITS.inputLength
    ? text.slice(0, STAFF_LOG_LIMITS.inputLength).replace(/\S+$/, '')
    : text;

// Null drops the record: nothing leaves that could not be scrubbed
export const createStaffLogRecord = (
  method: StaffConsoleMethod,
  values: unknown[],
): CaptureLogOptions | null => {
  try {
    let mentionsSecret = false;
    const text = formatStaffLogArguments(values, (raw) => {
      mentionsSecret ||= STAFF_REPLAY_SECRET_FIELD_PATTERN.test(raw);

      return maskSecretShapes(cut(raw));
    });
    const level = method === 'log' ? 'info' : method;

    // Where a named value starts and ends cannot be told in free text, so the
    // whole record goes. PostHog adds the full address unless one is given
    if (mentionsSecret || STAFF_REPLAY_SECRET_FIELD_PATTERN.test(text)) {
      return {
        body: STAFF_LOG_HIDDEN_TEXT,
        level,
        attributes: { 'url.full': window.location.origin },
      };
    }

    const body = scrubLogText(cut(text)).slice(0, STAFF_LOG_LIMITS.bodyLength);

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
