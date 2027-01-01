import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";

const { extractSessionAffinityKey } = await import("../../src/sse/services/sessionAffinityPin.ts");
const { resolveClientSessionId } = await import("../../open-sse/services/conversationTracker.ts");

const FLAG = "SESSION_AFFINITY_EXTRA_CLIENT_HEADERS_ENABLED";
const RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

// Header names that real clients send once per session or conversation.
const SESSION_HEADERS = [
  "session-id",
  "thread-id",
  "agent-session-id",
  "x-task-id",
  "x-grok-conv-id",
  "x-grok-session-id",
  "x-deepseek-harness-session-id",
  "x-litellm-session-id",
  "session_id",
  "x-session-affinity",
];
// Names that identify one request: they must never become a session key.
const PER_REQUEST_HEADERS = ["x-client-request-id", "x-request-id", "x-grok-req-id"];

const body = { messages: [{ role: "user", content: "same first message in every session" }] };
const inputHash = `input:sha256:${createHash("sha256")
  .update("same first message in every session")
  .digest("hex")}`;

function withFlag<T>(on: boolean, fn: () => T): T {
  const store = globalThis as unknown as Record<symbol, unknown>;
  const prev = store[RESOLVER_KEY];
  store[RESOLVER_KEY] = (key: string) => key === FLAG && on;
  try {
    return fn();
  } finally {
    if (prev === undefined) delete store[RESOLVER_KEY];
    else store[RESOLVER_KEY] = prev;
  }
}

const key = (headers: Record<string, string>, requestBody: unknown = body) =>
  extractSessionAffinityKey(requestBody, new Headers(headers));

test("flag off: none of the extra client headers changes the affinity key", () => {
  withFlag(false, () => {
    for (const name of [...SESSION_HEADERS, ...PER_REQUEST_HEADERS]) {
      assert.equal(key({ [name]: "sess-a" }), inputHash, `${name} must be ignored`);
      assert.equal(key({ [name]: "sess-b" }), inputHash, `${name} must be ignored`);
    }
  });
});

test("flag on: each session header gives its own key for the same first message", () => {
  withFlag(true, () => {
    for (const name of SESSION_HEADERS) {
      const a = key({ [name]: "sess-a" });
      const b = key({ [name]: "sess-b" });
      assert.equal(a, "header:sess-a", `${name} must derive the key`);
      assert.equal(b, "header:sess-b", `${name} must derive the key`);
      assert.equal(
        key({ [name]: "sess-a" }, { messages: [{ role: "user", content: "other" }] }),
        a
      );
    }
  });
});

test("flag on: per-request ids never become a session key", () => {
  withFlag(true, () => {
    for (const name of PER_REQUEST_HEADERS) {
      assert.equal(key({ [name]: "req-1" }), inputHash, `${name} must be ignored`);
      assert.equal(key({ [name]: "req-2" }), inputHash, `${name} must be ignored`);
    }
  });
});

test("flag on: a key that exists today is unchanged", () => {
  const cases: Array<[Record<string, string>, unknown]> = [
    [{ "x-session-id": "known", "session-id": "extra" }, body],
    [{ "x-codex-session-id": "codex-1", "x-task-id": "task-1" }, body],
    [{ "session-id": "extra" }, { ...body, prompt_cache_key: "cache-key" }],
    [{ "x-task-id": "task-1" }, { ...body, metadata: { session_id: "meta-1" } }],
    [{ "agent-session-id": "goose-1" }, { ...body, conversation_id: "conv-1" }],
  ];
  for (const [headers, requestBody] of cases) {
    assert.equal(
      withFlag(true, () => key(headers, requestBody)),
      withFlag(false, () => key(headers, requestBody)),
      JSON.stringify(headers)
    );
  }
});

test("flag on: a long or unsafe header value is hashed like the other session keys", () => {
  withFlag(true, () => {
    const odd = "id with spaces/and:slashes";
    assert.equal(
      key({ "x-task-id": odd }),
      `header:sha256:${createHash("sha256").update(odd).digest("hex")}`
    );
    assert.equal(key({ "x-task-id": "x".repeat(5000) }), inputHash);
  });
});

test("client session id for the call log follows the flag and skips per-request ids", () => {
  const headersOf = (name: string) => new Headers({ [name]: "sess-a" });
  // Read without the flag too: session_id always, x-grok-session-id once grok-session-id-join is in.
  const ALWAYS_READ = ["session_id", "x-grok-session-id"];
  withFlag(false, () => {
    for (const name of SESSION_HEADERS.filter((n) => !ALWAYS_READ.includes(n))) {
      assert.equal(resolveClientSessionId(headersOf(name), {}), null, name);
    }
  });
  withFlag(true, () => {
    for (const name of SESSION_HEADERS) {
      assert.equal(resolveClientSessionId(headersOf(name), {}), "sess-a", name);
    }
    for (const name of PER_REQUEST_HEADERS) {
      assert.equal(resolveClientSessionId(headersOf(name), {}), null, name);
    }
    assert.equal(
      resolveClientSessionId(
        new Headers({ "x-opencode-session": "oc", "session-id": "extra" }),
        {}
      ),
      "oc"
    );
  });
});
