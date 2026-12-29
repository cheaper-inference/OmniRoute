/**
 * #23895 review: a direct request with one account and the default retry settings
 * still ends with the upstream 504. The first timeout keeps the short lock and the
 * one retry it always had. The second in a row records the longer exact-model lockout
 * for later requests, and this request does not wait it out to replay the timeout.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("23895-direct-timeout");
const { buildRequest, handleChat, resetStorage, seedConnection, settingsDb } = harness;
const { resolveCooldownAwareRetrySettings } =
  await import("../../src/sse/services/cooldownAwareRetry.ts");
const fallback = await import("../../open-sse/services/accountFallback.ts");
const providersDb = await import("../../src/lib/db/providers.ts");

const PROVIDER = "nvidia";
const DEAD_MODEL = "minimaxai/minimax-m3.1-flash";
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  fallback.clearAllModelLockouts();
  await resetStorage();
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  fallback.clearAllModelLockouts();
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

test("default direct retry settings return the 504 after the same-account retry while recording the model lock", async () => {
  const retrySettings = resolveCooldownAwareRetrySettings(await settingsDb.getSettings());
  assert.equal(retrySettings.enabled, true, "the test keeps the default cooldown wait enabled");
  assert.equal(retrySettings.maxRetries, 3, "the test keeps the default requestRetry of 3");

  const conn = await seedConnection(PROVIDER, {
    apiKey: "sk-nvidia-23895-direct",
    name: "nvidia-23895-direct",
    providerSpecificData: { timeoutMs: 20 },
  });

  let upstreamCalls = 0;
  globalThis.fetch = async (_url, init = {}) => {
    upstreamCalls += 1;
    return await new Promise<Response>((_resolve, reject) => {
      const signal = init.signal;
      if (signal?.aborted) {
        reject(new DOMException("aborted", "AbortError"));
        return;
      }
      signal?.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError")), {
        once: true,
      });
    });
  };

  const response = await handleChat(
    buildRequest({
      body: {
        model: `${PROVIDER}/${DEAD_MODEL}`,
        stream: false,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );

  assert.equal(response.status, 504, "the direct caller still receives the upstream 504");
  assert.equal(
    upstreamCalls,
    3,
    "the attempt, its same-account transport retry and one retry after the short lock; the second timeout in a row ends the request without another wait"
  );

  const lock = fallback.getModelLockoutInfo(PROVIDER, conn.id, DEAD_MODEL);
  assert.ok(lock, "the timed-out model is locked for later requests");
  assert.equal(lock.failureCount, 2);
  const after = await providersDb.getProviderConnectionById(conn.id);
  assert.equal(
    after?.testStatus,
    "active",
    "the NVIDIA connection stays active for sibling models"
  );
  assert.equal(after?.rateLimitedUntil ?? null, null, "no connection-wide cooldown was applied");
});
