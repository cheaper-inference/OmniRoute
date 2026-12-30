import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-pricing-filters-"));
process.env.DATA_DIR = dataDir;
const { getDbInstance, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updatePricing, updateSettings } = await import("../../src/lib/db/settings.ts");
const { getDefaultPricing } = await import("../../src/shared/constants/pricing.ts");
const pricingRoute = await import("../../src/app/api/pricing/route.ts");
const { registerPricing, runPricingList } = await import("../../bin/cli/commands/pricing.mjs");

test.before(async () => {
  await updateSettings({ requireLogin: false });
  const synced = getDbInstance().prepare(
    "INSERT INTO key_value (namespace, key, value) VALUES ('pricing_synced', ?, ?)"
  );
  synced.run(
    "acme",
    JSON.stringify({
      "acme-large": { input: 2.5, output: 10, cached: 0.25 },
      "acme-small": { input: 1, output: 4 },
    })
  );
  synced.run("globex", JSON.stringify({ "globex-large": { input: 7, output: 9 } }));
  await updatePricing({
    codex: { "gpt-5.5": { input: 99 } },
    acme: { "acme-large": { input: 3, output: 10 }, "acme-private": { input: 8, output: 8 } },
    globex: { "globex-large": { input: 6 } },
  });
});

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function printed(t: TestContext, run: () => Promise<unknown>) {
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) =>
    pricingRoute.GET(new Request(String(input)))
  );
  const chunks: string[] = [];
  const write = t.mock.method(process.stdout, "write", (chunk: string) => chunks.push(chunk) > 0);
  await run();
  write.mock.restore();
  return JSON.parse(chunks.at(-1) ?? "null");
}

function pricing(t: TestContext, ...args: string[]) {
  const program = new Command().exitOverride().option("--output <format>", "", "json");
  registerPricing(program);
  return printed(t, () => program.parseAsync(["pricing", ...args], { from: "user" }));
}

test("pricing list --provider prints one row per model of that provider", async (t) => {
  assert.deepEqual(await pricing(t, "list", "--provider", "acme"), [
    {
      model: "acme-large",
      provider: "acme",
      inputPer1M: 3,
      outputPer1M: 10,
      cacheReadPer1M: 0.25,
      source: "user",
    },
    {
      model: "acme-small",
      provider: "acme",
      inputPer1M: 1,
      outputPer1M: 4,
      source: "litellm",
    },
    {
      model: "acme-private",
      provider: "acme",
      inputPer1M: 8,
      outputPer1M: 8,
      source: "user",
    },
  ]);
});

test("pricing list --provider finds prices saved under the provider alias", async (t) => {
  const rows = await pricing(t, "list", "--provider", "Claude", "--model", "opus");
  assert.ok(rows.length > 0);
  assert.ok(rows.every((row: { provider: string }) => row.provider === "cc"));
});

test("pricing list --model keeps the models whose id contains the text", async (t) => {
  const rows = await pricing(t, "list", "--model", "ACME-S");
  assert.deepEqual(
    rows.map((row: { model: string }) => row.model),
    ["acme-small"]
  );
});

test("pricing list --limit caps the number of rows", async (t) => {
  const list = (limit: number) =>
    printed(t, () =>
      runPricingList({ provider: "acme", limit }, { optsWithGlobals: () => ({ output: "json" }) })
    );
  assert.equal((await list(2)).length, 2);
  assert.equal((await list(NaN)).length, 3, "an unusable limit must not hide rows");
});

test("pricing diff prints only the prices you changed, next to the upstream price", async (t) => {
  const upstream = getDefaultPricing().cx["gpt-5.5"].input;
  assert.deepEqual(await pricing(t, "diff"), [
    { model: "acme-large", provider: "acme", price: "input", current: 3, upstream: 2.5 },
    { model: "globex-large", provider: "globex", price: "input", current: 6, upstream: 7 },
    { model: "gpt-5.5", provider: "codex", price: "input", current: 99, upstream },
  ]);
});

test("pricing diff --model keeps only that model", async (t) => {
  assert.deepEqual(await pricing(t, "diff", "--model", "globex"), [
    { model: "globex-large", provider: "globex", price: "input", current: 6, upstream: 7 },
  ]);
  assert.deepEqual(await pricing(t, "diff", "--model", "acme-small"), []);
});
