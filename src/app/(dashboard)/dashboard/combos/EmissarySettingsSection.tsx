"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { resolveServerErrorMessage } from "@/lib/api/serverErrorMessage";
import {
  activePreset,
  applyLoadedRouterModels,
  applyPreset,
  applyRouterModel,
  emissaryDraftProblem,
  patchEmissaryDraft,
  readEmissaryDraft,
  setLabelTargets,
  supportsEffort,
  type EmissaryConnectionOption,
  type EmissaryDraft,
  type EmissaryRouterModelsPayload,
  type EmissaryStep,
} from "@/lib/combos/emissaryDraft";
import Badge from "@/shared/components/Badge";
import Button from "@/shared/components/Button";
import Card from "@/shared/components/Card";
import Checkbox from "@/shared/components/Checkbox";
import CollapsibleSection from "@/shared/components/CollapsibleSection";
import Icon from "@/shared/components/Icon";
import NumberInput from "@/shared/components/NumberInput";
import Select from "@/shared/components/Select";
import Toggle from "@/shared/components/Toggle";
import { cn } from "@/shared/utils/cn";
import { getI18nOrFallback } from "./comboPageHelpers";

/** Shared by the heading and the rows of the mapping. */
const MAPPING_COLUMNS = "md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_9rem] md:gap-3";

type UpdateDraft = (next: EmissaryDraft) => void;
type RouterModel = EmissaryRouterModelsPayload["routerModels"][number];

interface FieldProps {
  t: any;
  draft: EmissaryDraft;
  onChange: UpdateDraft;
}

/** `null` when the request was aborted. */
async function postRouterModels(
  body: { connectionId?: string; steps: EmissaryStep[] },
  signal: AbortSignal
): Promise<{ payload: EmissaryRouterModelsPayload } | { error: string } | null> {
  try {
    const response = await fetch("/api/combos/emissary/router-models", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal,
    });
    const answer = await response.json();
    if (signal.aborted) return null;
    return response.ok ? { payload: answer } : { error: resolveServerErrorMessage(answer, "") };
  } catch {
    return signal.aborted ? null : { error: "" };
  }
}

/** The router models of the current key, loaded on request only. */
function useRouterModels(
  t: any,
  draft: EmissaryDraft,
  steps: EmissaryStep[],
  onChange: UpdateDraft
) {
  const [loaded, setLoaded] = useState<EmissaryRouterModelsPayload | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const request = useRef<AbortController | null>(null);
  // The form can change while a load is running, so its answer goes into the latest draft.
  const latest = useRef({ draft, onChange });
  useEffect(() => {
    latest.current = { draft, onChange };
  });
  useEffect(() => () => request.current?.abort(), []);

  const load = async () => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setLoading(true);
    setError("");
    const { connectionId } = draft;
    const result = await postRouterModels({ connectionId, steps }, controller.signal);
    if (!result) return;
    setLoading(false);
    if ("error" in result) {
      const fallback = "Couldn't load the router models.";
      setError(result.error || getI18nOrFallback(t, "emissaryLoadFailed", fallback));
      return;
    }
    setLoaded(result.payload);
    latest.current.onChange(applyLoadedRouterModels(latest.current.draft, result.payload));
  };

  const reset = () => {
    request.current?.abort();
    setLoaded(null);
    setLoading(false);
    setError("");
  };

  return { loaded, loading, error, load, reset };
}

/** The saved key to use, or the link that adds one. */
function KeyField({
  t,
  connectionId = "",
  connections,
  onPick,
}: {
  t: any;
  connectionId?: string;
  connections: EmissaryConnectionOption[];
  onPick: (connectionId: string | undefined) => void;
}) {
  const isMissing = connectionId !== "" && !connections.some(({ id }) => id === connectionId);
  const missing = {
    value: connectionId,
    label: getI18nOrFallback(t, "emissaryKeyMissing", "Saved key (not available)"),
  };
  const environment = {
    value: "",
    label: getI18nOrFallback(
      t,
      "emissaryKeyEnvironment",
      "Server key (OMNIROUTE_EMISSARY_API_KEY)"
    ),
  };
  return (
    <div className="min-w-0 flex-1">
      {(connections.length > 0 || isMissing) && (
        <Select
          native
          label={getI18nOrFallback(t, "emissaryKeyLabel", "Emissary key")}
          value={connectionId}
          onChange={(event) => onPick(event.target.value || undefined)}
          options={[
            environment,
            ...connections.map(({ id, name }) => ({ value: id, label: name })),
            ...(isMissing ? [missing] : []),
          ]}
        />
      )}
      {connections.length === 0 && (
        <p className="mt-1 text-xs text-text-muted">
          {getI18nOrFallback(t, "emissaryNoKey", "No usable Emissary key is saved.")}{" "}
          <Link href="/dashboard/providers" className="underline">
            {getI18nOrFallback(t, "emissaryAddKey", "Add an Emissary key")}
          </Link>
        </p>
      )}
    </div>
  );
}

/** Router model with its release badges, and the presets it comes with. */
function RouterModelFields({
  t,
  draft,
  onChange,
  loaded,
  routerModel,
}: FieldProps & { loaded: EmissaryRouterModelsPayload | null; routerModel?: RouterModel }) {
  const routerModels = loaded?.routerModels ?? [];
  const saved = routerModel || !draft.routerModel ? [] : [draft.routerModel];
  const suggested = (routerModel && loaded?.suggestedMapping[routerModel.id]) ?? {};
  const pickRouterModel = (id: string) => {
    const next = routerModels.find((model) => model.id === id);
    if (next) onChange(applyRouterModel(draft, next, loaded?.suggestedMapping[id] ?? {}));
  };
  const pickPreset = (id: string) => {
    const preset = routerModel?.presets.find((entry) => entry.id === id);
    if (routerModel && preset) onChange(applyPreset(draft, preset, routerModel, suggested));
  };

  return (
    <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
      <div>
        <Select
          native
          label={getI18nOrFallback(t, "emissaryRouterModelLabel", "Router model")}
          value={draft.routerModel ?? ""}
          disabled={routerModels.length === 0}
          onChange={(event) => pickRouterModel(event.target.value)}
          options={[
            ...saved.map((id) => ({ value: id, label: id })),
            ...routerModels.map(({ id, displayName }) => ({ value: id, label: displayName })),
          ]}
        />
        <div className="mt-1 flex flex-wrap gap-1 empty:hidden">
          {routerModel?.status === "deprecated" && (
            <Badge size="sm" variant="warning">
              {getI18nOrFallback(t, "emissaryDeprecated", "Deprecated")}
            </Badge>
          )}
          {routerModel?.stage === "beta" && (
            <Badge size="sm" variant="info">
              {getI18nOrFallback(t, "emissaryBeta", "Beta")}
            </Badge>
          )}
          {loaded && saved.length > 0 && (
            <Badge size="sm" variant="warning">
              {getI18nOrFallback(t, "emissaryRouterModelGone", "No longer listed")}
            </Badge>
          )}
        </div>
      </div>
      {routerModel && routerModel.presets.length > 0 && (
        <Select
          native
          label={getI18nOrFallback(t, "emissaryPresetLabel", "Preset")}
          value={activePreset(draft, routerModel, suggested)?.id ?? ""}
          placeholder={getI18nOrFallback(t, "emissaryPresetCustom", "Custom")}
          onChange={(event) => pickPreset(event.target.value)}
          options={routerModel.presets.map(({ id, name }) => ({ value: id, label: name }))}
        />
      )}
    </div>
  );
}

/** One mapped combo model with what is known about it, and its remove button. */
function MappedModel({
  t,
  model,
  isSuggested,
  problem,
  onRemove,
}: {
  t: any;
  model: string;
  isSuggested: boolean;
  problem: string | null;
  onRemove: () => void;
}) {
  const removeLabel = `${getI18nOrFallback(t, "emissaryRemoveModel", "Remove")} ${model}`;
  return (
    <div className="flex min-h-9 items-center gap-1.5">
      <span className="min-w-0 break-all font-mono text-xs text-text-main">{model}</span>
      {isSuggested && (
        <Icon
          name="check"
          size={14}
          className="text-success"
          ariaLabel={getI18nOrFallback(t, "emissarySuggested", "Suggested")}
        />
      )}
      {problem && (
        <Badge size="sm" variant="warning">
          {problem}
        </Badge>
      )}
      <Button
        size="icon-sm"
        variant="ghost"
        onClick={onRemove}
        title={removeLabel}
        aria-label={removeLabel}
      >
        <Icon name="close" size={14} />
      </Button>
    </div>
  );
}

/** One Emissary label: the combo models it stands for and its effort flag. */
function LabelRow({
  t,
  draft,
  onChange,
  label,
  comboModels,
  loaded,
  routerModel,
}: FieldProps & {
  label: string;
  comboModels: string[];
  loaded: EmissaryRouterModelsPayload | null;
  routerModel?: RouterModel;
}) {
  const mapping = draft.models?.find((entry) => entry.label === label);
  const targets = mapping?.targets ?? [];
  const suggested = (routerModel && loaded?.suggestedMapping[routerModel.id]?.[label]) ?? [];
  const isUnpriced = routerModel && loaded?.unpricedLabels[routerModel.id]?.includes(label);
  const isListed = !routerModel || routerModel.models.some((model) => model.label === label);
  const noUsage = getI18nOrFallback(t, "emissaryNoUsage", "Can't report usage");
  const problemOf = (model: string) => {
    if (!comboModels.includes(model)) {
      return getI18nOrFallback(t, "emissaryNotInCombo", "Not in this combo");
    }
    return loaded?.usageProblems[model] ? noUsage : null;
  };
  const setTargets = (next: string[]) => onChange(setLabelTargets(draft, label, next));
  const setEffort = (effortRouting: boolean) =>
    onChange({
      ...draft,
      models: draft.models?.map((entry) =>
        entry.label === label ? { ...entry, effortRouting } : entry
      ),
    });

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "grid grid-cols-1 items-start gap-2 border-t border-border py-2",
        MAPPING_COLUMNS
      )}
    >
      <div className="flex min-w-0 flex-wrap items-center gap-1.5 md:min-h-9">
        <span className="break-all font-mono text-xs font-semibold text-text-main">{label}</span>
        {isUnpriced && (
          <Badge size="sm" variant="warning">
            {getI18nOrFallback(t, "emissaryUnpriced", "No catalog price")}
          </Badge>
        )}
        {!isListed && (
          <Badge size="sm" variant="warning">
            {getI18nOrFallback(t, "emissaryLabelGone", "Not in this router model")}
          </Badge>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        {targets.map((model) => (
          <MappedModel
            key={model}
            t={t}
            model={model}
            isSuggested={suggested.includes(model)}
            problem={problemOf(model)}
            onRemove={() => setTargets(targets.filter((target) => target !== model))}
          />
        ))}
        <Select
          native
          nativeSize="sm"
          aria-label={`${getI18nOrFallback(t, "emissaryAddModel", "Add a model for")} ${label}`}
          value=""
          placeholder={
            targets.length > 0
              ? getI18nOrFallback(t, "emissaryAddAnother", "Add another model")
              : getI18nOrFallback(t, "emissaryNotRouted", "Not routed")
          }
          onChange={(event) => setTargets([...targets, event.target.value])}
          options={comboModels
            .filter((model) => !targets.includes(model))
            .map((model) => {
              const isBlocked = Boolean(loaded?.usageProblems[model]);
              const text = isBlocked ? `${model} (${noUsage})` : model;
              return { value: model, label: text, disabled: isBlocked };
            })}
        />
      </div>
      <div className="flex items-center md:min-h-9">
        <Checkbox
          className="text-xs"
          label={getI18nOrFallback(t, "emissaryEffortLabel", "Effort routing")}
          checked={mapping?.effortRouting ?? false}
          disabled={!mapping || !routerModel || !supportsEffort(routerModel, label)}
          onChange={(event) => setEffort(event.target.checked)}
        />
      </div>
    </div>
  );
}

/** Default label, confidence and data retention. */
function OptionFields({ t, draft, onChange }: FieldProps) {
  const labels = (draft.models ?? []).map(({ label }) => label);
  const isUnmapped = draft.default !== undefined && !labels.includes(draft.default);
  const unmapped = isUnmapped
    ? [{ value: draft.default, label: draft.default, disabled: true }]
    : [];
  return (
    <div className="grid grid-cols-1 items-start gap-3 border-t border-border pt-3 md:grid-cols-3">
      <Select
        native
        label={getI18nOrFallback(t, "emissaryDefaultLabel", "Default")}
        value={draft.default ?? ""}
        error={
          isUnmapped
            ? getI18nOrFallback(t, "emissaryDefaultUnmapped", "Pick a default that is mapped.")
            : undefined
        }
        onChange={(event) => onChange(patchEmissaryDraft(draft, { default: event.target.value }))}
        options={[...labels.map((label) => ({ value: label, label })), ...unmapped]}
      />
      <NumberInput
        label={getI18nOrFallback(t, "emissaryConfidenceLabel", "Confidence")}
        hint={getI18nOrFallback(t, "emissaryConfidenceHint", "0 to 1. Not sent when empty.")}
        min={0}
        max={1}
        step={0.05}
        value={draft.confidence ?? null}
        onValueChange={(value) =>
          onChange(patchEmissaryDraft(draft, { confidence: value ?? undefined }))
        }
      />
      <Toggle
        className="md:mt-6"
        label={getI18nOrFallback(t, "emissaryZdrLabel", "Zero data retention at Emissary")}
        checked={draft.isZdr ?? true}
        onChange={(isZdr) => onChange(patchEmissaryDraft(draft, { isZdr }))}
      />
    </div>
  );
}

function AdvancedFields({ t, draft, onChange }: FieldProps) {
  return (
    <CollapsibleSection
      className="mt-3"
      defaultOpen={false}
      title={getI18nOrFallback(t, "emissaryAdvancedTitle", "Advanced")}
    >
      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-3">
        <NumberInput
          label={getI18nOrFallback(t, "emissaryTimeoutLabel", "Timeout (ms)")}
          min={100}
          max={5000}
          step={100}
          value={draft.timeoutMs ?? null}
          placeholder="3000"
          onValueChange={(value) =>
            onChange(patchEmissaryDraft(draft, { timeoutMs: value ?? undefined }))
          }
        />
        <NumberInput
          label={getI18nOrFallback(t, "emissaryCooldownLabel", "Cooldown (seconds)")}
          min={1}
          max={3600}
          value={draft.circuitBreakerCooldownSeconds ?? null}
          placeholder="30"
          onValueChange={(value) =>
            onChange(
              patchEmissaryDraft(draft, { circuitBreakerCooldownSeconds: value ?? undefined })
            )
          }
        />
        <Toggle
          className="md:mt-6"
          label={getI18nOrFallback(t, "emissaryBreakerLabel", "Circuit breaker")}
          checked={draft.circuitBreakerEnabled ?? true}
          onChange={(circuitBreakerEnabled) =>
            onChange(patchEmissaryDraft(draft, { circuitBreakerEnabled }))
          }
        />
      </div>
    </CollapsibleSection>
  );
}

/** Why the save would refuse the block. The default has its own message next to its field. */
function DraftProblem({ t, draft }: { t: any; draft: EmissaryDraft }) {
  const problem = emissaryDraftProblem(draft);
  if (!problem || problem.field === "default") return null;
  const texts: Record<string, string> = {
    routerModel: getI18nOrFallback(
      t,
      "emissaryNeedsRouterModel",
      "Load the router models, then pick one."
    ),
    models: getI18nOrFallback(
      t,
      "emissaryNeedsMapping",
      "Map at least one Emissary model to a model of this combo."
    ),
  };
  return (
    <p className="mt-3 text-xs text-warning">
      {texts[problem.field] ?? `${problem.field}: ${problem.message}`}
    </p>
  );
}

/**
 * Combo-builder section for the `emissary` router: saved key, router model, the mapping of its
 * labels to this combo's models, and the options. Stored as `config.emissary`.
 */
export default function EmissarySettingsSection({
  t,
  value,
  steps,
  connections,
  onChange,
}: {
  t: any;
  value: unknown;
  /** The combo's own model steps. */
  steps: EmissaryStep[];
  connections: EmissaryConnectionOption[];
  onChange: UpdateDraft;
}) {
  const draft = readEmissaryDraft(value);
  const { loaded, loading, error, load, reset } = useRouterModels(t, draft, steps, onChange);
  const routerModel = loaded?.routerModels.find(({ id }) => id === draft.routerModel);
  const comboModels = [...new Set(steps.map(({ model }) => model))];
  const labels = [
    ...new Set([...(routerModel?.models ?? []), ...(draft.models ?? [])].map(({ label }) => label)),
  ];
  const usageProblems = Object.entries(loaded?.usageProblems ?? {});
  const fields = { t, draft, onChange };

  return (
    <Card.Section>
      <p className="text-xs font-semibold text-text-main">
        {getI18nOrFallback(t, "emissaryRoutingTitle", "Emissary routing")}
      </p>
      <div className="mt-3 flex flex-col gap-3 md:flex-row md:items-end">
        <KeyField
          t={t}
          connectionId={draft.connectionId}
          connections={connections}
          onPick={(connectionId) => {
            reset();
            onChange(patchEmissaryDraft(draft, { connectionId }));
          }}
        />
        <Button variant="outline" onClick={load} loading={loading} disabled={loading}>
          {getI18nOrFallback(t, "emissaryLoad", "Load router models")}
        </Button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-xs text-error">
          {error}
        </p>
      )}
      {loaded?.routerModels.length === 0 && (
        <p className="mt-2 text-xs text-warning">
          {getI18nOrFallback(t, "emissaryNoRouterModels", "Emissary listed no router models.")}
        </p>
      )}

      {draft.routerModel && (
        <>
          <RouterModelFields {...fields} loaded={loaded} routerModel={routerModel} />
          <div className="mt-3">
            <div className={cn("hidden pb-1 text-xs text-text-muted md:grid", MAPPING_COLUMNS)}>
              <span>{getI18nOrFallback(t, "emissaryModelColumn", "Emissary model")}</span>
              <span>{getI18nOrFallback(t, "emissaryTargetsColumn", "Combo models")}</span>
            </div>
            {labels.map((label) => (
              <LabelRow
                key={label}
                {...fields}
                label={label}
                comboModels={comboModels}
                loaded={loaded}
                routerModel={routerModel}
              />
            ))}
          </div>
          {usageProblems.length > 0 && (
            <ul className="my-3 space-y-1 text-xs text-warning">
              {usageProblems.map(([model, message]) => (
                <li key={model}>
                  <span className="break-all font-mono">{model}</span>: {message}
                </li>
              ))}
            </ul>
          )}
          <OptionFields {...fields} />
          <AdvancedFields {...fields} />
        </>
      )}
      <DraftProblem t={t} draft={draft} />

      <div className="mt-3 space-y-1 text-xs text-text-muted">
        <p>
          {getI18nOrFallback(
            t,
            "emissaryPrivacyHint",
            "Each request's messages and tool definitions are sent to Emissary to pick a model. Tool URLs, headers and tokens, and image data, stay here. Emissary doesn't store your messages by default (zero data retention)."
          )}
        </p>
        <p>
          {getI18nOrFallback(
            t,
            "emissaryUsageHint",
            "Token usage is reported to Emissary after each response, and its fee is based on that. Models that can't report usage can't be used here. If Emissary is unavailable, the default model answers."
          )}
        </p>
      </div>
    </Card.Section>
  );
}
