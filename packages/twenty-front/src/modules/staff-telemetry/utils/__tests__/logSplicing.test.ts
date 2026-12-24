import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';

const SECRET_KEY = ['sk', 'live', 'PlantedKey12345'].join('_');
const CARD = '4111111111111111';
const JWT = ['eyJhbGciOiJIUzI1NiJ9', 'eyJzdWIiOiIxIn0', 'c2ln'].join('.');
const FILE = 'a1'.repeat(20);

const PLANTED =
  /PlantedKey|4111|1111 1111|PT5000|PLANTEDPLANTED|eyJ|a1a1a1|abc123|hunter2|1234/;

const bodyOf = (...values: unknown[]) =>
  createStaffLogRecord('error', values)?.body ?? '';

describe('splicing a log line', () => {
  it.each([
    ['key_%s', SECRET_KEY],
    [`key_%s`, 'AKIAPLANTEDPLANTED12'],
    ['%d%s', 1, CARD],
    ['%d%d', 1, Number(CARD)],
    [`%d${CARD}`, 1],
    [`${CARD}%d`, 1],
    ['%sx%s', CARD, 1],
    ['x%s', new Error(SECRET_KEY)],
    ['x%s', 'PT50000201231234567890154'],
    ['%d%s', 1, `/file/${FILE}`],
    ['%d%s', 1, JWT],
    ['%s%s', '/callback?code=', 'abc123'],
    ['%s%s', 'http://localhost/callback?code=', 'abc123'],
    ['%s%s', 'Bearer ', 'abc123'],
    ['%s%s', 'pass', 'word hunter2'],
    ['x_%s', { toString: () => 'n', a: `\n${SECRET_KEY}` }],
    ['/invite/', 'abc123'],
    ['open', '/reset-password/', 'abc123'],
    ['/callback?code=', 'abc123'],
    [`key_${SECRET_KEY}`],
    ['key_%s%s', SECRET_KEY.slice(0, 5), SECRET_KEY.slice(5)],
    ['/invite/%c%s', 'color: red', 'abc123'],
    ['/inv%s/%s', 'ite', 'abc123'],
  ])('should hide what %j would join', (...values) => {
    expect(bodyOf(...values)).not.toMatch(PLANTED);
  });
});

describe('a record joined from pieces around an address', () => {
  it.each([
    ['%d%s', 1, 'http://localhost/invite/abc123'],
    ['%d%s', 1, 'https://logo.example.com/abc123'],
    ['/invite/ab%s', 'c123'],
    ['http://localhost/inv%s', 'ite/abc123'],
    ['open', '/invite/', 'abc123'],
    ['%s', { url: 'data:text/plain,abc123' }],
    ['?code=%s', 'abc123'],
    ['Saving', new Error('GET /rest/people failed')],
  ])('should replace the whole record for %j', (...values) => {
    expect(bodyOf(...values)).toBe('[hidden: mentions a secret]');
  });

  it('should keep a record of one piece, or of pieces without an address', () => {
    expect(bodyOf('GET /rest/people failed')).toBe('GET /rest/people failed');
    expect(bodyOf('100%% of /rest/people')).toBe('100% of /rest/people');
    expect(bodyOf('%s rows', 3)).toBe('3 rows');
  });
});

describe('a record past its allowance', () => {
  const long = 'x '.repeat(5000);

  it.each([
    ['a later key', [{ a: long, pin: 1234 }]],
    ['a later object', [{ a: long }, { pin: 1234 }]],
    ['a nested object', [{ a: { b: long }, c: { pin: 1234 } }]],
    ['a later number', [{ a: long }, 1234]],
    ['a later array', [{ a: long }, [1234, true]]],
    ['a later name and value', [{ a: long }, { password: 'hunter2' }]],
    ['one unbroken word', [{ a: 'x'.repeat(10_000) }, { pin: 1234 }]],
    ['a long top level string', [long, { pin: 1234 }, 1234]],
  ])('should send nothing of %s', (_, values) => {
    expect(bodyOf(...values)).not.toMatch(PLANTED);
  });

  it('should spend the allowance on numbers too', () => {
    const numbers = Array.from({ length: 900 }, () => 123456789);
    const body = bodyOf({ numbers, pin: 1234 });

    expect(body).not.toContain('"pin":1234');
  });

  it.each([
    ['a card', '4111 1111 1111 1111'],
    ['an IBAN', 'PT50 0002 0123 1234 5678 9015 4'],
  ])('should leave no half of %s at a cut', (_, secret) => {
    // Scrubbing shortens the address, which brings the end of the text forward
    const url = `http://localhost/a?q=${'q'.repeat(7900)}`;
    const head = `${url} `;
    const text = `${head}${'y '.repeat((7985 - head.length) / 2)}${secret} tail`;

    for (const values of [[text], [{ a: text }], ['%s', text]]) {
      expect(bodyOf(...values)).not.toMatch(/4111 1111|PT50 0002/);
    }
  });
});
