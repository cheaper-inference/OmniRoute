/**
 * Auto-managed model exclusion for Antigravity accounts without a Gemini 4 Argon quota. It covers
 * Argon only: the other Gemini 4 models draw on the shared Gemini pool (#21132).
 */
export const ARGON_EXCLUSION = "*argon*";

/** Earlier releases also wrote this one, immediately before ARGON_EXCLUSION. */
const LEGACY_GEMINI_4_EXCLUSION = "gemini-4*";

/**
 * Drop the legacy gemini-4* from a stored exclusion list, recognised by its position: it sits
 * immediately before ARGON_EXCLUSION. A gemini-4* anywhere else is the operator's and stays.
 */
export function dropLegacyGemini4Exclusion(patterns: string[]): string[] {
  return patterns.filter(
    (pattern, index) =>
      pattern !== LEGACY_GEMINI_4_EXCLUSION || patterns[index + 1] !== ARGON_EXCLUSION
  );
}

/**
 * Check if the operator explicitly overrode Argon eligibility for this connection.
 * Supported keys: hasArgonOverride, overrideArgon, allowArgon.
 */
export function isArgonOverriddenEligible(psd: Record<string, unknown>): boolean {
  return psd.hasArgonOverride === true || psd.overrideArgon === true || psd.allowArgon === true;
}

/** Ineligible: flag the account and add the auto-managed Argon exclusion (keeps operator ones). */
function markArgonIneligible(
  psd: Record<string, unknown>,
  nextPsd: Record<string, unknown>
): boolean {
  let changed = false;
  if (psd.hasArgon !== false) {
    nextPsd.hasArgon = false;
    changed = true;
  }

  const stored = Array.isArray(psd.excludedModels)
    ? psd.excludedModels.filter((m): m is string => typeof m === "string")
    : [];
  const kept = dropLegacyGemini4Exclusion(stored);
  const missing = !kept.includes(ARGON_EXCLUSION);
  if (missing || kept.length !== stored.length) {
    // Prepended: right after an operator's gemini-4* it would read as the legacy pair.
    nextPsd.excludedModels = missing ? [ARGON_EXCLUSION, ...kept] : kept;
    changed = true;
  }
  return changed;
}

/** Eligible: flag the account and strip only the auto-managed Argon exclusion. */
function markArgonEligible(
  psd: Record<string, unknown>,
  nextPsd: Record<string, unknown>
): boolean {
  let changed = false;
  if (psd.hasArgon !== true) {
    nextPsd.hasArgon = true;
    changed = true;
  }

  if (!Array.isArray(psd.excludedModels)) return changed;
  const filtered = dropLegacyGemini4Exclusion(psd.excludedModels).filter(
    (m) => m !== ARGON_EXCLUSION
  );
  if (filtered.length !== psd.excludedModels.length) {
    nextPsd.excludedModels = filtered;
    changed = true;
  }
  return changed;
}

export function applyArgonEligibilityToPsd(
  psd: Record<string, unknown>,
  hasArgon: unknown
): { nextPsd: Record<string, unknown>; changed: boolean } {
  const nextPsd: Record<string, unknown> = { ...psd };
  const effective = isArgonOverriddenEligible(psd) ? true : hasArgon;
  if (typeof effective !== "boolean") return { nextPsd, changed: false };
  const changed = effective ? markArgonEligible(psd, nextPsd) : markArgonIneligible(psd, nextPsd);
  return { nextPsd, changed };
}
