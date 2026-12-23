import { getBrowserStaffTelemetryConfig } from '@/staff-telemetry/utils/getBrowserStaffTelemetryConfig';

describe('getBrowserStaffTelemetryConfig', () => {
  it('should be off in the test environment', () => {
    expect(getBrowserStaffTelemetryConfig()).toBeNull();
  });
});
