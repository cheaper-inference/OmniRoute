import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// CLAUDE_EMPTY_STREAM_PREFLIGHT_ENABLED (opt-in): a native Claude stream that opens and ends
// with no content block is failed before the first byte (an empty_content 502), so the
// gateway's bounded retry gets the turn again instead of a 200 stream that carries
// message_start and then an error. Off by default. A thinking block that carries readable
// text is an answer; a signature-only thinking block is not usable output for the probe.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-preflight-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-claude-preflight-secret";

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const { initTranslators } = await import("../../open-sse/translator/index.ts");
const { clearInflight } = await import("../../open-sse/services/requestDedup.ts");
const { BaseExecutor } = await import("../../open-sse/executors/base.ts");
const { resetAllCircuitBreakers } = await import("../../src/shared/utils/circuitBreaker.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { clearProviderFailure, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { clearCooldownState } = await import("../../open-sse/services/providerCooldownTracker.ts");
const messagesRoute = await import("../../src/app/api/v1/messages/handler.ts");

const originalFetch = globalThis.fetch;
const originalRetryDelayMs = BaseExecutor.RETRY_CONFIG.delayMs;

async function resetStorage() {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  clearInflight();
  resetAllCircuitBreakers();
  clearProviderFailure("claude");
  clearAllModelLockouts();
  clearCooldownState();
  apiKeysDb.resetApiKeyState();
  await new Promise((r) => setTimeout(r, 20));
  await waitForCallLogSaves(10_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
  initTranslators();
}

test.beforeEach(async () => {
  await resetStorage();
  await providersDb.createProviderConnection({
    provider: "claude",
    authType: "apikey",
    name: "claude-primary",
    apiKey: "[REDACTED:auth_header]",
    isActive: true,
    testStatus: "active",
    providerSpecificData: {},
  });
});

test.after(async () => {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = originalRetryDelayMs;
  await waitForCallLogSaves(10_000);
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const { isClaudeEmptyStreamPreflightEnabled, CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG } =
  await import("../../open-sse/services/streamRecovery.ts");

const sse = (events: Array<[string, Record<string, unknown>]>) =>
  events.map(([e, d]) => `event: ${e}\ndata: ${JSON.stringify(d)}\n\n`).join("");
const MSG_START: [string, Record<string, unknown>] = [
  "message_start",
  {
    type: "message_start",
    message: {
      id: "msg_x",
      type: "message",
      role: "assistant",
      model: "claude-sonnet-4-6",
      content: [],
      usage: { input_tokens: 5, output_tokens: 0 },
    },
  },
];
function thinkingTurn(thinking: string | null): Array<[string, Record<string, unknown>]> {
  const textDelta: Array<[string, Record<string, unknown>]> =
    thinking === null
      ? []
      : [
          [
            "content_block_delta",
            { type: "content_block_delta", index: 0, delta: { type: "thinking_delta", thinking } },
          ],
        ];
  return [
    MSG_START,
    [
      "content_block_start",
      { type: "content_block_start", index: 0, content_block: { type: "thinking", thinking: "" } },
    ],
    ...textDelta,
    [
      "content_block_delta",
      {
        type: "content_block_delta",
        index: 0,
        delta: { type: "signature_delta", signature: "abc" },
      },
    ],
    ["content_block_stop", { type: "content_block_stop", index: 0 }],
    [
      "message_delta",
      { type: "message_delta", delta: { stop_reason: "end_turn" }, usage: { output_tokens: 1 } },
    ],
    ["message_stop", { type: "message_stop" }],
  ];
}

function streamCall() {
  return messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "anthropic-version": "2023-06-01" },
      body: JSON.stringify({
        model: "claude/claude-sonnet-4-6",
        max_tokens: 64,
        stream: true,
        messages: [{ role: "user", content: "ping" }],
      }),
    }),
    {}
  );
}

async function withPreflight<T>(value: string | undefined, fn: () => Promise<T>): Promise<T> {
  const saved = process.env[CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG];
  if (value === undefined) delete process.env[CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG];
  else process.env[CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG] = value;
  try {
    return await fn();
  } finally {
    if (saved === undefined) delete process.env[CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG];
    else process.env[CLAUDE_EMPTY_STREAM_PREFLIGHT_FLAG] = saved;
  }
}

/**
 * Run one request and consume its whole body while the flag is still set. The streaming
 * tail reads the flag when the body is produced, not when POST() returns, so restoring it
 * before `res.text()` would exercise the release path instead of the preflight.
 */
async function streamWithPreflight(value: string | undefined) {
  // The new flag must stand alone: an inherited sibling-recovery flag would mask point 1.
  const siblingFlag = "EMPTY_STREAM_SIBLING_RECOVERY_ENABLED";
  const savedSibling = process.env[siblingFlag];
  delete process.env[siblingFlag];
  try {
    return await withPreflight(value, async () => {
      const res = await streamCall();
      return { res, body: await res.text() };
    });
  } finally {
    if (savedSibling !== undefined) process.env[siblingFlag] = savedSibling;
  }
}

async function assertRetriedOnceWithoutCooldown(upstreamCalls: { calls: number }) {
  assert.equal(
    upstreamCalls.calls,
    2,
    `the empty turn must be retried exactly once: ${upstreamCalls.calls}`
  );
  const [connection] = await providersDb.getProviderConnections({ provider: "claude" });
  assert.ok(
    !connection?.rateLimitedUntil,
    `an empty turn must not cool the account down: ${connection?.rateLimitedUntil}`
  );
}

test("the preflight is off by default and turns on with true, 1, yes or on", async () => {
  await withPreflight(undefined, async () =>
    assert.equal(isClaudeEmptyStreamPreflightEnabled(), false)
  );
  for (const value of ["", "false", "0", "no", "off", "maybe"]) {
    await withPreflight(value, async () =>
      assert.equal(isClaudeEmptyStreamPreflightEnabled(), false, value)
    );
  }
  for (const value of ["true", "1", "yes", "on", " TRUE "]) {
    await withPreflight(value, async () =>
      assert.equal(isClaudeEmptyStreamPreflightEnabled(), true, value)
    );
  }
});

/** Upstream that answers every call with `body` and counts the calls. */
function countingUpstream(body: string) {
  const counter = { calls: 0 };
  globalThis.fetch = async () => {
    counter.calls += 1;
    return new Response(body, { status: 200, headers: { "content-type": "text/event-stream" } });
  };
  return counter;
}

// The 502 is decided before the first byte, so the empty-turn retry gets the turn once and
// the client sees the failure instead of a successful empty turn. A cold start can outlast
// the route's 1 s keepalive threshold before the second attempt finishes, in which case the
// failure arrives as the in-band `event: error` frame of an already-committed 200 stream.
test("preflight on: an empty Claude stream is failed before the first byte and retried once", async () => {
  const upstreamCalls = countingUpstream(sse([MSG_START]));
  const { res, body } = await streamWithPreflight("true");
  await assertRetriedOnceWithoutCooldown(upstreamCalls);
  assert.ok(
    res.status === 502 || /event: error/.test(body),
    `the client must see the failure, got ${res.status}`
  );
});

test("preflight off (default): the same empty stream is forwarded once, the release behavior", async () => {
  const upstreamCalls = countingUpstream(sse([MSG_START]));
  const { res, body } = await streamWithPreflight(undefined);
  assert.equal(res.status, 200);
  assert.match(body, /event: error/);
  assert.equal(upstreamCalls.calls, 1);
});

test("preflight on: a thinking-only turn with readable thinking and end_turn is a 200 with its whole lifecycle", async () => {
  const upstreamCalls = countingUpstream(sse(thinkingTurn("Nothing to add.")));
  const { res, body } = await streamWithPreflight("true");
  assert.equal(res.status, 200);
  assert.doesNotMatch(body, /event: error/);
  assert.match(body, /event: message_stop/);
  assert.equal(upstreamCalls.calls, 1, "a thought answer must not be retried");
});

// The probe treats an opaque signature as progress, not output (#16438), so a thinking block
// with no readable text is the same empty turn: retried once, with no cooldown.
test("preflight on: a signature-only thinking turn is retried once like an empty turn", async () => {
  const upstreamCalls = countingUpstream(sse(thinkingTurn(null)));
  const { res, body } = await streamWithPreflight("true");
  await assertRetriedOnceWithoutCooldown(upstreamCalls);
  assert.ok(
    res.status === 502 || /event: error/.test(body),
    `the client must see the failure, got ${res.status}`
  );
});
