"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { ComboTrace } from "@omniroute/open-sse/services/combo/decisionTrace.ts";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { formatDuration } from "@/shared/utils/formatting";

type Attempt = NonNullable<ComboTrace["orchestrationAttempts"]>[number];

type AttemptFormats = {
  date: Intl.DateTimeFormat;
  number: Intl.NumberFormat;
  usd: Intl.NumberFormat;
};

function useOrchestrationTrace(invocationId: string) {
  const [trace, setTrace] = useState<ComboTrace>();
  useEffect(() => {
    const abort = new AbortController();
    async function loadTrace() {
      try {
        const response = await fetch(`/api/usage/combo-trace/${encodeURIComponent(invocationId)}`, {
          cache: "no-store",
          signal: abort.signal,
        });
        if (!response.ok) return;
        const result: ComboTrace = await response.json();
        if (result.invocationId === invocationId && !abort.signal.aborted) setTrace(result);
      } catch {
        // Traces are short-lived. The surrounding request detail remains available.
      }
    }
    void loadTrace();
    return () => abort.abort();
  }, [invocationId]);
  return trace?.invocationId === invocationId ? trace : undefined;
}

function reportedTokenCounts(usage: Attempt["reportedUsage"]) {
  const counts = {
    input: usage?.input_tokens ?? usage?.prompt_tokens,
    output: usage?.output_tokens ?? usage?.completion_tokens,
    total: usage?.total_tokens,
    cacheRead: usage?.cache_read_input_tokens,
    cacheWrite: usage?.cache_creation_input_tokens,
    reasoning: usage?.reasoning_tokens,
  };
  return Object.entries(counts).filter(
    (entry): entry is [keyof typeof counts, number] => typeof entry[1] === "number"
  );
}

function AttemptData({ attempt, formats }: { attempt: Attempt; formats: AttemptFormats }) {
  const t = useTranslations("requestLogger.detail.orchestrationAttempts");
  const detail = useTranslations("requestLogger.detail");
  const { date, number, usd } = formats;
  const unknown = t("unknown");
  const reported = reportedTokenCounts(attempt.reportedUsage)
    .map(([key, count]) => `${t(`tokens.${key}`)} ${number.format(count)}`)
    .join(" · ");
  const fields: [string, ReactNode][] = [
    [t("attemptId"), attempt.id],
    [t("requestedTarget"), attempt.target],
    [t("resolvedTarget"), `${attempt.provider}/${attempt.model}`],
    [t("connectionRef"), attempt.connectionRef ?? unknown],
    [t("requestedEffort"), attempt.requestedEffort ?? unknown],
    [t("effectiveEffort"), attempt.effectiveEffort ?? unknown],
    [detail("startedAt"), date.format(attempt.startedAt)],
    [detail("endedAt"), attempt.endedAt === null ? unknown : date.format(attempt.endedAt)],
    [t("status"), attempt.status === null ? unknown : number.format(attempt.status)],
    [t("usage"), reported || unknown],
    [
      t("estimatedCost"),
      attempt.estimatedCostUsd === null ? unknown : usd.format(attempt.estimatedCostUsd),
    ],
    [
      t("recordedCost"),
      attempt.costUsd === null ? (
        unknown
      ) : (
        <>
          {usd.format(attempt.costUsd)}
          {attempt.pricingSource && ` (${t(`pricingSource.${attempt.pricingSource}`)})`}
        </>
      ),
    ],
  ];
  if (attempt.fallbackReason) fields.push([t("fallbackReason"), attempt.fallbackReason]);
  return (
    <dl className="mt-2 grid gap-2 sm:grid-cols-2">
      {fields.map(([label, value]) => (
        <div key={label} className="min-w-0">
          <dt className="text-text-muted">{label}</dt>
          <dd className="break-words">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function AttemptDetails({ attempt, formats }: { attempt: Attempt; formats: AttemptFormats }) {
  const t = useTranslations("requestLogger.detail.orchestrationAttempts");
  return (
    <details className="rounded-lg border border-border px-3 py-2 text-xs">
      <summary className="cursor-pointer break-words font-medium">
        {t(`role.${attempt.role}`)} · {t(`phase.${attempt.phase}`)} · {attempt.model} ·{" "}
        {t(`outcome.${attempt.outcome ?? "pending"}`)}
        {attempt.endedAt !== null && ` · ${formatDuration(attempt.endedAt - attempt.startedAt)}`}
      </summary>
      <AttemptData attempt={attempt} formats={formats} />
    </details>
  );
}

export default function RequestLoggerOrchestration({ invocationId }: { invocationId: string }) {
  const t = useTranslations("requestLogger.detail.orchestrationAttempts");
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const trace = useOrchestrationTrace(invocationId);
  if (!trace?.orchestrationAttempts?.length) return null;

  const formats: AttemptFormats = {
    date: new Intl.DateTimeFormat(locale, { dateStyle: "short", timeStyle: "medium", timeZone }),
    number: new Intl.NumberFormat(locale),
    usd: new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 8,
    }),
  };

  return (
    <section className="space-y-2 rounded-xl border border-border bg-bg-subtle p-4">
      <h3 className="ci-heading" data-size="xs">
        {t("title")}
      </h3>
      {trace.truncated && <p className="text-xs text-text-muted">{t("truncated")}</p>}
      {trace.orchestrationAttempts.map((attempt) => (
        <AttemptDetails key={attempt.id} attempt={attempt} formats={formats} />
      ))}
    </section>
  );
}
