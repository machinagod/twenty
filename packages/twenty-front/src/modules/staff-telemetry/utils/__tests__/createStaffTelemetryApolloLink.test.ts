import { ApolloClient, ApolloLink, gql, InMemoryCache } from '@apollo/client';
import { Observable } from 'rxjs';

import { staffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import { createStaffTelemetryApolloLink } from '@/staff-telemetry/utils/createStaffTelemetryApolloLink';

const QUERY = gql`
  query FindPeople {
    people
  }
`;

const execute = (result: ApolloLink.Result, status?: number) => {
  const link = ApolloLink.from([
    createStaffTelemetryApolloLink(),
    new ApolloLink((operation) => {
      if (status !== undefined) {
        operation.setContext({
          response: { status, url: 'http://localhost/metadata?x=1' },
        });
      }

      return new Observable((observer) => {
        observer.next(result);
        observer.complete();
      });
    }),
  ]);
  const client = new ApolloClient({ link, cache: new InMemoryCache() });

  return client.query({ query: QUERY }).catch((error: unknown) => error);
};

describe('createStaffTelemetryApolloLink', () => {
  let captureRequestFailure: jest.SpyInstance;

  beforeEach(() => {
    captureRequestFailure = jest.spyOn(staffTelemetry, 'captureRequestFailure');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should report each error code once, without messages', async () => {
    const error = await execute(
      {
        errors: [
          { message: 'Hotel Sol', extensions: { code: 'FORBIDDEN' } },
          { message: 'Hotel Sol', extensions: { code: 'FORBIDDEN' } },
          { message: 'Hotel Sol' },
          { message: 'x', extensions: { code: 'UNAUTHENTICATED' } },
        ],
      },
      200,
    );

    expect(error).toBeInstanceOf(Error);
    expect(captureRequestFailure.mock.calls).toEqual(
      ['FORBIDDEN', 'UNKNOWN'].map((code) => [
        {
          method: 'POST',
          path: '/metadata',
          status: 200,
          duration_ms: expect.any(Number),
          operation: 'FindPeople',
          code,
        },
      ]),
    );
  });

  it('should leave error statuses to the fetch wrapper', async () => {
    await execute({ errors: [{ message: 'x' }] }, 500);

    expect(captureRequestFailure).not.toHaveBeenCalled();
  });

  it('should default the path without a response and ignore data', async () => {
    await execute({ data: { people: 1 } });
    await execute({ errors: [{ message: 'x' }] });

    expect(captureRequestFailure).toHaveBeenCalledTimes(1);
    expect(captureRequestFailure).toHaveBeenCalledWith(
      expect.objectContaining({ path: '/graphql', status: 200 }),
    );
  });
});
