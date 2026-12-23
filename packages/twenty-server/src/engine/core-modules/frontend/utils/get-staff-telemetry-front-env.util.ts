import { isDefined } from 'twenty-shared/utils';

// Fork only, see docs/STAFF_TELEMETRY.md. Unset or empty leaves telemetry off.
export const getStaffTelemetryFrontEnv = ({
  STAFF_POSTHOG_KEY,
  STAFF_POSTHOG_HOST,
}: Record<string, string | undefined>): Record<string, string> => ({
  ...(isDefined(STAFF_POSTHOG_KEY) && {
    REACT_APP_STAFF_POSTHOG_KEY: STAFF_POSTHOG_KEY,
  }),
  ...(isDefined(STAFF_POSTHOG_HOST) && {
    REACT_APP_STAFF_POSTHOG_HOST: STAFF_POSTHOG_HOST,
  }),
});
