// Codex sleeps for the whole `Retry-After` of a 429 and tries again, unless the error type is
// `usage_limit_reached`. For a long wait that OmniRoute itself declares (spent key budget, or
// every connection cooling down) a Codex client gets that type, so it stops and shows why.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("codex-final-429");
const { POST } = await import("../../src/app/api/v1/responses/route.ts");
const costRules = await import("../../src/domain/costRules.ts");
const { clearAllModelLockouts } = await import("../../open-sse/services/accountFallback.ts");
const { errorResponse } = await import("../../open-sse/utils/error.ts");
const { withCodexFinalLimit } = await import("../../src/shared/middleware/codexFinalLimit.ts");
const originalFetch = globalThis.fetch;
const CODEX = { originator: "codex_exec", "user-agent": "codex_exec/0.180.0" };
const OTHER = { "user-agent": "other-client/1.0" };

test.after(async () => {
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
  await h.cleanup();
});

async function reset() {
  await h.resetStorage();
  clearAllModelLockouts();
  // No restart after the rest period: the refusal is answered at once.
  await h.settingsDb.updateSettings({ requestRetry: 0 });
}

async function ask(client: Record<string, string>, { stream = true, apiKey = "" } = {}) {
  const response = await POST(
    h.buildRequest({
      url: "http://localhost/v1/responses",
      authKey: apiKey || null,
      headers: client,
      body: { model: "openai/gpt-4o-mini", stream, input: "hello" },
    })
  );
  const text = await response.text();
  let error: { type?: string; code?: string; message?: string } | undefined;
  try {
    error = JSON.parse(text).error;
  } catch {
    error = undefined;
  }
  return { status: response.status, retryAfter: response.headers.get("retry-after"), error, text };
}

async function spentBudgetKey() {
  await reset();
  await h.seedConnection("openai");
  const key = await h.seedApiKey();
  // A reset 12 hours from now: the wait is long at any time of day.
  const resetTime = new Date(Date.now() + 12 * 3_600_000).toISOString().slice(11, 16);
  costRules.setBudget(key.id, { dailyLimitUsd: 1, warningThreshold: 0.5, resetTime });
  costRules.recordCost(key.id, 2);
  globalThis.fetch = (async () => h.buildOpenAIResponse("must not be called")) as typeof fetch;
  return key.key as string;
}

/** Every connection rests: one upstream 429 with this wait, then ask again. */
async function coolingPool(waitSeconds: number, perModel = false) {
  await reset();
  // A per-model account answers `model_cooldown`, any other one a message with no type or code.
  await h.seedConnection("openai", { providerSpecificData: { passthroughModels: perModel } });
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return new Response(JSON.stringify({ error: { message: "slow down" } }), {
      status: 429,
      headers: { "Content-Type": "application/json", "retry-after": String(waitSeconds) },
    });
  }) as typeof fetch;
  const first = await ask(OTHER, { stream: false });
  assert.equal(first.status, 429, first.text);
  return () => calls;
}

for (const stream of [true, false]) {
  test(`codex: a spent key budget is final (stream: ${stream})`, async () => {
    const apiKey = await spentBudgetKey();
    const r = await ask(CODEX, { stream, apiKey });
    assert.equal(r.status, 429, r.text);
    assert.equal(r.error?.type, "usage_limit_reached", r.text);
    assert.equal(r.error?.code, "spend_limit_reached", r.text);
    assert.ok(Number(r.retryAfter) > 60, `Retry-After ${r.retryAfter}`);
    assert.match(String(r.error?.message), /budget/i);
  });

  for (const [perModel, code] of [
    [false, undefined],
    [true, "model_cooldown"],
  ] as const) {
    test(`codex: a long cooldown of the pool is final (stream: ${stream}, ${code})`, async () => {
      const calls = await coolingPool(3600, perModel);
      const before = calls();
      const r = await ask(CODEX, { stream });
      assert.equal(r.status, 429, r.text);
      assert.equal(r.error?.type, "usage_limit_reached", r.text);
      assert.equal(r.error?.code, code, r.text);
      assert.ok(Number(r.retryAfter) > 3500, `Retry-After ${r.retryAfter}`);
      assert.equal(calls(), before, "this answer is OmniRoute's own");
    });
  }
}

test("codex: a wait of one minute or less keeps the type", async () => {
  await coolingPool(45);
  const r = await ask(CODEX);
  assert.equal(r.status, 429, r.text);
  assert.ok(Number(r.retryAfter) <= 60, `Retry-After ${r.retryAfter}`);
  assert.equal(r.error?.type, undefined, r.text);
});

test("another client keeps today's budget error", async () => {
  const apiKey = await spentBudgetKey();
  const r = await ask(OTHER, { apiKey });
  assert.equal(r.status, 429, r.text);
  assert.equal(r.error?.type, "rate_limit_error", r.text);
  assert.equal(r.error?.code, "BUDGET_EXCEEDED", r.text);
});

test("another client keeps today's cooldown errors", async () => {
  await coolingPool(3600);
  const bare = await ask(OTHER);
  assert.equal(bare.status, 429, bare.text);
  assert.deepEqual([bare.error?.type, bare.error?.code], [undefined, undefined], bare.text);

  await coolingPool(3600, true);
  const perModel = await ask(OTHER);
  assert.deepEqual(
    [perModel.error?.type, perModel.error?.code],
    ["rate_limit_error", "model_cooldown"],
    perModel.text
  );
});

test("codex: an upstream 429 that is passed on is not changed", async () => {
  await reset();
  const connection = await h.seedConnection("openai");
  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ error: { message: "slow down" } }), {
      status: 429,
      headers: { "Content-Type": "application/json", "retry-after": "3600" },
    })) as typeof fetch;
  // A pinned connection gets the upstream answer itself, not an "all cooling" one.
  const r = await ask({ ...CODEX, "x-omniroute-connection": String(connection.id) });
  assert.equal(r.status, 429, r.text);
  assert.ok(Number(r.retryAfter) > 60, `Retry-After ${r.retryAfter}: ${r.text}`);
  assert.equal(r.error?.type, "rate_limit_error", r.text);
});

// The key policy of other routes writes the second budget code.
test("codex: the policy form of a spent budget is final too", async () => {
  const request = new Request("http://localhost/v1/responses", { headers: CODEX });
  const response = errorResponse(429, "Budget limit exceeded", {
    code: "budget_exceeded",
    retryAfter: new Date(Date.now() + 3_600_000).toISOString(),
  });
  const body = await (await withCodexFinalLimit(request, response)).json();
  assert.deepEqual(
    [body.error.type, body.error.code],
    ["usage_limit_reached", "spend_limit_reached"]
  );
});
