import { maskCardNumbers } from '@/staff-telemetry/utils/maskCardNumbers';
import { maskIbans } from '@/staff-telemetry/utils/maskIbans';
import { maskKeys } from '@/staff-telemetry/utils/maskKeys';

export const maskSensitiveText = (text: string): string =>
  maskCardNumbers(maskIbans(maskKeys(text)));
