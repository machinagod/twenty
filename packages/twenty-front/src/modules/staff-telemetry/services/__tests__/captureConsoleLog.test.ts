import { type PostHogConfig } from 'posthog-js';
import { type PostHog } from 'posthog-js/dist/module.full.no-external';

import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { createStaffTelemetry } from '@/staff-telemetry/services/staffTelemetry';

const ANA = { distinctId: 'staff:ana@x.pt', email: 'ana@x.pt', name: 'Ana' };

describe('captureConsoleLog', () => {
  let posthog: Record<string, jest.Mock>;
  let telemetry: ReturnType<typeof createStaffTelemetry>;

  beforeEach(() => {
    window.history.pushState({}, '', '/objects/people?q=secret-query');
    posthog = {
      init: jest.fn(),
      register: jest.fn(),
      identify: jest.fn(),
      reset: jest.fn(),
      get_distinct_id: jest.fn(() => 'anonymous'),
      captureLog: jest.fn(),
      startSessionRecording: jest.fn(),
      stopSessionRecording: jest.fn(),
    };
    telemetry = createStaffTelemetry({
      getConfig: () => ({ key: 'phc_test', host: 'https://ph.example.com' }),
      loadPostHog: async () => posthog as unknown as PostHog,
    });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  const signIn = () => telemetry.sync({ identity: ANA, isPaused: false });

  it('should send nothing before sign in, or after sign out', async () => {
    telemetry.captureConsoleLog('log', ['before']);
    await signIn();
    await telemetry.sync({ identity: null, isPaused: false });
    telemetry.captureConsoleLog('log', ['after']);

    expect(posthog.captureLog).not.toHaveBeenCalled();
  });

  it('should send a record that passes the log filter', async () => {
    await signIn();
    telemetry.captureConsoleLog('log', ['Saved view']);

    const record = posthog.captureLog.mock.calls[0][0];
    const [, config] = posthog.init.mock.calls[0] as [string, PostHogConfig];
    const beforeSend = config.logs?.beforeSend as (value: unknown) => unknown;

    expect(record).toEqual({
      body: 'Saved view',
      level: 'info',
      attributes: {
        'log.source': 'console.log',
        'url.full': 'http://localhost/objects/people',
      },
    });
    expect(config.logs).toMatchObject({
      serviceName: 'crm-web',
      environment: 'production',
      captureConsoleLogs: false,
    });
    expect(beforeSend(record)).toBe(record);
    // PostHog's own console capture, switched on from the project settings
    expect(beforeSend({ body: 'password=hunter2' })).toBeNull();
  });

  it.each(['/welcome', '/settings/developers', '/object/workflowRun/1'])(
    'should send nothing from %s',
    async (path) => {
      await signIn();
      window.history.pushState({}, '', path);
      telemetry.captureConsoleLog('error', ['boom']);

      expect(posthog.captureLog).not.toHaveBeenCalled();
    },
  );

  it('should send nothing while a workflow step panel is open', async () => {
    await signIn();

    const panel = document.createElement('div');

    panel.setAttribute('data-ph-mask', 'portals');
    document.body.appendChild(panel);
    telemetry.captureConsoleLog('log', ['step output']);
    panel.remove();

    expect(posthog.captureLog).not.toHaveBeenCalled();
  });

  it('should drop an empty record', async () => {
    await signIn();
    telemetry.captureConsoleLog('log', []);

    expect(posthog.captureLog).not.toHaveBeenCalled();
  });

  it('should cap how much a render loop can send', async () => {
    jest.useFakeTimers();
    await signIn();

    const logMany = () => {
      for (let index = 0; index < 500; index += 1) {
        telemetry.captureConsoleLog('debug', ['render']);
      }
    };

    logMany();

    expect(posthog.captureLog).toHaveBeenCalledTimes(
      STAFF_LOG_LIMITS.recordsPerWindow,
    );

    jest.advanceTimersByTime(STAFF_LOG_LIMITS.windowMs);
    logMany();

    expect(posthog.captureLog).toHaveBeenCalledTimes(
      STAFF_LOG_LIMITS.recordsPerWindow * 2,
    );
  });
});
