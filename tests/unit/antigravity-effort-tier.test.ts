import test from "node:test";
import assert from "node:assert/strict";

const { selectAntigravityEffortTier, isAntigravityEffortTierSelectionEnabled } =
  await import("../../open-sse/config/antigravityModelAliases.ts");

// selectAntigravityEffortTier takes an ALREADY-RESOLVED upstream id (what
// cleanModelName returns: MITM alias or static alias). It must
// never resolve it again: a second static-alias pass would rewrite an id that is
// also an alias key, such as gemini-4-hydrogen, to its default tier, even with
// the flag unset. Opt-in, the client's reasoning_effort picks the
// -high/-medium/-low sibling — but only when the shared catalog actually lists
// that sibling, so unknown tiers never produce an unroutable id.

const ENV = "ANTIGRAVITY_EFFORT_TIER_SELECTION";

test.after(() => {
  delete process.env[ENV];
});

test("flag off (default): the resolved id is returned unchanged, whatever the effort", () => {
  delete process.env[ENV];
  assert.equal(isAntigravityEffortTierSelectionEnabled(), false);
  assert.equal(
    selectAntigravityEffortTier("gemini-4-carbon-medium", "high"),
    "gemini-4-carbon-medium"
  );
  assert.equal(
    selectAntigravityEffortTier("gemini-4-hydrogen-high", "low"),
    "gemini-4-hydrogen-high"
  );
  // An id that is also an alias key is not resolved again: it must survive untouched.
  assert.equal(selectAntigravityEffortTier("gemini-4-hydrogen", "low"), "gemini-4-hydrogen");
  assert.equal(
    selectAntigravityEffortTier("gemini-4-neon-medium", undefined),
    "gemini-4-neon-medium"
  );
});

test("flag on: reasoning_effort picks the tier sibling when the catalog has it", () => {
  process.env[ENV] = "true";
  assert.equal(isAntigravityEffortTierSelectionEnabled(), true);
  assert.equal(
    selectAntigravityEffortTier("gemini-4-carbon-medium", "high"),
    "gemini-4-carbon-high"
  );
  assert.equal(
    selectAntigravityEffortTier("gemini-4-hydrogen-high", "low"),
    "gemini-4-hydrogen-low"
  );
  assert.equal(selectAntigravityEffortTier("gemini-4-carbon-high", "low"), "gemini-4-carbon-low");
});

test("flag on: missing sibling, non-tier model or odd effort keeps the resolved id", () => {
  process.env[ENV] = "1";
  // A live-only tier id whose sibling the shared catalog does not list is kept.
  assert.equal(
    selectAntigravityEffortTier("gemini-new-live-medium", "high"),
    "gemini-new-live-medium"
  );
  // An id without a tier suffix is not a tier family.
  assert.equal(selectAntigravityEffortTier("gemini-3-pro-image", "high"), "gemini-3-pro-image");
  // An id that is also an alias key is kept, not re-resolved to its default tier.
  assert.equal(selectAntigravityEffortTier("gemini-4-hydrogen", "low"), "gemini-4-hydrogen");
  // Efforts outside high/medium/low and missing effort change nothing.
  assert.equal(
    selectAntigravityEffortTier("gemini-4-carbon-medium", "minimal"),
    "gemini-4-carbon-medium"
  );
  assert.equal(
    selectAntigravityEffortTier("gemini-4-carbon-medium", undefined),
    "gemini-4-carbon-medium"
  );
  assert.equal(selectAntigravityEffortTier("", "high"), "");
});
