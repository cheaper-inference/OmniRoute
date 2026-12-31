/**
 * `x-affinity` for Mistral. Mistral's own CLI (mistral-vibe) and Pi send their session id in this
 * header; the CLI's changelog ties it to KV cache warming, and the API docs do not describe it.
 * OmniRoute dropped the client's value and sent none of its own.
 *
 * Rules pinned here: a client `x-affinity` reaches Mistral as sent; with none, a hash of the
 * client's session id becomes the value. The id comes from the request headers (x-session-id,
 * x-claude-code-session-id, session_id ...) or, when only the body has one, from the request
 * metadata. With no session at all nothing is sent. Other providers never get the header.
 */
import assert from "node:assert/strict";
import test from "node:test";

import {
  applyMistralAffinity,
  MISTRAL_BODY_SESSION_HEADER,
} from "../../open-sse/executors/default/mistralAffinity.ts";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("mistral-x-affinity");
const { BaseExecutor, buildOpenAIResponse, buildRequest, handleChat, seedConnection } = harness;

const MISTRAL_MODEL = "mistral/mistral-large-latest";

test.beforeEach(async () => {
  await harness.resetStorage();
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await seedConnection("mistral");
  await seedConnection("openai");
});

test.after(harness.cleanup);

type Upstream = { url: string; headers: Headers };

async function send(
  t: { mock: { method: (...args: never[]) => unknown } },
  calls: Upstream[],
  opts: { model: string; headers?: Record<string, string>; body?: Record<string, unknown> }
) {
  (
    t.mock.method as (
      o: object,
      n: string,
      f: (u: URL | string, i?: RequestInit) => Promise<Response>
    ) => void
  )(globalThis, "fetch", async (url, init) => {
    calls.push({ url: String(url), headers: new Headers(init?.headers) });
    return buildOpenAIResponse("ok", "mistral-large-latest");
  });
  const response = await handleChat(
    buildRequest({
      body: {
        model: opts.model,
        stream: false,
        messages: [{ role: "user", content: "hello" }],
        ...opts.body,
      },
      headers: { Accept: "application/json", ...opts.headers },
    })
  );
  assert.equal(response.status, 200, await response.text());
}

test("a client x-affinity reaches Mistral as sent", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, { model: MISTRAL_MODEL, headers: { "x-affinity": "pi-session-7" } });

  assert.match(calls[0].url, /api\.mistral\.ai/);
  assert.equal(calls[0].headers.get("x-affinity"), "pi-session-7");
});

test("without x-affinity a hash of the client's session id becomes the value", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, { model: MISTRAL_MODEL, headers: { "x-session-id": "sess-abc" } });
  await send(t, calls, { model: MISTRAL_MODEL, headers: { "x-session-id": "sess-xyz" } });

  const [first, second] = calls.map((call) => call.headers.get("x-affinity"));
  assert.match(first ?? "", /^[0-9a-f]{32}$/);
  assert.ok(!first?.includes("sess-abc"), "the raw session id does not leave OmniRoute");
  assert.notEqual(first, second, "two sessions get two values");
});

test("a Claude Code session header is used when no other session header is present", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers: { "x-claude-code-session-id": "cc-session-1" },
  });

  assert.match(calls[0].headers.get("x-affinity") ?? "", /^[0-9a-f]{32}$/);
});

test("the client's x-affinity wins over its session id", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers: { "x-affinity": "explicit", "x-session-id": "sess-abc" },
  });

  assert.equal(calls[0].headers.get("x-affinity"), "explicit");
});

test("no session and no x-affinity: nothing is sent", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, { model: MISTRAL_MODEL });

  assert.equal(calls[0].headers.has("x-affinity"), false);
});

test("an x-affinity that is not header-safe is dropped and the session hash is used", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers: { "x-affinity": "x".repeat(300), "x-session-id": "sess-abc" },
  });
  await send(t, calls, { model: MISTRAL_MODEL, headers: { "x-session-id": "sess-abc" } });

  assert.match(calls[0].headers.get("x-affinity") ?? "", /^[0-9a-f]{32}$/);
  assert.equal(calls[0].headers.get("x-affinity"), calls[1].headers.get("x-affinity"));
});

test("another provider never gets x-affinity", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, {
    model: "openai/gpt-4o-mini",
    headers: { "x-affinity": "pi-session-7", "x-session-id": "sess-abc" },
  });

  assert.match(calls[0].url, /api\.openai\.com/);
  assert.equal(calls[0].headers.has("x-affinity"), false);
});

test("two calls of one conversation (second adds a turn) send the same x-affinity", async (t) => {
  const calls: Upstream[] = [];
  const headers = { "x-session-id": "conv-42" };
  const first = [{ role: "user", content: "plan the work" }];
  await send(t, calls, { model: MISTRAL_MODEL, headers, body: { messages: first } });
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers,
    body: {
      messages: [
        ...first,
        { role: "assistant", content: "step one" },
        { role: "user", content: "continue" },
      ],
    },
  });

  assert.equal(calls.length, 2);
  assert.match(calls[0].headers.get("x-affinity") ?? "", /^[0-9a-f]{32}$/);
  assert.equal(calls[1].headers.get("x-affinity"), calls[0].headers.get("x-affinity"));
});

test("a session that only the request metadata carries becomes the value", async (t) => {
  const calls: Upstream[] = [];
  const claudeUserId = JSON.stringify({ device_id: "d1", session_id: "body-session-2" });
  await send(t, calls, {
    model: MISTRAL_MODEL,
    body: { metadata: { session_id: "body-session-1" } },
  });
  await send(t, calls, {
    model: MISTRAL_MODEL,
    body: { metadata: { session_id: "body-session-1" } },
  });
  await send(t, calls, { model: MISTRAL_MODEL, body: { metadata: { user_id: claudeUserId } } });

  const [first, again, other] = calls.map((call) => call.headers.get("x-affinity"));
  assert.match(first ?? "", /^[0-9a-f]{32}$/);
  assert.equal(again, first, "the same session keeps one value");
  assert.match(other ?? "", /^[0-9a-f]{32}$/);
  assert.notEqual(other, first, "another session gets another value");
  for (const call of calls) {
    assert.equal(call.headers.has(MISTRAL_BODY_SESSION_HEADER), false, "the carrier stays inside");
  }
});

test("a session header wins over the session in the request metadata", async (t) => {
  const calls: Upstream[] = [];
  const headers = { "x-session-id": "sess-abc" };
  await send(t, calls, { model: MISTRAL_MODEL, headers });
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers,
    body: { metadata: { session_id: "body-session-1" } },
  });

  assert.match(calls[0].headers.get("x-affinity") ?? "", /^[0-9a-f]{32}$/);
  assert.equal(calls[1].headers.get("x-affinity"), calls[0].headers.get("x-affinity"));
});

test("a client cannot set the internal session carrier", async (t) => {
  const calls: Upstream[] = [];
  await send(t, calls, {
    model: MISTRAL_MODEL,
    headers: { [MISTRAL_BODY_SESSION_HEADER]: "forged" },
  });

  assert.equal(calls[0].headers.has("x-affinity"), false);
  assert.equal(calls[0].headers.has(MISTRAL_BODY_SESSION_HEADER), false);
});

test("a body session is used when there are no client headers at all", () => {
  const headers: Record<string, string> = {};
  applyMistralAffinity(headers, null, { metadata: { session_id: "body-session-1" } }, "conn-1");
  assert.match(headers["x-affinity"] ?? "", /^[0-9a-f]{32}$/);

  const none: Record<string, string> = {};
  applyMistralAffinity(none, null, { messages: [] }, "conn-1");
  assert.deepEqual(none, {});
});
