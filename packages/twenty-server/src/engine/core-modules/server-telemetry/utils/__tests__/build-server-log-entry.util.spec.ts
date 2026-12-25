import { buildServerLogEntry } from 'src/engine/core-modules/server-telemetry/utils/build-server-log-entry.util';

const build = (message: unknown, ...parameters: unknown[]) =>
  buildServerLogEntry({ level: 'error', message, parameters });

describe('buildServerLogEntry', () => {
  it('should keep the message, the logger and the type of the error', () => {
    expect(
      build('Failed for ana@x.pt', new TypeError('x'), 'PeopleService'),
    ).toEqual({
      level: 'error',
      body: 'Failed for redacted',
      attributes: { component: 'PeopleService', 'error.type': 'TypeError' },
    });
    expect(build(new Error('boom'))?.body).toBe('boom');
  });

  it('should not take a stack for a logger name', () => {
    expect(build('Failed', 'Error: x\n at y')?.attributes).toEqual({});
  });

  it('should leave out objects, blanks and what the telemetry says', () => {
    expect(build({ name: 'Ana' }, 'PeopleService')).toBeNull();
    expect(build(' ')).toBeNull();
    expect(build('Error while flushing PostHog')).toBeNull();
  });
});
