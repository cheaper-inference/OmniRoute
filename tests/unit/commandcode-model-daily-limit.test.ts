// A per-model limit of Command Code must rest that model only, for the stated time.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("commandcode-model-daily-limit");
const route = await import("../../src/app/api/v1/chat/completions/route.ts");
const { getModelLockoutInfo, clearAllModelLockouts } =
  await import("../../open-sse/services/accountFallback.ts");
const { markAccountUnavailable } = await import("../../src/sse/services/auth.ts");
const { getProviderConnectionById } = await import("../../src/lib/db/providers.ts");
const { _setEgressProbeForTests } = await import("../../src/lib/proxyEgress.ts");

const LIMITED = "gpt-5.5";
const OTHER = "deepseek/deepseek-v4-pro";
const HOURS_3 = 3 * 3_600_000;

// Background reads of the chat route can run past a test: the fake fetch stays for the whole file.
let calls: string[] = [];
let errorBody: unknown;
const fakeFetch = (async (_input: string | URL | Request, init?: RequestInit) => {
  const body = typeof init?.body === "string" ? JSON.parse(init.body) : undefined;
  if (!body?.messages && !body?.params) return Response.json({});
  const model = String(body.model ?? body.params?.model);
  calls.push(model);
  if (model.endsWith(LIMITED)) return Response.json(errorBody, { status: 429 });
  return harness.buildOpenAIResponse("ok", model);
}) as typeof fetch;
_setEgressProbeForTests(async () => ({ ip: "192.0.2.1", latencyMs: 0 }));

/** The harness puts the real fetch back before its first await: replace it at once. */
async function keepFakeFetch(step: () => Promise<unknown>) {
  const done = step();
  globalThis.fetch = fakeFetch;
  await done;
}

test.beforeEach(async () => {
  clearAllModelLockouts();
  await keepFakeFetch(harness.resetStorage);
});
test.after(() => keepFakeFetch(harness.cleanup));

const dailyLimit = (rateLimit?: Record<string, unknown>) => ({
  error: {
    code: "RATE_LIMITED",
    message: "You have reached the daily limit for this model.",
    ...(rateLimit ? { rateLimit } : {}),
  },
});

async function ask(model: string) {
  calls = [];
  const response = await route.POST(
    harness.buildRequest({
      body: {
        model: `command-code/${model}`,
        stream: false,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  await response.text();
  return { status: response.status, sent: calls.length };
}

test("a limit that names its model leaves the other models usable", async () => {
  const connection = await harness.seedConnection("command-code", { apiKey: "sk-test-0000" });
  const reset = Math.floor((Date.now() + HOURS_3) / 1000);
  errorBody = dailyLimit({ window: "daily", model: LIMITED, reset });
  assert.equal((await ask(LIMITED)).status, 429);
  assert.deepEqual(await ask(OTHER), { status: 200, sent: 1 });
  const lock = getModelLockoutInfo("command-code", (connection as { id: string }).id, LIMITED);
  const remaining = lock?.remainingMs ?? 0;
  assert.ok(remaining > HOURS_3 - 60_000 && remaining <= HOURS_3, `lock of ${remaining} ms`);
  assert.equal((await ask(LIMITED)).sent, 0, "the limited model is not sent again");
});

test("a limit without that field is handled as before", async () => {
  await harness.seedConnection("command-code", { apiKey: "sk-test-0000" });
  errorBody = dailyLimit();
  assert.equal((await ask(LIMITED)).status, 429);
  assert.deepEqual(await ask(OTHER), { status: 429, sent: 0 });
});

test("a named model without a stated reset keeps the normal upper bound", async () => {
  const connection = await harness.seedConnection("command-code", { apiKey: "sk-test-0000" });
  errorBody = dailyLimit({ window: "daily", model: LIMITED });
  assert.equal((await ask(LIMITED)).status, 429);
  assert.deepEqual(await ask(OTHER), { status: 200, sent: 1 });
  const lock = getModelLockoutInfo("command-code", (connection as { id: string }).id, LIMITED);
  const remaining = lock?.remainingMs ?? 0;
  assert.ok(remaining > 0 && remaining <= 30 * 60_000, `lock of ${remaining} ms`);
});

test("a model limit during a running account cooldown locks the model and keeps that cooldown", async () => {
  const until = new Date(Date.now() + 5_000).toISOString();
  const connection = await harness.seedConnection("command-code", {
    apiKey: "sk-test-0000",
    rateLimitedUntil: until,
    testStatus: "unavailable",
  });
  const { id } = connection as { id: string };
  const reset = Math.floor((Date.now() + HOURS_3) / 1000);
  await markAccountUnavailable(id, 429, "daily limit", "command-code", LIMITED, null, {
    headers: { "retry-after": "3600" },
    upstreamErrorBody: dailyLimit({ window: "daily", model: LIMITED, reset }),
  });
  const stored = (await getProviderConnectionById(id)) as { rateLimitedUntil?: string };
  assert.equal(stored.rateLimitedUntil, until);
  const remaining = getModelLockoutInfo("command-code", id, LIMITED)?.remainingMs ?? 0;
  assert.ok(remaining > HOURS_3 - 60_000, `lock of ${remaining} ms`);
});

test("a longer Retry-After header is not shortened by the stated reset", async () => {
  const connection = await harness.seedConnection("command-code", { apiKey: "sk-test-0000" });
  const { id } = connection as { id: string };
  const reset = Math.floor((Date.now() + HOURS_3) / 1000);
  await markAccountUnavailable(id, 429, "daily limit", "command-code", LIMITED, null, {
    headers: { "retry-after": "14400" },
    upstreamErrorBody: dailyLimit({ window: "daily", model: LIMITED, reset }),
  });
  const remaining = getModelLockoutInfo("command-code", id, LIMITED)?.remainingMs ?? 0;
  assert.ok(remaining > 4 * 3_600_000 - 60_000, `lock of ${remaining} ms`);
});
