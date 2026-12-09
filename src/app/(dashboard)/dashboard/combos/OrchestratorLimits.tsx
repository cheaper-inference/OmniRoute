"use client";

import { useTranslations } from "next-intl";
import type { AgenticOrchestrationConfig } from "@omniroute/open-sse/services/combo/orchestrationRoles.ts";
import Input from "@/shared/components/Input";
import SearchableSelectField from "@/shared/components/SearchableSelectField";
import Toggle from "@/shared/components/Toggle";

type Props = {
  config: AgenticOrchestrationConfig;
  onChange: (value: AgenticOrchestrationConfig) => void;
};

type NumberSettingProps = {
  label: string;
  value: number | undefined;
  fallback?: number;
  min: number;
  max?: number;
  step?: number | "any";
  hint?: string;
  onChange: (value: number | undefined) => void;
};

function NumberSetting({ value, fallback, onChange, ...input }: NumberSettingProps) {
  const t = useTranslations("combos.orchestrator");
  const invalid =
    value !== undefined &&
    (value < input.min ||
      (input.max !== undefined && value > input.max) ||
      ((input.step ?? 1) === 1 && !Number.isInteger(value)));
  return (
    <Input
      {...input}
      type="number"
      value={value ?? ""}
      placeholder={fallback === undefined ? undefined : String(fallback)}
      error={invalid ? t("invalidNumber") : undefined}
      onChange={(event) => {
        const { valueAsNumber } = event.currentTarget;
        onChange(Number.isFinite(valueAsNumber) ? valueAsNumber : undefined);
      }}
    />
  );
}

export function OrchestratorLimits({ config, onChange }: Props) {
  const t = useTranslations("combos.orchestrator");
  const limits = config.limits ?? {};
  return (
    <fieldset className="space-y-2">
      <legend className="text-sm font-medium">{t("limits")}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <NumberSetting
          label={t("maxToolRounds")}
          fallback={8}
          value={config.maxToolRounds}
          min={1}
          max={32}
          onChange={(maxToolRounds) => onChange({ ...config, maxToolRounds })}
        />
        {config.version === 2 && (
          <>
            <NumberSetting
              label={t("maxUpstreamCalls")}
              fallback={16}
              value={limits.maxUpstreamCalls}
              min={1}
              max={128}
              onChange={(maxUpstreamCalls) =>
                onChange({ ...config, limits: { ...limits, maxUpstreamCalls } })
              }
            />
            <NumberSetting
              label={t("maxDuration")}
              fallback={180}
              value={limits.maxDurationMs === undefined ? undefined : limits.maxDurationMs / 1000}
              min={1}
              max={600}
              step={0.001}
              onChange={(seconds) =>
                onChange({
                  ...config,
                  limits: {
                    ...limits,
                    maxDurationMs: seconds === undefined ? undefined : Math.round(seconds * 1000),
                  },
                })
              }
            />
            <NumberSetting
              label={t("maxEstimatedCost")}
              hint={t("maxEstimatedCostHint")}
              value={limits.maxEstimatedCostUsd}
              min={Number.MIN_VALUE}
              step="any"
              onChange={(maxEstimatedCostUsd) =>
                onChange({ ...config, limits: { ...limits, maxEstimatedCostUsd } })
              }
            />
            {config.roles?.reviewer && (
              <NumberSetting
                label={t("maxRevisions")}
                fallback={1}
                value={config.review?.maxRevisions}
                min={0}
                max={2}
                onChange={(maxRevisions) => onChange({ ...config, review: { maxRevisions } })}
              />
            )}
          </>
        )}
      </div>
    </fieldset>
  );
}

type CompactionConfig = NonNullable<AgenticOrchestrationConfig["contextCompaction"]>;

function ModelCompactionOverrides({
  compaction,
  models,
  update,
}: {
  compaction: CompactionConfig;
  models: string[];
  update: (patch: CompactionConfig) => void;
}) {
  const t = useTranslations("combos.orchestrator");
  const overrides = compaction.modelMaxChars ?? {};
  const availableModels = [...new Set(models)].filter(
    (model) => model && !Object.hasOwn(overrides, model)
  );
  return (
    <>
      {Object.entries(overrides).map(([model, value]) => (
        <NumberSetting
          key={model}
          label={t("compactionModelThreshold", { model })}
          value={value}
          min={10000}
          max={4000000}
          onChange={(next) => {
            const modelMaxChars = { ...overrides };
            if (next === undefined) delete modelMaxChars[model];
            else modelMaxChars[model] = next;
            update({ modelMaxChars });
          }}
        />
      ))}
      {availableModels.length > 0 && (
        <SearchableSelectField
          label={t("compactionAddOverride")}
          aria-label={t("compactionAddOverride")}
          value=""
          placeholder={t("compactionChooseModel")}
          options={availableModels.map((model) => ({ value: model, label: model }))}
          onValueChange={(model) =>
            update({
              modelMaxChars: {
                ...overrides,
                [model]: compaction.defaultMaxChars ?? 400000,
              },
            })
          }
        />
      )}
    </>
  );
}

export function OrchestratorCompaction({ config, models, onChange }: Props & { models: string[] }) {
  const t = useTranslations("combos.orchestrator");
  const compaction = config.contextCompaction ?? {};
  const update = (patch: AgenticOrchestrationConfig["contextCompaction"]) =>
    onChange({ ...config, contextCompaction: { ...compaction, ...patch } });
  return (
    <fieldset className="space-y-2">
      <legend className="sr-only">{t("compaction")}</legend>
      <Toggle
        label={t("compaction")}
        description={t("compactionHint")}
        checked={compaction.enabled === true}
        onChange={(enabled) => update({ enabled })}
      />
      {compaction.enabled && (
        <div className="grid gap-3 sm:grid-cols-2">
          <NumberSetting
            label={t("compactionThreshold")}
            fallback={400000}
            value={compaction.defaultMaxChars}
            min={10000}
            max={4000000}
            onChange={(defaultMaxChars) => update({ defaultMaxChars })}
          />
          <NumberSetting
            label={t("compactionTarget")}
            fallback={72}
            value={
              compaction.targetRatio === undefined
                ? undefined
                : Math.round(compaction.targetRatio * 10000) / 100
            }
            min={25}
            max={95}
            step={0.01}
            onChange={(percent) =>
              update({ targetRatio: percent === undefined ? undefined : percent / 100 })
            }
          />
          <NumberSetting
            label={t("compactionEvidence")}
            fallback={24000}
            value={compaction.toolResultMaxChars}
            min={1000}
            max={500000}
            onChange={(toolResultMaxChars) => update({ toolResultMaxChars })}
          />
          <ModelCompactionOverrides compaction={compaction} models={models} update={update} />
        </div>
      )}
    </fieldset>
  );
}
