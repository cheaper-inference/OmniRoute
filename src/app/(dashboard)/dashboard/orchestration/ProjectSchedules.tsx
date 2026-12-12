"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Modal, { ConfirmModal, TALL_MODAL_PROPS } from "@/shared/components/Modal";
import type { RunnerGrant, Schedule } from "@/lib/jobRegistry/projectPlan";
import { ProjectScheduleForm } from "./ProjectScheduleForm";

type Snapshot = { owner: string; grants: RunnerGrant[]; schedules: Schedule[] };
type Confirmation = { row: Schedule; action: "resume" | "remove" };
const endpoint = "/api/jobs/projects";
function reference(row?: Schedule) {
  return row ? { id: row.id, revision: row.revision } : {};
}

function needsAttention(row: Schedule) {
  return (
    !!row.lease ||
    row.unreported ||
    !!row.review ||
    (row.paused && row.last?.status === "waiting_approval")
  );
}

// A dismissed dialog must not signal that a pending run is idle. Retain
// only the busy flag while closed and stop polling after the run settles.
function useScheduleFeed(open: boolean, paused: boolean) {
  const [data, setData] = useState<Snapshot>();
  const [error, setError] = useState(false);
  const [outstanding, setOutstanding] = useState(false);
  const sequence = useRef(0);
  const reload = useCallback(async () => {
    const request = ++sequence.current;
    try {
      const response = await fetch(endpoint, { cache: "no-store" });
      if (!response.ok) {
        if (request === sequence.current && (response.status === 401 || response.status === 403))
          setOutstanding(false);
        throw new Error("Local session required");
      }
      const next: Snapshot = await response.json();
      if (request === sequence.current) {
        setOutstanding(next.schedules.some(needsAttention));
        setData(open ? next : undefined);
        setError(false);
      }
    } catch {
      if (request === sequence.current) {
        setData(undefined);
        setError(true);
      }
    }
  }, [open]);
  const watching = !paused && (open || outstanding);
  useEffect(() => {
    if (!watching) return;
    const active = sequence;
    void Promise.resolve().then(reload);
    const interval = setInterval(() => void reload(), 10000);
    return () => {
      clearInterval(interval);
      active.current++;
    };
  }, [watching, reload]);
  return { data, setData, error, setError, reload, outstanding, setOutstanding };
}

function useSchedules() {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [mutationFailed, setMutationFailed] = useState(false);
  const [edit, setEdit] = useState<Schedule | "new">();
  const [confirm, setConfirm] = useState<Confirmation>();
  const { data, setData, error, setError, reload, outstanding, setOutstanding } = useScheduleFeed(
    open,
    !!edit || busy || !!confirm
  );
  const close = () => {
    setOpen(false);
    setEdit(undefined);
    setConfirm(undefined);
    setData(undefined);
    setError(false);
    setMutationFailed(false);
  };
  const mutate = async (input: { action: string; [key: string]: unknown }) => {
    setBusy(true);
    setMutationFailed(false);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      if (!response.ok) throw new Error("Schedule unavailable");
      if (input.action === "test") setOutstanding(true);
      setEdit(undefined);
    } catch {
      setMutationFailed(true);
    } finally {
      setConfirm(undefined);
      setBusy(false);
    }
  };
  return {
    open,
    outstanding,
    setOpen,
    data,
    busy,
    error,
    mutationFailed,
    edit,
    setEdit,
    confirm,
    setConfirm,
    reload,
    close,
    mutate,
  };
}
type Controls = ReturnType<typeof useSchedules>;
const useLabels = () => useTranslations("orchestration.schedules");

function RunActions({
  schedule,
  online,
  controls,
}: {
  schedule: Schedule;
  online: boolean;
  controls: Controls;
}) {
  const t = useLabels();
  const { busy, setEdit, mutate, setConfirm } = controls;
  const { lease, paused } = schedule;
  const locked = busy || !!lease;
  return (
    <div className="flex flex-wrap gap-2">
      <Button
        variant="outline"
        size="sm"
        disabled={!online || locked || !!schedule.review}
        onClick={() => setEdit(schedule)}
      >
        {t("edit")}
      </Button>
      <Button
        variant="outline"
        size="sm"
        disabled={!online || locked || paused || !!schedule.review}
        onClick={() => void mutate({ action: "test", ...reference(schedule) })}
      >
        {t("test")}
      </Button>
      {paused ? (
        <Button
          variant="outline"
          size="sm"
          disabled={!online || locked}
          onClick={() => setConfirm({ row: schedule, action: "resume" })}
        >
          {t("resume")}
        </Button>
      ) : (
        <Button
          variant="outline"
          size="sm"
          disabled={busy}
          onClick={() => void mutate({ action: "pause", ...reference(schedule) })}
        >
          {t("pause")}
        </Button>
      )}
      <Button
        variant="destructive-ghost"
        size="sm"
        disabled={locked || schedule.unreported}
        onClick={() => setConfirm({ row: schedule, action: "remove" })}
      >
        {t("remove")}
      </Button>
    </div>
  );
}
function isOnline({ plan }: Schedule, grants: RunnerGrant[]) {
  return grants.some(
    (g) =>
      g.project === plan.project &&
      g.model === plan.model &&
      g.connection === plan.connection &&
      g.runner === plan.runner &&
      g.limit >= plan.credits &&
      (g.current || plan.workspace === "worktree")
  );
}
function ScheduleDetails({
  schedule,
  controls,
  grants,
}: {
  schedule: Schedule;
  controls: Controls;
  grants: RunnerGrant[];
}) {
  const t = useLabels();
  const online = isOnline(schedule, grants);
  const { id, project, plan, lease, last, revision, paused } = schedule;
  const state = schedule.review
    ? "waiting_approval"
    : paused
      ? "paused"
      : lease
        ? "running"
        : online
          ? "online"
          : "offline";
  return (
    <section key={id} className="space-y-2 border-t border-border pt-4 text-sm">
      <h3 className="ci-heading break-words" data-size="sm">
        {project} · {t(state)} · {t("revision", { revision })}
      </h3>
      <p className="break-words whitespace-pre-wrap">{plan.task}</p>
      <p>
        {plan.cron} · {plan.timezone} · {t(plan.missed)}
      </p>
      {!paused && (
        <p>
          {t("next", {
            time: new Date(schedule.next).toLocaleString(undefined, {
              timeZone: plan.timezone,
              timeZoneName: "short",
            }),
          })}
        </p>
      )}
      <p className="break-words">
        {plan.runner === "git"
          ? t("git")
          : t("controller", {
              model: plan.model!,
              connection: plan.connection!,
            })}{" "}
        · {t(plan.workspace)}
      </p>
      <p>
        {t("limits", { credits: plan.credits, deadline: plan.deadline })} · {t(plan.notify)} ·{" "}
        {t(plan.destination)}
      </p>
      {last && (
        <a
          className="inline-block underline"
          href={endpoint + "?evidence=" + last.id}
          target="_blank"
          rel="noreferrer"
        >
          {t("evidence")} · {t(last.status)}
        </a>
      )}
      {last?.retained && <p>{t("retained", { id: last.id })}</p>}
      <RunActions schedule={schedule} controls={controls} online={online} />
    </section>
  );
}
function ScheduleList({ data, controls }: { data: Snapshot; controls: Controls }) {
  const { busy, setEdit, reload } = controls;
  const t = useLabels();
  return (
    <>
      <p className="text-sm">{t("setup")}</p>
      <code className="block break-all select-all">{t("command", { owner: data.owner })}</code>
      <div className="flex flex-wrap gap-2 items-center">
        <Button disabled={!data.grants.length || busy} onClick={() => setEdit("new")}>
          {t("new")}
        </Button>
        <Button variant="outline" disabled={busy} onClick={() => void reload()}>
          {t("refresh")}
        </Button>
        {!data.grants.length && <span role="status">{t("offline")}</span>}
      </div>
      {!data.schedules.length && <p className="text-sm text-text-muted">{t("empty")}</p>}
      {data.schedules.map((schedule) => (
        <ScheduleDetails
          key={schedule.id}
          schedule={schedule}
          controls={controls}
          grants={data.grants}
        />
      ))}
    </>
  );
}
function ConfirmChange({ controls }: { controls: Controls }) {
  const { busy, confirm, setConfirm, mutate } = controls;
  const t = useLabels();
  return (
    <>
      {confirm && (
        <ConfirmModal
          isOpen
          title={t(confirm.action)}
          message={t(confirm.action === "remove" ? "removeConfirm" : "resumeConfirm", {
            project: confirm.row.project,
          })}
          loading={busy}
          variant={confirm.action === "remove" ? "danger" : "primary"}
          confirmText={t(confirm.action)}
          onClose={() => setConfirm(undefined)}
          onConfirm={() =>
            mutate({
              action: confirm.action,
              ...reference(confirm.row),
              reviewId: confirm.row.review ? confirm.row.last?.id : undefined,
              approved: true,
            })
          }
        />
      )}
    </>
  );
}
export function ProjectSchedules() {
  const controls = useSchedules();
  const { open, setOpen, busy, data, error, edit, setEdit, close, mutate } = controls;
  const t = useLabels();
  const row = edit === "new" ? undefined : edit;
  const outstanding = busy || controls.outstanding;
  return (
    <>
      <Button
        size="sm"
        variant="outline"
        data-desktop-busy={outstanding ? "true" : undefined}
        onClick={() => setOpen(true)}
      >
        {t("title")}
      </Button>
      <Modal
        {...TALL_MODAL_PROPS}
        size="lg"
        isOpen={open}
        onClose={() => {
          if (!busy) close();
        }}
        title={t(edit ? (row ? "edit" : "new") : "title")}
      >
        <div className="space-y-4">
          {error && <p role="alert">{t("unavailable")}</p>}
          {controls.mutationFailed && <p role="alert">{t("changed")}</p>}
          {!data && !error && <p role="status">{t("loading")}</p>}
          {data && edit && (
            <ProjectScheduleForm
              row={row}
              grants={data.grants}
              busy={busy}
              cancel={() => setEdit(undefined)}
              save={(plan) =>
                void mutate({ action: "save", plan, ...reference(row), approved: true })
              }
            />
          )}
          {data && !edit && <ScheduleList data={data} controls={controls} />}
        </div>
      </Modal>
      <ConfirmChange controls={controls} />
    </>
  );
}
