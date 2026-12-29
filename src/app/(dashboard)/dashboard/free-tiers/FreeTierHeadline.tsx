import type { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { Stat } from "@omniroute/ui-kit/stat";
import { formatTokenHeadline } from "@omniroute/open-sse/config/freeModelCatalog";
import { formatCuratedDate } from "@/app/(dashboard)/dashboard/usage/components/FreeBudgetCard";
import { OMNIROUTE_REPO_URL } from "@/shared/constants/projectLinks";
import type { FreeTierPriceReference, FreeTierSummary } from "@/shared/types/freeTierSummary";
import { ActivePromotionsLine } from "./ActivePromotionsLine";

interface FreeTierHeadlineLabels {
  bigValue: (tokens: string) => string;
  bigNote: (real: string) => string;
  realOnly: (real: string) => string;
  howWeCount: string;
  freeHere: string;
  priceCompare: (yearly: string, lifetime: string) => string;
  priceCheckedOn: (date: string) => string;
  starInvite: string;
  growth: string;
  socialGated: (tokens: string) => string;
  methodTitle: string;
  methodReal: string;
  methodLive: (tokens: string) => string;
  methodRetiredShare: (share: string) => string;
}

export function getFreeTierHeadlineLabels(
  t: ReturnType<typeof useTranslations<"freeBudget">>
): FreeTierHeadlineLabels {
  return {
    bigValue: (tokens) => t("live.bigValue", { tokens }),
    bigNote: (real) => t("live.bigNote", { real }),
    realOnly: (real) => t("live.realOnly", { real }),
    howWeCount: t("live.howWeCount"),
    freeHere: t("live.freeHere"),
    priceCompare: (yearly, lifetime) => t("live.priceCompare", { yearly, lifetime }),
    priceCheckedOn: (date) => t("live.priceCheckedOn", { date }),
    starInvite: t("live.starInvite"),
    growth: t("live.growth"),
    socialGated: (tokens) => t("live.socialGated", { tokens }),
    methodTitle: t("live.methodTitle"),
    methodReal: t("live.methodReal"),
    methodLive: (tokens) => t("live.methodLive", { tokens }),
    methodRetiredShare: (share) => t("live.methodRetiredShare", { share }),
  };
}

const LINK_CLASS = "text-primary underline underline-offset-2";

function FreeTierStarInvite({ label }: { label: string }) {
  return (
    <p>
      <a href={OMNIROUTE_REPO_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
        {label}
      </a>
    </p>
  );
}

function PriceComparison({
  reference,
  labels,
  locale,
}: {
  reference: FreeTierPriceReference | null;
  labels: FreeTierHeadlineLabels;
  locale: string;
}) {
  if (!reference) return null;
  const number = new Intl.NumberFormat(locale);
  const date = formatCuratedDate(reference.checkedAt, locale);
  return (
    <p>
      {labels.priceCompare(
        number.format(reference.yearlyUsd),
        number.format(reference.lifetimeUsd)
      )}
      {date && <span className="ms-1 text-text-muted">{labels.priceCheckedOn(date)}</span>}
    </p>
  );
}

type HeadlineSummary = Pick<
  FreeTierSummary,
  | "realTokens"
  | "rowSum"
  | "rowSumSource"
  | "socialGatedTokens"
  | "source"
  | "priceReference"
  | "activePromotions"
>;

export function FreeTierHeadline({
  summary,
  labels,
  locale,
  unlockCard,
}: {
  summary: HeadlineSummary;
  labels: FreeTierHeadlineLabels;
  locale: string;
  unlockCard?: ReactNode;
}) {
  const {
    rowSum,
    rowSumSource,
    source,
    realTokens,
    activePromotions,
    socialGatedTokens,
    priceReference,
  } = summary;
  const bigTokens =
    rowSumSource === source.kind && rowSum.totalTokens > 0 ? rowSum.totalTokens : null;
  const real = formatTokenHeadline(realTokens);
  const promotionProps = { bigTokens, realTokens, activePromotions, locale };

  return (
    <section className="space-y-4 rounded-lg border border-border bg-surface p-4 sm:p-5">
      <div className="max-w-[72ch] space-y-2">
        <Stat
          label={null}
          format="text"
          className={
            bigTokens === null
              ? "p-0 [&_.ci-stat__label]:hidden [&_.ci-stat__value]:mt-0"
              : "p-0 [&_.ci-stat__label]:hidden [&_.ci-stat__value]:mt-0 [&_.ci-stat__value]:text-4xl sm:[&_.ci-stat__value]:text-5xl"
          }
          value={
            bigTokens === null
              ? labels.realOnly(real)
              : labels.bigValue(formatTokenHeadline(bigTokens))
          }
        />
        <ActivePromotionsLine {...promotionProps} line={bigTokens === null ? "real" : "big"} />
        {!unlockCard && <p className="font-medium">{labels.freeHere}</p>}
        <PriceComparison reference={priceReference} labels={labels} locale={locale} />
        {unlockCard ?? <FreeTierStarInvite label={labels.starInvite} />}
        <p className="text-sm text-text-muted">{labels.growth}</p>
        {socialGatedTokens > 0 && (
          <p className="text-sm text-text-muted">
            {labels.socialGated(formatTokenHeadline(socialGatedTokens))}
          </p>
        )}
      </div>

      {bigTokens !== null && (
        <div className="max-w-[72ch] text-sm text-text-muted">
          <p>
            {labels.bigNote(real)}{" "}
            <a
              href={`${OMNIROUTE_REPO_URL}/blob/main/docs/reference/FREE_TIERS.md#how-we-count`}
              target="_blank"
              rel="noopener noreferrer"
              className={LINK_CLASS}
            >
              {labels.howWeCount}
            </a>
          </p>
          <ActivePromotionsLine {...promotionProps} line="real" />
        </div>
      )}

      <CountingMethod labels={labels} rowSum={bigTokens === null ? null : rowSum} locale={locale} />
    </section>
  );
}

function CountingMethod({
  labels,
  rowSum,
  locale,
}: {
  labels: FreeTierHeadlineLabels;
  rowSum: FreeTierSummary["rowSum"] | null;
  locale: string;
}) {
  const percent = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  return (
    <details className="max-w-[72ch] border-t border-border pt-3 text-sm text-text-muted">
      <summary className="w-fit cursor-pointer font-medium text-text-main">
        {labels.methodTitle}
      </summary>
      <p className="mt-2">{labels.methodReal}</p>
      {rowSum && (
        <>
          <p className="mt-1">{labels.methodLive(formatTokenHeadline(rowSum.liveTokens))}</p>
          <p className="mt-1">{labels.methodRetiredShare(percent.format(rowSum.retiredShare))}</p>
        </>
      )}
    </details>
  );
}
