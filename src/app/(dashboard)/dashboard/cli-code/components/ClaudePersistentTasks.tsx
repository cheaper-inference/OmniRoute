"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Progress } from "@omniroute/ui-kit/progress";
import {
  currentStatus,
  taskPanelSchema,
  type TaskPanel,
  type TaskStatus,
} from "@/lib/claudeTasks/status";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import { CardSection } from "@/shared/components/Card";
import CodePreview from "@/shared/components/CodePreview";
import Toggle from "@/shared/components/Toggle";

const ENDPOINT = "/api/cli-tools/claude-settings?persistentTasks=1";
const CONTROL = "omniroute launch claude --task-control ";

function requestTaskPanel(signal: AbortSignal, enabled?: boolean) {
  return fetch(ENDPOINT, {
    cache: "no-store",
    signal: AbortSignal.any([signal, AbortSignal.timeout(10_000)]),
    ...(enabled !== undefined
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ enabled }),
        }
      : {}),
  });
}

function useVisiblePolling(panel: TaskPanel | null, refresh: () => Promise<void>) {
  useEffect(() => {
    if (!panel) return;
    const poll = () => {
      if (!document.hidden) void refresh();
    };
    const timer = window.setInterval(poll, 15_000);
    document.addEventListener("visibilitychange", poll);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", poll);
    };
  }, [panel, refresh]);
}

function useTaskPanel() {
  const [panel, setPanel] = useState<TaskPanel | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<"access" | "readFailed" | "saveFailed" | null>(null);
  const [now, setNow] = useState(Date.now);
  const pending = useRef<AbortController | null>(null);

  const refresh = useCallback(async (enabled?: boolean) => {
    const write = enabled !== undefined;
    if (!write && pending.current) return;
    // A delayed read from before a switch change must never undo the new preference.
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    try {
      const response = await requestTaskPanel(controller.signal, enabled);
      if (controller.signal.aborted) return;
      if (response.status === 401 || response.status === 403) {
        setPanel(null);
        setError("access");
        return;
      }
      if (!response.ok) throw new Error("Task settings unavailable");
      const data = taskPanelSchema.parse(await response.json());
      if (!controller.signal.aborted) {
        setPanel(data);
        setNow(Date.now());
        setError(null);
      }
    } catch {
      if (!controller.signal.aborted) {
        setPanel(null);
        setError(write ? "saveFailed" : "readFailed");
      }
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setSaving(false);
      }
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    queueMicrotask(() => {
      if (mounted) void refresh();
    });
    return () => {
      mounted = false;
      pending.current?.abort();
      pending.current = null;
    };
  }, [refresh]);

  useVisiblePolling(panel, refresh);

  useEffect(() => {
    if (!panel?.status?.healthy) return;
    const clock = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(clock);
  }, [panel]);

  function save(enabled: boolean) {
    setSaving(true);
    void refresh(enabled);
  }

  return { panel, saving, error, refresh, save, now };
}

function RunProgress({ status, now }: { status: TaskStatus; now: number }) {
  const t = useTranslations("cliTools.persistentTasks");
  const locale = useLocale();
  const minutes = Math.max(0, Math.ceil((status.deadline - now) / 60_000));
  const warning = status.tokens !== null && status.tokens >= status.maxTokens * 0.8;
  const complete = status.state === "verified";
  return (
    <div className="space-y-3 border-t border-border pt-3 tabular-nums">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium">
          {t("verifiedCount", { verified: status.verified, total: status.total })}
        </span>
        {!complete && status.state !== "cancelled" && (
          <span className="text-text-muted">{t("remaining", { minutes })}</span>
        )}
      </div>
      <Progress
        value={status.verified}
        max={status.total}
        aria-label={t("progress")}
        animate={false}
        tone={complete ? "success" : "default"}
        size="sm"
      />
      <dl className="flex flex-wrap gap-x-8 gap-y-2">
        <div>
          <dt className="text-text-muted">{t("followUps")}</dt>
          <dd>
            {status.followUps} / {status.maxFollowUps}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted">{t("tokens")}</dt>
          <dd>
            {status.tokens === null ? t("unknown") : status.tokens.toLocaleString(locale)} /{" "}
            {status.maxTokens.toLocaleString(locale)}
          </dd>
        </div>
        <div>
          <dt className="text-text-muted">{t("lastReport")}</dt>
          <dd>
            <time dateTime={new Date(status.updatedAt).toISOString()}>
              {new Date(status.updatedAt).toLocaleString(locale, {
                dateStyle: "short",
                timeStyle: "short",
              })}
            </time>
          </dd>
        </div>
      </dl>
      {warning && <p className="font-medium">{t("tokenWarning")}</p>}
    </div>
  );
}

function LocalControls({ status }: { status: TaskStatus | null }) {
  const t = useTranslations("cliTools.persistentTasks");
  const runId = status?.runId;
  const canCancel = status && runId && status.state !== "cancelled" && status.state !== "verified";
  const canPause = status && canCancel && (status.state === "active" || status.state === "waiting");
  return (
    <details>
      <summary className="cursor-pointer py-1 text-primary focus-visible:outline-2">
        {t("controls")}
      </summary>
      <div className="mt-2 space-y-2">
        <p>{t("controlHelp")}</p>
        <CodePreview
          variant="surface"
          language={null}
          filename={t("status")}
          code={CONTROL + "status"}
        />
        {canPause && (
          <CodePreview
            variant="surface"
            language={null}
            filename={t("pause")}
            code={CONTROL + "pause:" + runId}
          />
        )}
        {canCancel && (
          <CodePreview
            variant="surface"
            language={null}
            filename={t("cancel")}
            code={CONTROL + "cancel:" + runId}
          />
        )}
        <p className="text-text-muted">{t("metering")}</p>
      </div>
    </details>
  );
}

const tones = {
  active: "info",
  waiting: "info",
  paused: "warning",
  blocked: "warning",
  quota: "warning",
  verified: "success",
  cancelled: "default",
  inactive: "default",
  off: "default",
} as const;

type ControllerProps = { panel: TaskPanel; status: TaskStatus | null };

function TaskHeading({
  panel,
  status,
  loading,
}: {
  panel: TaskPanel | null;
  status: TaskStatus | null;
  loading: boolean;
}) {
  const t = useTranslations("cliTools.persistentTasks");
  const state = status?.state ?? (panel?.enabled || panel?.statusUnavailable ? "inactive" : "off");
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h4 className="ci-heading" data-size="sm">
        {t("title")}
      </h4>
      <div role="status">
        {panel ? (
          <Badge variant={tones[state]} dot>
            {state === "quota" && status?.reason === "token_limit"
              ? t("localLimit")
              : t(`state.${state}`)}
          </Badge>
        ) : (
          loading && t("loading")
        )}
      </div>
    </div>
  );
}

function ControllerSummary({ panel, status }: ControllerProps) {
  const t = useTranslations("cliTools.persistentTasks");
  const goal = status?.controller === "goal";
  const showStart = !goal && !status?.runId && panel.enabled && !panel.statusUnavailable;
  return (
    <div className="space-y-1" aria-live="polite">
      <div className="flex flex-wrap gap-x-2">
        <span className="font-medium">
          {goal ? t("goalController") : status ? t("checklist") : t("noController")}
        </span>
        {status && <bdi className="text-text-muted">{status.project}</bdi>}
      </div>
      <p className="text-text-muted">
        {panel.statusUnavailable
          ? t("invalidStatus")
          : status?.healthy
            ? t("healthy")
            : t("noSignal")}
      </p>
      {status && !goal && <p>{t(`reason.${status.reason}`)}</p>}
      {showStart && <p>{t("start")}</p>}
    </div>
  );
}

function ControllerDetails({ panel, status, now }: ControllerProps & { now: number }) {
  const t = useTranslations("cliTools.persistentTasks");
  const goal = status?.controller === "goal";
  const offerGoal = !panel.enabled && !panel.statusUnavailable && !status?.runId && !goal;
  return (
    <>
      <ControllerSummary panel={panel} status={status} />
      {status?.runId && <RunProgress status={status} now={now} />}
      {goal ? <p>{t("goalActive")}</p> : <LocalControls status={status} />}
      {offerGoal && (
        <details>
          <summary className="cursor-pointer py-1 text-primary focus-visible:outline-2">
            {t("goalTitle")}
          </summary>
          <div className="mt-2 space-y-2">
            <p>{t("goalHelp")}</p>
            <CodePreview
              variant="surface"
              showHeader={false}
              codeLabel={t("goalTitle")}
              code={"/goal " + t("goalText")}
            />
          </div>
        </details>
      )}
    </>
  );
}

export default function ClaudePersistentTasks() {
  const t = useTranslations("cliTools.persistentTasks");
  const { panel, saving, error, refresh, save, now } = useTaskPanel();
  const status = panel?.status ? currentStatus(panel.status, now) : null;
  return (
    <CardSection className="min-w-0 space-y-3 text-sm text-text-main [overflow-wrap:anywhere]">
      <TaskHeading panel={panel} status={status} loading={!error} />
      <Toggle
        className="w-full min-h-11"
        label={t("switch")}
        description={t("support")}
        side="right"
        checked={panel?.enabled ?? false}
        disabled={!panel || saving}
        onChange={save}
      />
      {error && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-2">
          <span>{t(error)}</span>
          <Button variant="outline" size="sm" onClick={() => void refresh()}>
            {t("retry")}
          </Button>
        </div>
      )}
      {panel && <ControllerDetails panel={panel} status={status} now={now} />}
    </CardSection>
  );
}
