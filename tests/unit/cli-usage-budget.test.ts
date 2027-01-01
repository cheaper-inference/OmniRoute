/**
 * `omniroute usage budget` against the real /api/keys and /api/usage/budget routes on a
 * temp SQLite DB. A mocked server hid that the commands sent fields the API never had.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { Command } from "commander";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-budget-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = "cli-usage-budget-test-secret";
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const apiKeys = await import("../../src/lib/db/apiKeys.ts");
const { getBudget, recordCost, setBudget } = await import("../../src/domain/costRules.ts");
const keysRoute = await import("../../src/app/api/keys/route.ts");
const budgetRoute = await import("../../src/app/api/usage/budget/route.ts");
const bulkRoute = await import("../../src/app/api/usage/budget/bulk/route.ts");
const { registerUsage } = await import("../../bin/cli/commands/usage.mjs");

const HANDLERS: Record<string, (request: Request) => Promise<Response>> = {
  "GET /api/keys": keysRoute.GET,
  "GET /api/usage/budget": budgetRoute.GET,
  "POST /api/usage/budget": budgetRoute.POST,
  "GET /api/usage/budget/bulk": bulkRoute.GET,
};

const originalFetch = globalThis.fetch;
const { key: managementKey } = await apiKeys.createApiKey("management", "test-machine", ["manage"]);

globalThis.fetch = (async (url: string | URL, init: RequestInit = {}) => {
  const method = init.method ?? "GET";
  const handler = HANDLERS[`${method} ${new URL(url).pathname}`];
  if (!handler) return new Response(null, { status: 405 });
  const headers = new Headers(init.headers);
  headers.set("authorization", `Bearer ${managementKey}`);
  return handler(new Request(url, { method, headers, body: init.body }));
}) as typeof fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function budget(...args: string[]) {
  const program = new Command().exitOverride().option("--output <format>").option("--quiet");
  registerUsage(program);
  let stdout = "";
  let stderr = "";
  const { write: writeOut } = process.stdout;
  const { write: writeErr } = process.stderr;
  process.stdout.write = ((chunk: string) => ((stdout += chunk), true)) as typeof writeOut;
  process.stderr.write = ((chunk: string) => ((stderr += chunk), true)) as typeof writeErr;
  try {
    await program.parseAsync(["--output", "json", "usage", "budget", ...args], { from: "user" });
    return { stdout, stderr, exitCode: process.exitCode ?? 0 };
  } finally {
    process.stdout.write = writeOut;
    process.stderr.write = writeErr;
    process.exitCode = 0;
  }
}

/** Runs a budget command with `answer` typed in a terminal, or with no terminal when it is null. */
async function budgetAnswering(answer: string | null, ...args: string[]) {
  const { stdin } = process;
  const fake = Object.assign(new PassThrough(), { isTTY: answer !== null });
  if (answer !== null) fake.write(`${answer}\n`);
  Object.defineProperty(process, "stdin", { value: fake, configurable: true });
  try {
    return await budget(...args);
  } finally {
    Object.defineProperty(process, "stdin", { value: stdin, configurable: true });
  }
}

const newKey = (name: string) => apiKeys.createApiKey(name, "test-machine");

test("budget set limits the API key named by --scope, by name or by ID", async () => {
  const { id } = await newKey("set-key");

  const { stdout, exitCode } = await budget("set", "50", "--scope", "set-key");
  assert.equal(exitCode, 0);
  assert.match(stdout, /Budget set: \$50\.00 \/ set-key \/ monthly/);
  assert.equal(getBudget(id)?.monthlyLimitUsd, 50);
  assert.equal(getBudget(id)?.resetInterval, "monthly");

  await budget("set", "60", "--scope", id);
  assert.equal(getBudget(id)?.monthlyLimitUsd, 60);
});

test("budget set keeps the other limits and settings of the key", async () => {
  const { id } = await newKey("kept-key");
  setBudget(id, {
    dailyLimitUsd: 5,
    monthlyLimitUsd: 100,
    warningThreshold: 0.5,
    resetInterval: "monthly",
    resetTime: "06:30",
  });

  await budget("set", "20", "--scope", "kept-key", "--period", "weekly");
  const saved = getBudget(id);
  assert.equal(saved?.dailyLimitUsd, 5);
  assert.equal(saved?.weeklyLimitUsd, 20);
  assert.equal(saved?.monthlyLimitUsd, 100);
  assert.equal(saved?.warningThreshold, 0.5);
  assert.equal(saved?.resetTime, "06:30");
});

test("budget set warns when a limit borrowed from the daily one ends", async () => {
  const { id } = await newKey("borrowed-key");
  setBudget(id, { dailyLimitUsd: 10, resetInterval: "weekly" });
  const limits = async () =>
    JSON.parse((await budget("get", "borrowed-key")).stdout)
      .map((row: { period: string; limit: number }) => `${row.period} ${row.limit}`)
      .sort();
  assert.deepEqual(await limits(), ["daily 10", "weekly 10"]);

  const { stdout, stderr, exitCode } = await budget("set", "50", "--scope", "borrowed-key");
  assert.equal(exitCode, 0);
  assert.match(stdout, /Budget set: \$50\.00 \/ borrowed-key \/ monthly/);
  const restore = ["set", "10", "--scope", id, "--period", "weekly"];
  assert.ok(stderr.includes(`\`omniroute usage budget ${restore.join(" ")}\`\n`), stderr);
  assert.deepEqual(await limits(), ["daily 10", "monthly 50"]);

  assert.equal((await budget(...restore)).stderr, "");
  assert.deepEqual(await limits(), ["daily 10", "monthly 50", "weekly 10"]);
});

test("budget set refuses a key that does not exist", async () => {
  const { stdout, stderr, exitCode } = await budget("set", "50", "--scope", "no-such-key");
  assert.equal(exitCode, 2);
  assert.equal(stdout, "");
  assert.match(stderr, /no-such-key/);
  assert.equal(getBudget("no-such-key"), null);
});

test("budget set asks for the ID when several keys share the name", async () => {
  const first = await newKey("twin-key");
  const second = await newKey("twin-key");

  const { stderr, exitCode } = await budget("set", "50", "--scope", "twin-key");
  assert.equal(exitCode, 2);
  assert.ok(stderr.includes(first.id) && stderr.includes(second.id));
  assert.equal(getBudget(first.id), null);
  assert.equal(getBudget(second.id), null);
});

test("budget set refuses an amount that is not above zero", async () => {
  const { id } = await newKey("amount-key");
  for (const amount of ["0", "ten", "Infinity"]) {
    const { exitCode } = await budget("set", amount, "--scope", "amount-key");
    assert.equal(exitCode, 2, amount);
  }
  assert.equal(getBudget(id), null);
});

test("budget set requires --scope and a known --period", async () => {
  await assert.rejects(budget("set", "50"), { code: "commander.missingMandatoryOptionValue" });
  await assert.rejects(budget("set", "50", "--scope", "x", "--period", "yearly"), {
    code: "commander.invalidArgument",
  });
});

test("budget get and list show each limit with its spend", async () => {
  const { id } = await newKey("spent-key");
  setBudget(id, { dailyLimitUsd: 10, monthlyLimitUsd: 100, resetInterval: "monthly" });
  recordCost(id, 4);

  const expected = [
    { period: "monthly", limit: 100, used: 4, remaining: 96, pct: 0.04 },
    { period: "daily", limit: 10, used: 4, remaining: 6, pct: 0.4 },
  ].map((row) => ({ scope: "spent-key", apiKeyId: id, ...row }));

  assert.deepEqual(JSON.parse((await budget("get", "spent-key")).stdout), expected);
  const listed = JSON.parse((await budget("list")).stdout);
  assert.deepEqual(
    listed.filter((row: { apiKeyId: string }) => row.apiKeyId === id),
    expected
  );
});

test("budget reset removes the limits and keeps the recorded spend", async () => {
  const { id } = await newKey("reset-key");
  await budget("set", "10", "--scope", "reset-key", "--period", "daily");
  recordCost(id, 4);

  const { stdout, exitCode } = await budget("reset", "reset-key", "--yes");
  assert.equal(exitCode, 0);
  assert.match(stdout, /Budget reset: reset-key/);
  assert.deepEqual(JSON.parse((await budget("get", "reset-key")).stdout), []);

  await budget("set", "10", "--scope", "reset-key", "--period", "daily");
  assert.equal(JSON.parse((await budget("get", "reset-key")).stdout)[0].used, 4);
});

test("budget reset asks first and does nothing without a yes", async () => {
  const { id } = await newKey("asked-key");
  setBudget(id, { dailyLimitUsd: 10, warningThreshold: 0.5, resetTime: "06:30" });

  const unattended = await budgetAnswering(null, "reset", "asked-key");
  assert.match(unattended.stderr, /asked-key.*--yes/);
  const refused = await budgetAnswering("n", "reset", "asked-key");
  assert.match(refused.stdout, /asked-key.*\[y\/N\]/);
  for (const { stdout } of [unattended, refused]) assert.doesNotMatch(stdout, /Budget reset/);
  assert.equal(getBudget(id)?.dailyLimitUsd, 10);
  assert.equal(getBudget(id)?.warningThreshold, 0.5);
  assert.equal(getBudget(id)?.resetTime, "06:30");

  const accepted = await budgetAnswering("y", "reset", "asked-key");
  assert.match(accepted.stdout, /Budget reset: asked-key/);
  assert.equal(getBudget(id)?.dailyLimitUsd, 0);
});
