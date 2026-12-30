// Stands in for Railway's edge and for people using the CRM while a new version
// replaces the old one: a proxy that forwards to one server at a time, and steady
// reads and writes sent through it. Exits non-zero if any request fails.
//
// Usage: API_KEY=... node upgrade-overlap-traffic.mjs <proxy-port> <first-server-port>
//   POST /__switch?port=<port>  forwards new requests to another server
//   POST /__stop                ends the traffic, checks the writes and exits
import { createServer, request } from 'node:http';

const [proxyPort, firstPort] = process.argv.slice(2).map(Number);
const { API_KEY } = process.env;
const USER = { email: 'tim@apple.dev', password: 'tim@apple.dev' };
const ORIGIN = 'http://localhost:3000';
const INTERVAL_MS = 250;
const REQUEST_TIMEOUT_MS = 20_000;

let targetPort = firstPort;
let isRunning = true;
const failures = [];
const counts = {};
const createdNoteIds = new Set();

const log = (message) =>
  console.log(`${new Date().toISOString()} ${message}`);

const proxy = createServer((incoming, outgoing) => {
  const url = new URL(incoming.url, 'http://proxy');

  if (url.pathname === '/__switch') {
    targetPort = Number(url.searchParams.get('port'));
    log(`traffic now goes to ${targetPort}`);
    outgoing.end('ok\n');
    return;
  }
  if (url.pathname === '/__stop') {
    outgoing.end('ok\n');
    isRunning = false;
    return;
  }

  const forwarded = request(
    {
      host: 'localhost',
      port: targetPort,
      path: incoming.url,
      method: incoming.method,
      headers: incoming.headers,
      agent: false,
    },
    (response) => {
      outgoing.writeHead(response.statusCode, response.headers);
      response.pipe(outgoing);
    },
  );
  forwarded.on('error', (error) => {
    outgoing.writeHead(502);
    outgoing.end(error.message);
  });
  incoming.pipe(forwarded);
});

const send = async ({ path, token, query, variables, method = 'POST' }) => {
  const response = await fetch(`http://localhost:${proxyPort}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      Origin: ORIGIN,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...(query ? { body: JSON.stringify({ query, variables }) } : {}),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  const text = await response.text();

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} ${text.slice(0, 300)}`);
  }

  const body = JSON.parse(text);

  if (body.errors) {
    throw new Error(
      body.errors
        .map(({ message, extensions }) => `${message} [${extensions?.code}]`)
        .join('; ')
        .slice(0, 400),
    );
  }

  return body.data;
};

const signIn = async () => {
  const { getLoginTokenFromCredentials } = await send({
    path: '/metadata',
    query: `mutation($email: String!, $password: String!, $origin: String!) {
      getLoginTokenFromCredentials(email: $email, password: $password, origin: $origin) { loginToken { token } }
    }`,
    variables: { ...USER, origin: ORIGIN },
  });
  const { getAuthTokensFromLoginToken } = await send({
    path: '/metadata',
    query: `mutation($loginToken: String!, $origin: String!) {
      getAuthTokensFromLoginToken(loginToken: $loginToken, origin: $origin) {
        tokens { accessOrWorkspaceAgnosticToken { token } }
      }
    }`,
    variables: {
      loginToken: getLoginTokenFromCredentials.loginToken.token,
      origin: ORIGIN,
    },
  });

  return getAuthTokensFromLoginToken.tokens.accessOrWorkspaceAgnosticToken.token;
};

let userToken = await (async () => {
  await new Promise((resolve) => proxy.listen(proxyPort, resolve));
  return signIn();
})();

log('signed in');

const operations = {
  'list companies': () =>
    send({
      path: '/graphql',
      token: userToken,
      query:
        '{ companies(first: 20) { edges { node { id name people { edges { node { id } } } } } } }',
    }),
  'create note': async () => {
    const data = await send({
      path: '/graphql',
      token: userToken,
      query:
        'mutation($data: NoteCreateInput!) { createNote(data: $data) { id } }',
      variables: { data: { title: `overlap ${Date.now()}` } },
    });

    createdNoteIds.add(data.createNote.id);
  },
  'update company': async () => {
    const { companies } = await send({
      path: '/graphql',
      token: userToken,
      query: '{ companies(first: 1) { edges { node { id } } } }',
    });

    await send({
      path: '/graphql',
      token: userToken,
      query:
        'mutation($id: UUID!, $data: CompanyUpdateInput!) { updateCompany(id: $id, data: $data) { id } }',
      variables: {
        id: companies.edges[0].node.id,
        data: { employees: Math.floor(Math.random() * 1000) },
      },
    });
  },
  'load user': () =>
    send({
      path: '/metadata',
      token: userToken,
      query:
        '{ currentUser { id currentWorkspace { id } currentUserWorkspace { permissionFlags } } }',
    }),
  'load objects': () =>
    send({
      path: '/metadata',
      token: userToken,
      query:
        '{ objects(paging: { first: 50 }) { edges { node { id nameSingular fieldsList { id name } } } } }',
    }),
  'load views': () =>
    send({
      path: '/metadata',
      token: userToken,
      query: '{ getViews { id name viewFields { id isVisible } } }',
    }),
  'load roles': () =>
    send({
      path: '/metadata',
      token: userToken,
      query: '{ getRoles { id label canUpdateAllSettings } }',
    }),
  'REST with API key': () =>
    send({ path: '/rest/people?limit=5', token: API_KEY, method: 'GET' }),
  'sign in': async () => {
    userToken = await signIn();
  },
};

const pending = new Set();

const run = (name) => {
  const startedAt = new Date();
  const port = targetPort;
  const promise = operations[name]()
    .then(() => {
      counts[name] = (counts[name] ?? 0) + 1;
    })
    .catch((error) => {
      failures.push(name);
      log(
        `FAIL ${name} (started ${startedAt.toISOString()}, server ${port}, ${Date.now() - startedAt}ms): ${error.message}`,
      );
    })
    .finally(() => pending.delete(promise));

  pending.add(promise);
};

const names = Object.keys(operations);

for (let index = 0; isRunning; index++) {
  run(names[index % names.length]);
  await new Promise((resolve) => setTimeout(resolve, INTERVAL_MS));
}
await Promise.all(pending);

// Every note the CRM confirmed must still be there.
let missing = 0;

for (const id of createdNoteIds) {
  const found = await send({
    path: '/graphql',
    token: userToken,
    query: 'query($id: UUID!) { note(filter: { id: { eq: $id } }) { id } }',
    variables: { id },
  }).catch(() => undefined);

  if (found?.note?.id !== id) missing++;
}

log(`succeeded: ${JSON.stringify(counts)}`);
log(
  `failed: ${failures.length}, notes created: ${createdNoteIds.size}, missing: ${missing}`,
);
process.exit(
  failures.length > 0 || missing > 0 || createdNoteIds.size === 0 ? 1 : 0,
);
