"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import {
  ORCHESTRATION_ROLES,
  type AgenticOrchestrationConfig,
  type OrchestrationReasoning,
  type OrchestrationRole,
} from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import Button from "@/shared/components/Button";
import SearchableSelectField from "@/shared/components/SearchableSelectField";
import Select from "@/shared/components/Select";
import Toggle from "@/shared/components/Toggle";
import { OrchestratorCompaction, OrchestratorLimits } from "./OrchestratorLimits";
import { disableEditorOrchestration, enableExplicitOrchestration } from "./orchestratorEditorState";

type Binding = NonNullable<NonNullable<AgenticOrchestrationConfig["roles"]>[OrchestrationRole]>;

export type OrchestrationTargetOption = {
  id: string;
  label: string;
  target: string;
  isModel: boolean;
  efforts: readonly string[];
  unavailable?: boolean;
};

type Props = {
  config?: AgenticOrchestrationConfig;
  targets: OrchestrationTargetOption[];
  hasIssue: boolean;
  onChange: (value: AgenticOrchestrationConfig, saveTargetIds?: boolean) => void;
  onRemoveReviewer: () => void;
  onManageTargets?: () => void;
};

function ReasoningSelect({
  value = { mode: "inherit" },
  efforts,
  onChange,
}: {
  value?: OrchestrationReasoning;
  efforts: string[];
  onChange: (value: OrchestrationReasoning) => void;
}) {
  const t = useTranslations("combos.orchestrator");
  const unavailable = value.mode === "explicit" && !efforts.includes(value.effort);
  const explicitEffort = value.mode === "explicit" ? value.effort : efforts[0];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Select
        native
        label={t("reasoningMode")}
        value={value.mode}
        hint={explicitEffort ? undefined : t("noEfforts")}
        options={[
          { value: "inherit", label: t("reasoningInherit") },
          { value: "provider-default", label: t("reasoningProviderDefault") },
          {
            value: "explicit",
            label: t("reasoningExplicit"),
            disabled: !explicitEffort,
          },
        ]}
        onChange={(event) => {
          const mode = event.currentTarget.value;
          if (mode === "explicit") {
            if (explicitEffort) onChange({ mode, effort: explicitEffort });
          } else if (mode === "inherit" || mode === "provider-default") {
            onChange({ mode });
          }
        }}
      />
      {value.mode === "explicit" && (
        <Select
          native
          label={t("effort")}
          value={value.effort}
          hint={unavailable ? t("effortUnavailable") : t("effortHint")}
          options={[
            ...efforts.map((effort) => ({ value: effort, label: effort })),
            ...(unavailable
              ? [
                  {
                    value: value.effort,
                    label: t("unavailableEffortValue", { effort: value.effort }),
                  },
                ]
              : []),
          ]}
          onChange={(event) => onChange({ mode: "explicit", effort: event.currentTarget.value })}
        />
      )}
    </div>
  );
}

function TargetOrder({
  ids,
  targetsById,
  onChange,
}: {
  ids: string[];
  targetsById: ReadonlyMap<string, OrchestrationTargetOption>;
  onChange: (ids: string[]) => void;
}) {
  const t = useTranslations("combos.orchestrator");
  const move = (from: number, to: number) => {
    const next = [...ids];
    [next[from], next[to]] = [next[to], next[from]];
    onChange(next);
  };
  return (
    <ol className="space-y-1">
      {ids.map((id, index) => {
        const target = targetsById.get(id);
        const label = target?.label ?? t("removedTarget");
        return (
          <li
            key={`${id}-${index}`}
            className="flex items-center gap-1 rounded-md bg-surface px-2 py-1 text-xs"
          >
            <span className="shrink-0 text-text-muted">{index + 1}.</span>
            <span className="min-w-0 flex-1 break-words">
              {label}
              {target?.unavailable && (
                <span className="ml-1 text-text-muted">{t("unavailableTarget")}</span>
              )}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={index === 0}
              aria-label={t("moveEarlier", { label })}
              onClick={() => move(index, index - 1)}
              icon="keyboard_arrow_up"
            />
            <Button
              variant="ghost"
              size="icon-sm"
              disabled={index === ids.length - 1}
              aria-label={t("moveLater", { label })}
              onClick={() => move(index, index + 1)}
              icon="keyboard_arrow_down"
            />
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={t("removeTarget", { label })}
              onClick={() => onChange(ids.filter((_, n) => n !== index))}
              icon="close"
            />
          </li>
        );
      })}
    </ol>
  );
}

function RoleTargets({
  role,
  binding,
  targets,
  onChange,
}: {
  role: OrchestrationRole;
  binding?: Binding;
  targets: OrchestrationTargetOption[];
  onChange: (binding: Binding, saveTargetIds?: boolean) => void;
}) {
  const t = useTranslations("combos.orchestrator");
  const targetStepIds = binding?.targetStepIds ?? [];
  const selectedIds = new Set(targetStepIds);
  const targetsById = new Map(targets.map((target) => [target.id, target]));
  const available = targets.filter((target) => !selectedIds.has(target.id) && !target.unavailable);
  const efforts = [
    ...new Set(
      targets
        .filter((target) => selectedIds.has(target.id) && !target.unavailable)
        .flatMap((target) => target.efforts)
    ),
  ];
  const updateOrder = (ids: string[], saveTargetIds?: boolean) =>
    onChange({ ...binding, targetStepIds: ids }, saveTargetIds);
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3">
      <legend className="px-1 text-sm font-medium">{t(role)}</legend>
      <p className="text-xs text-text-muted">{t(`${role}Hint`)}</p>
      {targetStepIds.length === 0 && (
        <p className="text-xs text-text-muted">{t("targetsRequired")}</p>
      )}
      <TargetOrder ids={targetStepIds} targetsById={targetsById} onChange={updateOrder} />
      <SearchableSelectField
        label={t("addRoleTarget", { role: t(role) })}
        aria-label={t("addRoleTarget", { role: t(role) })}
        placeholder={t("chooseTarget")}
        value=""
        disabled={targetStepIds.length >= 16 || available.length === 0}
        options={available.map(({ id, label, target }) => ({
          value: id,
          label,
          description: target === label ? undefined : target,
        }))}
        onValueChange={(id) => updateOrder([...targetStepIds, id], true)}
      />
      <ReasoningSelect
        value={binding?.reasoning}
        efforts={efforts}
        onChange={(reasoning) => onChange({ targetStepIds, reasoning })}
      />
    </fieldset>
  );
}

function ExplicitRoles({
  config,
  targets,
  onChange,
  onRemoveReviewer,
  onManageTargets,
}: Pick<Props, "targets" | "onChange" | "onRemoveReviewer" | "onManageTargets"> & {
  config: AgenticOrchestrationConfig;
}) {
  const t = useTranslations("combos.orchestrator");
  const reviewer = config.roles?.reviewer;
  const boundIds = new Set(
    ORCHESTRATION_ROLES.flatMap((role) => config.roles?.[role]?.targetStepIds ?? [])
  );
  const unassigned = targets.filter(({ id }) => !boundIds.has(id));
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <p className="text-xs text-text-muted">{t("targetHelp")}</p>
        {onManageTargets && (
          <Button size="sm" variant="ghost" onClick={onManageTargets}>
            {t("manageTargets")}
          </Button>
        )}
      </div>
      {unassigned.length > 0 && (
        <p className="text-xs text-text-muted">
          {t("unassignedTargets", {
            targets: unassigned.map(({ label }) => label).join(", "),
          })}
        </p>
      )}
      <Toggle
        label={t("enableReviewer")}
        description={t("reviewerBufferHelp")}
        checked={Boolean(reviewer)}
        onChange={(checked) =>
          checked
            ? onChange({
                ...config,
                roles: { ...config.roles, reviewer: { targetStepIds: [] } },
              })
            : onRemoveReviewer()
        }
      />
      {ORCHESTRATION_ROLES.map((role) =>
        role !== "reviewer" || reviewer ? (
          <RoleTargets
            key={role}
            role={role}
            binding={config.roles?.[role]}
            targets={targets}
            onChange={(binding, saveTargetIds) =>
              onChange({ ...config, roles: { ...config.roles, [role]: binding } }, saveTargetIds)
            }
          />
        ) : null
      )}
    </>
  );
}

export default function OrchestratorSettings({
  config,
  targets,
  hasIssue,
  onChange,
  onRemoveReviewer,
  onManageTargets,
}: Props) {
  const t = useTranslations("combos.orchestrator");
  const titleId = useId();
  const enabled = config?.enabled === true;
  const legacy = enabled && config.version !== 2;
  const enable = () => onChange(enableExplicitOrchestration(config, targets), true);
  return (
    <section
      aria-labelledby={titleId}
      className="mt-4 space-y-3 rounded-lg border border-border p-3"
    >
      <h3 id={titleId} className="ci-heading" data-size="sm">
        {t("title")}
      </h3>
      <Toggle
        label={t("enabled")}
        checked={enabled}
        onChange={(checked) => {
          if (checked) enable();
          else if (config) onChange(disableEditorOrchestration(config));
        }}
      />
      {!enabled && config?.enabled === false && (
        <div className="text-xs text-text-muted">
          <p>{t("ordinarySequence")}</p>
          <ol className="ml-4 list-decimal">
            {targets.map(({ id, label }) => (
              <li key={id} className="break-words">
                {label}
              </li>
            ))}
          </ol>
        </div>
      )}
      {enabled && (
        <>
          <p className="text-xs text-text-muted">{t("toolsHelp")}</p>
          {legacy ? (
            <div className="space-y-2">
              <p className="text-xs text-text-muted">{t("legacyHelp")}</p>
              <Button size="sm" variant="secondary" onClick={enable}>
                {t("upgrade")}
              </Button>
            </div>
          ) : (
            <ExplicitRoles
              config={config}
              targets={targets}
              onChange={onChange}
              onRemoveReviewer={onRemoveReviewer}
              onManageTargets={onManageTargets}
            />
          )}
          <OrchestratorLimits config={config} onChange={onChange} />
          <OrchestratorCompaction
            config={config}
            models={targets.filter(({ isModel }) => isModel).map(({ target }) => target)}
            onChange={onChange}
          />
          {hasIssue && (
            <p role="status" className="text-xs text-text-muted">
              {t("validation")}
            </p>
          )}
        </>
      )}
    </section>
  );
}
