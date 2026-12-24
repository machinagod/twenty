import { maskBasicCredentials } from '@/staff-telemetry/utils/maskBasicCredentials';
import { maskCardNumbers } from '@/staff-telemetry/utils/maskCardNumbers';
import { maskIbans } from '@/staff-telemetry/utils/maskIbans';
import { maskKeys } from '@/staff-telemetry/utils/maskKeys';

export const maskSecretShapes = (text: string): string =>
  maskCardNumbers(maskIbans(maskKeys(maskBasicCredentials(text))));
