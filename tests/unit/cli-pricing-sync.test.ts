import test, { type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-pricing-sync-"));
process.env.DATA_DIR = dataDir;
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateSettings } = await import("../../src/lib/db/settings.ts");
const { getSyncedPricing } = await import("../../src/lib/pricingSync.ts");
const { registerPricing } = await import("../../bin/cli/commands/pricing.mjs");
const ROUTES: Record<string, object> = {
  "/api/pricing/sync": await import("../../src/app/api/pricing/sync/route.ts"),
  "/api/pricing/defaults": await import("../../src/app/api/pricing/defaults/route.ts"),
};
const UPSTREAM = {
  "acme/acme-large": {
    litellm_provider: "acme",
    input_cost_per_token: 0.000002,
    output_cost_per_token: 0.000008,
  },
};

test.before(() => updateSettings({ requireLogin: false }));

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

/** The real route answers, and a method it does not export is refused as the server does. */
async function answer(input: RequestInfo | URL, init?: RequestInit) {
  const url = new URL(String(input));
  if (url.hostname === "raw.githubusercontent.com") return Response.json(UPSTREAM);
  const handler = Reflect.get(ROUTES[url.pathname], init?.method ?? "GET");
  return handler ? handler(new Request(url, init)) : new Response(null, { status: 405 });
}

async function pricing(t: TestContext, ...args: string[]) {
  let output = "";
  let errors = "";
  const mocks = [
    t.mock.method(globalThis, "fetch", answer),
    t.mock.method(process, "exit", (code: number) => {
      throw new Error(`exit ${code}: ${errors}`);
    }),
    t.mock.method(process.stderr, "write", (chunk: string) => {
      errors += chunk;
      return true;
    }),
    t.mock.method(process.stdout, "write", (chunk: string) => {
      output = chunk;
      return true;
    }),
  ];
  const program = new Command().exitOverride().option("--output <format>", "", "json");
  registerPricing(program);
  try {
    await program.parseAsync(["pricing", ...args], { from: "user" });
  } finally {
    for (const { mock } of mocks) mock.restore();
  }
  return JSON.parse(output);
}

test("pricing sync saves the upstream prices", async (t) => {
  const result = await pricing(t, "sync");
  assert.equal(result.success, true);
  assert.equal(result.modelCount, 1);
  assert.deepEqual(getSyncedPricing().acme, { "acme-large": { input: 2, output: 8 } });
});

test("pricing sync has no options, because a sync always replaces every price", async (t) => {
  await assert.rejects(pricing(t, "sync", "--force"), /unknown option '--force'/);
  await assert.rejects(pricing(t, "sync", "--provider", "acme"), /unknown option '--provider'/);
});

test("pricing defaults only shows the prices, because the server cannot save them", async (t) => {
  await assert.rejects(pricing(t, "defaults", "set", "--input", "1"), /unknown command 'set'/);
  assert.equal((await pricing(t, "defaults", "show")).cc["claude-opus-5"].input, 5);
});
