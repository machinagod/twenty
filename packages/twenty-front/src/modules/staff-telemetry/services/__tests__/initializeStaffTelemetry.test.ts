import { initializeStaffTelemetry } from '@/staff-telemetry/services/initializeStaffTelemetry';
import { getBrowserStaffTelemetryConfig } from '@/staff-telemetry/utils/getBrowserStaffTelemetryConfig';

jest.mock('@/staff-telemetry/utils/getBrowserStaffTelemetryConfig', () => ({
  getBrowserStaffTelemetryConfig: jest.fn(),
}));

describe('initializeStaffTelemetry', () => {
  const originalFetch = window.fetch;
  const originalConsole = { ...window.console };
  let appFetch: jest.Mock;

  beforeEach(() => {
    appFetch = jest.fn();
    window.fetch = appFetch;
  });

  afterEach(() => {
    window.fetch = originalFetch;
    Object.assign(window.console, originalConsole);
  });

  it('should leave fetch and the console alone when telemetry is off', () => {
    jest.mocked(getBrowserStaffTelemetryConfig).mockReturnValue(null);

    initializeStaffTelemetry();

    expect(window.fetch).toBe(appFetch);
    expect(window.console.log).toBe(originalConsole.log);
  });

  it('should wrap fetch and the console when telemetry is on', () => {
    jest
      .mocked(getBrowserStaffTelemetryConfig)
      .mockReturnValue({ key: 'phc_test', host: 'https://ph.example.com' });

    initializeStaffTelemetry();

    expect(window.fetch).not.toBe(appFetch);
    expect(window.console.log).not.toBe(originalConsole.log);
  });
});
