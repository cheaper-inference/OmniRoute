/** `omniroute quota` against the real /api/usage/quota route on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-quota-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const quotaRoute = await import("../../src/app/api/usage/quota/route.ts");
const { runQuotaCommand } = await import("../../bin/cli/commands/quota.mjs");

const RESET_AT = "2099-01-01T00:00:00.000Z";
const originalFetch = globalThis.fetch;
let refuse = false;

globalThis.fetch = (async (url: string | URL) => {
  const { pathname } = new URL(url);
  if (pathname.includes("health")) return Response.json({ status: "ok" });
  if (refuse) return Response.json({ error: "Unauthorized" }, { status: 401 });
  if (pathname !== "/api/usage/quota") return new Response(null, { status: 404 });
  return quotaRoute.GET(new Request(url));
}) as typeof fetch;

test.before(async () => {
  await createProviderConnection({
    provider: "openai",
    authType: "apikey",
    name: "Spent account",
    apiKey: "sk-spent",
    rateLimitedUntil: RESET_AT,
  });
  await createProviderConnection({
    provider: "groq",
    authType: "apikey",
    name: "Fresh account",
    apiKey: "gsk-fresh",
  });
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function quota(opts: Record<string, unknown> = {}) {
  const lines: string[] = [];
  const { log, error } = console;
  console.log = console.error = (line: string) => lines.push(line);
  try {
    const exitCode = await runQuotaCommand(opts);
    return { exitCode, text: lines.join("\n").replace(/\x1b\[\d+m/g, "") };
  } finally {
    Object.assign(console, { log, error });
  }
}

test("quota lists every account with what is left and when it resets", async () => {
  const { exitCode, text } = await quota();
  assert.equal(exitCode, 0);
  assert.match(text, /openai \(Spent account\) +100\/100 +0% +2099-01-01T00:00:00\.000Z/);
  // no limit has been seen for this account, which is not the same as none left
  assert.match(text, /groq \(Fresh account\) +0 +unknown +N\/A/);
  assert.match(text, /Total: 2 accounts/);
});

test("quota --provider filters the table and the JSON", async () => {
  assert.doesNotMatch((await quota({ provider: "groq" })).text, /openai/);

  const { providers } = JSON.parse((await quota({ provider: "groq", json: true })).text);
  assert.deepEqual(
    providers.map((p: { provider: string }) => p.provider),
    ["groq"]
  );
});

test("quota says when the server refuses instead of reporting no data", async () => {
  refuse = true;
  const { exitCode, text } = await quota();
  refuse = false;
  assert.equal(exitCode, 1);
  assert.match(text, /HTTP 401/);
});
