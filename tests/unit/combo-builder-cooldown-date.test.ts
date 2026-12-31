import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// markAccountUnavailable stores the cooldown as an ISO string (getUnavailableUntil). The builder options read it with
// `Number(value)`, which is NaN for an ISO string, so a cooling account showed as "active" with no countdown.

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-combo-builder-iso-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const providersDb = await import("../../src/lib/db/providers.ts");
const route = await import("../../src/app/api/combos/builder/options/route.ts");

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

async function optionFor(rateLimitedUntil: string | number | null | undefined, name: string) {
  const connection = await providersDb.createProviderConnection({
    provider: "codex",
    authType: "oauth",
    email: `${name}@example.invalid`,
    accessToken: "token",
    refreshToken: "refresh",
    isActive: true,
    testStatus: "unavailable",
  });
  if (typeof rateLimitedUntil === "number") {
    providersDb.setConnectionRateLimitUntil(connection.id, rateLimitedUntil);
  } else {
    await providersDb.updateProviderConnection(connection.id, { rateLimitedUntil });
  }
  const response = await route.GET(new Request("http://localhost/api/combos/builder/options"));
  const body = (await response.json()) as {
    providers: Array<{ providerId: string; connections: Array<Record<string, unknown>> }>;
  };
  const codex = body.providers.find((provider) => provider.providerId === "codex");
  const option = codex?.connections.find((entry) => entry.id === connection.id);
  await providersDb.deleteProviderConnection(connection.id);
  assert.ok(option, "the connection is listed");
  return option;
}

test("an ISO cooldown in the future is rate-limited, with the cooldown end as epoch milliseconds", async () => {
  const until = Date.now() + 3_600_000;
  const option = await optionFor(new Date(until).toISOString(), "iso-future");
  assert.equal(option.status, "rate-limited");
  assert.equal(option.rateLimitedUntil, until);
});

test("an epoch cooldown in the future is still rate-limited", async () => {
  const until = Date.now() + 3_600_000;
  const option = await optionFor(until, "epoch-future");
  assert.equal(option.status, "rate-limited");
  assert.equal(option.rateLimitedUntil, until);
});

test("an ISO cooldown in the past is no cooldown", async () => {
  const option = await optionFor(new Date(Date.now() - 3_600_000).toISOString(), "iso-past");
  assert.equal(option.status, "active");
});

test("a cooldown that is not a date reads as no cooldown", async () => {
  const option = await optionFor("not-a-date", "garbage");
  assert.equal(option.status, "active");
  assert.equal(option.rateLimitedUntil, null);
});
