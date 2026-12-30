import assert from "node:assert/strict";
import test from "node:test";

import {
  getRadarCatalog,
  getRadarReferrals,
  getRadarOffers,
  getRadarIntel,
} from "../../src/lib/radar/index.ts";

for (const payload of ["{", "null", "[]", '{"version":"1"}']) {
  test(`Radar readers omit invalid cache data and metadata for ${payload}`, () => {
    const timestamp = "2026-11-20T12:00:00Z";
    let reads = 0;
    const deps = {
      getFlag: () => true,
      getSettings: () => ({ optIn: true }),
      getCache: () => {
        reads++;
        return {
          version: "1",
          tier: "community",
          generatedAt: timestamp,
          fetchedAt: timestamp,
          payload,
          signature: "",
          supporterIdentity: "",
        };
      },
    };
    assert.deepEqual(getRadarCatalog({ ...deps, baseline: [] }), { entries: [], meta: null });
    assert.deepEqual(getRadarReferrals(deps), { fixed: [], campaigns: [] });
    assert.deepEqual(getRadarOffers(deps), { offers: [], meta: null });
    assert.deepEqual(getRadarIntel(deps), { intel: null, meta: null });
    assert.equal(reads, 4);
  });
}
