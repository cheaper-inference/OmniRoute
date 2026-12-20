// @ts-nocheck
/**
 * The two Claude resends (history recovery and feature recovery) discard the first response when
 * they send again.
 *   - The body of the discarded response is cancelled once the resend is sent: an error body that
 *     never closes must not stay open.
 *   - A combo that asks the executor not to retry (`skipUpstreamRetry`) decides what happens next:
 *     the standard-speed resend after a fast-mode 429 or 529 is not sent.
 *   - The info line names the upstream URL without a key or signature from its query string.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-resend-discard-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { applyHistoryRecovery } = await import("../../open-sse/executors/base/historyRecovery.ts");
const { applyClaudeFeatureRecovery } =
  await import("../../open-sse/executors/base/claudeFeatureRecovery.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const REFUSAL = (message) =>
  JSON.stringify({ type: "error", error: { type: "invalid_request_error", message } });
const OK = () => new Response(JSON.stringify({ id: "msg_ok", type: "message", content: [] }));

/** A refusal whose body sends `first` and then never ends; `onCancel` runs when the body is released. */
function openEndedRefusal(status, first, onCancel) {
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode(first));
    },
    cancel: onCancel,
  });
  return new Response(stream, { status, headers: { "content-type": "application/json" } });
}

const claudeImage = (n) => ({
  type: "image",
  source: { type: "base64", media_type: "image/png", data: `AAAA${n}` },
});
const manyImages = () => ({
  model: "claude-sonnet-4-5",
  max_tokens: 64,
  messages: Array.from({ length: 6 }, (_, i) => ({
    role: "user",
    content: [{ type: "text", text: `turn ${i}` }, claudeImage(i)],
  })),
});
const fastBody = () => ({
  model: "claude-sonnet-4-5",
  max_tokens: 64,
  speed: "fast",
  messages: [{ role: "user", content: [{ type: "text", text: "go" }] }],
});

const URL_WITH_SECRET =
  "https://relay.example/v1/messages?key=sk-fixture-secret-0001&sig=abcdef123456";
const baseParams = (extra) => ({
  url: URL_WITH_SECRET,
  provider: "anthropic-compatible-relay",
  fetchOptions: { method: "POST" },
  serializeBody: (body) => JSON.stringify(body),
  dropped: new Set(),
  ...extra,
});

// ── 1. the discarded body is cancelled ───────────────────────────────────────────────

test("history recovery: the refused response body is cancelled once the resend is sent", async () => {
  let cancelled = false;
  const resent = OK();
  const first = openEndedRefusal(400, REFUSAL("Too many images"), () => {
    cancelled = true;
  });
  const out = await applyHistoryRecovery(
    baseParams({ response: first, body: manyImages(), fetchFn: async () => resent })
  );
  assert.equal(out.response, resent, "the resend is the answer");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(cancelled, true, "the discarded response body is still open");
});

test("feature recovery: the refused response body is cancelled once the resend is sent", async () => {
  let cancelled = false;
  const resent = OK();
  const first = openEndedRefusal(429, REFUSAL("overloaded"), () => {
    cancelled = true;
  });
  const out = await applyClaudeFeatureRecovery(
    baseParams({ response: first, body: fastBody(), fetchFn: async () => resent })
  );
  assert.equal(out.response, resent, "the resend is the answer");
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(cancelled, true, "the discarded response body is still open");
});

test("a refusal that is not resent keeps its body for the caller", async () => {
  let cancelled = false;
  const first = openEndedRefusal(400, REFUSAL("an unrelated refusal"), () => {
    cancelled = true;
  });
  const out = await applyHistoryRecovery(
    baseParams({ response: first, body: manyImages(), fetchFn: async () => OK() })
  );
  assert.equal(out.response, first);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(cancelled, false, "no resend: the body is still the caller's");
});

// ── 2. skipUpstreamRetry: the combo decides ──────────────────────────────────────────

async function execute(body, replies, extra = {}) {
  const sent = [];
  globalThis.fetch = async (_url, init = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const reply = replies[Math.min(sent.length - 1, replies.length - 1)];
    return new Response(reply.body, {
      status: reply.status,
      headers: { "content-type": "application/json" },
    });
  };
  try {
    const { response } = await new DefaultExecutor("anthropic-compatible-relay").execute({
      model: "claude-sonnet-4-5",
      body: structuredClone(body),
      stream: false,
      credentials: {
        apiKey: "fixture-key",
        providerSpecificData: { baseUrl: "https://relay.example/v1" },
      },
      ...extra,
    });
    return { sent, status: response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}
const overloaded = (status) => ({ status, body: REFUSAL("overloaded") });

for (const status of [429, 529]) {
  test(`fast mode ${status} with skipUpstreamRetry: sent once, still on fast speed`, async () => {
    const { sent, status: final } = await execute(
      fastBody(),
      [overloaded(status), { status: 200, body: "{}" }],
      {
        skipUpstreamRetry: true,
      }
    );
    assert.equal(sent.length, 1, "the combo decides: no standard-speed resend");
    assert.equal(sent[0].speed, "fast");
    assert.equal(final, status);
  });

  test(`fast mode ${status} without skipUpstreamRetry: still one resend on standard speed`, async () => {
    const { sent, status: final } = await execute(fastBody(), [
      overloaded(status),
      { status: 200, body: "{}" },
    ]);
    assert.equal(sent.length, 2);
    assert.equal(Object.hasOwn(sent[1], "speed"), false);
    assert.equal(final, 200);
  });
}

test("an image refusal with skipUpstreamRetry is still resent: only the speed resend is the combo's", async () => {
  const history = manyImages();
  const { sent, status } = await execute(
    history,
    [
      { status: 400, body: REFUSAL("Too many images") },
      { status: 200, body: "{}" },
    ],
    { skipUpstreamRetry: true }
  );
  assert.equal(sent.length, 2, "a history repair is not a retry of the same request");
  assert.equal(status, 200);
});

// ── 3. the info lines do not carry query secrets ─────────────────────────────────────

function logSink() {
  const lines = [];
  return { lines, log: { info: (tag, message) => lines.push(`${tag} ${message}`) } };
}

test("history recovery: the info line has no key or signature from the URL query", async () => {
  const sink = logSink();
  await applyHistoryRecovery(
    baseParams({
      response: new Response(REFUSAL("Too many images"), { status: 400 }),
      body: manyImages(),
      fetchFn: async () => OK(),
      log: sink.log,
    })
  );
  assert.equal(sink.lines.length, 1);
  assert.match(sink.lines[0], /relay\.example\/v1\/messages/);
  assert.doesNotMatch(sink.lines[0], /sk-fixture-secret-0001|abcdef123456/);
});

test("feature recovery: the info line has no key or signature from the URL query", async () => {
  const sink = logSink();
  await applyClaudeFeatureRecovery(
    baseParams({
      response: new Response(REFUSAL("overloaded"), { status: 529 }),
      body: fastBody(),
      fetchFn: async () => OK(),
      log: sink.log,
    })
  );
  assert.equal(sink.lines.length, 1);
  assert.match(sink.lines[0], /relay\.example\/v1\/messages/);
  assert.doesNotMatch(sink.lines[0], /sk-fixture-secret-0001|abcdef123456/);
});
