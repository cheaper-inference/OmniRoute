/**
 * #22910: only Codex presents itself as Codex. In session mode a client session marker (body
 * `prompt_cache_key` / `session_id`, or an alias header) used to trigger the full identity
 * envelope, and the ChatGPT backend rejected it with "Potentially unintended activity".
 * That session now feeds the prompt cache only, over HTTP and over the WebSocket transport.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  CodexExecutor,
  __setCodexWebSocketTransportForTesting,
} from "../../open-sse/executors/codex.ts";
import {
  getCodexConvergedSessionId,
  getCodexConvergedThreadId,
  getCodexInstallationId,
} from "../../open-sse/config/codexIdentity.ts";
import {
  applySessionPromptCacheKey,
  SESSION_PROMPT_CACHE_KEY_PREFIX,
} from "../../open-sse/handlers/chatCore/sessionPromptCacheKey.ts";

const MODEL = "gpt-6.2-sol";
const SESSION = "ses_0123456789abcdef0123456789";
const CONNECTION = "conn-22910";
const PSD = { workspaceId: "f8bcab59-0000-4000-8000-000000022910" };
const TRANSPORTS = ["http", "websocket"] as const;
const IDENTITY_HEADERS = [
  "session-id",
  "session_id",
  "thread-id",
  "x-client-request-id",
  "x-codex-installation-id",
  "x-codex-window-id",
  "x-codex-turn-metadata",
];
const ENVELOPE_HEADERS = [
  "thread-id",
  "x-client-request-id",
  "x-codex-window-id",
  "x-codex-turn-metadata",
];

type Json = Record<string, unknown>;
type Transport = (typeof TRANSPORTS)[number];
type Request = {
  transport?: Transport;
  mode?: string;
  scope?: string;
  clientHeaders?: Record<string, string>;
  body?: Json;
};
type Outbound = { headers: Record<string, string>; body: Json };

/** Runs one request through the executor and returns what reached the upstream. */
async function send(request: Request): Promise<Outbound> {
  const websocket = request.transport === "websocket";
  let headers: Record<string, string> = {};
  let body: Json = {};
  const originalFetch = globalThis.fetch;
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    headers = Object.fromEntries(new Headers(init?.headers).entries());
    body = JSON.parse(String(init?.body ?? "{}"));
    return Response.json({ id: "resp_22910", object: "response" });
  }) as typeof fetch;
  __setCodexWebSocketTransportForTesting((async (_url: string, options?: Json) => {
    headers = Object.fromEntries(new Headers(options?.headers as HeadersInit).entries());
    return {
      send(data: string) {
        body = JSON.parse(data);
        queueMicrotask(() =>
          this.onmessage?.({
            data: JSON.stringify({ type: "response.completed", response: { status: "completed" } }),
          })
        );
      },
      close() {},
      onmessage: null as null | ((event: { data: string }) => void),
      onerror: null,
      onclose: null,
    };
  }) as never);
  try {
    const result = await new CodexExecutor().execute({
      model: MODEL,
      body: { model: MODEL, input: [{ role: "user", content: "hello" }], ...request.body },
      stream: true,
      clientHeaders: request.clientHeaders,
      credentials: {
        accessToken: "synthetic-codex-token",
        connectionId: CONNECTION,
        providerSpecificData: {
          ...PSD,
          ...(request.mode ? { codexFingerprintMode: request.mode } : {}),
          ...(request.scope ? { codexPromptCacheKeyScope: request.scope } : {}),
          ...(websocket ? { codexTransport: "websocket" } : {}),
        },
      },
    });
    await result.response.text();
  } finally {
    globalThis.fetch = originalFetch;
    __setCodexWebSocketTransportForTesting(undefined);
  }
  return { headers, body };
}

function identityHeaders(headers: Record<string, string>): Record<string, string> {
  return Object.fromEntries(
    IDENTITY_HEADERS.filter((name) => headers[name] !== undefined).map((name) => [
      name,
      headers[name],
    ])
  );
}

const INSTALLATION = getCodexInstallationId(PSD, CONNECTION);

/** How clients other than Codex carry their session. `dashed`: also sent as `session-id`. */
const OTHER_CLIENTS: Array<{ name: string; dashed: boolean } & Request> = [
  { name: "body prompt_cache_key", dashed: true, body: { prompt_cache_key: SESSION } },
  { name: "body session_id", dashed: false, body: { session_id: SESSION } },
  { name: "body conversation_id", dashed: false, body: { conversation_id: SESSION } },
  ...[
    "x-opencode-session-id",
    "x-session-affinity",
    "x-session-id",
    "x-claude-code-session-id",
  ].map((name) => ({ name, dashed: true, clientHeaders: { [name]: SESSION } })),
];

for (const transport of TRANSPORTS) {
  for (const { name, dashed, ...client } of OTHER_CLIENTS) {
    test(`${transport}: ${name} feeds the prompt cache and never a Codex envelope`, async () => {
      for (const mode of [undefined, "session", "full", "device", "off"]) {
        const { headers, body } = await send({ ...client, transport, mode });
        const label = `mode=${mode}`;
        assert.deepEqual(
          identityHeaders(headers),
          {
            ...(dashed ? { "session-id": SESSION } : {}),
            session_id: SESSION,
            ...(mode === "off" ? {} : { "x-codex-installation-id": INSTALLATION }),
          },
          label
        );
        assert.deepEqual(
          body.client_metadata,
          mode === "off" ? undefined : { "x-codex-installation-id": INSTALLATION },
          label
        );
        assert.equal(body.prompt_cache_key, SESSION, label);
      }
    });
  }

  test(`${transport}: x-client-request-id does not turn another client into Codex`, async () => {
    const { headers, body } = await send({
      transport,
      clientHeaders: { "x-client-request-id": "req-1" },
      body: { prompt_cache_key: SESSION },
    });
    for (const name of ENVELOPE_HEADERS) assert.equal(headers[name], undefined, name);
    assert.deepEqual(body.client_metadata, { "x-codex-installation-id": INSTALLATION });
  });

  test(`${transport}: under the thread cache scope the client's own id never leaves`, async () => {
    const { headers, body } = await send({
      transport,
      scope: "thread",
      clientHeaders: { "x-session-id": SESSION },
    });
    const threadId = getCodexConvergedThreadId(SESSION, PSD, CONNECTION);
    assert.equal(body.prompt_cache_key, threadId);
    assert.equal(headers["session_id"], threadId);
    assert.equal(headers["session-id"], threadId);
    for (const name of ENVELOPE_HEADERS) assert.equal(headers[name], undefined, name);
    assert.equal(JSON.stringify({ headers, body }).includes(SESSION), false);
  });
}

/** Requests whose `prompt_cache_key` is not the client's session id. */
const CLAUDE_CODE_HEADERS = { "x-claude-code-session-id": SESSION };
const OTHER_CACHE_KEYS: Array<{ name: string; cacheKey: RegExp } & Request> = [
  {
    name: "an API key principal gets a synthesized cache key",
    cacheKey: new RegExp(`^${SESSION_PROMPT_CACHE_KEY_PREFIX}`),
    clientHeaders: CLAUDE_CODE_HEADERS,
    body: applySessionPromptCacheKey(
      {},
      { headers: CLAUDE_CODE_HEADERS, principalId: "key-22910", provider: "codex", model: MODEL }
    ),
  },
  {
    name: "the client picks another prompt_cache_key",
    cacheKey: /^caller-cache-key$/,
    clientHeaders: { "x-session-id": SESSION },
    body: { prompt_cache_key: "caller-cache-key" },
  },
];

for (const transport of TRANSPORTS) {
  for (const { name, cacheKey, ...client } of OTHER_CACHE_KEYS) {
    test(`${transport}: ${name}, so its session id does not leave`, async () => {
      const perAccount = {
        session: getCodexConvergedThreadId(SESSION, PSD, CONNECTION),
        full: getCodexConvergedSessionId(PSD, CONNECTION),
      };
      for (const mode of [undefined, "session", "full"]) {
        const { headers, body } = await send({ ...client, transport, mode });
        const converged = mode === "full" ? perAccount.full : perAccount.session;
        const label = `mode=${mode}`;
        assert.deepEqual(
          identityHeaders(headers),
          {
            "session-id": converged,
            session_id: converged,
            "x-codex-installation-id": INSTALLATION,
          },
          label
        );
        assert.match(String(body.prompt_cache_key), cacheKey, label);
        assert.equal(JSON.stringify({ headers, body }).includes(SESSION), false, label);
      }
      for (const mode of ["device", "off"]) {
        const { headers } = await send({ ...client, transport, mode });
        assert.equal(headers["session_id"], SESSION, `mode=${mode}`);
      }
    });
  }
}

// The Codex CLI itself: these cases pass with and without the #22910 change.
const CODEX_SESSION = "019a0000-1111-4222-8333-000000022910";
const CODEX_THREAD = "019a0000-1111-4222-8333-000000022911";
const CODEX_TURN = {
  session_id: CODEX_SESSION,
  thread_id: CODEX_THREAD,
  turn_id: "019a0000-1111-4222-8333-000000022912",
  window_id: `${CODEX_THREAD}:0`,
  sandbox: "seccomp",
};
const CODEX_HEADERS = {
  originator: "codex_cli_rs",
  "user-agent": "codex_cli_rs/0.179.0 (Ubuntu 24.4.0; x86_64) xterm",
  "session-id": CODEX_SESSION,
  "thread-id": CODEX_THREAD,
  "x-client-request-id": CODEX_THREAD,
  "x-codex-window-id": `${CODEX_THREAD}:0`,
  "x-codex-turn-metadata": JSON.stringify(CODEX_TURN),
};
const CODEX_BODY = {
  prompt_cache_key: CODEX_THREAD,
  client_metadata: {
    "x-codex-installation-id": "019a0000-1111-4222-8333-000000022913",
    session_id: CODEX_SESSION,
    thread_id: CODEX_THREAD,
    turn_id: CODEX_TURN.turn_id,
    "x-codex-window-id": `${CODEX_THREAD}:0`,
    "x-codex-turn-metadata": JSON.stringify(CODEX_TURN),
  },
};

/** The turn id and start time are generated per request: check their shape, then pin the rest. */
function parseTurn(raw: unknown): { turnId: unknown; rest: Json } {
  const { turn_id, turn_started_at_unix_ms, ...rest } = JSON.parse(String(raw)) as Json;
  assert.equal(typeof turn_started_at_unix_ms, "number");
  return { turnId: turn_id, rest };
}

for (const transport of TRANSPORTS) {
  test(`${transport}: Codex keeps its converged envelope in session mode`, async () => {
    for (const mode of [undefined, "session"]) {
      const { headers, body } = await send({
        transport,
        mode,
        clientHeaders: CODEX_HEADERS,
        body: CODEX_BODY,
      });
      const sessionId = getCodexConvergedSessionId(PSD, CONNECTION);
      const threadId = getCodexConvergedThreadId(CODEX_SESSION, PSD, CONNECTION);
      const converged = {
        installation_id: INSTALLATION,
        session_id: sessionId,
        thread_id: threadId,
        window_id: `${threadId}:0`,
      };
      const { "x-codex-turn-metadata": headerTurn, ...rest } = identityHeaders(headers);
      assert.deepEqual(rest, {
        "session-id": sessionId,
        session_id: sessionId,
        "thread-id": threadId,
        "x-client-request-id": threadId,
        "x-codex-installation-id": INSTALLATION,
        "x-codex-window-id": `${threadId}:0`,
      });
      const turn = parseTurn(headerTurn);
      assert.deepEqual(turn.rest, converged);

      const { "x-codex-turn-metadata": bodyTurn, ...metadata } = body.client_metadata as Json;
      assert.deepEqual(metadata, {
        "x-codex-installation-id": INSTALLATION,
        session_id: sessionId,
        thread_id: threadId,
        turn_id: turn.turnId,
        "x-codex-window-id": `${threadId}:0`,
      });
      assert.deepEqual(parseTurn(bodyTurn).rest, { ...converged, sandbox: "seccomp" });
      assert.equal(body.prompt_cache_key, CODEX_THREAD);
    }
  });

  test(`${transport}: Codex is unchanged in device and off modes`, async () => {
    const device = await send({
      transport,
      mode: "device",
      clientHeaders: CODEX_HEADERS,
      body: CODEX_BODY,
    });
    assert.deepEqual(identityHeaders(device.headers), {
      "session-id": CODEX_SESSION,
      session_id: CODEX_SESSION,
      "x-codex-installation-id": INSTALLATION,
    });
    assert.deepEqual(device.body.client_metadata, {
      ...CODEX_BODY.client_metadata,
      "x-codex-installation-id": INSTALLATION,
      "x-codex-turn-metadata": JSON.stringify({ ...CODEX_TURN, installation_id: INSTALLATION }),
    });

    const off = await send({
      transport,
      mode: "off",
      clientHeaders: CODEX_HEADERS,
      body: CODEX_BODY,
    });
    assert.deepEqual(identityHeaders(off.headers), {
      "session-id": CODEX_SESSION,
      session_id: CODEX_SESSION,
      "thread-id": CODEX_THREAD,
      "x-client-request-id": CODEX_THREAD,
      "x-codex-window-id": CODEX_HEADERS["x-codex-window-id"],
      "x-codex-turn-metadata": CODEX_HEADERS["x-codex-turn-metadata"],
    });
    assert.deepEqual(off.body.client_metadata, CODEX_BODY.client_metadata);
  });
}
