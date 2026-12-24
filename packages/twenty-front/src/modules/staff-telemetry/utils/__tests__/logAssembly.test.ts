import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';

const UUID = '3f2b8c1a-9d4e-4f6a-8b2c-1e5d7a9c0f13';

const bodyOf = (...values: unknown[]) =>
  createStaffLogRecord('error', values)?.body ?? '';

describe('assembling a log line', () => {
  it.each([
    ['/invite/%s', UUID],
    ['open /reset-password/%s now', UUID],
    ['/callback?code=%s', 'abc123'],
    ['GET http://localhost/invite/%s failed', UUID],
    ['/verify?loginToken=%s', 'abc123'],
    ['%s%s', '/invite/', UUID],
  ])('should scrub %j after the arguments are in', (...values) => {
    const body = bodyOf(...values);

    expect(body).not.toContain(UUID);
    expect(body).not.toContain('abc123');
  });
});

describe('strings inside encoded values', () => {
  const file = 'a1'.repeat(20);

  it.each([
    ['a path on a new line', { a: `x\n/file/${file}` }],
    ['a path the app encoded', JSON.stringify({ a: `x\n/file/${file}` })],
    ['a query on a new line', { a: 'x\n/callback?q=abc123' }],
    ['a url on a new line', { a: 'x\nhttps://logo.example.com/abc123' }],
    ['a key that is a path', { [`x\n/file/${file}`]: 1 }],
  ])('should scrub %s', (_, value) => {
    const body = bodyOf(value);

    expect(body).not.toContain(file);
    expect(body).not.toContain('abc123');
  });
});

describe('large values', () => {
  it('should cap the entries of an object before reading them', () => {
    const read = jest.fn(() => 1);
    const large = {};

    for (let index = 0; index < 5000; index += 1) {
      Object.defineProperty(large, `k${index}`, {
        enumerable: true,
        get: read,
      });
    }

    bodyOf(large);

    expect(read.mock.calls.length).toBeLessThanOrEqual(
      STAFF_LOG_LIMITS.objectValues,
    );
  });

  it('should not walk binary data', () => {
    expect(
      bodyOf({ a: new Uint8Array(1_000_000), b: new ArrayBuffer(8) }),
    ).toBe('{"a":"[binary data]","b":"[binary data]"}');
  });

  it('should share one character allowance across a record', () => {
    const long = 'word '.repeat(100_000);
    const start = Date.now();
    const values = Array.from({ length: 1000 }, () => long);

    expect(bodyOf(values, { more: long }, ...values)).toHaveLength(
      STAFF_LOG_LIMITS.bodyLength,
    );
    expect(Date.now() - start).toBeLessThan(3000);
  });
});
