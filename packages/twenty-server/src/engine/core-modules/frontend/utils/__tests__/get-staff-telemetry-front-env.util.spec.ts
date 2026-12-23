import { getStaffTelemetryFrontEnv } from 'src/engine/core-modules/frontend/utils/get-staff-telemetry-front-env.util';

describe('getStaffTelemetryFrontEnv', () => {
  it('should expose only the staff telemetry variables', () => {
    expect(
      getStaffTelemetryFrontEnv({
        STAFF_POSTHOG_KEY: 'phc_test',
        STAFF_POSTHOG_HOST: 'https://ph.example.com',
        APP_SECRET: 'secret',
      }),
    ).toEqual({
      REACT_APP_STAFF_POSTHOG_KEY: 'phc_test',
      REACT_APP_STAFF_POSTHOG_HOST: 'https://ph.example.com',
    });
  });

  it('should expose nothing when unset', () => {
    expect(getStaffTelemetryFrontEnv({})).toEqual({});
  });
});
