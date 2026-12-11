"use client";

import { useLocale, useTranslations } from "next-intl";
import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";

import { resolveReferralPresentation } from "@/lib/radar/promotionsCompute";
import { localizePromotionText, type RadarPromotion } from "@/lib/radar/promotionsSchema";
import Badge from "@/shared/components/Badge";
import Card from "@/shared/components/Card";
import { ReferralDisclosure } from "@/shared/components/referral/ReferralDisclosure";
import { PromotionFeedback } from "./PromotionFeedback";

const PERIOD_LABEL = {
  daily: "daily",
  monthly: "monthly",
  "one-time": "oneTime",
  other: undefined,
} as const;

function formatCredit(amountMinor: number, currency: string, locale: string): string {
  const format = new Intl.NumberFormat(locale, { style: "currency", currency });
  const fractionDigits = format.resolvedOptions().maximumFractionDigits ?? 2;
  return format.format(amountMinor / 10 ** fractionDigits);
}

function PromotionAmount({ amount }: { amount: RadarPromotion["amount"] }) {
  const locale = useLocale();
  const t = useTranslations("radarOffersPage");
  let value: string;
  switch (amount.kind) {
    case "tokens":
      value = t("tokens", { amount: formatTokenHeadline(amount.count) });
      break;
    case "requests":
      value = t("requests", { count: amount.count });
      break;
    case "credit":
      value = formatCredit(amount.amountMinor, amount.currency, locale);
      break;
    case "percent_off":
      value = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 2 }).format(
        amount.basisPoints / 10_000
      );
      break;
    case "trial_days":
      value = t("trialDays", { days: amount.days });
      break;
    case "other":
      return null;
  }

  const period = "period" in amount ? PERIOD_LABEL[amount.period] : undefined;
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="text-2xl font-semibold text-primary">{value}</span>
      {period && <span className="text-sm text-text-muted">{t(period)}</span>}
    </p>
  );
}

export function PromotionCard({ promotion }: { promotion: RadarPromotion }) {
  const t = useTranslations("radarOffersPage");
  const locale = useLocale();
  const title = localizePromotionText(promotion.title, locale);
  const { officialUrl, referral, primary } = resolveReferralPresentation(promotion.links);
  const dateFormat = new Intl.DateTimeFormat(locale, { timeZone: "UTC" });
  const checkedLabel = promotion.evidence.method === "manual" ? "checkedManually" : "checkedOn";

  return (
    <Card role="article" aria-label={title} className="flex flex-col gap-4">
      <div>
        <p className="ci-eyebrow">{promotion.provider}</p>
        <h2 className="ci-heading" data-size="lg">
          {title}
        </h2>
      </div>
      <div className="flex flex-wrap gap-2">
        <Badge variant={promotion.verified ? "success" : "warning"}>
          {t(promotion.verified ? "verified" : "notVerified")}
        </Badge>
        {promotion.scope === "tool" && <Badge>{t("toolOnly")}</Badge>}
        {[...new Set(promotion.gates)].map((gate) => (
          <Badge key={gate}>{t(`gate.${gate}`)}</Badge>
        ))}
        {!referral && <Badge>{t("noReferral")}</Badge>}
      </div>
      <PromotionAmount amount={promotion.amount} />
      <p className="text-sm text-text-muted">
        <span className="font-medium text-text-main">{t("conditionsLabel")}</span>{" "}
        {localizePromotionText(promotion.conditions, locale)}
      </p>
      <div className="space-y-1 text-xs text-text-muted">
        <p>{t(checkedLabel, { date: dateFormat.format(new Date(promotion.lastVerifiedAt)) })}</p>
        {promotion.startsAt && (
          <p>{t("startsOn", { date: dateFormat.format(new Date(promotion.startsAt)) })}</p>
        )}
        <p>
          {promotion.validUntil
            ? t("validUntil", { date: dateFormat.format(new Date(promotion.validUntil)) })
            : t("noExpiry")}
        </p>
      </div>
      {promotion.feedback && (
        <PromotionFeedback
          key={promotion.id}
          promotionId={promotion.id}
          feedback={promotion.feedback}
        />
      )}
      <div className="mt-auto">
        <ReferralDisclosure
          officialUrl={officialUrl}
          referral={referral && { url: referral.url, termsUrl: referral.termsUrl }}
          primary={primary}
        />
      </div>
    </Card>
  );
}
