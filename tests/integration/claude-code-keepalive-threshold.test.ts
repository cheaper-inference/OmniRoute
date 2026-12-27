import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// Claude Code waits minutes for response headers and backs off on a real 429/5xx, but not
// on an `error` event inside a 200 stream. /v1/messages holds it longer than the 1 s
// default before committing to a 200 with pings, so a failure the gateway settles in a
// few seconds reaches it as its status. Other clients keep the 1 s threshold.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cc-keepalive-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.REQUIRE_API_KEY = "false";
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "test-cc-keepalive-secret";
// The resolver reads this at request time; pin the default hold so an exported
// override (0 restores the per-model threshold) cannot change the assertions below.
const originalKeepaliveThreshold = process.env.CLAUDE_CODE_KEEPALIVE_THRESHOLD_MS;
delete process.env.CLAUDE_CODE_KEEPALIVE_THRESHOLD_MS;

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
  if (originalKeepaliveThreshold === undefined)
    delete process.env.CLAUDE_CODE_KEEPALIVE_THRESHOLD_MS;
  else process.env.CLAUDE_CODE_KEEPALIVE_THRESHOLD_MS = originalKeepaliveThreshold;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/**
 * Upstream that rejects the request only after `delayMs`, past the 1 s default threshold.
 * A 400 is not retried, so the gateway settles it in one call; a 429 would add the
 * gateway's own retries and cooldown waits to the timing.
 */
function slowRejection(delayMs: number) {
  return async () => {
    await new Promise((r) => setTimeout(r, delayMs));
    return new Response(
      JSON.stringify({
        type: "error",
        error: { type: "invalid_request_error", message: "prompt is too long" },
      }),
      { status: 400, headers: { "content-type": "application/json" } }
    );
  };
}

function streamCall(headers: Record<string, string>) {
  return messagesRoute.POST(
    new Request("http://localhost/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "anthropic-version": "2023-06-01",
        ...headers,
      },
      body: JSON.stringify({
        model: "claude/claude-sonnet-4-6",
        max_tokens: 16,
        stream: true,
        messages: [{ role: "user", content: "ping" }],
      }),
    }),
    {}
  );
}

test("Claude Code: a failure settled after 1.5 s keeps its status, not a 200 stream", async () => {
  globalThis.fetch = slowRejection(1_500);
  const res = await streamCall({ "x-app": "cli" });
  assert.equal(res.status, 400, "the failure must reach Claude Code as its status");
  const body = (await res.json()) as { type?: string; error?: { type?: string } };
  assert.equal(body.type, "error");
});

test("another client keeps the 1 s threshold: the same failure arrives inside a 200 stream", async () => {
  globalThis.fetch = slowRejection(1_500);
  const res = await streamCall({ "user-agent": "omp/1.0" });
  assert.equal(res.status, 200, "committed to a 200 with pings at the default threshold");
  assert.match(await res.text(), /event: error/);
});
