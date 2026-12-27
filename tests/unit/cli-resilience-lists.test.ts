/** The lists of `omniroute resilience` against the real server routes on a temp SQLite DB. */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Command } from "commander";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-resilience-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";

const core = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getCircuitBreaker } = await import("../../src/shared/utils/circuitBreaker.ts");
const { connectionCircuitBreakerName } =
  await import("../../open-sse/services/connectionCircuitBreaker.ts");
const { lockModel } = await import("../../open-sse/services/accountFallback.ts");
const resilienceRoute = await import("../../src/app/api/resilience/route.ts");
const healthRoute = await import("../../src/app/api/monitoring/health/route.ts");
const providersRoute = await import("../../src/app/api/providers/route.ts");
const lockoutsRoute = await import("../../src/app/api/resilience/model-cooldowns/route.ts");
const { registerResilience } = await import("../../bin/cli/commands/resilience.mjs");

const ROUTES: Record<string, { GET: (request: Request) => Promise<Response> }> = {
  "/api/resilience": resilienceRoute,
  "/api/monitoring/health": healthRoute,
  "/api/providers": providersRoute,
  "/api/resilience/model-cooldowns": lockoutsRoute,
};

// the authz layer stamps this on a request that carries the CLI token of this machine
const CLI_CALLER = {
  "x-omniroute-auth-kind": "management_key",
  "x-omniroute-auth-label": "local-cli-token",
};

const originalFetch = globalThis.fetch;
globalThis.fetch = (async (url: string | URL) =>
  ROUTES[new URL(url).pathname].GET(new Request(url, { headers: CLI_CALLER }))) as typeof fetch;

settleConnectionFollowUpsAfterEachTest();

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function resilience(output: string, ...args: string[]) {
  const program = new Command().option("--output <format>").option("--quiet");
  registerResilience(program);
  let stdout = "";
  const { write } = process.stdout;
  // the test runner reports over stdout too, in binary chunks
  process.stdout.write = ((chunk: string | Uint8Array) => {
    if (typeof chunk !== "string") return write.call(process.stdout, chunk);
    stdout += chunk;
    return true;
  }) as typeof write;
  try {
    await program.parseAsync(["--output", output, "resilience", ...args], { from: "user" });
  } finally {
    process.stdout.write = write;
  }
  return stdout;
}

const rows = async (...args: string[]) => JSON.parse(await resilience("json", ...args));

test("resilience breakers lists the breakers of providers and of connections", async () => {
  const fail = async () => {
    throw new Error("upstream down");
  };
  const options = { failureThreshold: 1, resetTimeout: 60_000 };
  await getCircuitBreaker("openai", options)
    .execute(fail)
    .catch(() => {});
  getCircuitBreaker(connectionCircuitBreakerName("openai", "conn-1"));
  getCircuitBreaker("anthropic");

  const breakers = await rows("breakers");
  assert.deepEqual(breakers.map((b: { provider: string }) => b.provider).sort(), [
    "anthropic",
    "openai",
    "openai",
  ]);

  const [provider, connection] = await rows("breakers", "--provider", "openai");
  assert.equal(provider.state, "OPEN");
  assert.equal(provider.failureCount, 1);
  assert.equal(connection.connectionId, "conn-1");
  assert.match(await resilience("csv", "breakers", "--provider", "openai"), /openai,,✗ open,1,/);
});

test("resilience cooldowns lists the connections that wait", async () => {
  const until = new Date(Date.now() + 60_000).toISOString();
  const add = (name: string, rateLimitedUntil?: string) =>
    createProviderConnection({
      provider: "openai",
      authType: "apikey",
      name,
      apiKey: `sk-${name}`,
      testStatus: rateLimitedUntil ? "unavailable" : "active",
      rateLimitedUntil,
    });
  const waiting = await add("waiting", until);
  await add("ready");
  await add("over", new Date(Date.now() - 60_000).toISOString());

  const cooldowns = await rows("cooldowns");
  assert.equal(cooldowns.length, 1);
  assert.equal(cooldowns[0].connectionId, waiting?.id);
  assert.equal(cooldowns[0].rateLimitedUntil, until);
  assert.deepEqual(await rows("cooldowns", "--provider", "anthropic"), []);
  assert.equal((await rows("cooldowns", "--connection-id", String(waiting?.id))).length, 1);
});

test("resilience lockouts shows how long a model is locked", async () => {
  lockModel("openai", "conn-1", "gpt-4o", "rate_limit", 90_000);
  assert.match(await resilience("csv", "lockouts"), /openai,conn-1,gpt-4o,rate_limit,(90|89)s/);
});
