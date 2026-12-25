import { cleanExceptionEvent } from 'src/engine/core-modules/server-telemetry/utils/clean-exception-event.util';

const clean = (properties?: Record<string, unknown>, event = '$exception') =>
  cleanExceptionEvent({ event, properties }, { app: 'server' });

describe('cleanExceptionEvent', () => {
  it('should rebuild the exception from what is allowed', () => {
    expect(
      clean({
        $trace_id: 't',
        customer: 'Ana',
        $exception_list: [
          {
            type: 'Ana Silva',
            value: 'no customer ana@x.pt',
            mechanism: { handled: true },
            stacktrace: {
              type: 'raw',
              frames: [
                {
                  filename: '/app/node_modules/pg/lib/client.js',
                  function: 'query',
                  lineno: 3,
                },
                { context_line: "const x = 'ana'", lineno: 7 },
              ],
            },
          },
          { type: 'TypeError', value: 'x' },
        ],
      })?.properties,
    ).toEqual({
      app: 'server',
      $trace_id: 't',
      $process_person_profile: false,
      $exception_list: [
        {
          type: 'Error',
          value: 'no customer redacted',
          mechanism: { handled: true },
          stacktrace: {
            type: 'raw',
            frames: [
              {
                filename: 'node_modules/pg/lib/client.js',
                function: 'query',
                lineno: 3,
              },
              { lineno: 7 },
            ],
          },
        },
        { type: 'TypeError', value: 'x', mechanism: undefined },
      ],
    });
  });

  it('should let nothing else through the same client', () => {
    expect(clean({}, '$pageview')).toBeNull();
    expect(cleanExceptionEvent(null, {})).toBeNull();
    expect(clean()?.properties).toEqual({
      app: 'server',
      $exception_list: [],
      $process_person_profile: false,
    });
  });
});
