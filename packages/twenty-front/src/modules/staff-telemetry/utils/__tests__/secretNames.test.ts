import { STAFF_REPLAY_SECRET_FIELD_PATTERN } from '@/staff-telemetry/constants/StaffReplaySecretFieldPattern';
import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

const NAMES = [
  // Every name replay matched before the list was shared with logs
  'pass',
  'password',
  'pwd',
  'senha',
  'palavra-passe',
  'palavra passe',
  'palavrapasse',
  'secret',
  'segredo',
  'token',
  'apikey',
  'api_key',
  'api-key',
  'API key',
  'api.key',
  'chave',
  'cvv',
  'cvc',
  'card',
  'cartao',
  'cartão',
  'iban',
  'otp',
  'totp',
  'hotp',
  'userotp',
  'credential',
  'cc-number',
  'one-time-code',
  // Added with the shared list, and plurals
  'private key',
  'authorization',
  'cookie',
  'pin',
  'pins',
  'userPin',
  'userPins',
  'pin code',
  'pinCodes',
  'passwords',
  'secrets',
  'tokens',
  'API keys',
  'chaves',
  'cards',
  'cartoes',
  'cartões',
  'palavras-passe',
  'ibans',
  'otps',
  'credentials',
  'cookies',
];

describe('secret names', () => {
  it.each(NAMES)('should take %s for a secret field name', (name) => {
    expect(STAFF_REPLAY_SECRET_FIELD_PATTERN.test(name)).toBe(true);
  });

  it.each(NAMES)('should mask the value of %s in replay and logs', (name) => {
    const json = JSON.stringify({ [name]: 'CANARY' });

    expect(maskSensitiveText(json)).not.toContain('CANARY');
    expect(createStaffLogRecord('log', [json])?.body).not.toContain('CANARY');
    expect(
      createStaffLogRecord('log', [`${name}: CANARY`])?.body,
    ).not.toContain('CANARY');
  });

  it.each(['shipping', 'spinner', 'nif', 'mapping', 'opinion'])(
    'should not take %s for a secret',
    (name) => {
      expect(STAFF_REPLAY_SECRET_FIELD_PATTERN.test(name)).toBe(false);
    },
  );

  it.each([
    ['token: Cookie: a=1; b=2', 'token: Cookie: **** ***'],
    ['password=Authorization: Token abc', 'password=Authorization: ***** ***'],
    ['secret: Set-Cookie: a=1', 'secret: Set-Cookie: ***'],
  ])('should keep the header label in %s', (text, expected) => {
    expect(createStaffLogRecord('log', [text])?.body).toBe(expected);
  });
});
