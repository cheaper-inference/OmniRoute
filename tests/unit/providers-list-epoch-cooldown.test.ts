import test from "node:test";
import assert from "node:assert/strict";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection, updateProviderConnection } from "../../src/lib/db/providers.ts";
import { setConnectionRateLimitUntil } from "../../src/lib/db/providers/rateLimit.ts";
import { GET as listConnections } from "../../src/app/api/providers/route.ts";
import { GET as listClientConnections } from "../../src/app/api/providers/client/route.ts";
import { settleConnectionFollowUpsAfterEachTest } from "../helpers/connectionFollowUps.ts";

settleConnectionFollowUpsAfterEachTest();

const UNTIL = Math.trunc(Date.now() / 1000) * 1000 + 24 * 60 * 60 * 1000;
const DATE = "2099-01-01T00:00:00Z";
const ids: Record<string, string> = {};

test.before(async () => {
  process.env.INITIAL_PASSWORD = "";
  for (const name of ["epoch", "iso", "free", "out of range"]) {
    const created = await createProviderConnection({
      provider: "gemini",
      authType: "apikey",
      name,
      apiKey: `fixture-${name}`,
    });
    ids[name] = String(created.id);
  }
  setConnectionRateLimitUntil(ids.epoch, UNTIL);
  await updateProviderConnection(ids.iso, { rateLimitedUntil: DATE });
  setConnectionRateLimitUntil(ids["out of range"], 9e15);
});

test.after(() => resetDbInstance());

type Listed = { id: string; rateLimitedUntil?: string | null };

const routes = {
  "GET /api/providers": () => listConnections(new Request("http://localhost/api/providers")),
  "GET /api/providers/client": () => listClientConnections(),
};

test("the parked connection is stored as epoch text, which new Date() cannot read", () => {
  const row = getDbInstance()
    .prepare("SELECT rate_limited_until AS until FROM provider_connections WHERE id = ?")
    .get(ids.epoch) as { until: string };
  assert.equal(row.until, `${UNTIL}.0`);
  assert.ok(Number.isNaN(new Date(row.until).getTime()));
});

for (const [name, call] of Object.entries(routes)) {
  test(`${name} gives the dashboard a cooldown it can read`, async () => {
    const response = await call();
    assert.equal(response.status, 200);
    const { connections } = (await response.json()) as { connections: Listed[] };
    const until = (key: string) => connections.find((c) => c.id === ids[key])?.rateLimitedUntil;

    assert.equal(until("epoch"), new Date(UNTIL).toISOString());
    assert.equal(until("iso"), DATE, "a stored date is returned unchanged");
    assert.equal(until("free") ?? null, null);
    assert.ok(until("out of range"), "a value outside the date range must not break the list");
  });
}
