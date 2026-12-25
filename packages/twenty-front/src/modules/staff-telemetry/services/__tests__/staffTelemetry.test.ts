import { type PostHogConfig } from 'posthog-js';
import { type PostHog } from 'posthog-js/dist/module.full.no-external';

import { createStaffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import { type StaffIdentity } from '@/staff-telemetry/types/StaffIdentity';

const ANA = { distinctId: 'staff:ana@x.pt', email: 'ana@x.pt', name: 'Ana' };
const RUI = { distinctId: 'staff:rui@x.pt', email: 'rui@x.pt' };
const FAILURE = { method: 'GET', path: '/a', status: 500, duration_ms: 1 };

const createPostHogMock = () => {
  let distinctId = 'anonymous';

  return {
    init: jest.fn(),
    register: jest.fn(),
    identify: jest.fn((id: string) => {
      distinctId = id;
    }),
    reset: jest.fn(() => {
      distinctId = 'anonymous';
    }),
    get_distinct_id: jest.fn(() => distinctId),
    get_session_id: jest.fn(() => 'visit-1'),
    capture: jest.fn(),
    captureException: jest.fn(),
    captureLog: jest.fn(),
    startSessionRecording: jest.fn(),
    stopSessionRecording: jest.fn(),
  };
};

describe('createStaffTelemetry', () => {
  let posthog: ReturnType<typeof createPostHogMock>;
  let loadPostHog: jest.Mock;
  let telemetry: ReturnType<typeof createStaffTelemetry>;

  beforeEach(() => {
    posthog = createPostHogMock();
    loadPostHog = jest.fn(async () => posthog as unknown as PostHog);
    telemetry = createStaffTelemetry({
      getConfig: () => ({ key: 'phc_test', host: 'https://ph.example.com' }),
      loadPostHog,
    });
  });

  const signIn = (identity: StaffIdentity = ANA) =>
    telemetry.sync({ identity, isPaused: false });
  const signOut = () => telemetry.sync({ identity: null, isPaused: false });

  it('should not load anything before an employee signs in', async () => {
    await signOut();
    await telemetry.sync({ identity: ANA, isPaused: true });
    telemetry.captureRequestFailure(FAILURE);
    telemetry.captureException(new Error('x'));

    expect(telemetry.getSessionId()).toBeUndefined();
    expect(loadPostHog).not.toHaveBeenCalled();
  });

  it('should stay off without configuration', async () => {
    telemetry = createStaffTelemetry({ getConfig: () => null, loadPostHog });

    await signIn();

    expect(loadPostHog).not.toHaveBeenCalled();
  });

  it('should register before identifying, with masking on', async () => {
    await signIn();

    const [key, config] = posthog.init.mock.calls[0] as [string, PostHogConfig];

    expect(key).toBe('phc_test');
    expect(config.session_recording).toMatchObject({
      maskAllInputs: true,
      maskTextSelector: '*',
    });
    expect(config.enable_recording_console_log).toBe(false);
    expect(posthog.register).toHaveBeenCalledWith({
      app: 'crm',
      audience: 'staff',
    });
    expect(posthog.register.mock.invocationCallOrder[0]).toBeLessThan(
      posthog.identify.mock.invocationCallOrder[0],
    );
    expect(posthog.identify).toHaveBeenCalledWith(ANA.distinctId, {
      email: ANA.email,
      name: 'Ana',
      staff: true,
    });

    expect(telemetry.getSessionId()).toBe('visit-1');
    telemetry.captureRequestFailure(FAILURE);
    telemetry.captureException('boom');

    expect(posthog.capture).toHaveBeenCalledWith(
      'staff_request_failed',
      FAILURE,
    );
    expect(posthog.captureException).toHaveBeenCalledWith('boom');
  });

  it('should drop events while paused and resume afterwards', async () => {
    await signIn();
    const [, config] = posthog.init.mock.calls[0] as [string, PostHogConfig];
    const beforeSend = config.before_send as (result: unknown) => unknown;
    const event = { uuid: '1', event: 'x', properties: {} };

    expect(beforeSend(event)).toEqual(event);
    expect(beforeSend(null)).toBeNull();

    await telemetry.sync({ identity: ANA, isPaused: true });

    expect(beforeSend(event)).toBeNull();
    expect(posthog.stopSessionRecording).toHaveBeenCalled();
    expect(posthog.reset).not.toHaveBeenCalled();

    await signIn();

    expect(posthog.startSessionRecording).toHaveBeenCalled();
    expect(posthog.identify).toHaveBeenCalledTimes(1);
  });

  it('should reset on sign out and register again', async () => {
    await signIn();
    await signOut();
    telemetry.captureRequestFailure(FAILURE);

    expect(posthog.reset).toHaveBeenCalledTimes(1);
    expect(posthog.register).toHaveBeenCalledTimes(2);
    expect(posthog.capture).not.toHaveBeenCalled();
  });

  it('should reset when another employee signs in', async () => {
    await signIn();
    await signIn(RUI);

    expect(posthog.reset).toHaveBeenCalledTimes(1);
    expect(posthog.identify).toHaveBeenLastCalledWith(RUI.distinctId, {
      email: RUI.email,
      staff: true,
    });
  });

  it('should swallow a failure to load and retry later', async () => {
    loadPostHog.mockRejectedValueOnce(new Error('blocked'));

    await signIn();
    await signIn();

    expect(posthog.init).toHaveBeenCalledTimes(1);
  });
});
