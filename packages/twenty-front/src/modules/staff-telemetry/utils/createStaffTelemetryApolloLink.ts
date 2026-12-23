import { ApolloLink } from '@apollo/client';
import { CombinedGraphQLErrors } from '@apollo/client/errors';
import { ErrorLink } from '@apollo/client/link/error';
import { isString } from '@sniptt/guards';

import { isSessionSupersededGraphQLError } from '@/apollo/utils/isSessionSupersededGraphQLError';
import { isUnauthenticatedGraphQLError } from '@/apollo/utils/isUnauthenticatedGraphQLError';
import { staffTelemetry } from '@/staff-telemetry/services/staffTelemetry';
import { scrubPath } from '@/staff-telemetry/utils/scrubPath';

// Only GraphQL errors answered with a success status: the fetch wrapper already
// reports the other failures.
export const createStaffTelemetryApolloLink = (): ApolloLink =>
  ApolloLink.from([
    new ApolloLink((operation, forward) => {
      operation.setContext({ staffTelemetryStartedAt: performance.now() });

      return forward(operation);
    }),
    new ErrorLink(({ error, operation }) => {
      if (!CombinedGraphQLErrors.is(error)) {
        return;
      }

      const { response, staffTelemetryStartedAt } = operation.getContext();
      const status: number = response?.status ?? 200;

      if (status >= 400) {
        return;
      }

      const codes = error.errors
        .filter(
          (graphQLError) =>
            !isUnauthenticatedGraphQLError(graphQLError) &&
            !isSessionSupersededGraphQLError(graphQLError),
        )
        .map(({ extensions }) =>
          isString(extensions?.code) ? extensions.code : 'UNKNOWN',
        );

      for (const code of new Set(codes)) {
        staffTelemetry.captureRequestFailure({
          method: 'POST',
          path: isString(response?.url)
            ? scrubPath(new URL(response.url, window.location.origin).pathname)
            : '/graphql',
          status,
          duration_ms: Math.round(performance.now() - staffTelemetryStartedAt),
          operation: operation.operationName,
          code,
        });
      }
    }),
  ]);
