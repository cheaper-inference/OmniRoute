import assert from "node:assert/strict";
import test from "node:test";

import { FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import {
  GRANDFATHERED_AVOID_ONBOARDING_IDS,
  getEligibleFreeOnboardingProviders,
  isEligibleFreeOnboardingProvider,
  selectUnconfiguredFreeOnboardingProviders,
} from "../../src/lib/providers/freeOnboarding.ts";
import { NOAUTH_PROVIDERS } from "../../src/shared/constants/providers.ts";

test("free onboarding candidates come from the no-auth registry and exclude local/non-LLM entries", () => {
  const providers = getEligibleFreeOnboardingProviders();
  const ids = providers.map((provider) => provider.id);

  assert.deepEqual(
    ids,
    [...ids].sort((a, b) => a.localeCompare(b))
  );
  // https://hermes.ai.unturf.com/v1/models (2026-12-02): HTTP 401, public beta is closed.
  assert.ok(!ids.includes("uncloseai"), "the closed beta is no longer offered");
  assert.ok(!ids.includes("opencode"), "the removed keyless OpenCode provider is not offered");
  assert.ok(ids.includes("duckduckgo-web"));
  assert.ok(!ids.includes("felo-web"));
  assert.ok(ids.includes("cloudflare-playground"));
  assert.ok(ids.includes("aihorde"));
  assert.ok(!ids.includes("devin-cli-agentic"));
  assert.ok(!ids.includes("auggie"));
  assert.ok(!ids.includes("veoaifree-web"));
  assert.ok(providers.every((provider) => provider.caution.length > 0));
  assert.ok(providers.every((provider) => provider.website.startsWith("https://")));
});

test("already configured providers are removed without changing registry candidates", () => {
  const all = getEligibleFreeOnboardingProviders();
  const available = selectUnconfiguredFreeOnboardingProviders(all, [
    { provider: "aihorde" },
    { provider: "openai" },
  ]);

  assert.ok(!available.some((provider) => provider.id === "aihorde"));
  assert.equal(
    all.some((provider) => provider.id === "aihorde"),
    true
  );
});

test("today's one-click channels stay while they still advertise a free tier", () => {
  const ids = getEligibleFreeOnboardingProviders().map((provider) => provider.id);
  const registry = NOAUTH_PROVIDERS as Record<string, { hasFree?: boolean }>;
  // Policy removes none of today's channels; only data (a wave that ends hasFree) does.
  for (const id of ["aihorde", "cloudflare-playground", "duckduckgo-web", "uncloseai"]) {
    if (registry[id]?.hasFree === true) assert.ok(ids.includes(id), id);
  }
});

test("only the grandfathered avoid-rated channel is offered by one-click setup", () => {
  assert.deepEqual([...GRANDFATHERED_AVOID_ONBOARDING_IDS], ["duckduckgo-web"]);
  for (const provider of getEligibleFreeOnboardingProviders()) {
    if (FREE_TIER_TOS[provider.id] === "avoid") {
      assert.ok(GRANDFATHERED_AVOID_ONBOARDING_IDS.has(provider.id), provider.id);
    }
  }
});

test("a new keyless provider rated avoid does not join one-click setup on its own", () => {
  const fresh = {
    id: "example-new-keyless",
    name: "Example",
    noAuth: true,
    hasFree: true,
    serviceKinds: ["llm"],
  };
  assert.equal(isEligibleFreeOnboardingProvider(fresh, { "example-new-keyless": "avoid" }), false);
  assert.equal(isEligibleFreeOnboardingProvider(fresh, { "example-new-keyless": "caution" }), true);
  assert.equal(isEligibleFreeOnboardingProvider(fresh, {}), true);
  assert.equal(
    isEligibleFreeOnboardingProvider(
      { ...fresh, id: "duckduckgo-web" },
      { "duckduckgo-web": "avoid" }
    ),
    true
  );
});
