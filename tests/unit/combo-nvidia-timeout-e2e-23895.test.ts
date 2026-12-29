/**
 * #23895 end-to-end: a priority combo's first member misses the configured
 * response-header deadline (504 / upstream_timeout) while a sibling model on the
 * same connection is healthy. After the second timeout in a row the model must be locked
 * (exact model key, no connection cooldown, no provider-wide breaker) so the next
 * combo request skips it instead of paying another header timeout first.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createComboRoutingHarness } from "../integration/_comboRoutingHarness.ts";

const harness = await createComboRoutingHarness("23895-timeout-combo");
const {
  BaseExecutor,
  combosDb,
  buildOpenAIResponse,
  buildRequest,
  handleChat,
  resetStorage,
  seedConnection,
  settingsDb,
} = harness;
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const providersDb = await import("../../src/lib/db/providers.ts");

const fallback = await import("../../open-sse/services/accountFallback.ts");
const originalFetch = globalThis.fetch;

const DEAD_MODEL = "minimaxai/minimax-m3.1-flash";

function streamedAnswer(): Response {
  const chunk = {
    id: "chatcmpl-23895",
    object: "chat.completion.chunk",
    model: "gpt-4o-mini",
    choices: [
      {
        index: 0,
        delta: { role: "assistant", content: "fallback answered" },
        finish_reason: "stop",
      },
    ],
  };
  return new Response(`data: ${JSON.stringify(chunk)}\n\ndata: [DONE]\n\n`, {
    status: 200,
    headers: { "Content-Type": "text/event-stream" },
  });
}

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.maxAttempts = 1;
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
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

test("priority combo stops trying a header-timed-out first member first without a provider breaker", async () => {
  const nvidia = await seedConnection("nvidia", {
    apiKey: crypto.randomUUID(),
    name: "nvidia-23895",
    providerSpecificData: { timeoutMs: 60 },
  });
  await seedConnection("openai", { apiKey: "sk-openai-23895", name: "openai-23895" });
  await settingsDb.updateSettings({
    requestRetry: 0,
    maxRetryIntervalSec: 0,
    resilienceSettings: {
      providerBreaker: {
        apikey: { failureThreshold: 2, degradationThreshold: 1, resetTimeoutMs: 60_000 },
      },
    },
  });
  await combosDb.createCombo({
    name: "priority-23895",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    models: [`nvidia/${DEAD_MODEL}`, "openai/gpt-4o-mini"],
  });

  const attempts: string[] = [];
  globalThis.fetch = async (_url, init = {}) => {
    let model = "";
    try {
      model = JSON.parse(String(init.body)).model;
    } catch {
      model = "";
    }
    const target = String(model).includes(DEAD_MODEL) ? "nvidia" : "openai";
    attempts.push(target);
    if (target === "nvidia") {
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
    }
    return streamedAnswer();
  };

  const request = async () => {
    const response = await handleChat(
      buildRequest({
        body: {
          model: "priority-23895",
          stream: true,
          messages: [{ role: "user", content: "hello" }],
        },
      })
    );
    await response.text();
    return response;
  };

  const first = await request();
  assert.equal(first.status, 200, "the healthy second combo member answers the first request");
  assert.deepEqual(attempts, ["nvidia", "openai"]);
  assert.equal(
    fallback.getModelLockoutInfo("nvidia", nvidia.id, DEAD_MODEL),
    null,
    "one slow answer locks nothing"
  );

  const second = await request();
  assert.equal(second.status, 200);
  assert.deepEqual(attempts, ["nvidia", "openai", "nvidia", "openai"]);

  const lock = fallback.getModelLockoutInfo("nvidia", nvidia.id, DEAD_MODEL);
  assert.ok(lock, "the model must be locked after its second 504 upstream timeout in a row");
  assert.equal(lock.failureCount, 1);
  const listed = fallback
    .getAllModelLockouts()
    .filter((entry) => entry.connectionId === nvidia.id && entry.model === DEAD_MODEL);
  assert.equal(listed.length, 1, "model-cooldowns dashboard/API lists the locked model");
  assert.equal(listed[0].scope, "exact");

  const nvidiaBreaker = getCircuitBreaker("nvidia");
  assert.notEqual(
    nvidiaBreaker.getStatus().state,
    "OPEN",
    "a single-model timeout must not open the provider-wide breaker"
  );

  const third = await request();
  assert.equal(third.status, 200);
  assert.deepEqual(
    attempts,
    ["nvidia", "openai", "nvidia", "openai", "openai"],
    "the next request must skip the locked first member and go straight to the second member"
  );

  const after = await providersDb.getProviderConnectionById(nvidia.id);
  assert.ok(after);
  assert.equal(after?.testStatus, "active", "the NVIDIA connection stays usable for other models");
  assert.equal(after?.rateLimitedUntil ?? null, null, "no connection-wide cooldown was applied");
});

test("spaced priority-combo requests escalate the timeout lockout until the dead model is skipped", async () => {
  const nvidia = await seedConnection("nvidia", {
    apiKey: "sk-nvidia-23895-spaced",
    name: "nvidia-23895-spaced",
    providerSpecificData: { timeoutMs: 60 },
  });
  await seedConnection("openai", { apiKey: "sk-openai-23895-spaced", name: "openai-23895-spaced" });
  await settingsDb.updateSettings({
    requestRetry: 0,
    maxRetryIntervalSec: 0,
    resilienceSettings: {
      connectionCooldown: { apikey: { baseCooldownMs: 30, maxBackoffSteps: 5 } },
      providerBreaker: {
        apikey: { failureThreshold: 2, degradationThreshold: 1, resetTimeoutMs: 60_000 },
      },
    },
  });
  await combosDb.createCombo({
    name: "priority-23895-spaced",
    strategy: "priority",
    config: { maxRetries: 0, retryDelayMs: 0, fallbackDelayMs: 0 },
    models: [`nvidia/${DEAD_MODEL}`, "openai/gpt-4o-mini"],
  });

  const attempts: string[] = [];
  globalThis.fetch = async (_url, init = {}) => {
    let model = "";
    try {
      model = JSON.parse(String(init.body)).model;
    } catch {
      model = "";
    }
    const target = String(model).includes(DEAD_MODEL) ? "nvidia" : "openai";
    attempts.push(target);
    if (target === "nvidia") {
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
    }
    return buildOpenAIResponse("fallback answered");
  };

  const request = () =>
    handleChat(
      buildRequest({
        body: {
          model: "priority-23895-spaced",
          stream: false,
          messages: [{ role: "user", content: "hello" }],
        },
      })
    );

  // Scale the issue's 4-minute spacing / 20-second timeout ratio (12x) to the 60ms
  // test timeout. Every next request starts after the previous lock has expired, so
  // only the retained failure window can grow the lockout.
  const SPACING_MS = 12 * 60;
  const originalNow = Date.now;
  let fakeNow = originalNow();
  Date.now = () => fakeNow;
  try {
    for (let index = 0; index < 5; index += 1) {
      const response = await request();
      assert.equal(response.status, 200);
      fakeNow += SPACING_MS;
    }

    assert.equal(
      attempts.filter((target) => target === "nvidia").length,
      5,
      "each spaced request probes the dead first member once while its lock has expired"
    );
    const lock = fallback.getModelLockoutInfo("nvidia", nvidia.id, DEAD_MODEL);
    assert.ok(lock);
    assert.equal(lock.failureCount, 5);
    assert.ok(lock.remainingMs > 0, "the fifth spaced timeout lock still covers the next request");

    const attemptsBeforeSkip = attempts.length;
    const sixth = await request();
    assert.equal(sixth.status, 200);
    assert.deepEqual(
      attempts.slice(attemptsBeforeSkip),
      ["openai"],
      "once the escalated lockout outlasts the spacing, the combo skips the dead member"
    );
  } finally {
    Date.now = originalNow;
  }
});
