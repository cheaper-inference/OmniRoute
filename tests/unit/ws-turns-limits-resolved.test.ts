// The Responses WebSocket bridge applies a key's limits to the provider, the model and the service
// tier that really serve the turn, like the HTTP path.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ws-limits-resolved-"));
const BRIDGE_SECRET = ["bridge", "test", "value"].join("-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "ws-limits-resolved-test-secret";
process.env.OMNIROUTE_WS_BRIDGE_SECRET = BRIDGE_SECRET;
// Preparing a turn can start background reads (quota, client version): none leaves the test.
const realFetch = globalThis.fetch;
globalThis.fetch = (async () => Response.json({})) as typeof fetch;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const limits = await import("../../src/lib/db/tokenLimits.ts");
const costRules = await import("../../src/domain/costRules.ts");
const usageHistory = await import("../../src/lib/usage/usageHistory.ts");
const route = await import("../../src/app/api/internal/codex-responses-ws/route.ts");

await providersDb.createProviderConnection({
  provider: "codex",
  authType: "oauth",
  name: "account",
  accessToken: "fixture-access",
  refreshToken: "fixture-refresh",
  expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
  isActive: true,
  testStatus: "active",
});

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  costRules.resetCostData();
  globalThis.fetch = realFetch;
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.OMNIROUTE_WS_BRIDGE_SECRET;
});

const MODEL = "gpt-5.5";
const usage = { input_tokens: 12_000, output_tokens: 1_000, total_tokens: 13_000 };

async function bridge(key: string, body: Record<string, unknown>) {
  return route.POST(
    new Request("http://localhost/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": BRIDGE_SECRET,
      },
      body: JSON.stringify({
        headers: { authorization: `Bearer ${key}` },
        requestUrl: "/v1/responses",
        ...body,
      }),
    })
  );
}

async function until(done: () => boolean) {
  for (let i = 0; i < 200 && !done(); i++) await new Promise((resolve) => setTimeout(resolve, 10));
}

async function logTurn(key: string, turn: Record<string, unknown> = {}) {
  const response = await bridge(key, {
    action: "log",
    provider: "codex",
    model: MODEL,
    startedAt: new Date().toISOString(),
    durationMs: 10,
    status: 200,
    success: true,
    responseBody: { status: "completed", usage },
    ...turn,
  });
  assert.equal(response.status, 200);
}

async function prepare(key: string, model: string) {
  const response = await bridge(key, {
    action: "prepare",
    response: { model, input: [{ role: "user", content: "hi" }] },
  });
  const body = await response.json();
  if (body.leaseId) await bridge(key, { action: "release", leaseId: body.leaseId });
  return { status: response.status, code: body.error?.code, message: body.error?.message ?? "" };
}

async function keyWithLimit(scopeType: "provider" | "model", scopeValue: string) {
  const created = await apiKeysDb.createApiKey(`${scopeType} ${scopeValue}`, "machine-test");
  const limit = limits.upsertTokenLimit({
    apiKeyId: created.id,
    scopeType,
    scopeValue,
    tokenLimit: 10_000,
    resetInterval: "monthly",
  });
  return { ...created, limit };
}

for (const [scopeType, scopeValue, requested] of [
  ["provider", "codex", MODEL],
  ["model", MODEL, `codex/${MODEL}`],
] as const) {
  test(`a spent ${scopeType} token limit refuses the next turn (asked as ${requested})`, async () => {
    const key = await keyWithLimit(scopeType, scopeValue);
    assert.equal((await prepare(key.key, requested)).status, 200);

    await logTurn(key.key);
    assert.equal(limits.getWindowUsage(key.limit), 13_000);

    const refused = await prepare(key.key, requested);
    assert.equal(refused.status, 429);
    assert.equal(refused.code, "token_limit_exceeded");
    assert.match(refused.message, /13000\/10000 tokens/);
  });
}

test("a token limit on another provider does not refuse the turn", async () => {
  const key = await keyWithLimit("provider", "openai");
  await logTurn(key.key);

  assert.equal((await prepare(key.key, MODEL)).status, 200);
});

async function bookedTurn(name: string, turn: Record<string, unknown>) {
  const key = await apiKeysDb.createApiKey(name, "machine-test");
  costRules.setBudget(key.id, { dailyLimitUsd: 100 });
  await logTurn(key.key, turn);
  await until(() => costRules.checkBudget(key.id).dailyUsed > 0);
  const row = (await usageHistory.getUsageHistory()).find((entry) => entry.apiKeyId === key.id);
  return { spent: costRules.checkBudget(key.id).dailyUsed, tier: row?.serviceTier };
}

test("the budget and the usage row use the service tier sent to the provider", async () => {
  const sent = (client?: string, provider?: string) => ({
    clientRequest: { model: MODEL, ...(client ? { service_tier: client } : {}) },
    providerRequest: { model: MODEL, ...(provider ? { service_tier: provider } : {}) },
  });
  const standard = await bookedTurn("standard", sent());
  const asked = await bookedTurn("asked", sent("priority", "priority"));
  const forced = await bookedTurn("forced by the key or the account", sent(undefined, "priority"));
  const removed = await bookedTurn("turned off by the key", sent("priority", "default"));
  const flex = await bookedTurn("set to flex by the key", sent(undefined, "flex"));

  assert.ok(standard.spent > 0);
  assert.ok(asked.spent > standard.spent);
  assert.deepEqual(forced, asked);
  assert.equal(removed.spent, standard.spent);
  assert.ok(flex.spent < standard.spent);
  assert.equal(flex.tier, "flex");
});
