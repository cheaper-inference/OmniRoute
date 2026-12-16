"use client";
import { useEffect, useId, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { z } from "zod";
import Button from "@/shared/components/Button";
import { launcherActivitySchema } from "@/shared/orchestration/activity";
import { displayStatus, type ActivityItem } from "../model/activityInbox";

function NextSteps({ item }: { item: ActivityItem }) {
  const t = useTranslations("orchestration.inbox");
  if (item.resolved || item.archived) return null;
  const { status, source } = item;
  if (item.review && item.scheduled) return <p>{t("reviewSchedule")}</p>;
  return (
    <>
      {status === "waiting_input" && (
        <p>
          {source === "launcher" && item.controller !== "checklist"
            ? t("answerLocal")
            : t("answerClient")}
        </p>
      )}
      {status === "waiting_approval" && (
        <p>{source === "cloud-agent" ? t("reviewPlan") : t("reviewClient")}</p>
      )}
      {status === "blocked" && <p>{t("checkAccess")}</p>}
      {status === "interrupted" && <p>{t("inspectWork")}</p>}
      {status === "cancel_requested" && <p>{t("confirmStop")}</p>}
    </>
  );
}
function ResultDetails({ result }: { result: NonNullable<ActivityItem["result"]> }) {
  const t = useTranslations("orchestration.inbox");
  return (
    <>
      {result.changedFiles !== undefined && <p>{t("files", { count: result.changedFiles })}</p>}
      {result.tests && <p>{t("tests." + result.tests)}</p>}
      {result.tokens !== undefined && <p>{t("tokens", { count: result.tokens })}</p>}
      {result.credits !== undefined && <p>{t("credits", { count: result.credits })}</p>}
      {result.evidenceId && (
        <p>
          {t("evidence")} <bdi>{result.evidenceId}</bdi>
        </p>
      )}
    </>
  );
}
const evidenceId = z.string().regex(/^[a-f0-9]{32}$/);
const instant = z.number().int().min(0).max(8_640_000_000_000_000);
const evidenceSchema = launcherActivitySchema.shape.result
  .unwrap()
  .omit({ evidenceId: true })
  .extend({
    id: evidenceId,
    at: instant,
    started: instant,
    dry: z.boolean(),
    noChange: z.boolean(),
    retained: z.boolean().optional(),
    status: launcherActivitySchema.shape.status,
    reason: launcherActivitySchema.shape.reason,
  });
type Evidence = z.infer<typeof evidenceSchema>;
type Lookup = "closed" | "loading" | "missing" | "failed" | Evidence;

function RunEvidence({ item }: { item: ActivityItem }) {
  const t = useTranslations("orchestration.inbox");
  const region = useId();
  const [state, setState] = useState<Lookup>("closed");
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  const open = typeof state === "object";
  async function toggle() {
    if (open) return setState("closed");
    const controller = new AbortController();
    request.current = controller;
    setState("loading");
    try {
      const response = await fetch(
        "/api/jobs/projects?evidence=" + encodeURIComponent(item.runId),
        {
          cache: "no-store",
          credentials: "same-origin",
          redirect: "error",
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(15000)]),
        }
      );
      if (controller.signal.aborted) return;
      if (response.status === 404) return setState("missing");
      if (!response.ok) return setState("failed");
      const detail = evidenceSchema.parse(await response.json());
      if (!controller.signal.aborted)
        setState(detail.id === item.runId && detail.status === item.status ? detail : "failed");
    } catch {
      if (!controller.signal.aborted) setState("failed");
    }
  }
  return (
    <>
      {!open && item.result && <ResultDetails result={item.result} />}
      <Button
        size="sm"
        variant="outline"
        aria-controls={region}
        aria-expanded={open}
        loading={state === "loading"}
        onClick={toggle}
      >
        {t(open ? "hideEvidence" : "viewEvidence")}
      </Button>
      <div role="status" id={region}>
        {state === "loading" && t("loadingEvidence")}
        {state === "missing" && t("missingEvidence")}
        {state === "failed" && t("failedEvidence")}
        {open && (
          <>
            <p>{t("outcome", { status: t("status." + state.status) })}</p>
            <p>{t("started", { at: new Date(state.started).toLocaleString() })}</p>
            <p>{t("reported", { at: new Date(state.at).toLocaleString() })}</p>
            {state.dry && <p>{t("dry")}</p>}
            {state.retained && <p>{t("retained")}</p>}
            <ResultDetails result={state} />
          </>
        )}
      </div>
    </>
  );
}

type DetailProps = { item: ActivityItem; localOwner?: string };

function ActivityEvidence({ item, localOwner }: DetailProps) {
  const { source, result } = item;
  const canInspect =
    localOwner &&
    source === "launcher" &&
    item.scheduled &&
    result?.evidenceId === item.runId &&
    evidenceId.safeParse(item.runId).success;
  if (canInspect)
    return <RunEvidence key={[localOwner, item.runId, item.revision].join(":")} item={item} />;
  return result ? <ResultDetails result={result} /> : null;
}

export function ActivityDetails({ item, localOwner }: DetailProps) {
  const t = useTranslations("orchestration.inbox");
  const { status, reason, action, completedSteps, denials, source } = item;
  const stopped = ["blocked", "interrupted", "failed", "skipped"].includes(displayStatus(item));
  return (
    <div className="space-y-1 break-words text-sm">
      <div className="flex flex-wrap items-baseline gap-2">
        <span className={stopped ? "text-warning" : "text-primary"}>
          {t("status." + displayStatus(item))}
        </span>
        <span className="text-text-muted">{t("source." + source)}</span>
        {item.scheduled && <span>{t("scheduled")}</span>}
      </div>
      {action && stopped && <p>{t("action." + action)}</p>}
      {!item.resolved && !item.archived && (stopped || reason) && (
        <p>{reason ? t("reason." + reason) : t("unknown")}</p>
      )}
      {denials > 1 && <p>{t("denials", { count: denials })}</p>}
      {completedSteps !== undefined && <p>{t("steps", { count: completedSteps })}</p>}
      <NextSteps item={item} />
      <ActivityEvidence item={item} localOwner={localOwner} />
      {status === "completed" && item.noChange && <p>{t("unchanged")}</p>}
    </div>
  );
}
