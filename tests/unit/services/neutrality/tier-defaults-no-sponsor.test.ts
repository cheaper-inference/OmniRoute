// Keep sponsor tier overrides out of open-sse/services/tierDefaults.json and tierConfig.ts.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import {
  DEFAULT_TIER_CONFIG,
  validateTierConfig,
} from "@omniroute/open-sse/services/tierConfig.ts";
import type { TierConfig } from "@omniroute/open-sse/services/tierTypes.ts";

import { SPONSOR_PROVIDER_IDS } from "./_invariance.ts";

function assertSponsorFreeDefaults(defaults: TierConfig, source: string): void {
  const sections = {
    providerOverrides: defaults.providerOverrides.map(({ provider }) => provider),
    modelOverrides: defaults.modelOverrides.map(({ provider }) => provider),
    freeProviders: defaults.freeProviders,
  };

  for (const [section, entries] of Object.entries(sections)) {
    const sponsorHits = SPONSOR_PROVIDER_IDS.filter((id) =>
      entries.some((provider) => provider.trim().toLowerCase() === id)
    );
    assert.deepEqual(sponsorHits, [], `${source} ${section} contains sponsor IDs`);
  }
}

test("tierDefaults.json excludes sponsor IDs from tier overrides and the free-provider list", () => {
  const configUrl = new URL("../../../../open-sse/services/tierDefaults.json", import.meta.url);
  const defaults = validateTierConfig(JSON.parse(readFileSync(configUrl, "utf8")));
  assertSponsorFreeDefaults(defaults, "tierDefaults.json");
});

test("the tier resolver's runtime defaults also exclude sponsor IDs", () => {
  assertSponsorFreeDefaults(DEFAULT_TIER_CONFIG, "DEFAULT_TIER_CONFIG");
});
