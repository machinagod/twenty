import { doNotTranslate } from 'twenty-shared/i18n';
import { isDefined } from 'twenty-shared/utils';

import { STAFF_TELEMETRY_SAFE_DATA_ATTRIBUTE_VALUE_PATTERN } from '@/staff-telemetry/constants/StaffTelemetrySafeDataAttributeValuePattern';
import { STAFF_TELEMETRY_SAFE_REPLAY_ATTRIBUTES } from '@/staff-telemetry/constants/StaffTelemetrySafeReplayAttributes';
import { maskImageSourceSet } from '@/staff-telemetry/utils/maskImageSourceSet';
import { maskImageUrl } from '@/staff-telemetry/utils/maskImageUrl';
import { isReplayMaskedElement } from '@/staff-telemetry/utils/isReplayMaskedElement';
import { maskReplayInput } from '@/staff-telemetry/utils/maskReplayInput';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';
import { scrubUrl } from '@/staff-telemetry/utils/scrubUrl';

const READABLE_ATTRIBUTES = new Set([
  'alt',
  'aria-label',
  'placeholder',
  'title',
  'value',
]);

const maskReadableAttribute = (
  attribute: string,
  value: string,
  element?: Element,
): string => {
  try {
    if (!isDefined(element)) {
      return '';
    }

    if (
      attribute === 'value' &&
      element.matches(doNotTranslate('input, select, textarea'))
    ) {
      return maskReplayInput(value, element);
    }

    return isReplayMaskedElement(element) ? '' : maskSensitiveText(value);
  } catch {
    return '';
  }
};

// The shape of an inline drawing, which is how a QR code is drawn
const DRAWING_ATTRIBUTES = new Set(['d', 'points']);

const maskImageAttribute = (
  attribute: string,
  value: string,
  element?: Element,
): string => {
  try {
    if (
      !isDefined(element) ||
      !element.matches(doNotTranslate('img, picture > source')) ||
      isReplayMaskedElement(element)
    ) {
      return '';
    }

    return attribute === 'src'
      ? maskImageUrl(value)
      : maskImageSourceSet(value);
  } catch {
    return '';
  }
};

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
    return value.replace(/url\((?:"[^"]*"|'[^']*'|[^)]*)\)/gi, 'none');
  }

  if (attribute === 'src' || attribute === 'srcset') {
    return maskImageAttribute(attribute, value, element);
  }

  if (
    DRAWING_ATTRIBUTES.has(attribute) &&
    isDefined(element) &&
    isReplayMaskedElement(element)
  ) {
    return '';
  }

  if (READABLE_ATTRIBUTES.has(attribute)) {
    return maskReadableAttribute(attribute, value, element);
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
    return value;
  }

  return attribute.startsWith('data-') &&
    STAFF_TELEMETRY_SAFE_DATA_ATTRIBUTE_VALUE_PATTERN.test(value)
    ? value
    : '';
};
