"use client";

import { useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import type {
  ActivityAttempt,
  ActivityRequest,
  OrchestrationActivitySnapshot,
} from "@omniroute/open-sse/services/orchestrationActivityTypes.ts";
import { useDisplayTimeZone } from "@/shared/hooks/useDisplayTimeZone";
import { useOrchestrationActivity } from "@/shared/hooks/useOrchestrationActivity";
import Button from "./Button";

type Formats = {
  count(value: number | null | undefined): string;
  cost(value: number | null | undefined): string;
  date(value: number | null): string;
};

function Fields({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="mt-2 grid gap-2 break-words sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div className="min-w-0" key={label}>
          <dt className="text-text-muted">{label}</dt>
          <dd className="tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function useAttemptEffortRows(effort: ActivityAttempt["effort"]): [string, ReactNode][] {
  const t = useTranslations("requestLogger.detail.orchestrationActivity");
  const legacy = useTranslations("requestLogger.detail.orchestrationAttempts");
  const {
    callerEffort,
    roleMode,
    effortSource,
    requestedEffort,
    effectiveEffort,
    serializedEffort,
    providerConfirmation,
    policyAdjustment,
  } = effort ?? {};
  const rows: [string, ReactNode][] = [
    [t("callerEffort"), callerEffort ?? legacy("unknown")],
    [t("effortMode"), roleMode ? t(`effortModes.${roleMode}`) : legacy("unknown")],
    [t("effortSource"), t(`effortSources.${effortSource ?? "unknown"}`)],
    [legacy("requestedEffort"), requestedEffort ?? legacy("unknown")],
    [legacy("effectiveEffort"), effectiveEffort ?? legacy("unknown")],
    [
      t("wireEffort"),
      serializedEffort
        ? `${serializedEffort.parameter} = ${serializedEffort.value}`
        : legacy("unknown"),
    ],
    [t("reportedEffort"), providerConfirmation ?? legacy("unknown")],
  ];
  if (policyAdjustment) rows.push([t("policyAdjustment"), policyAdjustment.reason]);
  return rows;
}

function ActivityAttemptDetails({
  attempt,
  format,
}: {
  attempt: ActivityAttempt;
  format: Formats;
}) {
  const t = useTranslations("requestLogger.detail.orchestrationActivity");
  const legacy = useTranslations("requestLogger.detail.orchestrationAttempts");
  const effortRows = useAttemptEffortRows(attempt.effort);
  const role =
    attempt.role &&
    (legacy.has(`role.${attempt.role}`) ? legacy(`role.${attempt.role}`) : attempt.role);
  const phase =
    attempt.phase &&
    (legacy.has(`phase.${attempt.phase}`) ? legacy(`phase.${attempt.phase}`) : attempt.phase);
  const fields: [string, ReactNode][] = [
    [legacy("requestedTarget"), attempt.target ?? legacy("unknown")],
    [legacy("resolvedTarget"), `${attempt.provider}/${attempt.model}`],
    [legacy("connectionRef"), attempt.connectionRef ?? legacy("unknown")],
    [legacy("status"), format.count(attempt.status)],
    [t("retryOrdinal"), format.count(attempt.retryOrdinal)],
    ...effortRows,
    [t("cacheControl"), t(`control.${attempt.cacheControl}`)],
    [
      legacy("tokens.cacheRead"),
      attempt.cacheReadEvidence === "positive"
        ? format.count(attempt.usage?.cacheReadTokens)
        : t(`evidence.${attempt.cacheReadEvidence}`),
    ],
    [legacy("tokens.cacheWrite"), format.count(attempt.usage?.cacheWriteTokens)],
    [legacy("tokens.input"), format.count(attempt.usage?.inputTokens)],
    [legacy("tokens.output"), format.count(attempt.usage?.outputTokens)],
    [legacy("recordedCost"), format.cost(attempt.costUsd)],
    [legacy("estimatedCost"), format.cost(attempt.estimatedCostUsd)],
    [t("reservation"), attempt.reservationState ?? legacy("unknown")],
  ];
  return (
    <details className="min-w-0 rounded-lg border border-border px-3 py-2">
      <summary className="cursor-pointer break-words font-medium">
        {[
          role,
          phase,
          attempt.model,
          legacy(`outcome.${attempt.outcome === "active" ? "pending" : attempt.outcome}`),
        ]
          .filter(Boolean)
          .join(" · ")}
      </summary>
      <Fields rows={fields} />
    </details>
  );
}

function ActivityRequestDetails({
  request,
  format,
}: {
  request: ActivityRequest;
  format: Formats;
}) {
  const t = useTranslations("requestLogger.detail.orchestrationActivity");
  const detail = useTranslations("requestLogger.detail");
  const unknown = useTranslations("requestLogger.detail.orchestrationAttempts")("unknown");
  return (
    <div className="min-w-0 space-y-2 px-3 py-2">
      <p className="break-words font-medium">
        {request.route ?? t("request")} · {format.date(request.startedAt)}
      </p>
      <Fields
        rows={[
          [t("gatewayCache"), t(`gateway.${request.gatewayCache}`)],
          [t("correlationSource"), request.correlationSource ?? unknown],
          [t("requestClass"), request.requestClass ?? unknown],
          [t("profileRevision"), format.count(request.profileRevision)],
          [t("requestAttemptLimit"), format.count(request.requestLimits?.maxUpstreamCalls)],
          [t("requestCostLimit"), format.cost(request.requestLimits?.maxEstimatedCostUsd)],
          [detail("endedAt"), format.date(request.endedAt)],
        ]}
      />
      {request.attempts.map((attempt) => (
        <ActivityAttemptDetails key={attempt.id} attempt={attempt} format={format} />
      ))}
    </div>
  );
}

function ActivityTree({
  snapshot,
  format,
}: {
  snapshot: OrchestrationActivitySnapshot;
  format: Formats;
}) {
  const t = useTranslations("requestLogger.detail.orchestrationActivity");
  const legacy = useTranslations("requestLogger.detail.orchestrationAttempts");
  const { scope, coverage } = snapshot;
  const actors = new Map<string | null, ActivityRequest[]>();
  for (const request of snapshot.requests) {
    const grouped = actors.get(request.actorRef) ?? [];
    grouped.push(request);
    actors.set(request.actorRef, grouped);
  }
  return (
    <>
      <Fields
        rows={[
          [
            t("usageCoverage"),
            t("coverage", { known: coverage.knownUsageAttempts, total: coverage.attempts }),
          ],
          [
            t("costCoverage"),
            t("coverage", { known: coverage.knownCostAttempts, total: coverage.attempts }),
          ],
          [t("knownInput"), format.count(coverage.knownUsage.inputTokens)],
          [t("knownOutput"), format.count(coverage.knownUsage.outputTokens)],
          [t("knownCost"), format.cost(coverage.knownCostUsd)],
        ]}
      />
      {scope.mode && (
        <Fields
          rows={[
            [
              t("sharedAttempts"),
              t("sharedCount", {
                count: format.count(scope.attemptsConsumed),
                limit: format.count(scope.maxUpstreamCalls),
              }),
            ],
            [
              t("sharedLeases"),
              t("sharedCount", {
                count: format.count(scope.activeLeases),
                limit: format.count(scope.maxConcurrentAttempts),
              }),
            ],
            [t("sharedCostLimit"), format.cost(scope.maxEstimatedCostUsd)],
            [t("sharedKnownCost"), format.cost(scope.knownCostUsd)],
            [t("sharedUnknownCostAttempts"), format.count(scope.unknownCostAttempts)],
            [t("outstandingEstimate"), format.cost(scope.outstandingEstimateUsd)],
            [t("sharedDeadline"), format.date(scope.deadlineAt)],
          ]}
        />
      )}
      {[...actors.entries()].map(([actor, requests]) => (
        <details open className="min-w-0 rounded-lg border border-border" key={actor ?? "unlinked"}>
          <summary className="cursor-pointer break-all px-3 py-2 font-medium">
            {t("actor")} · {actor ?? legacy("unknown")}
          </summary>
          {requests.map((request) => (
            <div key={request.id} className="border-t border-border">
              {request.parentActorRef && (
                <p className="break-all px-3 pt-2 text-text-muted">
                  {t("observedParent")} · {request.parentActorRef}
                </p>
              )}
              <ActivityRequestDetails request={request} format={format} />
            </div>
          ))}
        </details>
      ))}
      {snapshot.attemptsTruncated && <p className="text-text-muted">{t("attemptsTruncated")}</p>}
      {!snapshot.requests.length && <p className="text-text-muted">{t("empty")}</p>}
    </>
  );
}

function ActivityPage({
  requestId,
  cursor,
  onPage,
}: {
  requestId: string;
  cursor?: string;
  onPage(value?: string): void;
}) {
  const t = useTranslations("requestLogger.detail.orchestrationActivity");
  const unknown = useTranslations("requestLogger.detail.orchestrationAttempts")("unknown");
  const locale = useLocale();
  const timeZone = useDisplayTimeZone();
  const { snapshot, status } = useOrchestrationActivity(requestId, cursor);
  const dateFormat = new Intl.DateTimeFormat(locale, {
    dateStyle: "short",
    timeStyle: "medium",
    timeZone,
  });
  const count = new Intl.NumberFormat(locale);
  const usd = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 8,
  });
  const format: Formats = {
    count: (value) => (value == null ? unknown : count.format(value)),
    cost: (value) => (value == null ? unknown : usd.format(value)),
    date: (value) => (value === null ? unknown : dateFormat.format(value)),
  };
  return (
    <section className="space-y-3 rounded-xl border border-border bg-bg-subtle p-4 text-sm">
      <h3 className="ci-heading" data-size="xs">
        {t("title")}
      </h3>
      {status === "current" ? (
        snapshot && (
          <p className="text-text-muted">
            {t("checked", { time: format.date(snapshot.serverTime) })}
          </p>
        )
      ) : (
        <p className="text-text-muted" role="status">
          {t(status)}
        </p>
      )}
      {snapshot && <ActivityTree snapshot={snapshot} format={format} />}
      {(cursor || snapshot?.nextCursor) && (
        <div className="flex flex-wrap gap-2">
          {cursor && (
            <Button type="button" variant="secondary" size="sm" onClick={() => onPage()}>
              {t("latestPage")}
            </Button>
          )}
          {snapshot?.nextCursor && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => onPage(snapshot.nextCursor ?? undefined)}
            >
              {t("olderPage")}
            </Button>
          )}
        </div>
      )}
    </section>
  );
}

export default function RequestLoggerActivity({ requestId }: { requestId: string }) {
  const [page, setPage] = useState<{ requestId: string; cursor?: string }>();
  const cursor = page?.requestId === requestId ? page.cursor : undefined;
  return (
    <ActivityPage
      key={cursor ? `${requestId}:${cursor}` : requestId}
      requestId={requestId}
      cursor={cursor}
      onPage={(next) => setPage({ requestId, cursor: next })}
    />
  );
}
