import { isDefined } from 'twenty-shared/utils';

import { hideText } from '@/staff-telemetry/utils/hideText';
import { isReplayMaskedElement } from '@/staff-telemetry/utils/isReplayMaskedElement';
import { maskReplayInput } from '@/staff-telemetry/utils/maskReplayInput';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

export const maskReplayText = (
  text: string,
  element?: Element | null,
): string => {
  try {
    if (!isDefined(element) || isReplayMaskedElement(element)) {
      return hideText(text);
    }

    // A textarea's content is the field's value
    const textarea = element.closest('textarea');

    return isDefined(textarea)
      ? maskReplayInput(text, textarea)
      : maskSensitiveText(text);
  } catch {
    return hideText(text);
  }
};
