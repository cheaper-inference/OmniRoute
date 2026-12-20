// Guard category-based breaker thresholds in constants.ts, providerRegistry.ts and accountFallback.ts.
import assert from "node:assert/strict";
import test from "node:test";

import { PROVIDER_PROFILES } from "@omniroute/open-sse/config/constants.ts";
import {
  getProviderCategory,
  getRegistryEntry,
} from "@omniroute/open-sse/config/providerRegistry.ts";
import { getProviderProfile } from "@omniroute/open-sse/services/accountFallback.ts";

import { SPONSOR_PROVIDER_IDS, SPONSOR_RESILIENCE_PEERS } from "./_invariance.ts";

test("Cheaper Inference and its alias use the API-key circuit breaker thresholds", () => {
  for (const id of ["cheaperinference", "cinf"]) {
    assert.equal(getRegistryEntry(id)?.authType, "apikey", id);
    assert.equal(getProviderCategory(id), "apikey", id);
    const profile = getProviderProfile(id);
    const category = PROVIDER_PROFILES.apikey;
    assert.equal(profile.failureThreshold, category.circuitBreakerThreshold, id);
    assert.equal(profile.resetTimeoutMs, category.circuitBreakerReset, id);
    assert.equal(profile.degradationThreshold, category.degradationThreshold, id);
    assert.equal(profile.providerFailureThreshold, category.providerFailureThreshold, id);
    assert.equal(profile.providerFailureWindowMs, category.providerFailureWindowMs, id);
    assert.equal(profile.providerCooldownMs, category.providerCooldownMs, id);
    assert.equal(profile.maxBackoffMultiplier, category.maxBackoffMultiplier, id);
    assert.equal(profile.backoffEscalationCount, category.backoffEscalationCount, id);
  }
});

test("sponsor IDs have no dedicated resilience profile or provider-specific defaults", () => {
  const profileKeys = Object.keys(PROVIDER_PROFILES).map((key) => key.toLowerCase());
  for (const id of SPONSOR_PROVIDER_IDS) {
    const peer = SPONSOR_RESILIENCE_PEERS[id];
    assert.ok(!profileKeys.includes(id), `${id} has a dedicated PROVIDER_PROFILES entry`);
    assert.equal(getProviderCategory(id), getProviderCategory(peer), `${id} and ${peer} category`);
    assert.deepEqual(getProviderProfile(id), getProviderProfile(peer), `${id} and ${peer} profile`);
  }
});
