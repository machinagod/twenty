import { STAFF_LOG_LIMITS } from '@/staff-telemetry/constants/StaffLogLimits';
import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { formatStaffLogArguments } from '@/staff-telemetry/utils/formatStaffLogArguments';
import { scrubLogText } from '@/staff-telemetry/utils/scrubLogText';

const JWT = ['eyJhbGciOiJIUzI1NiJ9', 'eyJzdWIiOiIxIn0', 'c2lnbmF0dXJl'].join(
  '.',
);
const CARD = ['4111', '1111', '1111', '1111'].join(' ');

const bodyOf = (...values: unknown[]) =>
  createStaffLogRecord('error', values)?.body ?? '';

describe('createStaffLogRecord', () => {
  it('should keep an ordinary message, names, emails and NIF', () => {
    expect(bodyOf('Saved Ana Silva ana@x.pt NIF 508000000')).toBe(
      'Saved Ana Silva ana@x.pt NIF 508000000',
    );
  });

  it.each([
    ['a secret key', [{ password: 'CANARY' }]],
    ['a nested secret', [{ user: { apiToken: { id: 'CANARY' } } }]],
    ['a header', [{ headers: { Authorization: 'Token CANARY' } }]],
    ['a name and value pair', [{ name: 'password', value: 'CANARY' }]],
    ['a labelled argument', ['token', 'CANARY']],
    ['a labelled argument with a colon', ['user password:', 'CANARY']],
    ['a format argument', ['password=%s', 'CANARY']],
    ['an unquoted value', ['login failed password=CANARY']],
    ['a header line', ['Cookie: session=CANARY; other=CANARY']],
    [
      'a secret on an error',
      [Object.assign(new Error('x'), { pwd: 'CANARY' })],
    ],
    ['a query string', ['GET https://api.x.pt/a?q=CANARY failed']],
    ['a relative query string', ['GET /rest/people?filter=CANARY']],
    ['a lone query string', ['search ?q=CANARY']],
    ['a fragment', ['at /a#CANARY']],
    ['a path on another site', ['https://logo.example.com/CANARY.pt']],
    ['a url object', [new URL('http://localhost/a?q=CANARY')]],
    ['an error message', [new Error('secret="CANARY"')]],
    ['a double quoted value', ['password="x CANARY"']],
    ['a single quoted value', ["token='CANARY'"]],
    [
      'a quoted value in stringified JSON',
      ['{"body":"password=\\"x CANARY\\""}'],
    ],
    ['a key in stringified JSON', [JSON.stringify({ pin: 'CANARY' })]],
    ['a key in twice stringified JSON', [{ body: '{"cvv":"CANARY"}' }]],
    ['a pin', ['pin=CANARY']],
    ['a pin code key', [{ userPin: 'CANARY' }]],
    ['a card number label', ['card number: CANARY']],
    ['an api key label', ['api key = CANARY']],
    ['a quoted cookie header', ['Cookie: a="1"; session=CANARY']],
    ['an authorization header', ['authorization=Token "x" CANARY']],
    ['a set-cookie header', ['Set-Cookie: a=1; Path=/; b=CANARY']],
    ['a quoted value over lines', ['password="x\nCANARY" done']],
    ['a quoted value with a line continuation', ['password="x\\\nCANARY"']],
    ['a JSON value with a line continuation', ['{"token":"x\\\nCANARY"}']],
    ['a template literal value', ['password=`x\nCANARY`']],
    ['an object after a name', ['password = { old: "a", next: "CANARY" }']],
    ['a list after a name', ['tokens: [1,\n "CANARY"]']],
    ['an object after a quoted key', ["{'secret': {a: 'CANARY'}}"]],
    ...[
      'pwd',
      'senha',
      'palavra-passe',
      'palavra passe',
      'segredo',
      'chave',
      'otp',
      'credential',
      'userPin',
      'newPin',
    ].map((name): [string, unknown[]] => [name, [`${name}=CANARY`]]),
  ])('should hide %s', (_, values) => {
    expect(bodyOf(...values)).not.toContain('CANARY');
  });

  it('should keep NIF and words that only contain a secret name', () => {
    const text = 'nif: 508000000 shipping: free isPinned=true mapping=a';

    expect(bodyOf(text)).toBe(text);
  });

  it('should hide tokens, cards and credentials in paths', () => {
    const file = 'a1'.repeat(20);
    const error = new Error('boom');

    error.stack = 'Error: boom\n    at save (http://localhost/assets/a.js:1:2)';

    const body = [
      bodyOf(error),
      bodyOf({ note: `Bearer ${JWT}` }),
      bodyOf(`paid ${CARD}`),
      bodyOf(`http://localhost/file/${file} and /file/${file} /invite/abc123`),
    ].join(' ');

    expect(body).not.toContain('eyJ');
    expect(body).not.toContain('4111');
    expect(body).not.toContain(file);
    expect(body).not.toContain('abc123');
    expect(body).toContain('http://localhost/redacted and /redacted');
    expect(body).toContain('Error: boom');
  });

  it.each([
    ['a dotted label', ['password.confirm: CANARY']],
    ['a dotted key', [{ 'user.password.confirm': 'CANARY' }]],
    ['a quoted key', ['"password": CANARY']],
    ['a quoted dotted key', ["'password.confirm' = CANARY"]],
    ['a label far from its value', ['the password is CANARY']],
    [
      'a name in the stack only',
      [
        Object.assign(new Error('CANARY'), {
          stack: 'Error: CANARY\n    at getToken (a.js:1:2)',
        }),
      ],
    ],
    ['a name past the cut', [`CANARY ${'x '.repeat(10_000)} password`]],
  ])('should replace the whole record for %s', (_, values) => {
    window.history.pushState({}, '', '/objects/people?q=CANARY');

    expect(createStaffLogRecord('warn', values)).toEqual({
      body: '[hidden: mentions a secret]',
      level: 'warn',
      attributes: { 'url.full': 'http://localhost' },
    });
  });

  it('should cut long records and not split a secret at the cut', () => {
    expect(bodyOf('a '.repeat(10_000))).toHaveLength(
      STAFF_LOG_LIMITS.bodyLength,
    );

    const padding = 'x '.repeat(STAFF_LOG_LIMITS.inputLength / 2 - 4);
    const url = `http://localhost/a?${'q'.repeat(STAFF_LOG_LIMITS.inputLength - 40)}`;

    expect(bodyOf(`${url} ${padding} ${JWT}`)).not.toContain('eyJ');
  });

  it('should drop a record it cannot scrub', () => {
    const hostile = {
      get broken(): string {
        throw new Error('nope');
      },
    };

    expect(createStaffLogRecord('log', [hostile])).toBeNull();
  });

  it('should scrub a large record quickly', () => {
    const start = Date.now();

    scrubLogText('a'.repeat(STAFF_LOG_LIMITS.inputLength));
    scrubLogText('/a1'.repeat(STAFF_LOG_LIMITS.inputLength / 3));

    expect(Date.now() - start).toBeLessThan(5000);
  });
});

describe('formatStaffLogArguments', () => {
  it('should write arguments the way the console does', () => {
    const circular: Record<string, unknown> = { id: BigInt(1) };

    circular.self = circular;

    expect(
      formatStaffLogArguments(['%c[app]%% %s %d %o', 'color: red', 'ready', 2]),
    ).toBe('[app]% ready 2 %o');
    expect(formatStaffLogArguments([circular, undefined, null])).toBe(
      '{"id":"1","self":"[repeated]"} undefined null',
    );
    expect(
      formatStaffLogArguments([{ node: document.body, at: [window] }]),
    ).toBe('{"node":"[page element]","at":["[page element]"]}');
  });

  it('should keep the stack of an error', () => {
    const error = new Error('boom');

    error.stack = 'at somewhere';

    expect(formatStaffLogArguments([error])).toBe('Error: boom\nat somewhere');

    error.stack = undefined;

    expect(formatStaffLogArguments([error, { cause: error }])).toBe(
      'Error: boom {"cause":{"name":"Error","message":"boom"}}',
    );
  });

  it('should stop walking a huge object', () => {
    const items = Array.from({ length: 5000 }, (_, index) => index);

    expect(formatStaffLogArguments([items]).length).toBeLessThan(10_000);
  });
});
