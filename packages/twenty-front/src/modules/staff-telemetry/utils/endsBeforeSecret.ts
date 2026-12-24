import { maskSecretShapes } from '@/staff-telemetry/utils/maskSecretShapes';

const PROBE = 'probe';

// The console puts a space between arguments, so `/invite/` or `?code=` and the
// value after it never meet in one piece of text
export const endsBeforeSecret = (text: string): boolean =>
  !maskSecretShapes(`${text}${PROBE}`).endsWith(PROBE);
