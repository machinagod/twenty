import { scrubSqlText } from 'src/engine/core-modules/server-telemetry/utils/scrub-sql-text.util';

describe('scrubSqlText', () => {
  it('should keep the shape without the values', () => {
    expect(
      scrubSqlText(
        `select "p"."id" from "person" as "p"\n where "p"."vat" = 501234567 and name = 'O''Neil' and id in ($1, $2)`,
      ),
    ).toBe(
      'select "p"."id" from "person" as "p" where "p"."vat" = ? and name = ? and id in (?, …)',
    );
  });

  it('should leave out what cannot be read with certainty', () => {
    expect(scrubSqlText('select $$ana$$')).toBeNull();
    expect(scrubSqlText('select 1 -- ana')).toBeNull();
    expect(scrubSqlText("select 'open")).toBeNull();
    expect(scrubSqlText('x'.repeat(20_001))).toBeNull();
    expect(scrubSqlText(undefined)).toBeNull();
  });
});
