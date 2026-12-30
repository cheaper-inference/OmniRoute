import assert from "node:assert/strict";
import test from "node:test";

import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { APIKEY_PROVIDERS, getProviderById } from "@/shared/constants/providers.ts";

const E6_OFF = ["freetheai", "grokified"];
const R1_DEPRECATED = [
  "yi", // https://api.lingyiwanwu.com/v1/models — checked 2026-12-07
  "chenzk", // https://chenzk.top/ — checked 2026-12-07
  "llamagate", // https://llamagate.ai/ — checked 2026-12-25
  "v0-vercel", // https://api.v0.dev/v1/chat/completions answers 404 — checked 2026-12-30
  "v0-vercel-web", // https://v0.dev/api/chat answers 404 — checked 2026-12-30
];

for (const id of E6_OFF) {
  test(`${id} has no general free API offer and has a dated note`, () => {
    const provider = getProviderById(id);
    assert.ok(provider);
    assert.equal(provider.hasFree, false);
    assert.match(provider.freeNote, /2026-12-07/);
  });
}

for (const id of R1_DEPRECATED) {
  test(`${id} is deprecated and excluded from free onboarding`, () => {
    const provider = getProviderById(id);
    assert.ok(provider);
    assert.equal(provider.deprecated, true);
    assert.notEqual(provider.hasFree, true);
    assert.match(provider.deprecationReason, /20\d\d-\d\d-\d\d/);
    assert.equal(provider.riskNoticeVariant, "deprecated");
    assert.equal(provider.subscriptionRisk, true);
    assert.ok(
      !getEligibleFreeOnboardingProviders()
        .map((candidate) => candidate.id)
        .includes(id)
    );
  });
}

test("the v0 web setup hint says that a new cookie will not work", () => {
  const { authHint = "" } = getProviderById("v0-vercel-web");
  assert.doesNotMatch(authHint, /paste/i);
  assert.match(authHint, /v0\.app/);
});

test("gitlawb-gmi is absent and gitlawb stays", () => {
  assert.equal(getProviderById("gitlawb-gmi"), undefined);
  assert.ok(!("gitlawb-gmi" in APIKEY_PROVIDERS), "gitlawb-gmi must not be in APIKEY_PROVIDERS");
  assert.ok(getProviderById("gitlawb"));
});

test("Logfare is absent after its 2026-12-17 shutdown (provider removed)", () => {
  assert.equal(getProviderById("logfare"), undefined);
  assert.ok(!("logfare" in APIKEY_PROVIDERS), "logfare must not be in APIKEY_PROVIDERS");
});

for (const id of ["llmgateway", "runcrate"]) {
  test(`${id} still has a free offer`, () => {
    assert.equal(getProviderById(id)?.hasFree, true);
  });
}
