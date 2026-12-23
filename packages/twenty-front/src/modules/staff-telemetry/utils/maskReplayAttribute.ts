import { STAFF_TELEMETRY_SAFE_DATA_ATTRIBUTE_VALUE_PATTERN } from '@/staff-telemetry/constants/StaffTelemetrySafeDataAttributeValuePattern';
import { STAFF_TELEMETRY_SAFE_REPLAY_ATTRIBUTES } from '@/staff-telemetry/constants/StaffTelemetrySafeReplayAttributes';
import { redactEmails } from '@/staff-telemetry/utils/redactEmails';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

export const maskReplayAttribute = (
  name: string,
  value: string,
  element?: Element,
): string => {
  const attribute = name.toLowerCase();

  if (
    attribute.startsWith('rr_') &&
    attribute !== 'rr_src' &&
    attribute !== 'rr_dataurl'
  ) {
    return value;
  }

  if (attribute === 'style') {
    return redactEmails(
      value.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, 'none'),
    );
  }

  // A stylesheet link needs its address for the replay to look right
  if (
    attribute === 'href' &&
    element?.tagName === 'LINK' &&
    element.getAttribute('rel') === 'stylesheet'
  ) {
    return scrubUrl(value);
  }

  if (STAFF_TELEMETRY_SAFE_REPLAY_ATTRIBUTES.has(attribute)) {
    return redactEmails(value);
  }

  return attribute.startsWith('data-') &&
    STAFF_TELEMETRY_SAFE_DATA_ATTRIBUTE_VALUE_PATTERN.test(value)
    ? value
    : '';
};
