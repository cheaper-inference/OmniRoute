/** `omniroute resilience config set` against the real /api/resilience route on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-resilience-set-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { getSettings } = await import("../../src/lib/db/settings.ts");
const { resolveResilienceSettings } = await import("../../src/lib/resilience/settings.ts");
const resilienceRoute = await import("../../src/app/api/resilience/route.ts");
const { registerResilience } = await import("../../bin/cli/commands/resilience.mjs");

const originalFetch = globalThis.fetch;

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("resilience config set saves the breaker and cooldown options", async (t) => {
  globalThis.fetch = (async (url: string | URL, { method, headers, body }: RequestInit) =>
    resilienceRoute.PATCH(new Request(url, { method, headers, body }))) as typeof fetch;
  t.mock.method(process, "exit", (code: number) => {
    throw new Error(`exit ${code}`);
  });

  const program = new Command().option("--output <format>").option("--quiet");
  registerResilience(program);
  await program.parseAsync(
    [
      ...["--output", "json", "resilience", "config", "set"],
      ...["--threshold", "7", "--reset-timeout", "45000", "--base-cooldown", "9000"],
    ],
    { from: "user" }
  );

  const { providerBreaker, connectionCooldown } = resolveResilienceSettings(await getSettings());
  for (const kind of ["oauth", "apikey"] as const) {
    assert.equal(providerBreaker[kind].failureThreshold, 7);
    assert.equal(providerBreaker[kind].resetTimeoutMs, 45000);
    assert.equal(connectionCooldown[kind].baseCooldownMs, 9000);
  }
});
