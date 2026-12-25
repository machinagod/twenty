import {
  HIDDEN_SERVER_MESSAGE,
  scrubServerMessage,
} from 'src/engine/core-modules/server-telemetry/utils/scrub-server-message.util';

describe('scrubServerMessage', () => {
  it('should drop whom and how much, and keep what happened', () => {
    expect(
      scrubServerMessage(
        'mail to "Ana Silva" (ana@x.pt, +351 912 345 678) failed on column "name"',
      ),
    ).toBe('mail to "…" (redacted, [number]) failed on column "name"');
    expect(
      scrubServerMessage(
        'Key (email)=(ana) exists, 12,50 € due, NIF 501234567',
      ),
    ).toBe('Key (email)=(…) exists, [amount] due, NIF [number]');
    expect(
      scrubServerMessage('failed for {"name":{"first":"Ana"}} at step 2'),
    ).toBe('failed for {…} at step 2');
  });

  it('should keep record ids, dates and short numbers', () => {
    const message =
      'account 0a1b2c3d-1111-2222-3333-444455556666 failed 3 times since 2026-12-25T00:40:09.856Z (502)';

    expect(scrubServerMessage(message)).toBe(message);
  });

  it('should strip colours, queries and users from addresses', () => {
    expect(
      scrubServerMessage(
        '\u001b[31mGET https://ana:x1@h.pt/s/history?customer=12 failed\u001b[39m',
      ),
    ).toBe('GET https://h.pt/s/history failed');
  });

  it('should hide a message that names a secret or is too long to check', () => {
    expect(scrubServerMessage('bad password for ana')).toBe(
      HIDDEN_SERVER_MESSAGE,
    );
    expect(scrubServerMessage('x'.repeat(20_001))).toBe(HIDDEN_SERVER_MESSAGE);
    expect(scrubServerMessage('ab '.repeat(1_000))).toHaveLength(1_000);
    expect(scrubServerMessage(undefined)).toBe('');
  });
});
