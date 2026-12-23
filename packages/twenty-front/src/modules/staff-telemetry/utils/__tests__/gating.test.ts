import { getStaffIdentity } from '@/staff-telemetry/utils/getStaffIdentity';
import { getStaffTelemetryConfig } from '@/staff-telemetry/utils/getStaffTelemetryConfig';
import { isStaffTelemetryExcludedPath } from '@/staff-telemetry/utils/isStaffTelemetryExcludedPath';

const ENABLED = {
  environmentVariables: { REACT_APP_STAFF_POSTHOG_KEY: 'phc_test' },
  isProductionBuild: true,
  hostname: 'crm.example.com',
  isWebdriver: false,
  userAgent: 'Mozilla/5.0',
};

const SIGNED_IN = {
  isLogged: true,
  isCurrentUserLoaded: true,
  isImpersonating: false,
  currentUser: { email: ' Ana@Higitotal.pt ' },
  currentWorkspaceMember: { name: { firstName: 'Ana', lastName: 'Silva' } },
};

describe('getStaffTelemetryConfig', () => {
  it('should default the host and accept an override', () => {
    expect(getStaffTelemetryConfig(ENABLED)).toEqual({
      key: 'phc_test',
      host: 'https://eu.i.posthog.com',
    });
    expect(
      getStaffTelemetryConfig({
        ...ENABLED,
        environmentVariables: {
          REACT_APP_STAFF_POSTHOG_KEY: 'phc_test',
          REACT_APP_STAFF_POSTHOG_HOST: 'https://ph.example.com',
        },
      })?.host,
    ).toBe('https://ph.example.com');
  });

  it.each([
    { environmentVariables: undefined },
    { environmentVariables: { REACT_APP_STAFF_POSTHOG_KEY: '' } },
    { isProductionBuild: false },
    { isWebdriver: true },
    { userAgent: 'HeadlessChrome/1' },
    { hostname: 'localhost' },
    { hostname: 'app.localhost' },
    { hostname: '127.0.0.1' },
    { hostname: '[::1]' },
  ])('should be off with %j', (override) => {
    expect(getStaffTelemetryConfig({ ...ENABLED, ...override })).toBeNull();
  });
});

describe('getStaffIdentity', () => {
  it('should identify a signed in member by normalized email', () => {
    expect(getStaffIdentity(SIGNED_IN)).toEqual({
      distinctId: 'staff:ana@higitotal.pt',
      email: 'ana@higitotal.pt',
      name: 'Ana Silva',
    });
  });

  it('should omit an unknown name', () => {
    expect(
      getStaffIdentity({
        ...SIGNED_IN,
        currentWorkspaceMember: { name: { firstName: '', lastName: '' } },
      }),
    ).not.toHaveProperty('name');
  });

  it.each([
    { isLogged: false },
    { isCurrentUserLoaded: false },
    { isImpersonating: true },
    { currentUser: null },
    { currentWorkspaceMember: null },
  ])('should identify nobody with %j', (override) => {
    expect(getStaffIdentity({ ...SIGNED_IN, ...override })).toBeNull();
  });
});

describe('isStaffTelemetryExcludedPath', () => {
  it.each([
    '/welcome',
    '/invite/abc',
    '/reset-password/token',
    '/verify',
    '/verify-email',
    '/authorize',
    '/component-preview/1',
  ])('should exclude %s', (path) => {
    expect(isStaffTelemetryExcludedPath(path)).toBe(true);
  });

  it('should include the app pages', () => {
    expect(isStaffTelemetryExcludedPath('/objects/people')).toBe(false);
  });
});
