import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";
import { SignJWT } from "jose";

import { GET } from "../../src/app/api/radar/promotions/route.ts";
import { POST as syncPromotions } from "../../src/app/api/radar/promotions/sync/route.ts";
import { POST as syncAll } from "../../src/app/api/radar/sync-all/route.ts";
import { getDbInstance, resetDbInstance } from "../../src/lib/db/core.ts";
import { setRadarOptIn } from "../../src/lib/db/radar.ts";
import {
  getRadarPromotionsCache,
  setRadarPromotionsCache,
} from "../../src/lib/db/radarPromotions.ts";

const jwtSecret = "jwt-secret-for-isolated-promotions-route-tests";
const bytes = readFileSync(new URL("../fixtures/radar-promotions-canonical.json", import.meta.url));
const payload = bytes.toString("utf8");
const version = "2026.12.01.1";
const fetchedAt = "2026-12-02T00:00:00.000Z";
const { publicKey, privateKey } = generateKeyPairSync("ed25519");
process.env.JWT_SECRET = jwtSecret;
process.env.INITIAL_PASSWORD = "test-bootstrap-password-for-promotions-routes";
process.env.RADAR_FEED_PUBKEY = publicKey
  .export({ type: "spki", format: "der" })
  .toString("base64");
process.env.RADAR_FEED_URL = "https://radar.example.com";
const signature = sign(null, bytes, privateKey).toString("base64");

test.beforeEach(() => {
  process.env.RADAR_ENABLED = "true";
  setRadarOptIn(false);
});

test.after(() => {
  resetDbInstance();
  delete process.env.JWT_SECRET;
  delete process.env.INITIAL_PASSWORD;
  delete process.env.RADAR_FEED_PUBKEY;
  delete process.env.RADAR_FEED_URL;
  delete process.env.RADAR_ENABLED;
});

async function request(pathname: string, method: "GET" | "POST", auth = false, body?: unknown) {
  const headers = new Headers();
  if (auth) {
    const token = await new SignJWT({ authenticated: true })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode(jwtSecret));
    headers.set("cookie", `auth_token=${token}`);
  }
  if (body !== undefined) headers.set("content-type", "application/json");
  return new Request(`http://localhost:20128/api/radar${pathname}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

function promotionsResponse(): Response {
  return new Response(new Uint8Array(bytes), {
    headers: { "x-omniroute-feed-tier": "live", "x-omniroute-feed-signature": signature },
  });
}

test("promotions routes return 404 when disabled and 401 without authentication", async () => {
  process.env.RADAR_ENABLED = "false";
  assert.equal((await GET(await request("/promotions", "GET"))).status, 404);
  assert.equal((await syncPromotions(await request("/promotions/sync", "POST"))).status, 404);

  process.env.RADAR_ENABLED = "true";
  assert.equal((await GET(await request("/promotions", "GET"))).status, 401);
  assert.equal((await syncPromotions(await request("/promotions/sync", "POST"))).status, 401);
});

test("GET returns the local promotions and metadata without fetching", async (t) => {
  t.mock.method(globalThis, "fetch", async () => assert.fail("unexpected fetch"));
  setRadarOptIn(true);
  setRadarPromotionsCache({ version, payload, signature, fetchedAt });
  const response = await GET(await request("/promotions", "GET", true));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  const fixture: unknown = JSON.parse(payload);
  assert.ok(fixture !== null && typeof fixture === "object" && "promotions" in fixture);
  assert.deepEqual(await response.json(), {
    promotions: fixture.promotions,
    meta: { version, fetchedAt, dropped: 0 },
  });
});

test("GET sends a sanitized error envelope if the cache cannot be read", async (t) => {
  const db = getDbInstance();
  const prepare: typeof db.prepare = db.prepare.bind(db);
  t.mock.method(db, "prepare", (sql: string) => {
    if (sql.includes("FROM radar_promotions_cache")) {
      throw new Error("Cache unavailable\n    at readCache (/private/cache.ts:1:1)");
    }
    return prepare(sql);
  });
  const response = await GET(await request("/promotions", "GET", true));
  assert.equal(response.status, 500);
  const body: unknown = await response.json();
  assert.partialDeepStrictEqual(body, { error: { message: "Error: Cache unavailable" } });
  assert.doesNotMatch(JSON.stringify(body), /private\/cache|stack/);
});

test("POST validates the body and returns the promotions sync status", async (t) => {
  setRadarOptIn(true);
  const fetch = t.mock.method(globalThis, "fetch", async () => promotionsResponse());
  const invalid = await syncPromotions(
    await request("/promotions/sync", "POST", true, { unexpected: true })
  );
  assert.equal(invalid.status, 400);
  assert.equal(fetch.mock.callCount(), 0);

  const response = await syncPromotions(await request("/promotions/sync", "POST", true, {}));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "updated", version });
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(getRadarPromotionsCache()?.payload, payload);
});

test("POST sync-all includes promotions after offers, even if another feed fails", async (t) => {
  setRadarOptIn(true);
  const endpoints: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const endpoint = new URL(String(input)).pathname;
    endpoints.push(endpoint);
    return endpoint === "/v1/promotions/latest"
      ? promotionsResponse()
      : new Response(null, { status: 503 });
  });

  const response = await syncAll(await request("/sync-all", "POST", true));
  assert.equal(response.status, 200);
  const body: unknown = await response.json();
  assert.ok(body !== null && typeof body === "object" && "promotions" in body);
  assert.deepEqual(body.promotions, { status: "updated", version });
  // The catalog sync reads /health first to learn the star gate state (plan 10, task 10).
  assert.deepEqual(endpoints, [
    "/health",
    "/v1/catalog/latest",
    "/v1/referrals/latest",
    "/v1/offers/latest",
    "/v1/promotions/latest",
    "/v1/intel/latest",
  ]);
});
