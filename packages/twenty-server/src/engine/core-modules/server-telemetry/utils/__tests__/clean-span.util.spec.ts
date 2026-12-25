import { type ReadableSpan } from '@opentelemetry/sdk-trace-base';

import { cleanSpan } from 'src/engine/core-modules/server-telemetry/utils/clean-span.util';

const clean = (name: string, attributes: ReadableSpan['attributes']) =>
  cleanSpan({
    name,
    attributes,
    status: { code: 0 },
    events: [],
  } as unknown as ReadableSpan);

describe('cleanSpan', () => {
  it('should keep the shape of a statement, or only that there was one', () => {
    const attributes = {
      'db.system': 'postgresql',
      'db.user': 'admin',
      'db.statement': "select 1 where vat = '5'",
    };

    expect(clean('pg.query:SELECT customers', attributes)).toMatchObject({
      name: 'pg.query:SELECT',
      attributes: {
        'db.system.name': 'postgresql',
        'db.query.text': 'select ? where vat = ?',
      },
    });
    expect(
      clean('pg.query', { ...attributes, 'db.statement': "select 'x" })
        .attributes,
    ).toEqual({ 'db.system.name': 'postgresql' });
  });

  it('should drop every attribute that is not ours', () => {
    expect(
      clean('SendMail', { 'job.name': 'SendMail', 'user.email': 'ana@x.pt' })
        .attributes,
    ).toEqual({ 'job.name': 'SendMail' });
  });
});
