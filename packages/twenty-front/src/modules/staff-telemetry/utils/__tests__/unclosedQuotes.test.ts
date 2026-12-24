import { createStaffLogRecord } from '@/staff-telemetry/utils/createStaffLogRecord';
import { maskSensitiveText } from '@/staff-telemetry/utils/maskSensitiveText';

describe('a value with an unclosed quote', () => {
  it.each([
    'token="abc\npassword="Planted"',
    "token='abc\npassword='Planted'",
    'token=`abc\npassword=`Planted`',
    'token=\\"abc\npassword=\\"Planted\\"',
    'token="abc password="Planted"',
    '{"token":"abc\n{"password":"Planted"}',
    "{'token':'abc\n{'password':'Planted'}",
    '{\\"token\\":\\"abc\n{\\"password\\":\\"Planted\\"}',
    '{"token":"abc\npassword="Planted"',
    'token="abc\n{"password":"Planted"}',
    'secret="a\ntoken="b\npassword="Planted words"',
  ])('should not swallow the next key in %j', (text) => {
    expect(maskSensitiveText(text)).not.toContain('Planted');
    expect(createStaffLogRecord('log', [text])?.body).not.toContain('Planted');
    expect(createStaffLogRecord('log', [text])?.body).not.toContain('words');
  });
});

describe('a backslash that opens no quote', () => {
  it('should leave the text alone', () => {
    expect(maskSensitiveText('password=\\x')).toBe('password=\\x');
  });
});
