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
/** Adds the share of input to a cache read, unless either count is unknown. */
function withCacheReadPercentage({ tokens, usageEvidence }: TokenLog, sourced: string): string {
  const input = tokens?.in ?? 0;
  const cacheRead = tokens?.cacheRead ?? -1;
  const sources = [usageEvidence?.input.source, usageEvidence?.cacheRead.source];
  if (input <= 0 || cacheRead < 0 || sources.includes("unknown")) return sourced;
  const percentage = formatCachePercentage(input, cacheRead);
  if (usageEvidence?.cacheRead.source === "reported") {
    // An estimated input total makes the share an estimate too.
    const approx = usageEvidence.input.source === "reported" ? "" : "~";
    return `${sourced} (${approx}${percentage}%)`;
  }
  // A zero that nobody reported may be a placeholder, not a cache miss.
  return cacheRead > 0 ? `${sourced} · ${percentage}%` : sourced;
}
/** Counts not reported by the provider are labelled; wire placeholders never imply a cache miss. */
export default function RequestLogTokens({ log }: { log: TokenLog }) {
  const t = useTranslations("common.usageEvidence");
  const cache = useTranslations("cache");
  const detail = useTranslations("requestLogger.detail");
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
        const value = counter.short === "CR" ? withCacheReadPercentage(log, sourced) : sourced;
        return (
          <Fragment key={counter.short}>
            {index > 0 && (
              <span className="mx-1 text-border" aria-hidden="true">
                |
              </span>
            )}
            <span aria-label={`${counter.label}: ${value}`}>
              <span className="text-text-muted">{counter.short}:</span>{" "}
              <span className={counter.color} title={counter.label}>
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
