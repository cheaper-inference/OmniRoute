// @ts-nocheck
/**
 * The two Claude resends (history recovery and feature recovery) discard the first response when
 * they send again. The body of the discarded response is cancelled once the resend is sent: an
 * error body that never closes must not stay open.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-claude-resend-discard-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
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
