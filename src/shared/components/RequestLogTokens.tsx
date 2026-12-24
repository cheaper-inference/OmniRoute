"use client";
import { Fragment } from "react";
import { useTranslations } from "next-intl";
import type { UsageEvidence } from "@/lib/usage/usageEvidence";
import { formatCachePercentage } from "@/shared/utils/formatting";
import { formatUsageCounter } from "@/shared/utils/usageDisplay";
type TokenLog = {
  tokens?: {
    in?: number;
    out?: number;
    cacheRead?: number | null;
    cacheWrite?: number | null;
    cacheCreation?: number | null;
    compressed?: number;
  };
  usageEvidence?: UsageEvidence | null;
};
/** Cache reads as a share of input, or null when either count is missing or unknown. */
function cacheReadPercentage({ tokens, usageEvidence }: TokenLog): number | null {
  if (!(Number(tokens?.in) > 0 && Number(tokens?.cacheRead) > 0)) return null;
  if (usageEvidence?.input.source === "unknown" || usageEvidence?.cacheRead.source === "unknown")
    return null;
  return formatCachePercentage(tokens?.in, tokens?.cacheRead);
}
/** One evidence label per counter; wire placeholders never imply a cache miss. */
export default function RequestLogTokens({ log }: { log: TokenLog }) {
  const t = useTranslations("common.usageEvidence");
  const cache = useTranslations("cache");
  const detail = useTranslations("requestLogger.detail");
  const percentage = cacheReadPercentage(log);
  const measured =
    log.usageEvidence?.input.source === "reported" &&
    log.usageEvidence.cacheRead.source === "reported";
  const counters = [
    {
      short: "TI",
      label: detail("input"),
      value: log.tokens?.in,
      evidence: log.usageEvidence?.input,
      color: "text-primary",
    },
    {
      short: "TO",
      label: detail("output"),
      value: log.tokens?.out,
      evidence: log.usageEvidence?.output,
      color: "text-success",
    },
    {
      short: "CR",
      label: cache("cachedTokensCol"),
      value: log.tokens?.cacheRead,
      evidence: log.usageEvidence?.cacheRead,
      color: "text-info",
    },
    {
      short: "CW",
      label: cache("cacheCreation"),
      value: log.tokens?.cacheWrite ?? log.tokens?.cacheCreation,
      evidence: log.usageEvidence?.cacheCreation,
      color: "text-warning",
    },
  ];
  return (
    <>
      {counters.map((counter, index) => {
        const sourced = formatUsageCounter(counter.value, counter.evidence, t);
        let value = sourced;
        let title = counter.label;
        if (counter.short === "CR" && percentage !== null) {
          // Two reported counts need no label in the cell; the tooltip keeps the source.
          value = measured
            ? `${counter.value?.toLocaleString()} (${percentage}%)`
            : `${sourced} · ${percentage}%`;
          title = `${counter.label}: ${sourced}`;
        }
        return (
          <Fragment key={counter.short}>
            {index > 0 && (
              <span className="mx-1 text-border" aria-hidden="true">
                |
              </span>
            )}
            <span aria-label={`${counter.label}: ${value}`}>
              <span className="text-text-muted">{counter.short}:</span>{" "}
              <span className={counter.color} title={title}>
                {value}
              </span>
            </span>
          </Fragment>
        );
      })}
      {log.tokens?.compressed != null && log.tokens.compressed > 0 && (
        <>
          <span className="mx-1 text-border" aria-hidden="true">
            |
          </span>
          <span
            className="font-semibold text-chart-3-ink"
            title={t("compressedTokens", { count: log.tokens.compressed.toLocaleString() })}
          >
            ↓{log.tokens.compressed.toLocaleString()}
          </span>
        </>
      )}
    </>
  );
}
