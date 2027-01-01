import test from "node:test";
import assert from "node:assert/strict";
import {
  CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG,
  extractCodeAssistOnboardTierId,
  extractCodeAssistSubscriptionTier,
} from "../../open-sse/services/codeAssistSubscription.ts";

test("extractCodeAssistSubscriptionTier prefers paidTier over currentTier", () => {
  assert.equal(
    extractCodeAssistSubscriptionTier({
      paidTier: { id: "tier_google_one_ai_pro", name: "Google One AI Premium" },
      currentTier: { id: "free-tier", name: "Free" },
    }),
    "Google One AI Premium"
  );
});

test("extractCodeAssistSubscriptionTier uses currentTier when not ineligible", () => {
  assert.equal(
    extractCodeAssistSubscriptionTier({
      currentTier: { id: "tier_pro", name: "Pro" },
      allowedTiers: [{ id: "free-tier", isDefault: true }],
    }),
    "Pro"
  );
});

test("extractCodeAssistSubscriptionTier uses restricted default when ineligible", () => {
  assert.equal(
    extractCodeAssistSubscriptionTier({
      ineligibleTiers: [{ reasonCode: "POLICY" }],
      currentTier: { id: "tier_ultra", name: "Ultra" },
      allowedTiers: [{ id: "tier_pro", name: "Pro", isDefault: true }],
    }),
    "Pro (Restricted)"
  );
});

test("extractCodeAssistOnboardTierId prefers paidTier id for onboarding", () => {
  assert.equal(
    extractCodeAssistOnboardTierId({
      paidTier: { id: "tier_google_one_ai_pro" },
      currentTier: { id: "free-tier" },
    }),
    "tier_google_one_ai_pro"
  );
});

test("extractCodeAssistOnboardTierId skips currentTier when ineligible", () => {
  assert.equal(
    extractCodeAssistOnboardTierId({
      ineligibleTiers: [{}],
      currentTier: { id: "tier_ultra" },
      allowedTiers: [{ id: "tier_pro", isDefault: true }],
    }),
    "tier_pro"
  );
});

test("extractCodeAssistOnboardTierId falls back to legacy-tier", () => {
  assert.equal(extractCodeAssistOnboardTierId({}), "legacy-tier");
});

const INELIGIBLE_NO_DEFAULT = {
  currentTier: { id: "x" },
  ineligibleTiers: ["y"],
  allowedTiers: [{ id: "z" }],
};

function withLegacyTierFlag(value: string | undefined, fn: () => void): void {
  const previous = process.env[CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG];
  if (value === undefined) delete process.env[CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG];
  else process.env[CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG] = value;
  try {
    fn();
  } finally {
    if (previous === undefined) delete process.env[CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG];
    else process.env[CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG] = previous;
  }
}

test("extractCodeAssistOnboardTierId keeps currentTier for ineligible accounts without an allowed default when the flag is off", () => {
  withLegacyTierFlag(undefined, () => {
    assert.equal(extractCodeAssistOnboardTierId(INELIGIBLE_NO_DEFAULT), "x");
  });
});

test("extractCodeAssistOnboardTierId returns legacy-tier when ineligible without an allowed default (flag on)", () => {
  withLegacyTierFlag("true", () => {
    assert.equal(extractCodeAssistOnboardTierId(INELIGIBLE_NO_DEFAULT), "legacy-tier");
    assert.equal(
      extractCodeAssistOnboardTierId({ ...INELIGIBLE_NO_DEFAULT, allowedTiers: [] }),
      "legacy-tier"
    );
  });
});

test("extractCodeAssistOnboardTierId flag does not change paid, eligible or default-tier accounts", () => {
  withLegacyTierFlag("true", () => {
    assert.equal(
      extractCodeAssistOnboardTierId({ ...INELIGIBLE_NO_DEFAULT, paidTier: { id: "paid" } }),
      "paid"
    );
    assert.equal(extractCodeAssistOnboardTierId({ currentTier: { id: "x" } }), "x");
    assert.equal(
      extractCodeAssistOnboardTierId({
        ...INELIGIBLE_NO_DEFAULT,
        allowedTiers: [{ id: "free-tier", isDefault: true }],
      }),
      "free-tier"
    );
  });
});

test("mixed allowed tiers preserve the first default record for display and onboarding", () => {
  const subscription = {
    ineligibleTiers: [{}],
    allowedTiers: [
      null,
      42,
      "other",
      Object.assign([], { isDefault: true, id: "array" }),
      { id: "regular" },
      { isDefault: true, id: " first ", name: "  " },
      { isDefault: true, id: "second" },
    ],
  };
  assert.equal(extractCodeAssistSubscriptionTier(subscription), "first (Restricted)");
  assert.equal(extractCodeAssistOnboardTierId(subscription), "first");
});

test("non-array allowed tiers cannot supply a restricted display tier", () => {
  assert.equal(
    extractCodeAssistSubscriptionTier({
      ineligibleTiers: [{}],
      allowedTiers: { isDefault: true, id: "single" },
    }),
    null
  );
});
