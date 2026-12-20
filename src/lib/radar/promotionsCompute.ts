import type { FreeTierActivePromotions } from "@/shared/types/freeTierSummary";
import type { RadarPromotion } from "./promotionsSchema";

export function computeActivePromotions(
  promotions: readonly RadarPromotion[],
  now: Date
): FreeTierActivePromotions {
  const nowMs = now.getTime();
  const byProvider = new Map<string, { tokens: number; expiry: number }>();
  for (const { provider, scope, amount, gates, startsAt, validUntil } of promotions) {
    if (
      scope !== "api" ||
      amount.kind !== "tokens" ||
      amount.period === "other" ||
      gates.length > 0 ||
      validUntil === null ||
      (startsAt !== null && Date.parse(startsAt) > nowMs)
    )
      continue;

    const expiry = Date.parse(validUntil);
    if (expiry <= nowMs) continue;

    const tokens = amount.count * (amount.period === "daily" ? 30 : 1);
    const current = byProvider.get(provider);
    if (!current || tokens > current.tokens) {
      byProvider.set(provider, { tokens, expiry });
    }
  }

  let tokens = 0;
  let nextExpiry = Infinity;
  for (const promotion of byProvider.values()) {
    tokens += promotion.tokens;
    nextExpiry = Math.min(nextExpiry, promotion.expiry);
  }

  return {
    tokens,
    count: byProvider.size,
    nextExpiry: Number.isFinite(nextExpiry) ? new Date(nextExpiry).toISOString() : null,
    asOf: now.toISOString(),
  };
}

export function filterVisiblePromotions(
  promotions: readonly RadarPromotion[],
  now: Date
): RadarPromotion[] {
  const nowMs = now.getTime();
  return promotions.filter(
    ({ validUntil }) => validUntil === null || Date.parse(validUntil) > nowMs
  );
}

export function resolveReferralPresentation(
  { official, referral }: RadarPromotion["links"],
  now = new Date()
): {
  primary: "official" | "referral";
  officialUrl: string;
  referral: NonNullable<RadarPromotion["links"]["referral"]> | null;
} {
  const activeReferral =
    referral?.until && Date.parse(referral.until) <= now.getTime() ? null : (referral ?? null);
  return {
    primary: activeReferral?.userBenefit ? "referral" : "official",
    officialUrl: official,
    referral: activeReferral,
  };
}
