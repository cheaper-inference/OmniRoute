// A turn over the Responses WebSocket bridge counts on the key's limits like an HTTP turn.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-ws-turn-limits-"));
const BRIDGE_SECRET = ["bridge", "test", "value"].join("-");
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "ws-turn-limits-test-secret";
process.env.OMNIROUTE_WS_BRIDGE_SECRET = BRIDGE_SECRET;

const core = await import("../../src/lib/db/core.ts");
const apiKeysDb = await import("../../src/lib/db/apiKeys.ts");
const limits = await import("../../src/lib/db/tokenLimits.ts");
const keyQuotaDb = await import("../../src/lib/db/keyQuota.ts");
const costRules = await import("../../src/domain/costRules.ts");
const route = await import("../../src/app/api/internal/codex-responses-ws/route.ts");

test.after(() => {
  core.resetDbInstance();
  apiKeysDb.resetApiKeyState();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.OMNIROUTE_WS_BRIDGE_SECRET;
});

async function keyWithLimits(name: string) {
  const created = await apiKeysDb.createApiKey(name, "machine-test");
  const limit = limits.upsertTokenLimit({
    apiKeyId: created.id,
    scopeType: "global",
    tokenLimit: 1_000_000,
    resetInterval: "monthly",
  });
  keyQuotaDb.upsertKeyQuotaLimits(created.id, { tpmLimit: 1_000_000 });
  costRules.setBudget(created.id, { dailyLimitUsd: 100 });
  return { ...created, limit };
}

async function logTurn(key: string, turn: Record<string, unknown>) {
  const response = await route.POST(
    new Request("http://localhost/api/internal/codex-responses-ws", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-omniroute-ws-bridge-secret": BRIDGE_SECRET,
      },
      body: JSON.stringify({
        action: "log",
        headers: { authorization: `Bearer ${key}` },
        requestUrl: "/v1/responses",
        provider: "codex",
        model: "gpt-5.5",
        startedAt: new Date().toISOString(),
        durationMs: 10,
        ...turn,
      }),
    })
  );
  assert.equal(response.status, 200);
  await new Promise((resolve) => setTimeout(resolve, 300));
}

function booked(key: { id: string; limit: Parameters<typeof limits.getWindowUsage>[0] }) {
  // The quota window slides by the second: a minute boundary during the test lowers the count a little.
  const tpm = keyQuotaDb.getKeyQuotaStatus(key.id).counters.tpmUsed;
  return {
    tokens: limits.getWindowUsage(key.limit),
    tpm: Math.round(tpm / 1000) * 1000,
    spent: costRules.checkBudget(key.id).dailyUsed > 0,
  };
}

const usage = { input_tokens: 12_000, output_tokens: 1_000, total_tokens: 13_000 };

test("a completed turn counts once on the token limit, the quota and the budget", async () => {
  const key = await keyWithLimits("completed");
  await logTurn(key.key, {
    status: 200,
    success: true,
    responseBody: { status: "completed", usage },
  });

  assert.deepEqual(booked(key), { tokens: 13_000, tpm: 13_000, spent: true });

  await logTurn(key.key, {
    status: 200,
    success: true,
    responseBody: { status: "completed", usage },
  });
  assert.equal(booked(key).tokens, 26_000);
});

test("a turn that ends early counts the usage that was reported", async () => {
  const key = await keyWithLimits("failed");
  await logTurn(key.key, {
    status: 500,
    success: false,
    responseBody: { status: "failed", usage },
  });

  assert.deepEqual(booked(key), { tokens: 13_000, tpm: 13_000, spent: true });
});

test("a turn without reported usage counts nothing", async () => {
  const key = await keyWithLimits("no-usage");
  await logTurn(key.key, { status: 502, success: false, errorCode: "upstream_websocket_closed" });

  assert.deepEqual(booked(key), { tokens: 0, tpm: 0, spent: false });
});
