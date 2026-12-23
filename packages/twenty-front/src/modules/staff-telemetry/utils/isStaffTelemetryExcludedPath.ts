import { STAFF_TELEMETRY_EXCLUDED_PATHS } from '@/staff-telemetry/constants/StaffTelemetryExcludedPaths';
import { isMatchingPathname } from '~/utils/isMatchingPathname';

export const isStaffTelemetryExcludedPath = (pathname: string): boolean =>
  STAFF_TELEMETRY_EXCLUDED_PATHS.some((path) =>
    isMatchingPathname(pathname, path),
  );
