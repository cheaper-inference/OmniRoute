// #23110: Wait for Cooldown on a direct Codex request. A server_is_overloaded 503 on every
// connection must be waited out and retried up to Max Attempts, and a wait that the
// configured limits decline must say why in one COOLDOWN_RETRY line instead of nothing.
import test from "node:test";
import assert from "node:assert/strict";
import pino from "pino";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("cooldown-retry-decline-23110");
const { BaseExecutor, buildRequest, handleChat, resetStorage, seedConnection, settingsDb } =
  harness;
const { describeCooldownRetryDecline, getCooldownAwareRetryDecision } =
  await import("../../src/sse/services/cooldownAwareRetry.ts");
const { logger: rootLogger } = await import("../../src/shared/utils/logger.ts");
const { WAIT_FOR_COOLDOWN_MAX_BUDGET_MS } =
  await import("../../src/lib/resilience/settings/normalize.ts");
const { SLOW_PATH_DEADLINE_MS } = await import("../../open-sse/utils/earlyStreamKeepalive.ts");
const { waitForCooldownSettingsSchema } =
  await import("../../src/shared/validation/schemas/settings.ts");

const originalDelayMs = BaseExecutor.RETRY_CONFIG.delayMs;
const originalFetch = globalThis.fetch;

test.beforeEach(async () => {
  BaseExecutor.RETRY_CONFIG.delayMs = 0;
  await resetStorage();
});

test.afterEach(async () => {
  globalThis.fetch = originalFetch;
  BaseExecutor.RETRY_CONFIG.delayMs = originalDelayMs;
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

const settings = {
  enabled: true,
  maxRetries: 3,
  maxRetryWaitSec: 30,
  maxRetryWaitMs: 30_000,
  budgetMs: 60_000,
};
const inSeconds = (seconds: number) => new Date(Date.now() + seconds * 1000).toISOString();

test("getCooldownAwareRetryDecision names the reason a wait is declined", () => {
  const decide = (overrides: Record<string, unknown>) =>
    getCooldownAwareRetryDecision({
      retryAfter: inSeconds(10),
      settings,
      attempt: 0,
      ...overrides,
    } as Parameters<typeof getCooldownAwareRetryDecision>[0]);

  const retry = decide({});
  assert.equal(retry.shouldRetry, true);
  assert.equal(retry.declineReason, null);

  assert.equal(decide({ settings: { ...settings, enabled: false } }).declineReason, "disabled");
  assert.equal(decide({ attempt: 3 }).declineReason, "max_attempts");
  assert.equal(decide({ retryAfter: null }).declineReason, "no_retry_time");
  assert.equal(decide({ lastErrorCode: 401 }).declineReason, "non_retryable_code");
  assert.equal(decide({ retryAfter: inSeconds(45) }).declineReason, "exceeds_max_wait");
  assert.equal(decide({ budgetLeftMs: 5_000 }).declineReason, "exceeds_budget");
  for (const declined of [{ attempt: 3 }, { retryAfter: inSeconds(45) }]) {
    assert.equal(decide(declined).shouldRetry, false);
  }
});

test("describeCooldownRetryDecline stays silent when the wait is off or not declined", () => {
  const context = { attempt: 0, budgetLeftMs: 60_000 };
  assert.equal(
    describeCooldownRetryDecline({ declineReason: null, waitMs: 1_000 }, settings, context),
    null
  );
  assert.equal(
    describeCooldownRetryDecline({ declineReason: "disabled", waitMs: 0 }, settings, context),
    null
  );
  assert.equal(
    describeCooldownRetryDecline(
      { declineReason: "exceeds_max_wait", waitMs: 44_500 },
      settings,
      context
    ),
    "wait declined (exceeds_max_wait): cooldown 45s > Max Wait Per Attempt 30s"
  );
  assert.equal(
    describeCooldownRetryDecline({ declineReason: "exceeds_budget", waitMs: 20_000 }, settings, {
      attempt: 1,
      budgetLeftMs: 9_999,
    }),
    "wait declined (exceeds_budget): cooldown 20s > remaining total wait budget 9s"
  );
  assert.equal(
    describeCooldownRetryDecline({ declineReason: "max_attempts", waitMs: 0 }, settings, {
      attempt: 3,
      budgetLeftMs: 0,
    }),
    "wait declined (max_attempts): 3/3 retries used"
  );
});

test("the total wait budget ceiling fits inside the stream slow-path deadline", () => {
  assert.equal(WAIT_FOR_COOLDOWN_MAX_BUDGET_MS, 600_000);
  // The other in-handler waits the deadline is sized from: rate-limit queue 300 s,
  // park-and-resume 120 s, first-byte readiness 600 s.
  const otherWaitsMs = 300_000 + 120_000 + 600_000;
  assert.ok(
    WAIT_FOR_COOLDOWN_MAX_BUDGET_MS + otherWaitsMs < SLOW_PATH_DEADLINE_MS,
    "a full budget must not run into the stream deadline"
  );
  assert.equal(
    waitForCooldownSettingsSchema.safeParse({ budgetMs: WAIT_FOR_COOLDOWN_MAX_BUDGET_MS }).success,
    true
  );
  assert.equal(
    waitForCooldownSettingsSchema.safeParse({ budgetMs: WAIT_FOR_COOLDOWN_MAX_BUDGET_MS + 1 })
      .success,
    false
  );
});

function codexOverloaded(retryAfterSec: number) {
  return new Response(
    JSON.stringify({
      error: {
        code: "server_is_overloaded",
        type: "service_unavailable_error",
        message: "Our servers are currently overloaded. Please try again later.",
      },
    }),
    {
      status: 503,
      headers: { "Content-Type": "application/json", "Retry-After": String(retryAfterSec) },
    }
  );
}

async function runCodexOverload(retryAfterSec: number) {
  let upstreamCalls = 0;
  globalThis.fetch = (async () => {
    upstreamCalls += 1;
    return codexOverloaded(retryAfterSec);
  }) as typeof fetch;

  const stream = rootLogger[pino.symbols.streamSym];
  const originalWrite = stream.write;
  const cooldownLines: string[] = [];
  stream.write = function (chunk: unknown, ...rest: unknown[]) {
    const line = String(chunk);
    if (line.includes("COOLDOWN_RETRY")) cooldownLines.push(line);
    return originalWrite.call(this, chunk, ...rest);
  };
  try {
    const response = await handleChat(
      buildRequest({
        body: {
          model: "codex/gpt-5.3-codex",
          stream: false,
          messages: [{ role: "user", content: "codex overload with wait for cooldown on" }],
        },
      })
    );
    await response.text();
    return { response, upstreamCalls, cooldownLines };
  } finally {
    stream.write = originalWrite;
  }
}

test(
  "a Codex server_is_overloaded 503 on every connection is waited out and retried up to Max Attempts",
  { timeout: 30_000 },
  async () => {
    await seedConnection("codex", { accessToken: "codex-overload-23110" });
    await settingsDb.updateSettings({ requestRetry: 2, maxRetryIntervalSec: 30 });

    const { response, upstreamCalls, cooldownLines } = await runCodexOverload(1);

    assert.equal(response.status, 503);
    assert.equal(upstreamCalls, 3, "the first attempt plus two cooldown retries");
    assert.equal(cooldownLines.filter((line) => /waiting \d+s before retry/.test(line)).length, 2);
    assert.ok(
      cooldownLines.some((line) => line.includes("wait declined (max_attempts): 2/2 retries used")),
      cooldownLines.join("\n")
    );
  }
);

test(
  "a Codex overload cooldown longer than Max Wait Per Attempt logs why the wait was declined",
  { timeout: 30_000 },
  async () => {
    await seedConnection("codex", { accessToken: "codex-overload-long-23110" });
    await settingsDb.updateSettings({ requestRetry: 3, maxRetryIntervalSec: 1 });

    const { response, upstreamCalls, cooldownLines } = await runCodexOverload(20);

    assert.equal(response.status, 503);
    assert.equal(upstreamCalls, 1, "no retry when the cooldown exceeds the per-attempt wait");
    const declined = cooldownLines.filter((line) => line.includes("wait declined"));
    assert.equal(declined.length, 1, cooldownLines.join("\n"));
    assert.match(declined[0], /exceeds_max_wait\): cooldown \d+s > Max Wait Per Attempt 1s/);
    assert.match(declined[0], /codex\/gpt-5\.3-codex/);
  }
);
