import { render } from '@testing-library/react';
import { Provider as JotaiProvider } from 'jotai';
import { MemoryRouter } from 'react-router-dom';

import { StaffTelemetryEffect } from '@/staff-telemetry/components/StaffTelemetryEffect';
import { staffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import {
  jotaiStore,
  resetJotaiStore,
} from '@/ui/utilities/state/jotai/jotaiStore';

describe('StaffTelemetryEffect', () => {
  beforeEach(() => {
    resetJotaiStore();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it.each([
    ['/welcome', true],
    ['/objects/people', false],
  ])('should sync a signed out visitor on %s', (path, isPaused) => {
    const sync = jest.spyOn(staffTelemetry, 'sync').mockResolvedValue();

    render(
      <JotaiProvider store={jotaiStore}>
        <MemoryRouter initialEntries={[path]}>
          <StaffTelemetryEffect />
        </MemoryRouter>
      </JotaiProvider>,
    );

    expect(sync).toHaveBeenLastCalledWith({ identity: null, isPaused });
  });
});
