import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// #23635: the ChatGPT ("Sign in with ChatGPT") provider never sent a `session_id` header, so
// the upstream gave every turn a fresh prompt-cache key and multi-turn conversations missed
// the prompt cache. The executor now sends the client's session, or a stable id derived from
// the conversation's first turn; a header configured in "Extra Upstream Headers" still wins.

const dataDir = mkdtempSync(join(process.env.DATA_DIR || tmpdir(), "omniroute-23635-"));
process.env.DATA_DIR = dataDir;
const { CHATGPT_PLAN_SCOPE } = await import("../../open-sse/config/chatgpt.ts");
const { ChatGptExecutor } = await import("../../open-sse/executors/chatgpt.ts");
const core = await import("../../src/lib/db/core.ts");

test.after(() => {
  core.resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
});

const SESSION = "0b8e7f52-3c1d-4f6a-9e2b-7d5c4a3b2e10";
const credentials = (extra: Record<string, unknown> = {}) => ({
  accessToken: "access",
  connectionId: "conn-23635",
  providerSpecificData: { scopes: [CHATGPT_PLAN_SCOPE], ...extra },
});

async function upstreamSessionHeader(
  t: test.TestContext,
  input: {
    body: unknown;
    clientHeaders?: Record<string, string>;
    upstreamExtraHeaders?: Record<string, string>;
    providerSpecificData?: Record<string, unknown>;
  }
): Promise<string | null> {
  let seen: string | null | undefined;
  t.mock.method(globalThis, "fetch", async (_url: string, init: RequestInit) => {
    seen = new Headers(init.headers).get("session_id");
    return new Response(
      'event: response.completed\ndata: {"type":"response.completed","response":{"id":"r","status":"completed","output":[]}}\n\n',
      { headers: { "content-type": "text/event-stream" } }
    );
  });
  const result = await new ChatGptExecutor().execute({
    model: "gpt-test",
    stream: true,
    body: input.body,
    credentials: credentials(input.providerSpecificData),
    clientHeaders: input.clientHeaders ?? null,
    upstreamExtraHeaders: input.upstreamExtraHeaders ?? null,
  });
  const response = result instanceof Response ? result : result.response;
  assert.equal(response.status, 200);
  await response.text();
  t.mock.restoreAll();
  assert.notEqual(seen, undefined, "the upstream was called");
  return seen ?? null;
}

const turn = (firstUser: string, more: Array<Record<string, unknown>> = []) => ({
  instructions: "You are helpful.",
  input: [{ role: "user", content: firstUser }, ...more],
});

test("a client session header becomes the upstream session_id", async (t) => {
  const sent = await upstreamSessionHeader(t, {
    body: turn("Hello"),
    clientHeaders: { "x-session-id": SESSION },
  });
  assert.equal(sent, SESSION);
});

test("turns of one conversation share one session_id; another conversation gets another", async (t) => {
  const first = await upstreamSessionHeader(t, { body: turn("Plan a trip to Lisbon") });
  const second = await upstreamSessionHeader(t, {
    body: turn("Plan a trip to Lisbon", [
      { role: "assistant", content: "Sure. When?" },
      { role: "user", content: "In May." },
    ]),
  });
  const other = await upstreamSessionHeader(t, { body: turn("Write a haiku about rain") });

  assert.ok(first, "a session_id is sent for a client that presents none");
  assert.equal(second, first);
  assert.notEqual(other, first);
});

test("a prompt_cache_key from the client is used as the session_id", async (t) => {
  const sent = await upstreamSessionHeader(t, {
    body: { ...turn("Hello"), prompt_cache_key: "client-cache-key-1" },
  });
  assert.equal(sent, "client-cache-key-1");
});

test("a synthesized session key and the account workspace id never become the session_id", async (t) => {
  const workspaceId = "ws-23635-account-wide";
  const synthesized = await upstreamSessionHeader(t, {
    body: { ...turn("Hello"), prompt_cache_key: "omni-session-abc123" },
    providerSpecificData: { workspaceId },
  });
  assert.ok(synthesized);
  assert.notEqual(synthesized, "omni-session-abc123");
  assert.notEqual(synthesized, workspaceId);

  const asKey = await upstreamSessionHeader(t, {
    body: { ...turn("Hello"), prompt_cache_key: workspaceId },
    providerSpecificData: { workspaceId },
  });
  assert.notEqual(asKey, workspaceId);
});

test("a request with no conversation content sends no session_id", async (t) => {
  const sent = await upstreamSessionHeader(t, { body: { input: [] } });
  assert.equal(sent, null);
});

test("a session_id configured in Extra Upstream Headers still wins", async (t) => {
  const sent = await upstreamSessionHeader(t, {
    body: turn("Hello"),
    clientHeaders: { "x-session-id": SESSION },
    upstreamExtraHeaders: { session_id: "configured-by-hand" },
  });
  assert.equal(sent, "configured-by-hand");
});

test("a client value longer than 200 characters or with control characters is not sent as is", async (t) => {
  const derived = await upstreamSessionHeader(t, { body: turn("Hello") });
  assert.ok(derived);
  const tooLong = "a".repeat(201);
  const rejected = [
    tooLong,
    `${SESSION}\r\nx-injected: 1`,
    `${SESSION}\u0000`,
    `${SESSION}\u0007bell`,
    "has space",
  ];
  for (const value of rejected) {
    const fromHeader = await upstreamSessionHeader(t, {
      body: turn("Hello"),
      clientHeaders: { "x-session-id": value },
    });
    assert.equal(fromHeader, derived, "an unusable client header falls back to the derived id");
    const fromKey = await upstreamSessionHeader(t, {
      body: { ...turn("Hello"), prompt_cache_key: value },
    });
    assert.equal(fromKey, derived, "an unusable prompt_cache_key falls back to the derived id");
  }
  const atLimit = "b".repeat(200);
  const accepted = await upstreamSessionHeader(t, {
    body: turn("Hello"),
    clientHeaders: { "x-session-id": atLimit },
  });
  assert.equal(accepted, atLimit);
  // Surrounding whitespace is trimmed before the check, so what goes out is the bare id.
  const padded = await upstreamSessionHeader(t, {
    body: turn("Hello"),
    clientHeaders: { "x-session-id": `\t ${SESSION} \n` },
  });
  assert.equal(padded, SESSION);
  assert.match(padded ?? "", /^[A-Za-z0-9._:-]{1,200}$/);
});

test("the session id stays out of the response the client receives", async (t) => {
  t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(
        'event: response.completed\ndata: {"type":"response.completed","response":{"id":"r","status":"completed","output":[]}}\n\n',
        { headers: { "content-type": "text/event-stream" } }
      )
  );
  const result = await new ChatGptExecutor().execute({
    model: "gpt-test",
    stream: true,
    body: turn("Hello"),
    credentials: credentials(),
    clientHeaders: { "x-session-id": SESSION },
  });
  const response = result instanceof Response ? result : result.response;
  assert.equal(response.headers.get("session_id"), null);
  assert.equal((await response.text()).includes(SESSION), false);
});
