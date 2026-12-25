# Staff telemetry (fork only)

PostHog for signed-in workspace members of crm.higitotal.pt. Code:
`packages/twenty-front/src/modules/staff-telemetry/`.

## Turning it on and off

Set on the Railway server service (the worker serves no pages):

| Variable | Value |
|---|---|
| `STAFF_POSTHOG_KEY` | PostHog project token. Unset or empty turns everything off. |
| `STAFF_POSTHOG_HOST` | Optional, defaults to `https://eu.i.posthog.com`. |

The key is read from the environment only and is not in the source.
It is also off in development builds, on localhost and in automated browsers.
Tell staff before turning it on: they must know about it in advance.

The data shares the public store's PostHog project. Every event carries
`app: crm` and `audience: staff`; filter those out of store reports.

## What is captured

- Page views and leaves, clicks (without text), rage and dead clicks.
- JavaScript exceptions, including those caught by error boundaries: type and
  stack. The message is replaced with `message withheld` unless the type is
  `TypeError`, `ReferenceError` or `RangeError` and the whole message matches one
  of the engine templates in `utils/scrubExceptionText.ts` (property of
  undefined or null, name not defined or not a function, access before
  initialization, stack overflow). Stack frames are sent only for `.js` and `.mjs`
  files on our own origin, with a line and column; function names that do not
  look like identifiers become `?`.
- `staff_request_failed`: method, path, status and duration of failed API calls,
  plus operation and code for GraphQL errors.
- Session replay, which shows the screen as staff see it, names, emails, NIF,
  phones, addresses and prices included. Only secrets are masked, see below.
  Images are shown. Canvases, iframes and videos are hidden.
- The employee: `staff:<email>`, with email and name.

Nothing is captured before sign in, on the sign in, invite, password reset,
verification, authorization and component preview pages, or while impersonating.
Query strings, URL fragments and request headers and bodies are not sent.

posthog-js is the `no-external` bundle: the recorder ships with the app and no
script is loaded from PostHog.

## Console logs

`console.log`, `info`, `debug`, `warn` and `error` go to PostHog Logs as service
`crm-web`, environment `production`, under the same gating as events. Nothing is
buffered before sign in. Pages whose replay is fully masked send no logs, and
nothing is sent while a workflow step panel is open.

- The app wraps the console and calls `captureLog`. PostHog's own console capture
  stays off: it cuts and splits records before they can be scrubbed, has no rate
  limit and does not load in the `no-external` bundle. The log `beforeSend` drops
  any record the app did not create, whatever the project settings say.
- A record whose text, arguments or stack mentions a name from
  `constants/StaffReplaySecretFieldPattern.ts` anywhere is sent only as
  `[hidden: mentions a secret]`, with its level and the site's address. This
  includes words that merely contain one, such as `passed` or `discard`.
- So is a record joined from more than one piece (several arguments, or a format
  specifier) where any piece holds a URL, a query or a `/`. That covers most
  errors logged with a message next to them, since stacks hold addresses.
- Other records have secrets recognisable by shape masked (tokens, API keys,
  `Bearer` and `Basic` credentials, cards, IBANs), and query strings, fragments
  and paths with a key or token removed. A record that fails to scrub is dropped.
- A record is cut at 2000 characters; 100 records are sent per 10 seconds and the
  rest are lost.
- Besides the text, a record has the level, the console method, the scrubbed page
  address, the employee id and session ids.
- Browser developer tools show the wrapper as the source line of console messages
  in production.

## What replay masks

- Inputs: the whole value of password and hidden fields, of fields whose name,
  id, placeholder, label or autocomplete points at a password, key, token, card,
  IBAN or one-time code, and of anything under `data-ph-mask` or `.ph-mask`.
- Text and remaining inputs: card numbers, IBANs, invite and reset links, secret
  URL parameters, JWTs, bearer tokens, prefixed API keys and long mixed strings.
- All text, inputs and images on the settings screens listed in
  `constants/StaffReplaySecretPathPattern.ts`, and images under `data-ph-mask`.
- Image addresses keep only sizing and format parameters (`w`, `h`, `q`, `fit`,
  `format`, `width`, `height`, `quality`, and `url`, itself filtered), and one
  with a key or token in its path is dropped. Signed images therefore do not load in playback. CSS background images are not sent.
- Values after secret-named quoted keys, dotted labels (`password.confirm: x`)
  or quoted assignments, and `Basic` credentials.
  A quoted value is masked to its closing quote, across lines. After an object
  or a list, the rest of the text is masked.
  Every key is read on its own, so an unclosed quote does not expose the next
  value.
  One list of names serves fields, keys, assignments and log labels:
  `constants/StaffReplaySecretFieldPattern.ts`. NIF is not in it.
- Everything on workflow, workflow version and workflow run pages.
- Workflow step panels, and while one is open everything rendered outside the app
  root, such as its menus and full screen editors.
- JSON fields, two-factor recovery and backup codes (`data-ph-mask`), and the
  two-factor QR code (`ph-no-capture`).

A new screen that shows a secret needs `data-ph-mask` or a route in that list.

## Known limits

- Replay patterns work on one piece of text at a time. A secret split across
  elements, or half typed into an ordinary field, is sent.
- A secret with no recognisable shape (a short password written in a note) on an
  ordinary screen is sent, as are three-digit card codes.
- A message matching one of those templates is kept, so a single-word value
  used as a property or variable name would be sent.
- Every workspace member counts as staff, whatever their email domain.
- URL paths keep record ids and custom object names. On our own origin that
  includes the path of every resource in the replay's network timing, so a file
  name in a path would be sent. A path with a key or token in it is replaced with
  `/redacted`, there and in `staff_request_failed`.
- Logs are free text: names, emails, NIF, record data and error messages in them
  are sent. A secret with no recognisable shape, in a record that names no secret
  (`login failed for hunter2`), is sent too.
- Messages the browser prints itself (failed requests, CSP, unhandled errors) do
  not pass through the console API and are not logs. Uncaught errors are still
  captured as exceptions.

## Link with the server

API calls to our own origin carry the PostHog session id
(`x-posthog-session-id`) while an employee is being recorded, so the server can
note which visit a request belongs to. See `SERVER_TELEMETRY.md`.
