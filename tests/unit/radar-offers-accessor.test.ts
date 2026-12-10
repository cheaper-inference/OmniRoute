import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { getRadarOffers } from "../../src/lib/radar/index.ts";

async function fixturePayload(): Promise<string> {
  return readFile(new URL("../fixtures/radar-offers-canonical.json", import.meta.url), "utf8");
}

test("offers accessor short-circuits before cache when Radar is disabled", () => {
  let reads = 0;
  const result = getRadarOffers({
    getFlag: () => false,
    getCache: () => {
      reads += 1;
      throw new Error("cache must not be read");
    },
  });

  assert.deepEqual(result, { offers: [], meta: null });
  assert.equal(reads, 0);
});

test("offers accessor fails closed for missing, malformed, or corrupt cache", () => {
  for (const cache of [
    null,
    { version: "x", tier: "live", payload: "not-json", fetchedAt: "now" },
    { version: "x", tier: "community", payload: "{}", fetchedAt: "now" },
  ]) {
    assert.deepEqual(
      getRadarOffers({
        getFlag: () => true,
        getSettings: () => ({ optIn: true }),
        getCache: () => cache,
      }),
      {
        offers: [],
        meta: null,
      }
    );
  }
});

test("offers accessor revalidates the cache and removes expired entries", async () => {
  const payload = await fixturePayload();
  const result = getRadarOffers({
    getFlag: () => true,
    getSettings: () => ({ optIn: true }),
    getCache: () => ({
      version: "2026.08.09.1",
      tier: "community",
      payload,
      fetchedAt: "2026-08-09T12:05:00.000Z",
    }),
    now: () => new Date("2100-01-01T00:00:00.000Z"),
  });

  assert.deepEqual(
    result.offers.map(({ id }) => id),
    ["example-partner-credit"]
  );
  assert.deepEqual(result.meta, {
    version: "2026.08.09.1",
    tier: "community",
    fetchedAt: "2026-08-09T12:05:00.000Z",
  });
});

test("offers accessor keeps a valid cached feed hidden without opt-in", async () => {
  const payload = await fixturePayload();
  const cache = {
    version: "2026.08.09.1",
    tier: "community",
    payload,
    fetchedAt: "2026-08-09T12:05:00.000Z",
  };
  let reads = 0;
  const hidden = getRadarOffers({
    getFlag: () => true,
    getSettings: () => ({ optIn: false }),
    getCache: () => {
      reads += 1;
      return cache;
    },
  });
  assert.deepEqual(hidden, { offers: [], meta: null });
  assert.equal(reads, 0);

  const shown = getRadarOffers({
    getFlag: () => true,
    getSettings: () => ({ optIn: true }),
    getCache: () => cache,
  });
  assert.ok(shown.offers.length > 0);
  assert.ok(shown.meta);
});
