"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import NumberInput from "@/shared/components/NumberInput";
import Select from "@/shared/components/Select";
import Textarea from "@/shared/components/Textarea";
import Toggle from "@/shared/components/Toggle";
import type { ProjectPlan, RunnerGrant, Schedule } from "@/lib/jobRegistry/projectPlan";

function template(grant: RunnerGrant): ProjectPlan {
  return {
    project: grant.project,
    model: grant.model,
    connection: grant.connection,
    runner: grant.runner,
    task: "",
    workspace: "worktree",
    deadline: 120,
    credits: Math.min(1, grant.limit),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    cron: "0 9 * * 1-5",
    notify: "changes",
    destination: "inbox",
    missed: "skip",
  };
}

interface Props {
  grants: RunnerGrant[];
  row?: Schedule;
  busy: boolean;
  cancel: () => void;
  save: (plan: ProjectPlan) => void;
}

interface Fields {
  grants: RunnerGrant[];
  grant?: RunnerGrant;
  plan: ProjectPlan;
  update: (fields: Partial<ProjectPlan>) => void;
}
function TaskFields({ grants, grant, plan, update }: Fields) {
  const t = useTranslations("orchestration.schedules");
  const choices = (...items: string[]) => items.map((value) => ({ value, label: t(value) }));
  return (
    <>
      <Select
        className="sm:col-span-2"
        native
        label={t("project")}
        value={plan.project}
        options={grants.map((g) => ({
          label: g.label + " · " + g.project.slice(0, 8),
          value: g.project,
        }))}
        onChange={(e) => {
          const next = grants.find((g) => g.project === e.target.value);
          if (next) update(template(next));
        }}
      />
      <p className="sm:col-span-2 text-sm break-words">
        {plan.runner === "git"
          ? t("git")
          : t("controller", { model: plan.model!, connection: plan.connection! })}
      </p>
      <Textarea
        fieldClassName="sm:col-span-2"
        label={t(plan.runner === "git" ? "label" : "task")}
        value={plan.task}
        required
        maxLength={4000}
        onChange={(e) => update({ task: e.target.value })}
      />
      <Select
        native
        label={t("workspace")}
        value={plan.workspace}
        options={grant?.current ? choices("worktree", "current") : choices("worktree")}
        onChange={(e) => update({ workspace: e.target.value as ProjectPlan["workspace"] })}
      />
      <Select
        native
        label={t("missed")}
        value={plan.missed}
        options={choices("skip", "once")}
        onChange={(e) => update({ missed: e.target.value as ProjectPlan["missed"] })}
      />
    </>
  );
}
function RunFields({ grant, plan, update }: Fields) {
  const t = useTranslations("orchestration.schedules");
  const choices = (...items: string[]) => items.map((value) => ({ value, label: t(value) }));
  return (
    <>
      <Input
        label={t("cron")}
        value={plan.cron}
        required
        maxLength={80}
        mono
        onChange={(e) => update({ cron: e.target.value })}
      />
      <Input
        label={t("timezone")}
        value={plan.timezone}
        required
        maxLength={64}
        onChange={(e) => update({ timezone: e.target.value })}
      />
      <NumberInput
        label={t("deadline")}
        required
        min={10}
        max={3600}
        value={plan.deadline}
        onValueChange={(value) => update({ deadline: value ?? Number.NaN })}
      />
      <NumberInput
        label={t("credits")}
        min={plan.runner === "git" ? 0 : 0.000001}
        max={grant?.limit}
        precision={6}
        step={0.01}
        required
        disabled={plan.runner === "git"}
        value={plan.credits}
        onValueChange={(value) => update({ credits: value ?? Number.NaN })}
      />
      <Select
        native
        label={t("notify")}
        value={plan.notify}
        options={choices("changes", "all", "quiet")}
        onChange={(e) => update({ notify: e.target.value as ProjectPlan["notify"] })}
      />
      <Select
        native
        label={t("destination")}
        value={plan.destination}
        options={choices("inbox", "file")}
        onChange={(e) => update({ destination: e.target.value as ProjectPlan["destination"] })}
      />
    </>
  );
}
function usePlan({ grants, row }: Props) {
  const [plan, setPlan] = useState(() => row?.plan ?? template(grants[0]));
  const [approved, setApproved] = useState(false);
  const [times, setTimes] = useState<number[]>([]);
  const [checking, setChecking] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const grant = grants.find(
    (g) =>
      g.project === plan.project &&
      g.model === plan.model &&
      g.connection === plan.connection &&
      g.runner === plan.runner
  );
  const update = (fields: Partial<ProjectPlan>) => {
    setApproved(false);
    if ("cron" in fields || "timezone" in fields) {
      setTimes([]);
      setInvalid(false);
    }
    setPlan({ ...plan, ...fields });
  };
  const preview = async () => {
    setChecking(true);
    setInvalid(false);
    setTimes([]);
    try {
      const response = await fetch("/api/jobs/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "preview", cron: plan.cron, timezone: plan.timezone }),
      });
      if (!response.ok) throw new Error("Invalid schedule");
      const { times } = await response.json();
      setTimes(times);
    } catch {
      setInvalid(true);
    } finally {
      setChecking(false);
    }
  };
  return { plan, grant, approved, setApproved, times, checking, invalid, update, preview };
}
function validLimits(plan: ProjectPlan, grant?: RunnerGrant) {
  if (!grant || !Number.isInteger(plan.deadline) || plan.deadline < 10 || plan.deadline > 3600)
    return false;
  return plan.runner === "git"
    ? plan.credits === 0
    : plan.credits > 0 && plan.credits <= grant.limit;
}

export function ProjectScheduleForm(props: Props) {
  const { grants, busy, cancel, save } = props;
  const t = useTranslations("orchestration.schedules");
  const { plan, grant, approved, setApproved, times, checking, invalid, update, preview } =
    usePlan(props);
  const fields = { plan, grant, grants, update };
  const ready = validLimits(plan, grant) && !!times.length && !!plan.task.trim();
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (approved && ready && !busy) save(plan);
      }}
    >
      <fieldset disabled={busy || checking} className="grid min-w-0 gap-4 sm:grid-cols-2">
        <TaskFields {...fields} />
        <RunFields {...fields} />
        <div className="sm:col-span-2 flex flex-wrap gap-3 items-center">
          <Button variant="outline" loading={checking} onClick={preview}>
            {t("preview")}
          </Button>
          <div aria-live="polite">
            {invalid && <p role="alert">{t("invalid")}</p>}
            {times.map((time) => (
              <p key={time}>
                {new Date(time).toLocaleString(undefined, {
                  timeZone: plan.timezone,
                  timeZoneName: "short",
                })}
              </p>
            ))}
          </div>
        </div>
        <Toggle
          className="sm:col-span-2"
          checked={approved}
          onChange={setApproved}
          disabled={!ready}
          label={t(plan.workspace === "current" ? "approveCurrent" : "approve")}
        />
        <div className="sm:col-span-2 flex gap-2 justify-end">
          <Button variant="ghost" onClick={cancel}>
            {t("cancel")}
          </Button>
          <Button type="submit" loading={busy} disabled={!approved || !ready}>
            {t("save")}
          </Button>
        </div>
      </fieldset>
    </form>
  );
}
