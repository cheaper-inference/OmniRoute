/**
 * Code Assist (loadCodeAssist) subscription tier extraction.
 * Mirrors Antigravity-Manager src-tauri/src/modules/quota.rs fetch_project_id().
 */

import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";

/**
 * Opt-in (#18060): an ineligible account with no default allowed tier onboards
 * with legacy-tier instead of its currentTier. Off by default until a real
 * account confirms the upstream behaviour.
 */
export const CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG =
  "CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER";

type JsonRecord = Record<string, unknown>;

function isList(value: unknown): value is readonly unknown[] {
  return Array.isArray(value);
}

function isRecord(value: unknown): value is JsonRecord {
  return value !== null && typeof value === "object" && !isList(value);
}

function toRecord(value: unknown): JsonRecord {
  return isRecord(value) ? value : {};
}

function pickTierField(tier: unknown, field: "name" | "id"): string | null {
  const record = toRecord(tier);
  const value = record[field];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function isIneligible(subscription: JsonRecord): boolean {
  const ineligible = subscription.ineligibleTiers;
  return isList(ineligible) && ineligible.length > 0;
}

function findDefaultAllowedTier(subscription: JsonRecord): JsonRecord | null {
  if (!isList(subscription.allowedTiers)) return null;
  for (const tierValue of subscription.allowedTiers) {
    const tier = toRecord(tierValue);
    if (tier.isDefault) return tier;
  }
  return null;
}

/**
 * Display subscription tier from loadCodeAssist (paid → current → restricted default).
 */
export function extractCodeAssistSubscriptionTier(subscriptionInfo: unknown): string | null {
  const subscription = toRecord(subscriptionInfo);
  if (Object.keys(subscription).length === 0) return null;

  let tier =
    pickTierField(subscription.paidTier, "name") || pickTierField(subscription.paidTier, "id");

  if (!tier) {
    if (!isIneligible(subscription)) {
      tier =
        pickTierField(subscription.currentTier, "name") ||
        pickTierField(subscription.currentTier, "id");
    } else {
      const defaultTier = findDefaultAllowedTier(subscription);
      if (defaultTier) {
        const name = pickTierField(defaultTier, "name");
        const id = pickTierField(defaultTier, "id");
        if (name) tier = `${name} (Restricted)`;
        else if (id) tier = `${id} (Restricted)`;
      }
    }
  }

  return tier;
}

/**
 * Tier ID for onboardUser tier_id: paid → current (only when the account is not
 * ineligible) → default allowed tier → current → legacy-tier. With the
 * CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER flag on, an ineligible account never
 * onboards with its currentTier, even when no allowed tier is marked default.
 */
export function extractCodeAssistOnboardTierId(subscriptionInfo: unknown): string {
  const subscription = toRecord(subscriptionInfo);

  const paidId = pickTierField(subscription.paidTier, "id");
  if (paidId) return paidId;

  if (!isIneligible(subscription)) {
    const currentId = pickTierField(subscription.currentTier, "id");
    if (currentId) return currentId;
  }

  const defaultTier = findDefaultAllowedTier(subscription);
  const defaultId = defaultTier ? pickTierField(defaultTier, "id") : null;
  if (defaultId) return defaultId;

  if (!isRegisteredFeatureFlagEnabled(CODE_ASSIST_INELIGIBLE_ONBOARD_LEGACY_TIER_FLAG)) {
    const currentId = pickTierField(subscription.currentTier, "id");
    if (currentId) return currentId;
  }

  return "legacy-tier";
}
