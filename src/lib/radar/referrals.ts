/**
 * referrals.ts — pure helpers for the Radar "referral links / free credits"
 * feature (D28).
 *
 * DELIBERATELY DB-FREE: this file must be safe to import from a `"use
 * client"` component (e.g. the providers dashboard) without pulling in
 * `@/lib/db/*` (better-sqlite3 is Node-only and cannot be bundled into the
 * browser). The DB-touching accessors (`getRadarReferrals`,
 * `getDefaultReferralFor`) live in `./index.ts` and delegate the actual
 * "which referral is the default for this provider" decision back to
 * `findDefaultReferral` here, so the logic is defined exactly once and both
 * the server accessor and the client UI use the same rule.
 */

import type { RadarReferral } from "./feedSchema";
import {
  officialUrlFromReferralAction,
  type RadarReferralWithDisclosure,
} from "./referralsFeedSchema";

/**
 * Find the fixed, isDefault:true referral link for a provider.
 *
 * Campaigns have their own section on the Radar "Free credits" tab.
 */
export function findDefaultReferral<T extends RadarReferral>(
  fixed: T[],
  provider: string
): T | null {
  return fixed.find((r) => r.provider === provider && r.isDefault === true) ?? null;
}

export function filterLiveCampaigns(
  campaigns: RadarReferralWithDisclosure[],
  now: Date
): RadarReferralWithDisclosure[] {
  const nowMs = now.getTime();
  return campaigns.filter(
    ({ validUntil }) => validUntil === null || nowMs < Date.parse(validUntil)
  );
}

interface RadarReferralIdentity {
  requiredAction?: string | null;
  officialUrl?: string;
}

/**
 * Fill a Radar referral's `officialUrl` from its `requiredAction` when the feed
 * omits it.
 *
 * `officialUrl` is `.optional().catch(undefined)` in the feed schema, while the
 * canonical carrier of the no-referral link is the `requiredAction` string
 * ("Referral link · Prefer no referral? <url>"). The Radar offers page already
 * derives it that way; the provider header did not, so whenever the feed omitted
 * `officialUrl` the header could not recognise a disclosed referral and silently
 * rendered the catalog link with no referral at all.
 */
export function withRadarOfficialUrl<T extends RadarReferralIdentity>(
  referral: T
): T & { officialUrl: string | undefined } {
  return {
    ...referral,
    officialUrl: referral.officialUrl ?? officialUrlFromReferralAction(referral.requiredAction),
  };
}
