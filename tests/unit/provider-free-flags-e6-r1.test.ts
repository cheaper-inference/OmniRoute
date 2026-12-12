import assert from "node:assert/strict";
import test from "node:test";

import { getEligibleFreeOnboardingProviders } from "@/lib/providers/freeOnboarding.ts";
import { getProviderById } from "@/shared/constants/providers.ts";

const E6_OFF = ["freetheai", "grokified"];
const R1_DEPRECATED = [
  "lambda-ai", // https://deeptalk.lambda.ai/ — checked 2026-12-07
  "playht", // https://play.ht/ — checked 2026-12-07
  "crof", // https://crof.ai/ — checked 2026-12-07
  "yi", // https://api.lingyiwanwu.com/v1/models — checked 2026-12-07
  "chenzk", // https://chenzk.top/ — checked 2026-12-07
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

test("gitlawb-gmi is deprecated in favor of gitlawb", () => {
  const provider = getProviderById("gitlawb-gmi");
  assert.ok(provider);
  assert.equal(provider.deprecated, true);
  assert.match(provider.deprecationReason, /gitlawb/);
});

test("Logfare's free note discloses logging and links to consent and policies", () => {
  const provider = getProviderById("logfare");
  assert.ok(provider);
  for (const text of [
    "Requests are logged",
    "https://logfare.ai/consent",
    "https://logfare.ai/tos",
    "https://logfare.ai/privacy",
  ]) {
    assert.ok(provider.freeNote.includes(text), `Missing from Logfare's free note: ${text}`);
  }
});

for (const id of ["llmgateway", "runcrate"]) {
  test(`${id} still has a free offer`, () => {
    assert.equal(getProviderById(id)?.hasFree, true);
  });
}
