"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import GuardedAction from "@/shared/components/GuardedAction";
import Input from "@/shared/components/Input";
import { CardSkeleton } from "@/shared/components/Loading";
import SegmentedControl from "@/shared/components/SegmentedControl";
import {
  savingsRangeSchema as ranges,
  savingsReportSchema,
  savingsResultSchema,
  type SavingsRange,
  type SavingsReport,
  type SavingsResult,
  type SavingsRow,
} from "@/shared/types/cheaperInferenceSavings";
import { withBasePath } from "@/shared/utils/basePath";

const endpoint = "/api/usage/cheaper-inference";

function useLabel() {
  const t = useTranslations("analytics");
  return (key: string, fallback: string) => (t.has?.(key) ? t(key) : fallback);
}

function usd(cost: number) {
  return cost.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: Math.abs(cost) < 1 ? 8 : 2,
  });
}

function Comparison({ rows }: { rows: SavingsRow[] }) {
  const label = useLabel();
  return (
    <ul className="divide-y divide-border">
      {rows.map((item, index) => (
        <li
          key={JSON.stringify([item.provider, item.model, index])}
          className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"
        >
          <div className="min-w-0">
            <div className="font-mono break-all">
              {item.provider}/{item.model}
            </div>
            <div className="text-xs text-text-muted">
              {item.requests.toLocaleString()} {label("chartRequests", "requests")}
              {item.targetModel && item.targetModel !== item.model && (
                <span className="break-all">
                  {" "}
                  · {label("savingsTarget", "Target")} {item.targetModel}
                </span>
              )}
            </div>
            {item.estimatedCost != null && (
              <details className="text-xs text-text-muted">
                <summary className="cursor-pointer">
                  {item.inputTokens.toLocaleString()} {label("inputTokens", "input tokens")} ·{" "}
                  {item.outputTokens.toLocaleString()} {label("outputTokens", "output tokens")}
                </summary>
                <p>
                  {label("savingsCache", "Included in input")} ·{" "}
                  {label("chartCacheRead", "Cache reads")} {item.cachedTokens.toLocaleString()} ·{" "}
                  {label("savingsWrites", "Cache writes")} {item.cacheWriteTokens.toLocaleString()}
                </p>
              </details>
            )}
            {item.reason && <p className="text-xs text-text-muted">{item.reason}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-2 tabular-nums">
            {(item.currentCost > 0 || item.estimatedCost != null) && (
              <span className="text-text-muted">{usd(item.currentCost)}</span>
            )}
            {item.estimatedCost != null && <span>→ {usd(item.estimatedCost)}</span>}
            {item.savings != null && item.savings !== 0 && (
              <Badge variant={item.savings > 0 ? "success" : "warning"}>
                {item.savings > 0 ? label("savingsSave", "Save") : label("savingsExtra", "Extra")}{" "}
                {usd(Math.abs(item.savings))}
              </Badge>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

function Quote({ report }: { report: SavingsReport }) {
  const label = useLabel();
  const more = report.savings < 0;
  return (
    <Card>
      <dl className="grid gap-4 break-words tabular-nums md:grid-cols-3">
        <div>
          <dt className="text-sm text-text-muted">
            {more
              ? label("savingsHigher", "Additional cost")
              : label("savingsPotential", "Estimated savings")}
          </dt>
          <dd className={more ? "text-2xl text-warning" : "text-2xl text-success"}>
            {usd(Math.abs(report.savings))}{" "}
            <span className="text-base">({Math.abs(report.savingsPercent).toFixed(1)}%)</span>
          </dd>
        </div>
        <div>
          <dt className="text-sm text-text-muted">{label("savingsCurrent", "Current cost")}</dt>
          <dd className="text-2xl">{usd(report.currentCost)}</dd>
        </div>
        <div>
          <dt className="text-sm text-text-muted">
            {label("savingsTargetCost", "Cheaper Inference estimate")}
          </dt>
          <dd className="text-2xl">{usd(report.estimatedCost)}</dd>
        </div>
      </dl>
      <p className="mt-4 border-t border-border pt-3 text-sm">
        {label("savingsMatched", "Matched requests")}{" "}
        <strong>
          {report.matchedRequests.toLocaleString()} / {report.totalRequests.toLocaleString()}
        </strong>
        {report.quotedAt && (
          <span className="text-text-muted">
            {" "}
            · {label("savingsQuoted", "Prices as of")} {new Date(report.quotedAt).toLocaleString()}
          </span>
        )}
      </p>
      <p className="mt-1 text-sm text-text-muted">
        {label(
          "savingsBasis",
          "This compares recorded costs or local estimates with current prices for the same models and tokens. History can include pinned requests that will stay on their original routes. Prices and availability can change."
        )}
      </p>
    </Card>
  );
}

function Receipt({ result }: { result: SavingsResult }) {
  const label = useLabel();
  return (
    <Card role="status" title={label("savingsBenchmarks", "Benchmark results")}>
      {!result.benchmarks.some((item) => item.passed) && (
        <p className="mb-2 text-sm">
          {label("savingsNonePassed", "No models passed. Your routing is unchanged.")}
        </p>
      )}
      <ul className="divide-y divide-border">
        {result.benchmarks.map((item) => (
          <li key={item.model} className="flex flex-wrap items-center gap-3 py-2 text-sm">
            <Badge variant={item.passed ? "success" : "error"}>
              {item.passed ? label("savingsPassed", "Passed") : label("savingsFailed", "Failed")}
            </Badge>
            <span className="min-w-0 flex-1 break-all font-mono">{item.model}</span>
            <span className="tabular-nums">{item.latencyMs.toLocaleString()} ms</span>
            {item.cost != null && (
              <span>
                {label("savingsProbeCost", "Test cost")} {usd(item.cost)}
              </span>
            )}
            {item.error && <span className="basis-full text-error">{item.error}</span>}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function CheaperInferenceSavingsTab({
  initialRange,
}: {
  initialRange: string | null;
}) {
  const label = useLabel();
  const [range, setRange] = useState<SavingsRange>(() => ranges.catch("30d").parse(initialRange));
  const [report, setReport] = useState<SavingsReport>();
  const [receipt, setReceipt] = useState<SavingsResult>();
  const [busy, setBusy] = useState<"switch" | "undo">();
  const [error, setError] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const response = await fetch(withBasePath(`${endpoint}?range=${range}`), {
          cache: "no-store",
          redirect: "error",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error();
        const value = savingsReportSchema.parse(await response.json());
        if (value.range !== range) throw new Error();
        if (!controller.signal.aborted) setReport(value);
      } catch {
        if (!controller.signal.aborted) setError("read");
      }
    }
    void read();
    return () => controller.abort();
  }, [range, reload]);

  function refresh(next = range) {
    setError("");
    setApiKey("");
    setReport(undefined);
    setRange(next);
    setReload((value) => value + 1);
    const url = new URL(window.location.href);
    url.searchParams.set("range", next);
    window.history.replaceState(null, "", url);
  }

  const eligible = report?.rows.filter((item) => item.eligible) ?? [];
  const other = report?.rows.filter((item) => !item.eligible) ?? [];
  const canSwitch = report && report.quoteId && eligible.length > 0;
  const current = report ?? receipt;

  async function approve(action: "switch" | "undo") {
    if (busy || !current) return;
    if (action === "switch" && (!canSwitch || (!report.connected && !apiKey.trim()))) return;
    const body =
      action === "undo"
        ? { action, approved: true, revision: current.revision }
        : {
            action,
            approved: true,
            range,
            quoteId: report.quoteId,
            apiKey: report.connected ? undefined : apiKey.trim(),
          };
    setBusy(action);
    setReceipt(undefined);
    setError("");
    setApiKey("");

    try {
      const response = await fetch(withBasePath(endpoint), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        redirect: "error",
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        if (response.status === 409) setError("stale");
        else if ([401, 403].includes(response.status)) setError("admin");
        else if (response.status === 400 && action === "switch") setError("key");
        else setError("write");
        return;
      }
      setReceipt(savingsResultSchema.parse(await response.json()));
      refresh();
    } catch {
      setError("write");
    } finally {
      setBusy(undefined);
    }
  }

  const messages: Record<string, string> = {
    read: label("savingsReadError", "Could not load the comparison."),
    write: label(
      "savingsError",
      "Could not confirm the change. Refresh to check active routes before trying again."
    ),
    stale: label(
      "savingsStale",
      "The quote or routing settings changed. Refresh and review them again."
    ),
    admin: label("savingsAdmin", "Sign in as an administrator to change routing."),
    key: label(
      "savingsInvalidKey",
      "Check your Cheaper Inference API key and refresh to try again."
    ),
  };
  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="ci-heading">{label("savingsTitle", "Cheaper Inference savings")}</h2>
        <SegmentedControl
          semantics="radio"
          aria-label={label("savingsPeriod", "Comparison period")}
          disabled={!!busy}
          value={range}
          onChange={(value) => refresh(ranges.parse(value))}
          options={ranges.options.map((value) => ({
            value,
            label: label("period" + value.toUpperCase(), value.toUpperCase()),
          }))}
        />
      </div>
      {error && (
        <Card role="alert" className="flex flex-wrap items-center justify-between gap-3">
          {messages[error]}
          <Button variant="outline" icon="refresh" onClick={() => refresh()}>
            {label("savingsRefresh", "Refresh")}
          </Button>
        </Card>
      )}
      {receipt &&
        (receipt.benchmarks.length ? (
          <Receipt result={receipt} />
        ) : (
          <p role="status">
            {label(
              "savingsRestored",
              "Original routes restored. Your provider connection is unchanged."
            )}
          </p>
        ))}
      {current && current.active.length > 0 && (
        <Card title={label("savingsActive", "Routing through Cheaper Inference")}>
          <ul className="mb-4 space-y-1 break-all font-mono text-sm">
            {current.active.map((item) => (
              <li key={JSON.stringify(item)}>
                {item.provider}/{item.model} → {item.targetModel}
              </li>
            ))}
          </ul>
          <Button
            variant="outline"
            disabled={!!busy || (!report && !error) || error === "stale" || error === "write"}
            loading={busy === "undo"}
            onClick={() => approve("undo")}
          >
            {label("savingsUndo", "Restore all original routes")}
          </Button>
        </Card>
      )}
      {!report && !error && <CardSkeleton />}
      {report?.warning && (
        <div role="status" className="flex flex-wrap items-center gap-3 text-warning">
          <p>{report.warning}</p>
          <Button variant="outline" icon="refresh" disabled={!!busy} onClick={() => refresh()}>
            {label("retry", "Retry")}
          </Button>
        </div>
      )}
      {report &&
        (report.matchedRequests > 0 ? (
          <Quote report={report} />
        ) : (
          !report.warning && (
            <Card>
              {report.totalRequests > 0
                ? label(
                    "savingsNoMatches",
                    "No exact price matches in this period. Your routes stay unchanged."
                  )
                : label(
                    "savingsEmpty",
                    "No usage in this period. Try a longer range or send requests through OmniRoute first."
                  )}
            </Card>
          )
        ))}
      {canSwitch && !error && (
        <Card title={label("savingsEligible", "Routes that cost less")}>
          <Comparison rows={eligible} />
          <div className="mt-3 flex flex-col gap-3 border-t border-border pt-4">
            <div>
              {label("savingsBatch", "Estimated savings for these routes")}{" "}
              <strong className="text-success">{usd(report.eligibleSavings)}</strong>
            </div>
            <p className="text-sm text-text-muted">
              {label(
                "savingsConsent",
                "OmniRoute sends one short test per listed model. Tests may incur charges. No past prompts are replayed. For routes that pass, future direct, unpinned Chat Completions from all users go to Cheaper Inference. Other routes stay unchanged."
              )}
            </p>
            {report.connected ? (
              <p className="text-sm">
                {label("savingsConnected", "Using your existing Cheaper Inference connection.")}
              </p>
            ) : (
              <div className="max-w-md">
                <Input
                  type="password"
                  required
                  mono
                  maxLength={4096}
                  label={label("savingsKey", "Cheaper Inference API key")}
                  autoComplete="off"
                  disabled={!!busy}
                  value={apiKey}
                  onChange={(event) => setApiKey(event.target.value)}
                  hint={label(
                    "savingsKeyHint",
                    "OmniRoute saves the connection if a model passes."
                  )}
                />
                <a
                  href="https://www.cheaperinference.com/dashboard/keys"
                  rel="noopener noreferrer"
                  target="_blank"
                  className="text-sm text-primary underline"
                >
                  {label("savingsGetKey", "Get an API key")}
                </a>
              </div>
            )}
            <GuardedAction
              className="self-start"
              loading={busy === "switch"}
              disabled={!!busy}
              reason={
                !report.connected && !apiKey.trim()
                  ? label("savingsKeyRequired", "Enter a Cheaper Inference key first.")
                  : undefined
              }
              onClick={() => approve("switch")}
            >
              {busy === "switch"
                ? label("savingsTesting", "Testing models…")
                : label("savingsApprove", "Approve benchmark and switch")}
            </GuardedAction>
          </div>
        </Card>
      )}
      {other.length > 0 && (
        <Card>
          <details>
            <summary className="cursor-pointer text-sm">
              {label("savingsUnchanged", "Routes staying as they are")} ({other.length})
            </summary>
            <Comparison rows={other} />
          </details>
        </Card>
      )}
    </div>
  );
}
