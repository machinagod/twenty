import { isDefined } from 'twenty-shared/utils';

import { hideText } from '@/staff-telemetry/utils/hideText';
import { isReplayMaskedElement } from '@/staff-telemetry/utils/isReplayMaskedElement';
import { isReplaySecretInput } from '@/staff-telemetry/utils/isReplaySecretInput';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

export const maskReplayInput = (text: string, element?: Element): string => {
  try {
    return !isDefined(element) ||
      isReplayMaskedElement(element) ||
      isReplaySecretInput(element)
      ? hideText(text)
      : maskSensitiveText(text);
  } catch {
    return hideText(text);
  }
};
