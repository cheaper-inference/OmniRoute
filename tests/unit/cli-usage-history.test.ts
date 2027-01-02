import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import { CliRunner } from "../helpers/cliRunner.ts";

// The command gets the answer of the real route, read from a database with the recorded rows.
// The route answers before the command starts: the database logs to stdout too.
const cli = new CliRunner();
delete process.env.INITIAL_PASSWORD; // With a password, the route asks for a login.
const core = await import("../../src/lib/db/core.ts");
const analyticsCache = await import("../../src/lib/usage/analyticsResponseCache.ts");
const historyRoute = await import("../../src/app/api/usage/history/route.ts");
const { createProgram } = await import("../../bin/cli/program.mjs");

const hoursAgo = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
const [oldest, older, latest] = [hoursAgo(4), hoursAgo(3), hoursAgo(1)];

/** provider, model, input tokens, output tokens, cost in USD, timestamp */
type Row = [string, string, number, number, number, string];

function record(rows: Row[]) {
  const insert = core.getDbInstance().prepare(
    `INSERT INTO usage_history
       (provider, model, tokens_input, tokens_output, provider_cost_usd, timestamp, success)
     VALUES (?, ?, ?, ?, ?, ?, 1)`
  );
  for (const row of rows) insert.run(...row);
}

async function history(...args: string[]) {
  const answer = await historyRoute.GET(new Request("http://localhost/api/usage/history"));
  const run = await cli.run(createProgram(), ["usage", "history", ...args], {
    respond: () => answer,
  });
  assert.equal(run.error, "");
  assert.match(run.requests.map(({ path }) => path).join(), /^\/api\/usage\/history(\?|$)/);
  return run;
}

test.beforeEach((t) => {
  // The CLI notes once, on stdout, that this machine has no ID to sign its requests with.
  (t as TestContext).mock.method(console, "debug", () => {});
  core.getDbInstance().exec("DELETE FROM usage_history");
  analyticsCache.clearAnalyticsResponseCache();
});

test.after(() => {
  core.resetDbInstance();
  cli.close();
});

test("usage history shows the models used, the last one first", async () => {
  record([
    ["azure", "gpt-4o", 100, 20, 0.5, oldest],
    ["azure", "gpt-4o", 200, 30, 0.25, older],
    ["openai", "gpt-4o", 7, 3, 0.125, latest],
  ]);

  const { stdout } = await history("--output", "json");

  assert.deepEqual(JSON.parse(stdout), [
    {
      model: "gpt-4o",
      provider: "openai",
      requests: 1,
      tokensIn: 7,
      tokensOut: 3,
      costUsd: 0.125,
      lastUsed: latest,
    },
    {
      model: "gpt-4o",
      provider: "azure",
      requests: 2,
      tokensIn: 300,
      tokensOut: 50,
      costUsd: 0.75,
      lastUsed: older,
    },
  ]);

  const table = (await history("--output", "table")).stdout;
  assert.match(table, /openai[^]*\$0\.1250[^]*azure[^]*\$0\.7500/);
  assert.ok(table.includes(older.replace("T", " ").slice(0, 19)), table);
});

test("usage history --limit keeps the models used last", async () => {
  record([
    ["deepseek", "deepseek-chat", 1, 1, 0, older],
    ["openai", "gpt-4o", 1, 1, 0, latest],
  ]);

  const { stdout } = await history("--limit", "1", "--output", "json");

  const models = JSON.parse(stdout).map((row: { model: string }) => row.model);
  assert.deepEqual(models, ["gpt-4o"]);
});

test("usage history shows a model whose last use has no readable date", async () => {
  record([
    ["azure", "imported", 1, 1, 0, "unknown"],
    ["openai", "gpt-4o", 1, 1, 0, latest],
  ]);

  const { stdout } = await history("--output", "csv");

  const dates = stdout
    .trim()
    .split("\n")
    .map((line) => line.split(",").at(-1));
  assert.deepEqual(dates, ["Last Used", latest.replace("T", " ").slice(0, 19), "-"]);
});

test("usage history is empty when nothing was used", async () => {
  assert.equal((await history("--output", "table")).stdout, "(empty)\n");
});
