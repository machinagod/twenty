import { isNonEmptyString } from '@sniptt/guards';

import { STAFF_TELEMETRY_DEFAULT_HOST } from '@/staff-telemetry/constants/StaffTelemetryDefaultHost';
import { type StaffTelemetryConfig } from '@/staff-telemetry/types/StaffTelemetryConfig';

type GetStaffTelemetryConfigArgs = {
  environmentVariables: Record<string, string> | undefined;
  isProductionBuild: boolean;
  hostname: string;
  isWebdriver: boolean;
  userAgent: string;
};

const LOCAL_HOSTNAME_PATTERN =
  /^(localhost|.+\.localhost|.+\.test|127(\.\d+){3}|0\.0\.0\.0|\[?::1\]?)$/;

export const getStaffTelemetryConfig = ({
  environmentVariables,
  isProductionBuild,
  hostname,
  isWebdriver,
  userAgent,
}: GetStaffTelemetryConfigArgs): StaffTelemetryConfig | null => {
  const key = environmentVariables?.REACT_APP_STAFF_POSTHOG_KEY;
  const host = environmentVariables?.REACT_APP_STAFF_POSTHOG_HOST;

  if (
    !isNonEmptyString(key) ||
    !isProductionBuild ||
    isWebdriver ||
    userAgent.includes('HeadlessChrome') ||
    LOCAL_HOSTNAME_PATTERN.test(hostname)
  ) {
    return null;
  }

  return {
    key,
    host: isNonEmptyString(host) ? host : STAFF_TELEMETRY_DEFAULT_HOST,
  };
};
