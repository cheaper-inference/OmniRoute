"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";
import Card from "@/shared/components/Card";
import Badge from "@/shared/components/Badge";
import { Skeleton } from "@/shared/components/Loading";
import TimeRangeSelector from "@/shared/components/analytics/TimeRangeSelector";
import type { UtilizationTimeRange } from "@/shared/types/utilization";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@omniroute/ui-kit/table";

type CacheHealthVerdict = "healthy" | "degraded" | "thrash" | "no-data";

type CacheHealthModel = {
  model: string;
  calls: number;
  cacheReadTotal: number;
  cacheWriteTotal: number;
  cacheReadUnreportedCalls?: number;
  cacheWriteUnreportedCalls?: number;
  unclassifiedCalls?: number;
  writeReadRatio: number | null;
  heavyWriteCalls: number;
};

type CacheHealthResponse = {
  totalCalls: number;
  cacheReadTotal: number;
  cacheWriteTotal: number;
  cacheReadUnreportedCalls?: number;
  unclassifiedCalls?: number;
  writeReadRatio: number | null;
  warmCalls: number;
  cacheWrite5mTotal?: number;
  cacheWrite1hTotal?: number;
  cacheWriteUnknownTotal?: number;
  cacheWriteUnreportedCalls?: number;
  cacheWriteInvalidCalls?: number;
  cacheWriteUnpricedTotal?: number;
  cacheWriteKnownTierCostUsd?: number | null;
  coldCalls: number;
  rewriteCalls: number;
  uncachedCalls: number;
  writeP50: number;
  writeP90: number;
  writeP99: number;
  writeMax: number;
  heavyWriteCalls: number;
  heavyWriteCallShare: number;
  heavyWriteTokenShare: number;
  heavyWriteThreshold: number;
  verdict: CacheHealthVerdict;
  byModel: CacheHealthModel[];
  timeRange: UtilizationTimeRange;
  since: string;
  truncated: boolean;
};

type Translator = ((key: string, values?: Record<string, unknown>) => string) & {
  has?: (key: string) => boolean;
};

function text(t: Translator, key: string, fallback: string, values?: Record<string, unknown>) {
  return typeof t.has === "function" && t.has(key) ? t(key, values) : fallback;
}

const compact = (n: number) => n.toLocaleString(undefined, { maximumFractionDigits: 0 });
const pct = (n: number) => `${(n * 100).toFixed(1)}%`;
const cacheTotal = (total: number, calls: number, unreported = 0) =>
  calls > 0 && unreported >= calls ? "—" : compact(total);

function reportedRatio(ratio: number | null, unclassifiedCalls = 0): number | null {
  return unclassifiedCalls > 0 ? null : (ratio ?? null);
}

function ModelWriteReadRatio({ model }: { model: CacheHealthModel }) {
  const ratio = reportedRatio(model.writeReadRatio, model.unclassifiedCalls);
  const tone =
    ratio === null
      ? "text-text-muted"
      : ratio > 1
        ? "text-error"
        : ratio > 0.2
          ? "text-warning"
          : "text-text-main";
  return (
    <TableCell numeric className={tone}>
      {ratio?.toFixed(2) ?? "—"}
    </TableCell>
  );
}

function verdictVariant(v: CacheHealthVerdict) {
  if (v === "thrash") return "error" as const;
  if (v === "degraded") return "warning" as const;
  if (v === "healthy") return "success" as const;
  return "default" as const;
}

function Metric({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="ci-eyebrow">{label}</span>
      <span className="text-2xl font-semibold text-text-main">{value}</span>
      {hint ? <span className="text-xs text-text-muted">{hint}</span> : null}
    </div>
  );
}

function CacheWriteTiers({ data, t }: { data: CacheHealthResponse; t: Translator }) {
  return (
    <Card>
      <h3 className="ci-heading mb-3" data-size="sm">
        {text(t, "cacheHealthWriteTiers", "Reported cache-write tiers")}
      </h3>
      <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
        <Metric
          label={text(t, "cacheHealthWrite5m", "5m cache-write tokens")}
          value={data.cacheWrite5mTotal == null ? "—" : compact(data.cacheWrite5mTotal)}
        />
        <Metric
          label={text(t, "cacheHealthWrite1h", "1h cache-write tokens")}
          value={data.cacheWrite1hTotal == null ? "—" : compact(data.cacheWrite1hTotal)}
        />
        <Metric
          label={text(t, "cacheHealthWriteUnknown", "Unknown-tier tokens")}
          value={data.cacheWriteUnknownTotal == null ? "—" : compact(data.cacheWriteUnknownTotal)}
        />
        <Metric
          label={text(t, "cacheHealthWriteEstimate", "API-equivalent write estimate (known tiers)")}
          value={
            data.cacheWriteKnownTierCostUsd == null
              ? text(t, "cacheHealthPriceUnknown", "Not available")
              : `$${data.cacheWriteKnownTierCostUsd.toFixed(6)}`
          }
        />
      </div>
      <p className="mt-3 text-xs text-text-muted">
        {text(
          t,
          "cacheHealthWriteEstimateHint",
          "Price estimate for reported, priced tiers only; not cash spend or subscription quota. Unknown tiers are never inferred from request TTL. Prices are captured when the call is logged."
        )}
      </p>
      <p className="mt-2 text-xs text-text-muted">
        {text(t, "cacheHealthWriteUnpriced", "Unpriced write tokens")}:{" "}
        {data.cacheWriteUnpricedTotal == null ? "—" : compact(data.cacheWriteUnpricedTotal)}
        {" · "}
        {text(t, "cacheHealthWriteUnreported", "Calls without a write total")}:{" "}
        {data.cacheWriteUnreportedCalls == null ? "—" : compact(data.cacheWriteUnreportedCalls)}
        {" · "}
        {text(t, "cacheHealthWriteInvalid", "Invalid or conflicting tier calls")}:{" "}
        {data.cacheWriteInvalidCalls == null ? "—" : compact(data.cacheWriteInvalidCalls)}
      </p>
    </Card>
  );
}

function CacheWriteConcentration({ data, t }: { data: CacheHealthResponse; t: Translator }) {
  const hasWriteData = (data.cacheWriteUnreportedCalls ?? 0) < data.totalCalls;
  return (
    <Card>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="ci-heading" data-size="sm">
            {text(t, "cacheHealthConcentration", "Where the writes are concentrated")}
          </h3>
          {hasWriteData && (
            <span className="text-xs text-text-muted">
              {text(t, "cacheHealthThreshold", "outlier above")} {compact(data.heavyWriteThreshold)}{" "}
              {text(t, "cacheHealthTokens", "tokens")}
            </span>
          )}
        </div>
        {hasWriteData ? (
          <>
            <p className="text-sm text-text-main">
              <strong>{pct(data.heavyWriteCallShare)}</strong>{" "}
              {text(t, "cacheHealthOfCalls", "of the calls carry")}{" "}
              <strong>{pct(data.heavyWriteTokenShare)}</strong>{" "}
              {text(t, "cacheHealthOfWrites", "of all written tokens")} (
              {compact(data.heavyWriteCalls)} {text(t, "cacheHealthCallsLower", "calls")}).
            </p>
            <Progress
              aria-label={text(t, "cacheHealthConcentration", "Where the writes are concentrated")}
              aria-valuetext={pct(data.heavyWriteTokenShare)}
              value={data.heavyWriteTokenShare * 100}
              tone={data.heavyWriteTokenShare > 0.75 ? "danger" : "warning"}
              animate={false}
            />
            <div className="grid grid-cols-2 gap-4 pt-1 md:grid-cols-4">
              <Metric label="p50" value={compact(data.writeP50)} />
              <Metric label="p90" value={compact(data.writeP90)} />
              <Metric label="p99" value={compact(data.writeP99)} />
              <Metric label="max" value={compact(data.writeMax)} />
            </div>
          </>
        ) : (
          <p className="text-sm text-text-muted">
            {text(t, "cacheHealthNoWriteMeasurements", "No reported write measurements.")}
          </p>
        )}
      </div>
    </Card>
  );
}

export default function CacheHealthTab() {
  const t = useTranslations("analytics") as Translator;
  const [range, setRange] = useState<UtilizationTimeRange>("24h");
  const [data, setData] = useState<CacheHealthResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (r: UtilizationTimeRange) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/usage/cache-health?range=${r}`);
      if (!res.ok) throw new Error(String(res.status));
      setData((await res.json()) as CacheHealthResponse);
    } catch {
      setError("load-failed");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void (async () => {
      await load(range);
    })();
  }, [load, range]);

  if (loading) return <Skeleton className="h-64 w-full" />;

  if (error || !data) {
    return (
      <Card>
        <p className="text-sm text-text-muted">
          {text(t, "cacheHealthLoadError", "Could not load the prompt-cache summary.")}
        </p>
      </Card>
    );
  }

  const hasData = data.totalCalls > 0;
  const unclassified = data.unclassifiedCalls ?? 0;
  const ratio = reportedRatio(data.writeReadRatio, unclassified);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="ci-heading" data-size="lg">
            {text(t, "cacheHealthTitle", "Prompt cache health")}
          </h2>
          <Badge variant={verdictVariant(data.verdict)}>
            {hasData && data.verdict === "no-data"
              ? text(t, "cacheHealthIncompleteVerdict", "Incomplete measurements")
              : text(t, `cacheHealthVerdict.${data.verdict}`, data.verdict)}
          </Badge>
        </div>
        <TimeRangeSelector value={range} onChange={setRange} />
      </div>

      <p className="text-sm text-text-muted">
        {text(
          t,
          "cacheHealthIntro",
          "A warm loop writes the prefix once and then only pays the delta. When a few calls " +
            "carry most of the writes, the prefix is being rebuilt — usually because the client " +
            "rewrote its history or alternates between two request shapes."
        )}
      </p>

      {!hasData ? (
        <Card>
          <p className="text-sm text-text-muted">
            {text(t, "cacheHealthEmpty", "No calls with cache accounting in this window.")}
          </p>
        </Card>
      ) : (
        <>
          <Card>
            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              <Metric
                label={text(t, "cacheHealthRatio", "Write / read")}
                value={ratio?.toFixed(2) ?? "—"}
                hint={
                  ratio === null
                    ? text(
                        t,
                        "cacheHealthRatioIncomplete",
                        "Needs complete read and write measurements"
                      )
                    : text(t, "cacheHealthRatioHint", "below 0.20 is a warm loop")
                }
              />
              <Metric
                label={text(t, "cacheHealthRead", "Tokens read")}
                value={cacheTotal(
                  data.cacheReadTotal,
                  data.totalCalls,
                  data.cacheReadUnreportedCalls
                )}
              />
              <Metric
                label={text(t, "cacheHealthWrite", "Tokens written")}
                value={cacheTotal(
                  data.cacheWriteTotal,
                  data.totalCalls,
                  data.cacheWriteUnreportedCalls
                )}
              />
              <Metric
                label={text(t, "cacheHealthCalls", "Calls")}
                value={compact(data.totalCalls)}
                hint={
                  data.truncated
                    ? text(t, "cacheHealthTruncated", "newest 5000 only")
                    : text(
                        t,
                        "cacheHealthWarmCold",
                        `${compact(data.warmCalls)} warm · ${compact(data.coldCalls)} cold`,
                        { warm: compact(data.warmCalls), cold: compact(data.coldCalls) }
                      )
                }
              />
            </div>
            {unclassified > 0 && (
              <p className="mt-3 text-xs text-text-muted">
                {text(t, "cacheHealthIncompleteCalls", "Calls with incomplete measurements")}:{" "}
                {compact(unclassified)}.{" "}
                {text(
                  t,
                  "cacheHealthCoverageHint",
                  "Totals include reported counters only; unreported counters are not zero. Health classification uses complete measurements only."
                )}
              </p>
            )}
          </Card>

          <CacheWriteTiers data={data} t={t} />

          <CacheWriteConcentration data={data} t={t} />

          <Card>
            <h3 className="ci-heading mb-3" data-size="sm">
              {text(t, "cacheHealthByModel", "By model (worst ratio first)")}
            </h3>
            <Table
              className="min-w-[560px]"
              variant="plain"
              scrollbarLabel={text(t, "cacheHealthByModel", "By model (worst ratio first)")}
              scrollLabel={text(t, "cacheHealthByModel", "By model (worst ratio first)")}
            >
              <TableHeader>
                <TableRow>
                  <TableHead>{text(t, "cacheHealthModel", "Model")}</TableHead>
                  <TableHead numeric>{text(t, "cacheHealthCalls", "Calls")}</TableHead>
                  <TableHead numeric>{text(t, "cacheHealthReadColumn", "Read")}</TableHead>
                  <TableHead numeric>{text(t, "cacheHealthWriteColumn", "Written")}</TableHead>
                  <TableHead numeric>W/R</TableHead>
                  <TableHead numeric>{text(t, "cacheHealthHeavy", "Heavy")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.byModel.map((m) => (
                  <TableRow key={m.model}>
                    <TableCell className="font-mono text-xs text-text-main">{m.model}</TableCell>
                    <TableCell numeric className="text-text-muted">
                      {compact(m.calls)}
                    </TableCell>
                    <TableCell numeric className="text-text-muted">
                      {cacheTotal(m.cacheReadTotal, m.calls, m.cacheReadUnreportedCalls)}
                    </TableCell>
                    <TableCell numeric className="text-text-muted">
                      {cacheTotal(m.cacheWriteTotal, m.calls, m.cacheWriteUnreportedCalls)}
                    </TableCell>
                    <ModelWriteReadRatio model={m} />
                    <TableCell numeric className="text-text-muted">
                      {cacheTotal(m.heavyWriteCalls, m.calls, m.cacheWriteUnreportedCalls)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </>
      )}
    </div>
  );
}
