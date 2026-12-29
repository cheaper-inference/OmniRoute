import { useId, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";
import { formatCuratedDate } from "@/app/(dashboard)/dashboard/usage/components/FreeBudgetCard";
import type { FreeTierActivePromotions } from "@/shared/types/freeTierSummary";

function PromotionTotal({
  base,
  extra,
  children,
}: {
  base: number;
  extra: number;
  children: ReactNode;
}) {
  const labelId = useId();
  const extraShare = Math.round((extra / (base + extra)) * 100);
  return (
    <div className="w-fit max-w-full space-y-1 rounded-md border border-primary/30 bg-primary/10 px-2 py-1 text-text-main">
      <p id={labelId}>{children}</p>
      <div
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={extraShare}
        className="h-1.5 overflow-hidden rounded-full bg-primary/20"
      >
        <div
          className="ms-auto h-full min-w-[2px] bg-primary"
          style={{ width: `${(extra / (base + extra)) * 100}%` }}
        />
      </div>
    </div>
  );
}

export function ActivePromotionsLine({
  bigTokens,
  realTokens,
  activePromotions,
  locale,
  line,
}: {
  bigTokens: number | null;
  realTokens: number;
  activePromotions: FreeTierActivePromotions | null;
  locale: string;
  line?: "big" | "real";
}) {
  const t = useTranslations("freeBudget");
  if (!activePromotions || activePromotions.tokens <= 0) return null;

  const { tokens, count, nextExpiry } = activePromotions;
  const promo = formatTokenHeadline(tokens);
  const ends = nextExpiry && formatCuratedDate(nextExpiry, locale);

  return (
    <div className="mt-2 space-y-2 text-sm">
      {line !== "real" && bigTokens !== null && (
        <PromotionTotal base={bigTokens} extra={tokens}>
          {t("live.promosOnBig", { promo, bigTotal: formatTokenHeadline(bigTokens + tokens) })}
        </PromotionTotal>
      )}
      {line !== "big" && (
        <>
          <PromotionTotal base={realTokens} extra={tokens}>
            {t("live.promosOnReal", { promo, realTotal: formatTokenHeadline(realTokens + tokens) })}
          </PromotionTotal>
          <div className="space-y-1 text-text-muted">
            <p className="font-medium">{t("live.promosTitle")}</p>
            <p>{t("live.promosExtra", { tokens: promo, count })}</p>
            {ends && <p>{t("live.promosNextExpiry", { date: ends })}</p>}
          </div>
        </>
      )}
    </div>
  );
}
