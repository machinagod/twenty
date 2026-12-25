import { getCallerKind } from 'src/engine/core-modules/server-telemetry/utils/get-caller-kind.util';

describe('getCallerKind', () => {
  it.each([
    [undefined, 'none'],
    ['Mozilla/5.0 (X11)', 'browser'],
    ['Mozilla/5.0 (compatible; Googlebot/2.1)', 'bot'],
    ['node', 'script'],
  ])('should call %s a %s', (userAgent, kind) => {
    expect(getCallerKind(userAgent)).toBe(kind);
  });
});
