import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../../src/lib/db/core.ts";
import { setRadarOptIn } from "../../../src/lib/db/radar.ts";
import {
  clearRadarPromotionsCache,
  getRadarPromotionsCache,
  setRadarPromotionsCache,
  touchRadarPromotionsCacheFetchedAt,
} from "../../../src/lib/db/radarPromotions.ts";

const entry = {
  version: "2026.12.01.1",
  payload: '{ "promotions": [] }\n',
  signature: "signed",
  fetchedAt: "2026-12-01T00:00:00.000Z",
};

test.after(resetDbInstance);
test.beforeEach(clearRadarPromotionsCache);

test("the promotions cache upserts a single row and preserves signed bytes", () => {
  assert.equal(getRadarPromotionsCache(), null);
  setRadarPromotionsCache(entry);
  assert.deepEqual(getRadarPromotionsCache(), entry);

  const updated = { ...entry, version: "2026.12.01.2", signature: "signed-again" };
  setRadarPromotionsCache(updated);
  assert.deepEqual(getRadarPromotionsCache(), updated);
});

test("touch only renews fetchedAt and clear removes the cached row", () => {
  const fetchedAt = "2026-12-01T06:00:00.000Z";
  touchRadarPromotionsCacheFetchedAt(fetchedAt);
  assert.equal(getRadarPromotionsCache(), null);

  setRadarPromotionsCache(entry);
  touchRadarPromotionsCacheFetchedAt(fetchedAt);
  assert.deepEqual(getRadarPromotionsCache(), { ...entry, fetchedAt });

  clearRadarPromotionsCache();
  assert.equal(getRadarPromotionsCache(), null);
});

test("Radar opt-out also clears the promotions cache", () => {
  setRadarOptIn(true);
  setRadarPromotionsCache(entry);
  setRadarOptIn(false);
  assert.equal(getRadarPromotionsCache(), null);
});
