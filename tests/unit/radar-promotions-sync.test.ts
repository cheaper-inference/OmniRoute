import assert from "node:assert/strict";
import { generateKeyPairSync, sign } from "node:crypto";
import { readFileSync } from "node:fs";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { getActivePromotionsSummary, getRadarPromotions } from "../../src/lib/radar/promotions.ts";
import {
  PROMOTIONS_STALE_MS,
  syncRadarPromotions,
  type PromotionsSyncDeps,
} from "../../src/lib/radar/promotionsSync.ts";
import { radarSchedulerTick } from "../../src/lib/radar/scheduler.ts";

const bytes = readFileSync(new URL("../fixtures/radar-promotions-canonical.json", import.meta.url));
const now = new Date("2026-12-02T08:00:00.000Z");
const version = "2026.12.01.1";
const { publicKey, privateKey } = generateKeyPairSync("ed25519");
process.env.RADAR_FEED_PUBKEY = publicKey
  .export({ type: "spki", format: "der" })
  .toString("base64");
process.env.RADAR_FEED_URL = "https://radar.example.com/";
process.env.RADAR_ENABLED = "false";

test.after(() => {
  resetDbInstance();
  delete process.env.RADAR_ENABLED;
  delete process.env.RADAR_FEED_PUBKEY;
  delete process.env.RADAR_FEED_URL;
});

const signature = sign(null, bytes, privateKey).toString("base64");
const cache = { version, payload: bytes.toString("utf8"), signature, fetchedAt: now.toISOString() };

function signedResponse(payload = bytes, tier: string | null = "live"): Response {
  const headers = new Headers({
    "x-omniroute-feed-signature": sign(null, payload, privateKey).toString("base64"),
  });
  if (tier !== null) headers.set("x-omniroute-feed-tier", tier);
  return new Response(new Uint8Array(payload), { headers });
}

const liveDeps = {
  getFlag: () => true,
  getSettings: () => ({ optIn: true, supporterKey: `omr_${"a".repeat(40)}` }),
  getCache: () => null,
  now: () => now,
  setCache: () => assert.fail("unexpected cache write"),
  touchCache: () => assert.fail("unexpected cache touch"),
} satisfies PromotionsSyncDeps;

test("flag off and missing opt-in prevent any promotions fetch", async () => {
  const fetch = async () => assert.fail("unexpected fetch");
  assert.deepEqual(await syncRadarPromotions({ ...liveDeps, getFlag: undefined, fetch }), {
    status: "disabled",
  });
  assert.deepEqual(
    await syncRadarPromotions({
      ...liveDeps,
      fetch,
      getSettings: () => ({ optIn: false, supporterKey: null }),
    }),
    { status: "opt_out" }
  );
});

test("promotions sync fetches the configured endpoint and caches exact signed bytes", async (t) => {
  const fetch = t.mock.fn(async (url: RequestInfo | URL, init?: RequestInit) => {
    assert.equal(url, "https://radar.example.com/v1/promotions/latest");
    assert.equal(init?.method, "GET");
    assert.equal(new Headers(init?.headers).get("authorization"), null);
    return signedResponse();
  });
  const setCache = t.mock.fn();
  assert.deepEqual(await syncRadarPromotions({ ...liveDeps, fetch, setCache }), {
    status: "updated",
    version,
  });
  assert.equal(fetch.mock.callCount(), 1);
  assert.equal(setCache.mock.callCount(), 1);
  assert.deepEqual(setCache.mock.calls[0].arguments, [cache]);
});

test("wrong or missing served tiers cannot update the verified cache", async () => {
  for (const tier of ["community", "unknown", null]) {
    assert.deepEqual(
      await syncRadarPromotions({
        ...liveDeps,
        getCache: () => cache,
        fetch: async () => signedResponse(bytes, tier),
      }),
      { status: "wrong_tier" }
    );
  }
});

test("same version touches fetchedAt once and an older version touches nothing", async (t) => {
  const touchCache = t.mock.fn();
  const deps = { ...liveDeps, fetch: async () => signedResponse() };
  assert.deepEqual(
    await syncRadarPromotions({
      ...deps,
      getCache: () => ({ ...cache, fetchedAt: "2026-12-01T00:00:00.000Z" }),
      touchCache,
    }),
    { status: "stale" }
  );
  assert.equal(touchCache.mock.callCount(), 1);
  assert.deepEqual(touchCache.mock.calls[0].arguments, [now.toISOString()]);

  assert.deepEqual(
    await syncRadarPromotions({
      ...deps,
      getCache: () => ({ ...cache, version: "2026.12.01.10" }),
    }),
    { status: "stale" }
  );
});

test("bad signatures, malformed feeds, and request failures preserve the cache", async (t) => {
  const altered = signedResponse(Buffer.concat([bytes, Buffer.from(" ")]));
  altered.headers.set("x-omniroute-feed-signature", signature);
  const cases = [
    [altered, "invalid_signature"],
    [signedResponse(Buffer.from("{")), "invalid_schema"],
    [signedResponse(Buffer.from("{}")), "invalid_schema"],
    [new Response(null, { status: 503 }), "error"],
  ] as const;
  const setCache = t.mock.fn();
  const touchCache = t.mock.fn();
  const deps = { ...liveDeps, getCache: () => cache, setCache, touchCache };

  for (const [response, expected] of cases) {
    assert.equal(
      (
        await syncRadarPromotions({
          ...deps,
          fetch: async () => response,
        })
      ).status,
      expected
    );
  }
  assert.deepEqual(
    await syncRadarPromotions({
      ...deps,
      fetch: async () => {
        throw new Error("Network unavailable\n    at fetchFeed (/private/sync.ts:1:1)");
      },
    }),
    { status: "error", reason: "Error: Network unavailable" }
  );
  assert.equal(setCache.mock.callCount(), 0);
  assert.equal(touchCache.mock.callCount(), 0);
});

test("promotions larger than 10 MiB are rejected from headers and actual bytes", async () => {
  const maxBytes = 10 * 1024 * 1024;
  const oversizedResponses = [
    new Response(null, {
      headers: {
        "x-omniroute-feed-tier": "live",
        "content-length": String(maxBytes + 1),
      },
    }),
    new Response(new Uint8Array(maxBytes + 1), {
      headers: { "x-omniroute-feed-tier": "live", "content-length": "1" },
    }),
  ];
  for (const response of oversizedResponses) {
    assert.deepEqual(await syncRadarPromotions({ ...liveDeps, fetch: async () => response }), {
      status: "too_large",
    });
  }
});

test("opt-out during a fetch cannot repopulate the cache", async () => {
  let optIn = true;
  const result = await syncRadarPromotions({
    ...liveDeps,
    getSettings: () => ({ optIn, supporterKey: null }),
    fetch: async () => {
      optIn = false;
      return signedResponse();
    },
  });
  assert.deepEqual(result, { status: "opt_out" });
});

test("local accessors expose valid cache metadata and a current active summary", () => {
  assert.deepEqual(getRadarPromotions({ getFlag: () => false, getCache: liveDeps.setCache }), {
    promotions: [],
    meta: null,
  });
  assert.equal(getActivePromotionsSummary({ getFlag: () => true, getCache: () => null }), null);
  assert.equal(getActivePromotionsSummary({ getFlag: () => false, getCache: () => cache }), null);
  const deps = { getFlag: () => true, getCache: () => cache, now: () => now };
  assert.deepEqual(getRadarPromotions(deps), {
    promotions: JSON.parse(cache.payload).promotions,
    meta: { version, fetchedAt: cache.fetchedAt, dropped: 0 },
  });
  assert.deepEqual(getActivePromotionsSummary(deps), {
    tokens: 1_000_000,
    count: 1,
    nextExpiry: "2026-12-31T00:00:00.000Z",
    asOf: now.toISOString(),
  });

  const raw = JSON.parse(cache.payload);
  const partial = { ...raw, promotions: [raw.promotions[0], { id: "bad" }] };
  assert.deepEqual(
    getRadarPromotions({
      ...deps,
      getCache: () => ({ ...cache, payload: JSON.stringify(partial) }),
    }).meta,
    { version, fetchedAt: cache.fetchedAt, dropped: 1 }
  );
  assert.equal(
    getActivePromotionsSummary({ ...deps, getCache: () => ({ ...cache, payload: "{" }) }),
    null
  );
});

test("scheduler syncs promotions at six hours, independently of fresh other feeds", async (t) => {
  const fresh = () => ({ fetchedAt: now.toISOString() });
  const syncPromotions = t.mock.fn(async () => ({ status: "updated", version }) as const);
  const deps = {
    getFlag: () => true,
    getSettings: () => ({ optIn: true }),
    now: () => now.getTime(),
    getCache: fresh,
    getReferralsCache: fresh,
    getOffersCache: fresh,
    getIntelCache: fresh,
    syncPromotions,
  };
  const sixHours = 6 * 60 * 60 * 1000;
  assert.equal(PROMOTIONS_STALE_MS, sixHours);
  for (const [age, expectedCalls] of [
    [sixHours - 1, 0],
    [sixHours, 1],
    [sixHours + 1, 2],
  ]) {
    const result = await radarSchedulerTick({
      ...deps,
      getPromotionsCache: () => ({ fetchedAt: new Date(now.getTime() - age).toISOString() }),
    });
    assert.deepEqual(result, { action: "skipped", reason: "not_due" });
    assert.equal(syncPromotions.mock.callCount(), expectedCalls);
  }
});
