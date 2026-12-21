import assert from "node:assert/strict";
import test from "node:test";

import {
  CodexExecutor,
  __setCodexWebSocketTransportForTesting,
} from "../../open-sse/executors/codex.ts";

const SESSION = "019a0000-1111-4222-8333-444444444444";
const WORKSPACE_ID = "f8bcab59-0000-4000-8000-000000000001";

type Capture = { headers: Headers; body: Record<string, unknown> };

async function send(options: {
  body?: Record<string, unknown>;
  clientHeaders?: Record<string, string>;
  mode?: string;
  apiKey?: boolean;
}): Promise<Capture> {
  const originalFetch = globalThis.fetch;
  let capture: Capture = { headers: new Headers(), body: {} };
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    capture = {
      headers: new Headers(init?.headers as HeadersInit),
      body: JSON.parse(String(init?.body ?? "{}")),
    };
    return new Response(JSON.stringify({ id: "resp_x", object: "response" }), {
      status: 200,
      headers: { "content-type": "application/json" },
    });
  }) as typeof fetch;
  try {
    await new CodexExecutor().execute({
      model: "gpt-5.6-terra",
      body: options.body ?? { model: "gpt-5.6-terra", input: [{ role: "user", content: "hi" }] },
      stream: true,
      clientHeaders: options.clientHeaders,
      credentials: {
        ...(options.apiKey
          ? { apiKey: "synthetic-key" }
          : { accessToken: "synthetic-codex-token" }),
        connectionId: "conn-session-id",
        providerSpecificData: {
          workspaceId: WORKSPACE_ID,
          ...(options.mode ? { codexFingerprintMode: options.mode } : {}),
        },
      },
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  return capture;
}

test("a session header alias with convergence off goes out as session-id and session_id, both the client's value", async () => {
  const { headers } = await send({ clientHeaders: { "x-session-id": SESSION }, mode: "off" });
  assert.equal(headers.get("session_id"), SESSION);
  assert.equal(headers.get("session-id"), SESSION);
});

test("an API-key connection sends the client's session as session-id too", async () => {
  const { headers } = await send({
    clientHeaders: { "x-claude-code-session-id": SESSION },
    apiKey: true,
  });
  assert.equal(headers.get("session_id"), SESSION);
  assert.equal(headers.get("session-id"), SESSION);
});

test("a body prompt_cache_key is the session when no header carries one", async () => {
  const { headers } = await send({
    body: { model: "gpt-5.6-terra", prompt_cache_key: SESSION, input: [] },
    mode: "off",
  });
  assert.equal(headers.get("session_id"), SESSION);
  assert.equal(headers.get("session-id"), SESSION);
});

test("a request with no client session sends no dashed session-id, and the workspace id is never a session", async () => {
  const { headers } = await send({ mode: "off" });
  // The release fills session_id with the derived prompt-cache key for a sessionless client; the
  // dashed spelling carries only a session the client presented.
  assert.notEqual(headers.get("session_id"), WORKSPACE_ID);
  assert.equal(headers.get("session-id"), null);
  const workspaceKey = await send({
    body: { model: "gpt-5.6-terra", prompt_cache_key: WORKSPACE_ID, input: [] },
    mode: "off",
  });
  assert.equal(workspaceKey.headers.get("session-id"), null);
});

test("native dashed headers from the client keep priority over the mirror", async () => {
  const native = "019a0000-1111-4222-8333-999999999999";
  const { headers } = await send({
    clientHeaders: { "session-id": native, "thread-id": native, "x-session-id": SESSION },
    mode: "off",
  });
  assert.equal(headers.get("session-id"), native);
  assert.equal(headers.get("thread-id"), native);
});

test("converged identity still owns session-id, session_id and thread-id", async () => {
  const { headers } = await send({ clientHeaders: { "x-session-id": SESSION }, mode: "session" });
  const sessionId = headers.get("session-id");
  assert.ok(sessionId);
  assert.notEqual(sessionId, SESSION);
  assert.equal(headers.get("session_id"), sessionId);
  assert.ok(headers.get("thread-id"));
});

test("thread-id and x-client-request-id are not invented for a client that sent no Codex identity", async () => {
  const { headers } = await send({ clientHeaders: { "x-opencode-session": SESSION }, mode: "off" });
  assert.equal(headers.get("thread-id"), null);
  assert.equal(headers.get("x-client-request-id"), null);
});

test("two calls of one conversation send the same session-id; another conversation sends another", async () => {
  const turn1 = await send({ clientHeaders: { "x-session-id": SESSION }, mode: "off" });
  const turn2 = await send({
    clientHeaders: { "x-session-id": SESSION },
    mode: "off",
    body: {
      model: "gpt-5.6-terra",
      input: [
        { role: "user", content: "hi" },
        { role: "assistant", content: "hello" },
        { role: "user", content: "more" },
      ],
    },
  });
  const other = await send({ clientHeaders: { "x-session-id": `${SESSION}-b` }, mode: "off" });
  assert.equal(turn1.headers.get("session-id"), SESSION);
  assert.equal(turn2.headers.get("session-id"), turn1.headers.get("session-id"));
  assert.equal(turn2.body.prompt_cache_key, turn1.body.prompt_cache_key);
  assert.notEqual(other.headers.get("session-id"), turn1.headers.get("session-id"));
});

test("the Responses WebSocket handshake carries session-id and session_id too", async () => {
  let handshake: Record<string, string> = {};
  __setCodexWebSocketTransportForTesting((async (_url: string, opts?: Record<string, unknown>) => {
    handshake = { ...(opts?.headers as Record<string, string>) };
    return {
      send() {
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
      model: "gpt-5.6-terra",
      body: { model: "gpt-5.6-terra", input: [{ role: "user", content: "hi" }] },
      stream: true,
      clientHeaders: { "x-session-id": SESSION },
      credentials: {
        accessToken: "synthetic-codex-token",
        connectionId: "conn-session-id-ws",
        providerSpecificData: {
          workspaceId: WORKSPACE_ID,
          codexTransport: "websocket",
          codexFingerprintMode: "off",
        },
      },
    });
    await result.response.text();
  } finally {
    __setCodexWebSocketTransportForTesting(undefined);
  }
  const lower = Object.fromEntries(Object.entries(handshake).map(([k, v]) => [k.toLowerCase(), v]));
  assert.equal(lower["session-id"], SESSION);
  assert.equal(lower["session_id"], SESSION);
});
