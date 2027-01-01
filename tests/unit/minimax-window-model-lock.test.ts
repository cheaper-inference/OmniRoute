// A spent MiniMax 5-hour window (code 2056) rests only the refused model. Image and video models
// do not count toward that window (https://platform.minimax.io/docs/m-plan/usage-rules.md).
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("minimax-model-lock");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { setQuotaCache } = await import("../../src/domain/quotaCache.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { clearConnectionCooldowns } = await import("../../src/lib/resilience/cooldownManager.ts");
const { clearAllModelLockouts, getAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const originalFetch = globalThis.fetch;

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const SPENT = "usage limit exceeded (2056)";

test.after(async () => {
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
  await h.cleanup();
});

async function account(provider = "minimax"): Promise<string> {
  await h.resetStorage();
  clearAllModelLockouts();
  return String((await h.seedConnection(provider)).id);
}

/** Refuses the models in `refused`, answers the others, and lists the models it was asked for. */
function upstream(refused: string[], message = SPENT, headers: Record<string, string> = {}) {
  const asked: string[] = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    const { model } = JSON.parse(String(init?.body)) as { model: string };
    asked.push(model);
    if (!refused.includes(model)) return h.buildOpenAIResponse("answer", model);
    return Response.json(
      { type: "error", error: { type: "rate_limit_error", message } },
      { status: 429, headers }
    );
  }) as typeof fetch;
  return asked;
}

async function ask(model: string) {
  const response = await h.handleChat(
    h.buildRequest({
      body: { model, stream: false, messages: [{ role: "user", content: "hello" }] },
    })
  );
  await response.text();
  return { status: response.status, retryAfter: Number(response.headers.get("Retry-After")) };
}

const lockMinutes = (id: string, model: string): number =>
  (getAllModelLockouts().find((lock) => lock.connectionId === id && lock.model === model)
    ?.remainingMs ?? 0) / MINUTE;

const quotaWindow = (used: number, resetInMs: number) => ({
  used,
  total: 100,
  remaining: 100 - used,
  remainingPercentage: 100 - used,
  resetAt: new Date(Date.now() + resetInMs).toISOString(),
});

for (const provider of ["minimax", "minimax-cn"]) {
  test(`${provider}: only the refused model rests`, async () => {
    const id = await account(provider);
    const asked = upstream(["MiniMax-M3"]);

    const refused = await ask(`${provider}/MiniMax-M3`);
    assert.equal(refused.status, 429);
    assert.ok(refused.retryAfter > 1700 && refused.retryAfter <= 1800, `${refused.retryAfter} s`);
    assert.equal((await ask(`${provider}/MiniMax-M3`)).status, 429);
    assert.deepEqual(asked, ["MiniMax-M3"]);

    assert.equal((await ask(`${provider}/MiniMax-M2.7`)).status, 200);
    const image = await getProviderCredentials(provider, null, null, "image-01");
    assert.equal(image?.connectionId, id);
    const stored = await getProviderConnectionById(id);
    assert.equal(stored?.rateLimitedUntil ?? null, null);
    assert.equal(stored?.testStatus, "active");
  });
}

test("the model rests until the 5-hour reset of a current reading", async () => {
  const id = await account();
  upstream(["MiniMax-M3"]);
  setQuotaCache(id, "minimax", {
    "session (5h)": quotaWindow(100, 20 * MINUTE),
    "weekly (7d)": quotaWindow(40, 5 * DAY),
  });
  const { retryAfter } = await ask("minimax/MiniMax-M3");
  const rest = lockMinutes(id, "MiniMax-M3");
  assert.ok(rest > 15 && rest <= 20, `rest ${rest} min`);
  assert.ok(retryAfter > 15 * 60 && retryAfter <= 20 * 60, `${retryAfter} s`);
});

for (const [name, sessionResetMs] of [
  ["a reading older than the 5-hour reset", -10 * MINUTE],
  ["a 5-hour reset beyond the model lockout limit", 4 * 60 * MINUTE],
] as const) {
  test(`${name} keeps the 30-minute rest`, async () => {
    const id = await account();
    upstream(["MiniMax-M3"]);
    setQuotaCache(id, "minimax", {
      "session (5h)": quotaWindow(100, sessionResetMs),
      "weekly (7d)": quotaWindow(40, 5 * DAY),
    });
    await ask("minimax/MiniMax-M3");
    const rest = lockMinutes(id, "MiniMax-M3");
    assert.ok(rest > 28 && rest <= 30, `rest ${rest} min`);
  });
}

test("the rest is not cut short at midnight", async (t) => {
  const id = await account();
  upstream(["MiniMax-M3"]);
  t.mock.timers.enable({ apis: ["Date"], now: new Date().setHours(23, 50, 0, 0) });
  await ask("minimax/MiniMax-M3");
  const rest = lockMinutes(id, "MiniMax-M3");
  assert.ok(rest > 28 && rest <= 30, `rest ${rest} min`);
});

for (const seconds of [600, 7200]) {
  test(`a stated wait of ${seconds} s sets the rest`, async () => {
    const id = await account();
    upstream(["MiniMax-M3"], SPENT, { "Retry-After": String(seconds) });
    await ask("minimax/MiniMax-M3");
    const rest = lockMinutes(id, "MiniMax-M3") * 60;
    assert.ok(rest > seconds - 60 && rest <= seconds, `rest ${rest} s`);
  });
}

test("releasing the account also releases the model", async () => {
  const id = await account();
  upstream(["MiniMax-M3"]);
  assert.equal((await ask("minimax/MiniMax-M3")).status, 429);
  await clearConnectionCooldowns({ connectionIds: [id] });
  const asked = upstream([]);
  assert.equal((await ask("minimax/MiniMax-M3")).status, 200);
  assert.deepEqual(asked, ["MiniMax-M3"]);
});

test("another MiniMax 429 does not lock the model", async () => {
  const id = await account();
  upstream(["MiniMax-M3"], "rate limit exceeded (1002)");
  await ask("minimax/MiniMax-M3");
  assert.equal(lockMinutes(id, "MiniMax-M3"), 0);
});
