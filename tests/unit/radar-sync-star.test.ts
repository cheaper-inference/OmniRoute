import assert from "node:assert/strict";
import { generateKeyPairSync, randomBytes, randomUUID, sign } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

process.env.RADAR_ENABLED = "true";
process.env.RADAR_FEED_URL = "https://radar.example.test/";
process.env.STORAGE_ENCRYPTION_KEY = randomBytes(32).toString("hex");

const { publicKey, privateKey } = generateKeyPairSync("ed25519");
process.env.RADAR_FEED_PUBKEY = publicKey
  .export({ type: "spki", format: "der" })
  .toString("base64");

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const db = await import("../../src/lib/db/radar.ts");
const { getRadarPromotionsCache } = await import("../../src/lib/db/radarPromotions.ts");
const { syncRadar } = await import("../../src/lib/radar/sync.ts");
const { syncRadarOffers } = await import("../../src/lib/radar/offersSync.ts");
const { syncRadarIntel } = await import("../../src/lib/radar/intelSync.ts");
const { syncRadarPromotions } = await import("../../src/lib/radar/promotionsSync.ts");
const { syncRadarReferrals } = await import("../../src/lib/radar/referralsSync.ts");

const now = () => new Date("2026-12-01T00:00:00Z");
const expiresAt = "2026-12-31T00:00:00Z";
const githubToken = "gho_" + randomUUID();
const fakePass = () => "osp1." + randomUUID() + "." + randomUUID();
const initialPass = fakePass();
const renewedPass = fakePass();
const passExpired = () => Response.json({ error: "star_pass_expired" }, { status: 401 });
const starRequired = () => Response.json({ error: "star_required" }, { status: 401 });
const verificationOk = () => Response.json({ pass: renewedPass, login: "octo", expiresAt });

const feeds = [
  {
    name: "catalog",
    sync: syncRadar,
    read: db.getRadarCache,
    fixture: "radar-feed-canonical.json",
    error: "Feed",
  },
  {
    name: "offers",
    sync: syncRadarOffers,
    read: db.getRadarOffersCache,
    fixture: "radar-offers-canonical.json",
    error: "Offers feed",
  },
  {
    name: "intel",
    sync: syncRadarIntel,
    read: db.getRadarIntelCache,
    fixture: "radar-intel-canonical.json",
    error: "Intel feed",
  },
  {
    name: "promotions",
    sync: syncRadarPromotions,
    read: getRadarPromotionsCache,
    fixture: "radar-promotions-canonical.json",
    error: "Promotions feed",
  },
];

function storedPass(passExpiresAt = expiresAt) {
  db.setRadarStarGithubToken(githubToken);
  db.setRadarStarUnlocked({ login: "octo", pass: initialPass, passExpiresAt });
}

function signedFeed(fixture: string) {
  const bytes = readFileSync(new URL("../fixtures/" + fixture, import.meta.url));
  return new Response(new Uint8Array(bytes), {
    headers: {
      "x-omniroute-feed-signature": sign(null, bytes, privateKey).toString("base64"),
      "x-omniroute-feed-tier": "live",
    },
  });
}

function mockServer(
  feed: string,
  feedResponses: Response[],
  renew: () => Response = () => new Response(null, { status: 503 }),
  health: () => Response = () => Response.json({})
) {
  const authorization: Array<string | null> = [];
  let renewals = 0;
  let observations = 0;
  const fetch: typeof globalThis.fetch = async (input, init) => {
    const url = new URL(String(input));
    assert.equal(url.origin, "https://radar.example.test");
    const headers = new Headers(init?.headers);
    if (url.pathname === "/api/star/verify") {
      renewals++;
      assert.equal(headers.has("authorization"), false);
      assert.equal(JSON.parse(String(init?.body)).githubToken === githubToken, true);
      return renew();
    }
    if (url.pathname === "/health") {
      observations++;
      assert.equal(headers.has("authorization"), false);
      return health();
    }
    assert.equal(url.pathname, "/v1/" + feed + "/latest");
    authorization.push(headers.get("authorization"));
    const response = feedResponses.shift();
    assert.ok(response, "unexpected extra feed request");
    return response;
  };
  return {
    fetch,
    authorization,
    get renewals() {
      return renewals;
    },
    get observations() {
      return observations;
    },
  };
}

test.beforeEach(() => {
  db.setRadarOptIn(false);
  db.setRadarOptIn(true);
  db.setRadarStarGateFromHealth(null);
});
test.after(() => {
  resetDbInstance();
  delete process.env.STORAGE_ENCRYPTION_KEY;
});

for (const { name, sync, read, fixture, error } of feeds) {
  test(
    name + " sends the pass when available and preserves the cache on access errors",
    async () => {
      const server = mockServer(name, [
        signedFeed(fixture),
        starRequired(),
        new Response("not JSON", { status: 401 }),
        Response.json({ error: "other" }, { status: 401 }),
        Response.json({ error: "star_required", padding: " ".repeat(2048) }, { status: 401 }),
      ]);
      const run = () => sync({ fetch: server.fetch, now });

      assert.equal((await run()).status, "updated");
      assert.equal(server.authorization[0], null);
      assert.equal(db.getRadarStarGateState().lastGateResult, "ok");
      const lastGood = read();
      assert.ok(lastGood);

      storedPass();
      assert.deepEqual(await run(), { status: "star_required" });
      assert.equal(server.authorization[1] === "Bearer " + initialPass, true);
      assert.equal(db.getRadarStarGateState().lastGateResult, "star_required");

      for (let i = 0; i < 3; i++) {
        assert.deepEqual(await run(), {
          status: "error",
          reason: error + " request failed with status 401",
        });
      }
      assert.deepEqual(read(), lastGood);
      assert.equal(server.renewals, 0);
    }
  );

  test(name + " renews a server-expired pass once and retries with the new pass", async () => {
    storedPass();
    const server = mockServer(name, [passExpired(), signedFeed(fixture)], verificationOk);
    assert.equal((await sync({ fetch: server.fetch, now })).status, "updated");
    assert.equal(server.renewals, 1);
    assert.equal(server.authorization.length, 2);
    assert.equal(server.authorization[0] === "Bearer " + initialPass, true);
    assert.equal(server.authorization[1] === "Bearer " + renewedPass, true);
    assert.equal(db.getRadarStarGateState().lastGateResult, "ok");
  });

  test(name + " stops after a second expiry or a renewal that reports no star", async () => {
    storedPass();
    const expired = mockServer(name, [passExpired(), passExpired()], verificationOk);
    assert.deepEqual(await sync({ fetch: expired.fetch, now }), { status: "star_required" });
    assert.equal(expired.renewals, 1);
    assert.equal(expired.authorization.length, 2);
    assert.equal(db.getRadarStarGateState().lastGateResult, "star_required");

    const locked = mockServer(name, [passExpired()], () =>
      Response.json({ error: "not_starred" }, { status: 403 })
    );
    assert.deepEqual(await sync({ fetch: locked.fetch, now }), { status: "star_required" });
    assert.equal(locked.renewals, 1);
    assert.equal(locked.authorization.length, 1);
    assert.equal(db.getRadarStarState().pass, null);
  });

  test(name + " counts proactive renewal toward the same one-attempt limit", async () => {
    storedPass("2026-12-02T00:00:00Z");
    const unavailable = mockServer(name, [passExpired()]);
    assert.deepEqual(await sync({ fetch: unavailable.fetch, now }), { status: "star_required" });
    assert.equal(unavailable.renewals, 1);
    assert.equal(unavailable.authorization.length, 1);
    assert.equal(unavailable.authorization[0] === "Bearer " + initialPass, true);

    const renewed = mockServer(name, [passExpired()], verificationOk);
    assert.deepEqual(await sync({ fetch: renewed.fetch, now }), { status: "star_required" });
    assert.equal(renewed.renewals, 1);
    assert.equal(renewed.authorization.length, 1);
    assert.equal(renewed.authorization[0] === "Bearer " + renewedPass, true);
  });
}

test("catalog records /health observations and preserves them when the response is absent or unreadable", async () => {
  const enforceAfter = "2027-01-10T00:00:00Z";
  const healthCases = [
    {
      response: () => Response.json({ starGate: { mode: "enforce", enforceAfter } }),
      mode: "enforce",
    },
    { response: () => new Response(null, { status: 500 }), mode: "enforce" },
    { response: () => Response.json({}), mode: "enforce" },
    {
      response: () => Response.json({ padding: " ".repeat(64 * 1024), starGate: { mode: "off" } }),
      mode: "enforce",
    },
    { response: () => Response.json({ starGate: { mode: "x" } }), mode: null },
  ];
  for (const { response, mode } of healthCases) {
    const server = mockServer("catalog", [starRequired()], undefined, response);
    assert.deepEqual(await syncRadar({ fetch: server.fetch, now }), { status: "star_required" });
    assert.equal(server.observations, 1);
    assert.deepEqual(db.getRadarStarGateState(), {
      mode,
      enforceAfter: mode ? enforceAfter : null,
      lastGateResult: "star_required",
    });
  }
});

test("catalog consumes the signed response while the health request is still pending", async () => {
  const signed = signedFeed("radar-feed-canonical.json");
  const responseBytes = await signed.arrayBuffer();
  const health = Promise.withResolvers<Response>();
  const feedResponse = {
    ok: signed.ok,
    status: signed.status,
    headers: signed.headers,
    arrayBuffer: async () => {
      health.resolve(new Response(null, { status: 500 }));
      return responseBytes;
    },
  } as Response;

  // The fallback keeps this test finite if catalog reading waits for /health.
  let hitTimeout = false;
  const fallback = setTimeout(() => {
    hitTimeout = true;
    health.resolve(new Response(null, { status: 500 }));
  }, 2_000);
  try {
    const fetch = async (url: RequestInfo | URL) => {
      if (new URL(String(url)).pathname === "/health") return health.promise;
      return feedResponse;
    };
    const result = await syncRadar({ fetch, now });
    assert.equal(result.status, "updated");
    assert.equal(hitTimeout, false, "feed read must not wait for /health");
  } finally {
    clearTimeout(fallback);
  }
});

test("referrals remains open and sends no pass even when it could be renewed", async () => {
  storedPass("2026-12-02T00:00:00Z");
  const server = mockServer("referrals", [new Response(null, { status: 503 })]);
  assert.equal((await syncRadarReferrals({ fetch: server.fetch, now })).status, "error");
  assert.deepEqual(server.authorization, [null]);
  assert.equal(server.renewals, 0);
  assert.equal(server.observations, 0);
});
