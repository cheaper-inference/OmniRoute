// MiniMax code 2056 says a 5-hour usage window of the plan is spent
// (https://platform.minimax.io/docs/api-reference/errorcode). It is not a short throttle.
import assert from "node:assert/strict";
import test from "node:test";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("minimax-window");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { clearAllModelLockouts, getAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const originalFetch = globalThis.fetch;

const SPENT = {
  type: "error",
  error: { type: "rate_limit_error", message: "usage limit exceeded (2056)", http_code: "429" },
};
const THROTTLED = {
  type: "error",
  error: { type: "rate_limit_error", message: "rate limit exceeded (1002)", http_code: "429" },
};

test.after(async () => {
  globalThis.fetch = originalFetch;
  clearAllModelLockouts();
  await h.cleanup();
});

async function run(
  provider: string,
  body: unknown,
  { stream = false, headers = {} as Record<string, string>, status = 429 } = {}
) {
  await h.resetStorage();
  clearAllModelLockouts();
  const connection = await h.seedConnection(provider);
  let calls = 0;
  globalThis.fetch = (async () => {
    calls++;
    return new Response(JSON.stringify(body), {
      status,
      headers: { "Content-Type": "application/json", ...headers },
    });
  }) as typeof fetch;
  const response = await h.handleChat(
    h.buildRequest({
      body: {
        model: `${provider}/MiniMax-M3`,
        stream,
        messages: [{ role: "user", content: "hello" }],
      },
    })
  );
  const text = await response.text();
  const stored = await getProviderConnectionById(String(connection.id));
  const restMs = Date.parse(String(stored?.rateLimitedUntil ?? "")) - Date.now();
  const lock = getAllModelLockouts().find(
    (entry) => entry.connectionId === String(connection.id) && entry.model === "MiniMax-M3"
  );
  return {
    status: response.status,
    retryAfter: Number(response.headers.get("Retry-After")),
    text,
    calls,
    restMs: Number.isFinite(restMs) ? restMs : 0,
    lockMs: lock?.remainingMs ?? 0,
    testStatus: stored?.testStatus,
  };
}

const HOUR_MS = 60 * 60_000;
// The spent-cap hour, cut by the default model lockout limit.
const LOCK_MS = HOUR_MS / 2;

for (const provider of ["minimax", "minimax-cn"]) {
  for (const stream of [false, true]) {
    test(`${provider}: a spent window is asked once and the model rests (stream: ${stream})`, async () => {
      const r = await run(provider, SPENT, { stream });
      assert.equal(r.status, 429, r.text);
      assert.equal(r.calls, 1);
      assert.ok(r.retryAfter > 1700, `Retry-After ${r.retryAfter}: ${r.text}`);
      assert.ok(r.lockMs > LOCK_MS - 60_000, `lock ${r.lockMs}`);
      assert.equal(r.restMs, 0);
      assert.equal(r.testStatus, "active");
    });
  }
}

// The error envelope can also arrive with HTTP 200.
test("minimax: the error envelope on HTTP 200", async () => {
  const body = { ...SPENT, base_resp: { status_code: 2056, status_msg: "usage limit exceeded" } };
  const r = await run("minimax", body, { status: 200 });
  assert.equal(r.status, 429, r.text);
  assert.equal(r.calls, 1);
  assert.ok(r.lockMs > LOCK_MS - 60_000, `lock ${r.lockMs}`);
});

test("minimax: a longer wait that the provider states is kept", async () => {
  const r = await run("minimax", SPENT, { headers: { "Retry-After": "7200" } });
  assert.equal(r.calls, 1);
  assert.ok(r.retryAfter > 7100 && r.retryAfter <= 7200, `Retry-After ${r.retryAfter}`);
  assert.ok(r.lockMs > 2 * HOUR_MS - 60_000, `lock ${r.lockMs}`);
});

test("minimax: a shorter wait that the provider states is kept", async () => {
  const r = await run("minimax", SPENT, { headers: { "Retry-After": "600" } });
  assert.ok(r.retryAfter > 500 && r.retryAfter <= 600, `Retry-After ${r.retryAfter}`);
  assert.ok(r.lockMs > 500_000 && r.lockMs <= 600_000, `lock ${r.lockMs}`);
});

test("minimax: another 429 keeps the short rest", async () => {
  const r = await run("minimax", THROTTLED);
  assert.ok(r.restMs < 60_000, `rest ${r.restMs}`);
});

test("the same code from another provider changes nothing", async () => {
  const r = await run("openai", SPENT);
  assert.ok(r.restMs < 60_000, `rest ${r.restMs}`);
});

test("a combo leaves a spent MiniMax window after one call", async () => {
  await h.resetStorage();
  clearAllModelLockouts();
  await h.seedConnection("minimax");
  await h.seedConnection("openai");
  await createCombo({
    name: "minimax-then-openai",
    strategy: "priority",
    models: ["minimax/MiniMax-M3", "openai/gpt-4o-mini"],
  });
  const asked: string[] = [];
  globalThis.fetch = (async (url: unknown) => {
    const minimax = String(url).includes("minimax");
    asked.push(minimax ? "minimax" : "openai");
    if (!minimax) return h.buildOpenAIResponse("answer", "gpt-4o-mini");
    return new Response(JSON.stringify(SPENT), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;
  const response = await h.handleChat(
    h.buildRequest({
      body: { model: "minimax-then-openai", messages: [{ role: "user", content: "hello" }] },
    })
  );
  assert.equal(response.status, 200, await response.text());
  assert.deepEqual(asked, ["minimax", "openai"]);
});
