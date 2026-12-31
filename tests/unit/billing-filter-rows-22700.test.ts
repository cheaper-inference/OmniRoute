/**
 * The billing filter splits usage in two: every row is on exactly one side, and the SQL that
 * selects rows agrees with isSubscriptionBilledUsage (#22702).
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omni-billing-filter-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { buildUnifiedSource, buildPresetUnifiedSource, buildRawBillingFilterWhere } =
  await import("../../src/lib/db/usageAnalytics.ts");
const { isSubscriptionBilledUsage } = await import("../../src/lib/usage/subscriptionBilling.ts");
const byDateRoute = await import("../../src/app/api/usage/requests-by-provider-date/route.ts");
const analyticsRoute = await import("../../src/app/api/usage/analytics/route.ts");

const DAY_MS = 86_400_000;
const daysAgo = (days: number) => new Date(Date.now() - days * DAY_MS).toISOString();

function addConnection(id: string, provider: string, authType: string | null) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO provider_connections (id, provider, auth_type, name, is_active, created_at, updated_at)
       VALUES (?, ?, ?, ?, 1, ?, ?)`
    )
    .run(id, provider, authType, id, daysAgo(0), daysAgo(0));
}

function addUsage(provider: string, connectionId: string | null, timestamp = daysAgo(0)) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO usage_history (provider, model, connection_id, tokens_input, tokens_output, success, timestamp)
       VALUES (?, 'm', ?, 10, 0, 1, ?)`
    )
    .run(provider, connectionId, timestamp);
}

function addArchivedDay(provider: string, date: string, requests: number) {
  core
    .getDbInstance()
    .prepare(
      `INSERT INTO daily_usage_summary (provider, model, date, total_requests, total_input_tokens, total_output_tokens)
       VALUES (?, 'm', ?, ?, 10, 0)`
    )
    .run(provider, date, requests);
}

test.beforeEach(() => {
  const db = core.getDbInstance();
  for (const table of ["usage_history", "daily_usage_summary", "provider_connections"]) {
    db.prepare(`DELETE FROM ${table}`).run();
  }
});

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("a row of a deleted or missing connection stays on one side of the filter", () => {
  addUsage("openai", "deleted-connection");
  addUsage("openai", null);
  addUsage("codex", "deleted-connection");

  const count = (where: string) =>
    (
      core
        .getDbInstance()
        .prepare(`SELECT COUNT(*) AS total FROM usage_history WHERE ${where}`)
        .get() as { total: number }
    ).total;

  assert.equal(count(buildRawBillingFilterWhere("api", "usage_history")), 2);
  assert.equal(count(buildRawBillingFilterWhere("subscription", "usage_history")), 1);
});

test("the SQL filter agrees with isSubscriptionBilledUsage for every provider and sign-in kind", () => {
  const providers = ["openai", "codex", "cx", "claude", "cline", "cl", "kilocode", "kc"];
  providers.push("clinepass", "cp", "kiro", "chatgpt-web", "opencode-go", "xai", "unknown-node");
  const expected: string[] = [];
  for (const provider of providers) {
    for (const authType of ["oauth", "cookie", "apikey", "api_key", "access_token", "", null]) {
      const id = `${provider}|${authType}`;
      addConnection(id, provider, authType);
      addUsage(provider, id);
      if (isSubscriptionBilledUsage(provider, authType)) expected.push(id);
    }
  }
  const rows = core
    .getDbInstance()
    .prepare(
      `SELECT connection_id AS id FROM usage_history
       WHERE ${buildRawBillingFilterWhere("subscription", "usage_history")}`
    )
    .all() as Array<{ id: string }>;

  assert.deepEqual(rows.map((row) => row.id).sort(), expected.sort());
});

test("prepaid credit accounts are API billing and ClinePass is a subscription, however they sign in", () => {
  for (const authType of ["oauth", "apikey", null]) {
    for (const id of ["cline", "cl", "kilocode", "kc"]) {
      assert.equal(isSubscriptionBilledUsage(id, authType), false, `${id} ${authType}`);
    }
    for (const id of ["clinepass", "cp"]) {
      assert.equal(isSubscriptionBilledUsage(id, authType), true, `${id} ${authType}`);
    }
  }
});

test("archived days follow the filter in the report source and in the preset source", () => {
  const cutoff = daysAgo(30).slice(0, 10);
  addArchivedDay("claude", daysAgo(60).slice(0, 10), 5);
  addArchivedDay("openai", daysAgo(60).slice(0, 10), 7);
  for (const build of [buildUnifiedSource, buildPresetUnifiedSource]) {
    for (const [billingFilter, provider] of [
      ["api", "openai"],
      ["subscription", "claude"],
    ] as const) {
      const { unifiedSource, unifiedParams } = build({
        sinceIso: null,
        untilIso: null,
        rawCutoffDate: cutoff,
        apiKeyWhere: "",
        apiKeyParams: {},
        billingFilter,
      });
      const rows = core
        .getDbInstance()
        .prepare(`SELECT provider FROM ${unifiedSource} AS _u`)
        .all(unifiedParams) as Array<{ provider: string }>;
      assert.deepEqual(rows, [{ provider }]);
    }
  }
});

test("accounts leave out rows from before the cutoff that belong to the other side", async () => {
  addConnection("conn-openai", "openai", "apikey");
  addConnection("conn-codex", "codex", "oauth");
  for (const timestamp of [daysAgo(1), daysAgo(3000)]) {
    addUsage("openai", "conn-openai", timestamp);
    addUsage("codex", "conn-codex", timestamp);
  }
  const response = await analyticsRoute.GET(
    new Request("http://localhost/api/usage/analytics?range=all&billingType=api")
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { byAccount: Array<{ requests: number }> };
  assert.equal(body.byAccount.length, 1);
});

test("requests by provider and date follow the billing filter", async () => {
  addConnection("conn-openai", "openai", "apikey");
  addConnection("conn-codex", "codex", "oauth");
  addUsage("openai", "conn-openai");
  addUsage("codex", "conn-codex");
  const get = (query: string) =>
    byDateRoute.GET(new Request(`http://localhost/api/usage/requests-by-provider-date?${query}`));
  const providers = async (query: string) =>
    ((await (await get(query)).json()) as { rows: Array<{ provider: string }> }).rows
      .map((row) => row.provider)
      .sort();

  assert.deepEqual(await providers("range=7d"), ["codex", "openai"]);
  assert.deepEqual(await providers("range=7d&billingType=api"), ["openai"]);
  assert.deepEqual(await providers("range=7d&billingType=subscription"), ["codex"]);
  assert.equal((await get("range=7d&billingType=bogus")).status, 400);
});
