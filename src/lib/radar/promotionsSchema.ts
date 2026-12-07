import { z } from "zod";
import type { FreeGate } from "@omniroute/open-sse/config/freeModelCatalog";

export const FREE_GATE_VALUES = [
  "card",
  "deposit",
  "kyc",
  "phone",
  "telegram",
  "discord",
  "region",
  "invite",
  "waitlist",
  "new-accounts-only",
] as const satisfies readonly FreeGate[];

const FreeGateSchema: z.ZodType<
  Exclude<FreeGate, (typeof FREE_GATE_VALUES)[number]> extends never ? FreeGate | "other" : never
> = z.enum([...FREE_GATE_VALUES, "other"]).catch("other");

const LocalizedTextSchema = z.object({
  en: z.string().min(1),
  pt: z.string().min(1).optional(),
});

export type LocalizedText = z.infer<typeof LocalizedTextSchema>;

export const PromotionIdSchema = z.string().regex(/^[a-z0-9][a-z0-9._-]{0,119}$/);
const IsoDate = z.iso.datetime();
const PromotionFeedbackSchema = z.object({
  works: z.int().nonnegative(),
  ended: z.int().nonnegative(),
  since: IsoDate,
  reviewPending: z.boolean(),
});

export type PromotionFeedback = z.infer<typeof PromotionFeedbackSchema>;
export const PromotionFeedbackKindSchema = z.enum(["works", "ended"]);
export type PromotionFeedbackKind = z.infer<typeof PromotionFeedbackKindSchema>;

const HttpsUrl = z.url({ protocol: /^https$/ }).pipe(
  z.string().refine((value) => {
    const url = new URL(value);
    return !url.username && !url.password;
  }, "Promotion URLs must use credential-free HTTPS")
);

const PeriodSchema = z.enum(["one-time", "daily", "monthly", "other"]).catch("other");
const PositiveInt = z.int().positive();
const KnownAmountSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("tokens"), count: PositiveInt, period: PeriodSchema }),
  z.object({ kind: z.literal("requests"), count: PositiveInt, period: PeriodSchema }),
  z.object({
    kind: z.literal("credit"),
    amountMinor: PositiveInt,
    currency: z.string().regex(/^[A-Z]{3}$/),
    period: PeriodSchema,
  }),
  z.object({ kind: z.literal("percent_off"), basisPoints: PositiveInt.max(10_000) }),
  z.object({ kind: z.literal("trial_days"), days: PositiveInt }),
]);

const knownAmountKinds = new Set<string>(
  KnownAmountSchema.options.map(({ shape }) => shape.kind.value)
);
const AmountSchema = z.union([
  KnownAmountSchema,
  z
    .object({ kind: z.string().min(1) })
    .refine(({ kind }) => !knownAmountKinds.has(kind))
    .transform(() => ({ kind: "other" as const })),
]);

const PromotionSchema = z
  .object({
    id: PromotionIdSchema,
    provider: PromotionIdSchema,
    category: z
      .enum([
        "signup_credit",
        "recurring_credit",
        "time_limited_promo",
        "free_model_window",
        "referral_bonus",
        "partner_deal",
        "other",
      ])
      .catch("other"),
    scope: z.enum(["api", "tool", "other"]).catch("other"),
    title: LocalizedTextSchema,
    conditions: LocalizedTextSchema,
    amount: AmountSchema,
    models: z.array(z.string().min(1)),
    gates: z.array(FreeGateSchema),
    startsAt: IsoDate.nullable(),
    validUntil: IsoDate.nullable(),
    verified: z.boolean().catch(false),
    evidence: z.object({
      url: HttpsUrl,
      observedAt: IsoDate,
      quote: LocalizedTextSchema,
      method: z.enum(["page-quote", "public-json", "manual", "other"]).catch("other"),
    }),
    links: z.object({
      official: HttpsUrl,
      referral: z
        .object({
          url: HttpsUrl,
          userBenefit: LocalizedTextSchema.nullable(),
          termsUrl: HttpsUrl,
          until: IsoDate.optional().catch(undefined),
        })
        .optional(),
    }),
    feedback: PromotionFeedbackSchema.nullable().optional().catch(null),
    lastVerifiedAt: IsoDate,
    discovery: z
      .enum([
        "manual",
        "inventory",
        "openrouter-api",
        "awesome-list",
        "hn",
        "rss",
        "v2ex",
        "telegram",
        "x-api",
        "community-form",
        "official-page",
        "other",
      ])
      .catch("other"),
  })
  .refine(
    ({ category, validUntil }) =>
      validUntil !== null ||
      (category !== "time_limited_promo" && category !== "free_model_window"),
    { path: ["validUntil"], message: "Limited promotions require an end date" }
  );

export type RadarPromotion = z.infer<typeof PromotionSchema>;

const FeedEnvelopeSchema = z.object({
  schemaVersion: PositiveInt,
  version: z.string().regex(/^\d{4}\.\d{2}\.\d{2}\.\d+$/),
  generatedAt: IsoDate,
  promotions: z.array(z.unknown()),
});

export interface RadarPromotionsFeed extends Omit<
  z.infer<typeof FeedEnvelopeSchema>,
  "promotions"
> {
  promotions: RadarPromotion[];
}

export function parseRadarPromotionsFeed(
  raw: unknown
): { feed: RadarPromotionsFeed; dropped: number } | null {
  const envelope = FeedEnvelopeSchema.safeParse(raw);
  if (!envelope.success) return null;

  const promotions: RadarPromotion[] = [];
  for (const item of envelope.data.promotions) {
    const parsed = PromotionSchema.safeParse(item);
    if (parsed.success) promotions.push(parsed.data);
  }

  return {
    feed: { ...envelope.data, promotions },
    dropped: envelope.data.promotions.length - promotions.length,
  };
}

export function localizePromotionText(text: LocalizedText, locale: string): string {
  return locale.toLowerCase().startsWith("pt") && text.pt ? text.pt : text.en;
}
