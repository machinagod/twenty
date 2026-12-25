import { getRequestRoute } from 'src/engine/core-modules/server-telemetry/utils/get-request-route.util';

describe('getRequestRoute', () => {
  it.each([
    ['/graphql?x=1', '/graphql'],
    ['/', '/'],
    ['/rest/people/0a1b2c3d-1111-2222-3333-444455556666', '/rest/people/:x'],
    ['/rest/people/ana@x.pt/notes', '/rest/people/:x/notes'],
    ['/files/contracts/ana-silva', '/files/:x/:x'],
    ['/assets/index-ab.js', '/assets/:x'],
    ['/a/b/c/d/e', '/a/b/c/d'],
    ['/s/order-2026123', '/s/:x'],
  ])('should turn %s into %s', (path, route) => {
    expect(getRequestRoute(path)).toBe(route);
  });
});
