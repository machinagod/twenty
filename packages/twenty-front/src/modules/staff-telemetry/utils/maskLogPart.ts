import { STAFF_LOG_RELATIVE_PATH_PATTERN } from '@/staff-telemetry/constants/StaffLogRelativePathPattern';
import { maskSecretShapes } from '@/staff-telemetry/utils/maskSecretShapes';
import { redactCredentialPath } from '@/staff-telemetry/utils/redactCredentialPath';

// For a piece of a line, before its neighbours can change what matches. Queries
// stay until the line is whole: removing `?code=` would free the value after it
export const maskLogPart = (text: string): string =>
  maskSecretShapes(text).replace(
    STAFF_LOG_RELATIVE_PATH_PATTERN,
    redactCredentialPath,
  );
