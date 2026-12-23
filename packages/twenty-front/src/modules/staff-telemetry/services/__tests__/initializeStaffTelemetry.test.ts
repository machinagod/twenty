import { initializeStaffTelemetry } from '@/staff-telemetry/services/initializeStaffTelemetry';
import { getBrowserStaffTelemetryConfig } from '@/staff-telemetry/utils/getBrowserStaffTelemetryConfig';

jest.mock('@/staff-telemetry/utils/getBrowserStaffTelemetryConfig', () => ({
  getBrowserStaffTelemetryConfig: jest.fn(),
}));

describe('initializeStaffTelemetry', () => {
  const originalFetch = window.fetch;
  let appFetch: jest.Mock;

  beforeEach(() => {
    appFetch = jest.fn();
    window.fetch = appFetch;
  });

  afterEach(() => {
    window.fetch = originalFetch;
  });

  it('should leave fetch alone when telemetry is off', () => {
    jest.mocked(getBrowserStaffTelemetryConfig).mockReturnValue(null);

    initializeStaffTelemetry();

    expect(window.fetch).toBe(appFetch);
  });

  it('should wrap fetch when telemetry is on', () => {
    jest
      .mocked(getBrowserStaffTelemetryConfig)
      .mockReturnValue({ key: 'phc_test', host: 'https://ph.example.com' });

    initializeStaffTelemetry();

    expect(window.fetch).not.toBe(appFetch);
  });
});
