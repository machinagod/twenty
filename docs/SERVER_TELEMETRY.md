# Server telemetry (fork only)

Request and job timings, warnings and errors of the server and the worker, sent
to PostHog. Code: `packages/twenty-server/src/engine/core-modules/server-telemetry/`,
started by `src/instrument-server-telemetry.ts`, which both entry points import
first because pg can only be instrumented before it is loaded.

## Turning it on and off

Set on each service. Without the key nothing is loaded into the request path.

| Variable | Value |
|---|---|
| `SERVER_POSTHOG_KEY` | PostHog project token (`phc_…`). Unset, empty or anything else turns it off. |
| `SERVER_POSTHOG_HOST` | Optional, defaults to `https://eu.i.posthog.com`. |
| `SERVER_POSTHOG_ENVIRONMENT` | Optional, defaults to `production`. |
| `OTEL_SERVICE_NAME` | Name shown in PostHog, defaults to `twenty-server`. Give the worker its own. |

## What is sent

- **Traces.** One span per HTTP request (method, route, GraphQL operation,
  status, kind of caller, duration) and per queue job (queue, name, attempt),
  without `/healthz`. The SQL inside is sent only when the request failed (5xx),
  took over a second, or is one of the 2% picked at random; for jobs, when it
  failed or is in the sample. The slowest 60 steps of each. `sample.reason` says
  which, so count and average on root spans only.
- **Logs.** What `LoggerService` prints as a warning or an error, with the trace
  id of its request or job. `log`, `debug` and `verbose` are not sent.
- **Exceptions.** Whatever reaches `ExceptionHandlerService`, whichever driver is
  configured.

## What is withheld

- Spans are rebuilt from a list of allowed attributes (`clean-span.util.ts`).
  Addresses are cut to a route (`/rest/people/:x`), SQL loses every literal and is
  left out when it cannot be read with certainty. Headers, bodies, GraphQL
  variables, SQL parameters, users and workspaces are never read.
- Messages lose emails, phone and tax numbers, amounts, quoted values, objects and
  query strings; one that names a secret is replaced whole
  (`scrub-server-message.util.ts`). A name written bare in a message cannot be
  recognised, so do not log record contents.
- Signed-in members' requests carry the PostHog session id of their browser
  (`x-posthog-session-id`, set by `instrumentStaffFetch.ts`), which links a trace
  to the visit. See `STAFF_TELEMETRY.md`.

## Limits

Per process and minute: 60 traces, 40 steps and 60 log lines, with room for
bursts (`server-telemetry-limits.constant.ts`). Everything is sent in the
background with 5 second timeouts, one retry and bounded queues that drop when
full, so an unreachable PostHog costs data, never a request. The worker is stopped
by Nest without waiting, so its last few seconds can be lost.
