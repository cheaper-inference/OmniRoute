import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import test from "node:test";

process.env.API_KEY_SECRET ||= "test-token-limit-metrics";
process.env.APP_LOG_TO_FILE = "false";

const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createApiKey } = await import("../../src/lib/db/apiKeys.ts");
const { checkTokenLimits } = await import("../../open-sse/services/tokenLimitCounter.ts");
const { enforceApiKeyPolicy } = await import("../../src/shared/utils/apiKeyPolicy.ts");
const { GET, POST } = await import("../../src/app/api/usage/token-limits/route.ts");
const { POST: postEmbeddings } = await import("../../src/app/api/v1/embeddings/route.ts");
const { setRateLimiterTestMode } = await import("../../src/shared/utils/rateLimiter.ts");
const { readKeyPolicyRows, snapshotToTemplatePolicy, templatePolicyToRows } =
  await import("../../src/lib/db/keyTemplates/policyCore.ts");

setRateLimiterTestMode(true);

test.after(() => resetDbInstance());
const NOW = Date.UTC(2026, 10, 23, 18);

function postLimit(apiKeyId: string, fields: Record<string, unknown>) {
  return POST(
    new Request("http://localhost/api/usage/token-limits", {
      method: "POST",
      body: JSON.stringify({ apiKeyId, scopeType: "global", ...fields }),
    })
  );
}

function logUsage(apiKeyId: string, timestamp: number, input: number, output: number) {
  getDbInstance()
    .prepare(
      `INSERT INTO usage_history (api_key_id, timestamp, provider, model, tokens_input, tokens_output)
       VALUES (?, ?, 'openai', 'gpt-4.1', ?, ?)`
    )
    .run(apiKeyId, new Date(timestamp).toISOString(), input, output);
}

test("total, input and output caps coexist and report the usage of their own metric", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: NOW });
  const key = await createApiKey("Metric caps", "test-machine");
  const now = Date.now();
  const limitIds = new Set<string>();
  for (const [metric, tokenLimit] of Object.entries({ total: 1000, input: 100, output: 10 })) {
    const response = await postLimit(key.id, { metric, tokenLimit, resetInterval: "daily" });
    assert.equal(response.status, 200);
    limitIds.add((await response.json()).limit.id);
  }
  assert.equal(limitIds.size, 3);
  logUsage(key.id, now, 95, 10);

  const response = await GET(
    new Request(`http://localhost/api/usage/token-limits?apiKeyId=${key.id}`)
  );
  const payload = await response.json();
  assert.deepEqual(
    Object.fromEntries(
      payload.limits.map((limit: { metric?: string; tokensUsed: number }) => [
        limit.metric ?? "total",
        limit.tokensUsed,
      ])
    ),
    { total: 105, input: 95, output: 10 }
  );
  assert.equal(checkTokenLimits(key.id, "", "", now)?.metric, "output");
});

test("the input cap rejects at the shared pre-dispatch policy and resets at the UTC boundary", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: NOW });
  const key = await createApiKey("Input cap", "test-machine");
  const legacy = await createApiKey("No caps", "test-machine");
  const now = Date.now();
  const response = await postLimit(key.id, {
    metric: "input",
    tokenLimit: 20,
    resetInterval: "weekly",
  });
  const { limit } = await response.json();
  assert.equal(limit.metric, "input");
  logUsage(key.id, now, 19, 100);
  assert.equal(checkTokenLimits(key.id, "", "", now), null);
  logUsage(key.id, now, 1, 0);
  logUsage(legacy.id, now, 1000, 1000);
  assert.equal(checkTokenLimits(legacy.id, "", "", now), null);

  for (const [path, headers] of [
    ["/v1/chat/completions", { authorization: `Bearer ${key.key}` }],
    ["/v1/embeddings", { "x-api-key": key.key }],
  ] as const) {
    const request = new Request(`http://localhost${path}`, { method: "POST", headers });
    const { rejection } = await enforceApiKeyPolicy(request, "openai/gpt-4.1");
    assert.equal(rejection?.status, 429);
    assert.ok(rejection?.headers.get("Retry-After"));
    assert.match((await rejection.json()).error.message, /input tokens/);
  }
  const catalog = new Request("http://localhost/v1/embeddings", {
    headers: { authorization: `Bearer ${key.key}` },
  });
  assert.equal((await enforceApiKeyPolicy(catalog, null)).rejection, null);

  const breach = checkTokenLimits(key.id, "", "", now);
  assert.ok(breach);
  assert.equal(new Date(breach.nextResetAt).getUTCDay(), 1);
  assert.equal(checkTokenLimits(key.id, "", "", breach.nextResetAt - 1)?.tokensUsed, 20);
  assert.equal(checkTokenLimits(key.id, "", "", breach.nextResetAt), null);

  const forbiddenFetch = t.mock.method(globalThis, "fetch", async () => {
    throw new Error("The upstream fetch should not run");
  });
  const rejected = await postEmbeddings(
    new Request("http://localhost/v1/embeddings", {
      method: "POST",
      headers: { authorization: `Bearer ${key.key}`, "content-type": "application/json" },
      body: JSON.stringify({ model: "openai/text-embedding-3-small", input: "example" }),
    }),
    {}
  );
  assert.equal(rejected.status, 429);
  assert.equal(forbiddenFetch.mock.callCount(), 0);
});

test("an unknown token metric fails validation", async () => {
  const response = await postLimit("invalid", { metric: "unknown", tokenLimit: 5 });
  assert.equal(response.status, 400);
});

test("monthly limits survive policy export and can be updated by ID", async (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: NOW });
  const key = await createApiKey("Template metrics", "test-machine");
  const response = await postLimit(key.id, { metric: "output", tokenLimit: 0 });
  assert.equal(response.status, 200);
  const { limit } = await response.json();
  assert.equal(checkTokenLimits(key.id)?.tokensUsed, 0);

  const updated = await postLimit(key.id, { id: limit.id, tokenLimit: 70 });
  assert.equal(updated.status, 200);
  assert.equal((await updated.json()).limit.metric, "output");
  logUsage(key.id, NOW, 5, 70);
  const nextMonth = Date.UTC(2026, 11, 1);
  assert.equal(checkTokenLimits(key.id, "", "", nextMonth - 1)?.tokensUsed, 70);
  assert.equal(checkTokenLimits(key.id, "", "", nextMonth), null);

  const snapshot = readKeyPolicyRows(getDbInstance(), key.id);
  assert.ok(snapshot);
  const { policy } = snapshotToTemplatePolicy(snapshot, Date.now());
  assert.ok(policy);
  assert.equal(policy.related.tokenLimits[0].metric, "output");
  assert.equal(templatePolicyToRows(policy, Date.now()).tokenLimits[0].metric, "output");
});

test("the migration preserves existing total counters and reset logs under foreign keys", () => {
  const db = new DatabaseSync(":memory:");
  const migration = (file: string) =>
    readFileSync(new URL(`../../src/lib/db/migrations/${file}.sql`, import.meta.url), "utf8");
  try {
    db.exec(
      "CREATE TABLE usage_history (api_key_id TEXT, provider TEXT, model TEXT, timestamp TEXT)"
    );
    db.exec(migration("073_per_model_token_limits"));
    db.exec(migration("196_token_limits_unique_per_window"));
    db.exec(`
      INSERT INTO api_key_token_limits (id, api_key_id, scope_type, token_limit)
        VALUES ('legacy', 'key', 'global', 10);
      INSERT INTO api_key_token_counters (limit_id, window_start, tokens_used)
        VALUES ('legacy', 'current', 9);
      INSERT INTO api_key_token_limit_reset_logs (limit_id, window_start, prev_tokens)
        VALUES ('legacy', 'prior', 11);
    `);
    db.exec(migration("20261129160131_api_key_token_limit_metrics"));
    assert.equal(
      db.prepare("SELECT metric FROM api_key_token_limits WHERE id = 'legacy'").get()?.metric,
      "total"
    );
    assert.equal(
      db.prepare("SELECT tokens_used FROM api_key_token_counters WHERE limit_id = 'legacy'").get()
        ?.tokens_used,
      9
    );
    assert.equal(
      db
        .prepare("SELECT prev_tokens FROM api_key_token_limit_reset_logs WHERE limit_id = 'legacy'")
        .get()?.prev_tokens,
      11
    );
    assert.deepEqual(db.prepare("PRAGMA foreign_key_check").all(), []);
  } finally {
    db.close();
  }
});
