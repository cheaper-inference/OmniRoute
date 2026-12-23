// `omniroute completion refresh` read a `providers` list that /api/providers does not send: the
// route answers one entry per account in `connections`, so no provider was ever cached.
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { Command } from "commander";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-completion-providers-"));
process.env.DATA_DIR = dataDir;
const providersRoute = await import("../../src/app/api/providers/route.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { registerCompletion } = await import("../../bin/cli/commands/completion.mjs");

settleConnectionFollowUpsAfterEachTest();

test.after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("completion refresh caches each configured provider id once", async (t) => {
  for (const [provider, name] of [
    ["openai", "first account"],
    ["openai", "second account"],
    ["anthropic", "only account"],
  ]) {
    const apiKey = `test-key-${name}`;
    await createProviderConnection({ provider, name, authType: "apikey", apiKey });
  }
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/api/providers")) return providersRoute.GET(new Request(url));
    return Response.json(url.endsWith("/api/v1/models") ? { data: [] } : { combos: [] });
  });

  const program = new Command().option("--base-url <url>");
  registerCompletion(program);
  const args = ["--base-url", "http://localhost", "completion", "refresh", "--quiet"];
  await program.parseAsync(args, { from: "user" });

  const cache = JSON.parse(fs.readFileSync(path.join(dataDir, "completion-cache.json"), "utf8"));
  assert.deepEqual(cache.providers.sort(), ["anthropic", "openai"]);
});
