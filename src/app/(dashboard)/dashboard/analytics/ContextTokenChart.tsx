"use client";

import { useEffect, useState } from "react";
import { useFormatter, useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";

import Card from "@/shared/components/Card";
import SegmentedControl from "@/shared/components/SegmentedControl";
import {
  CONTEXT_TOKEN_CATEGORIES,
  CONTEXT_TOKEN_WINDOWS,
  type ContextTokenBreakdown,
  type ContextTokenWindow,
} from "@/shared/constants/contextTokenBreakdown";

const CHART_ROWS = ["input", ...CONTEXT_TOKEN_CATEGORIES, "output"] as const;
const MODES = ["totals", "averages"] as const;
type Mode = (typeof MODES)[number];

type ChartResult = {
  window: ContextTokenWindow;
  data: ContextTokenBreakdown | null;
};

function ContextTokenBars({ data, mode }: { data: ContextTokenBreakdown; mode: Mode }) {
  const t = useTranslations("analytics.contextTokenBreakdown");
  const format = useFormatter();
  if (data.requests === 0) return <p className="text-sm text-text-muted">{t("empty")}</p>;

  const values = data[mode];
  const max = Math.max(1, ...Object.values(values));
  return (
    <>
      <p className="text-sm text-text-muted">{t("sample", { count: data.requests })}</p>
      <ul className="mt-4 grid gap-3">
        {CHART_ROWS.map((category) => {
          const label = t(category);
          const tokens = format.number(values[category], { maximumFractionDigits: 1 });
          return (
            <li key={category} className="grid gap-1">
              <div className="flex justify-between gap-3 text-sm">
                <span className="text-text-main">{label}</span>
                <span className="text-text-muted tabular-nums">{tokens}</span>
              </div>
              <Progress
                aria-label={label}
                aria-valuetext={tokens}
                semantics="meter"
                value={values[category]}
                max={max}
                animate={false}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
}

export default function ContextTokenChart() {
  const t = useTranslations("analytics.contextTokenBreakdown");
  const [window, setWindow] = useState<ContextTokenWindow>("day");
  const [mode, setMode] = useState<Mode>("totals");
  const [result, setResult] = useState<ChartResult>();
  const selected = result?.window === window ? result : undefined;

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/analytics/compression?tokenWindow=${window}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Context token breakdown request failed");
        const { tokenBreakdown } = (await response.json()) as {
          tokenBreakdown: ContextTokenBreakdown;
        };
        if (!controller.signal.aborted) setResult({ window, data: tokenBreakdown });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ window, data: null });
      });
    return () => controller.abort();
  }, [window]);

  let content = (
    <p role="status" className="text-sm text-text-muted">
      {t("loading")}
    </p>
  );
  if (selected) {
    content = selected.data ? (
      <ContextTokenBars data={selected.data} mode={mode} />
    ) : (
      <p role="status" className="text-sm text-text-muted">
        {t("error")}
      </p>
    );
  }

  return (
    <section aria-label={t("contextTokenBreakdownTitle")} aria-busy={!selected}>
      <Card className="p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-text-main">{t("contextTokenBreakdownTitle")}</h3>
          <div className="flex flex-wrap gap-2">
            <SegmentedControl
              semantics="radio"
              size="sm"
              aria-label={t("period")}
              value={window}
              onChange={(value) => setWindow(value as ContextTokenWindow)}
              options={CONTEXT_TOKEN_WINDOWS.map((value) => ({ value, label: t(value) }))}
            />
            <SegmentedControl
              semantics="radio"
              size="sm"
              aria-label={t("aggregation")}
              value={mode}
              onChange={(value) => setMode(value as Mode)}
              options={MODES.map((value) => ({ value, label: t(value) }))}
            />
          </div>
        </div>
        {content}
      </Card>
    </section>
  );
}
