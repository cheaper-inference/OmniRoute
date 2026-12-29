import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { SignJWT } from "jose";
import { z } from "zod";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-radar-offers-routes-"));
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.STORAGE_ENCRYPTION_KEY = "test-encryption-key-for-radar-offers-routes-32b!";
process.env.JWT_SECRET = "test-jwt-secret-for-radar-offers-routes";
process.env.INITIAL_PASSWORD = "test-bootstrap-password-for-radar-offers-routes";

const core = await import("../../src/lib/db/core.ts");
const radarDb = await import("../../src/lib/db/radar.ts");

async function authHeaders(): Promise<Record<string, string>> {
  const token = await new SignJWT({ authenticated: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(process.env.JWT_SECRET));
  return { Cookie: `auth_token=${token}` };
}

function resetStorage(): void {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  fs.mkdirSync(TEST_DATA_DIR, { recursive: true });
}

function request(
  pathname: string,
  method: "GET" | "POST",
  headers: Record<string, string> = {},
  body?: unknown
) {
  return new Request(`http://localhost:20128${pathname}`, {
    method,
    headers: { ...headers, ...(body === undefined ? {} : { "content-type": "application/json" }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

test.after(() => {
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  delete process.env.RADAR_ENABLED;
  delete process.env.STORAGE_ENCRYPTION_KEY;
});

test("offers routes are inert before auth when the feature flag is off", async () => {
  resetStorage();
  process.env.RADAR_ENABLED = "false";
  const { GET } = await import("../../src/app/api/radar/offers/route.ts");
  const { POST } = await import("../../src/app/api/radar/offers/sync/route.ts");

  assert.equal((await GET(request("/api/radar/offers", "GET"))).status, 404);
  assert.equal((await POST(request("/api/radar/offers/sync", "POST"))).status, 404);
});

test("offers routes require dashboard or management authentication", async () => {
  resetStorage();
  process.env.RADAR_ENABLED = "true";
  const { GET } = await import("../../src/app/api/radar/offers/route.ts");
  const { POST } = await import("../../src/app/api/radar/offers/sync/route.ts");

  assert.equal((await GET(request("/api/radar/offers", "GET"))).status, 401);
  assert.equal((await POST(request("/api/radar/offers/sync", "POST"))).status, 401);
});

test("GET offers returns only the local cache and never exposes supporter key material", async () => {
  resetStorage();
  process.env.RADAR_ENABLED = "true";
  const payload = fs.readFileSync(
    path.resolve(process.cwd(), "tests/fixtures/radar-offers-canonical.json"),
    "utf8"
  );
  radarDb.setRadarOffersCache({
    version: "2026.08.09.1",
    tier: "live",
    payload,
    signature: "fixture-signature",
    fetchedAt: "2026-08-09T12:05:00.000Z",
  });
  const { GET } = await import("../../src/app/api/radar/offers/route.ts");
  const headers = await authHeaders();
  const beforeOptIn = await GET(request("/api/radar/offers", "GET", headers));
  assert.equal(beforeOptIn.status, 200);
  assert.deepEqual(await beforeOptIn.json(), { offers: [], meta: null });

  radarDb.setRadarOptIn(true);
  const response = await GET(request("/api/radar/offers", "GET", headers));
  const body: unknown = await response.json();

  assert.equal(response.status, 200);
  const feed = z
    .object({ offers: z.array(z.unknown()), meta: z.object({ tier: z.string() }) })
    .parse(body);
  assert.equal(feed.offers.length, 2);
  assert.equal(feed.meta.tier, "live");
  assert.ok(!JSON.stringify(body).includes("omr_"));
});

test("POST offers sync validates the body and updates without a key after opt-in", async (t) => {
  resetStorage();
  process.env.RADAR_ENABLED = "true";
  radarDb.setRadarOptIn(true);
  const { POST } = await import("../../src/app/api/radar/offers/sync/route.ts");

  const { publicKey, privateKey } = generateKeyPairSync("ed25519");
  process.env.RADAR_FEED_PUBKEY = publicKey
    .export({ type: "spki", format: "der" })
    .toString("base64");
  t.after(() => {
    delete process.env.RADAR_FEED_PUBKEY;
  });
  const bytes = fs.readFileSync(
    new URL("../fixtures/radar-offers-canonical.json", import.meta.url)
  );
  const fetchMock = t.mock.method(
    globalThis,
    "fetch",
    async () =>
      new Response(new Uint8Array(bytes), {
        headers: {
          "x-omniroute-feed-signature": sign(null, bytes, privateKey).toString("base64"),
        },
      })
  );

  const invalid = await POST(
    request("/api/radar/offers/sync", "POST", await authHeaders(), { provider: "groq" })
  );
  assert.equal(invalid.status, 400);
  assert.equal(fetchMock.mock.callCount(), 0);

  const response = await POST(request("/api/radar/offers/sync", "POST", await authHeaders()));
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "updated", version: "2026.08.09.1" });
  assert.equal(fetchMock.mock.callCount(), 1);
  assert.equal(radarDb.getRadarOffersCache()?.payload, bytes.toString("utf8"));
});

test("shared sync handler rejects invalid bodies before invoking a feed", async () => {
  resetStorage();
  process.env.RADAR_ENABLED = "true";
  const { handleRadarFeedSync } = await import("../../src/app/api/radar/syncHandler.ts");
  let calls = 0;
  const sync = async () => {
    calls += 1;
    return { status: "test" };
  };
  const invalid = await handleRadarFeedSync(
    request("/api/radar/offers/sync", "POST", await authHeaders(), { unexpected: true }),
    sync,
    "Sync failed"
  );
  assert.equal(invalid.status, 400);
  assert.equal(calls, 0);
  const valid = await handleRadarFeedSync(
    request("/api/radar/offers/sync", "POST", await authHeaders(), {}),
    sync,
    "Sync failed"
  );
  assert.equal(valid.status, 200);
  assert.deepEqual(await valid.json(), { status: "test" });
  assert.equal(calls, 1);
});

test("local offer routes never call the private server directly", () => {
  for (const file of [
    "src/app/api/radar/offers/route.ts",
    "src/app/api/radar/offers/sync/route.ts",
  ]) {
    const source = fs.readFileSync(path.resolve(process.cwd(), file), "utf8");
    assert.ok(!/fetch\(/.test(source), `${file} must stay local-only`);
  }
});
