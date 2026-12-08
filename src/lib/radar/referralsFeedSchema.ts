/**
 * referralsFeedSchema.ts — Zod schema for the standalone Radar referrals feed
 * (`GET /v1/referrals/latest`).
 *
 * This is the CLIENT-SIDE mirror of the server's referrals feed schema — a
 * separate, always-current artifact from the catalog feed (`feedSchema.ts`),
 * introduced so referral links no longer inherit the catalog's up-to-30-day
 * community-tier snapshot delay. Extends the catalog's per-link schema with
 * optional disclosure fields.
 *
 * Schema version: 1
 */

import { z } from "zod";
import { RadarReferralSchema } from "./feedSchema";

const DisclosureUrlSchema = z.url({ protocol: /^https$/ }).pipe(
  z.string().refine((value) => {
    const url = new URL(value);
    return !url.username && !url.password;
  })
);
const DisclosureBenefitSchema = z.object({
  en: z.string().min(1),
  pt: z.string().min(1).optional(),
});

export const RadarReferralWithDisclosureSchema = RadarReferralSchema.extend({
  officialUrl: DisclosureUrlSchema.optional().catch(undefined),
  userBenefit: DisclosureBenefitSchema.nullish().catch(undefined),
  projectBenefit: DisclosureBenefitSchema.nullish().catch(undefined),
  termsUrl: DisclosureUrlSchema.optional().catch(undefined),
});

export type RadarReferralWithDisclosure = z.infer<typeof RadarReferralWithDisclosureSchema>;

const REFERRAL_PREFIX = "Referral link · Prefer no referral? ";
const NO_REFERRAL_PREFIX = "No referral · ";

export function referralDisclosureOf(
  requiredAction: string | null
): "referral" | "no-referral" | "legacy" {
  if (requiredAction?.startsWith(REFERRAL_PREFIX)) return "referral";
  if (requiredAction?.startsWith(NO_REFERRAL_PREFIX)) return "no-referral";
  return "legacy";
}

export function officialUrlFromReferralAction(requiredAction: string | null): string | undefined {
  if (referralDisclosureOf(requiredAction) !== "referral") return undefined;
  return DisclosureUrlSchema.safeParse(requiredAction?.slice(REFERRAL_PREFIX.length).trim()).data;
}

// ---------------------------------------------------------------------------
// Top-level feed schema
// ---------------------------------------------------------------------------

export const RadarReferralsFeedSchema = z.object({
  feed: z.literal("omniroute-radar-referrals"),
  schemaVersion: z.literal(1),
  generatedAt: z.string().datetime(),
  referrals: z.object({
    fixed: z.array(RadarReferralWithDisclosureSchema),
    campaigns: z.array(RadarReferralWithDisclosureSchema),
  }),
});

// ---------------------------------------------------------------------------
// Inferred types
// ---------------------------------------------------------------------------

export type RadarReferralsFeed = z.infer<typeof RadarReferralsFeedSchema>;
