import { instrumentStaffConsole } from '@/staff-telemetry/services/instrumentStaffConsole';

describe('instrumentStaffConsole', () => {
  let original: jest.Mock;
  let target: Console;
  let onLog: jest.Mock;

  beforeEach(() => {
    original = jest.fn();
    target = {
      log: original,
      info: jest.fn(),
      debug: jest.fn(),
      warn: jest.fn(),
      error: jest.fn(),
    } as unknown as Console;
    onLog = jest.fn();
    instrumentStaffConsole({ target, onLog });
  });

  it.each(['log', 'info', 'debug', 'warn', 'error'] as const)(
    'should report console.%s',
    (method) => {
      target[method]('a', 1);

      expect(onLog).toHaveBeenCalledWith(method, ['a', 1]);
    },
  );

  it('should still write to the console, and expose the original', () => {
    target.log('a');

    expect(original).toHaveBeenCalledWith('a');
    expect(
      (target.log as unknown as { __rrweb_original__: unknown })
        .__rrweb_original__,
    ).toBe(original);
  });

  it('should not report what the logging path writes itself', () => {
    onLog.mockImplementation(() => target.warn('from logging'));

    target.log('a');

    expect(onLog).toHaveBeenCalledTimes(1);
  });

  it('should not let a failure reach the caller', () => {
    onLog.mockImplementationOnce(() => {
      throw new Error('broken');
    });

    expect(() => target.log('a')).not.toThrow();

    target.log('b');

    expect(onLog).toHaveBeenCalledTimes(2);
  });
});
