"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { resolveServerErrorMessage } from "@/lib/api/serverErrorMessage";
import {
  activePreset,
  applyLoadedRouterModels,
  applyPreset,
  applyRouterModel,
  emissaryDraftProblem,
  findRelease,
  patchEmissaryDraft,
  readEmissaryDraft,
  setLabelTargets,
  supportsEffort,
  type EmissaryConnectionOption,
  type EmissaryDraft,
  type EmissaryRelease,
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
import { emissaryProblemText, getI18nOrFallback } from "./comboPageHelpers";

/** Shared by the heading and the rows of the mapping. */
const MAPPING_COLUMNS = "md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)_9rem] md:gap-3";

type UpdateDraft = (next: EmissaryDraft) => void;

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

  const reset = useCallback(() => {
    request.current?.abort();
    setLoaded(null);
    setLoading(false);
    setError("");
  }, []);
  // The answer is about the steps that were sent, so other steps need a new load.
  const stepsKey = JSON.stringify(steps);
  useEffect(() => reset, [stepsKey, reset]);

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

function RouterModelBadges({
  t,
  release,
  isGone,
}: {
  t: any;
  release: EmissaryRelease | null;
  isGone: boolean;
}) {
  return (
    <div className="mt-1 flex flex-wrap gap-1 empty:hidden">
      {release?.routerModel.status === "deprecated" && (
        <Badge size="sm" variant="warning">
          {getI18nOrFallback(t, "emissaryDeprecated", "Deprecated")}
        </Badge>
      )}
      {release?.routerModel.stage === "beta" && (
        <Badge size="sm" variant="info">
          {getI18nOrFallback(t, "emissaryBeta", "Beta")}
        </Badge>
      )}
      {isGone && (
        <Badge size="sm" variant="warning">
          {getI18nOrFallback(t, "emissaryRouterModelGone", "No longer listed")}
        </Badge>
      )}
    </div>
  );
}

function RouterModelField({
  t,
  draft,
  onChange,
  loaded,
  release,
}: FieldProps & { loaded: EmissaryRouterModelsPayload | null; release: EmissaryRelease | null }) {
  const routerModels = loaded?.routerModels ?? [];
  // A saved router model that isn't loaded, or isn't listed any more, shows as its id.
  const saved = release || !draft.routerModel ? [] : [draft.routerModel];
  const pick = (id: string) => {
    const next = findRelease(loaded, id);
    if (next) onChange(applyRouterModel(draft, next.routerModel, next.suggested));
  };
  return (
    <div>
      <Select
        native
        label={getI18nOrFallback(t, "emissaryRouterModelLabel", "Router model")}
        value={draft.routerModel ?? ""}
        disabled={routerModels.length === 0}
        onChange={(event) => pick(event.target.value)}
        options={[
          ...saved.map((id) => ({ value: id, label: id })),
          ...routerModels.map(({ id, displayName }) => ({ value: id, label: displayName })),
        ]}
      />
      <RouterModelBadges t={t} release={release} isGone={loaded !== null && saved.length > 0} />
    </div>
  );
}

function PresetField({ t, draft, onChange, release }: FieldProps & { release: EmissaryRelease }) {
  const { routerModel, suggested } = release;
  const pick = (id: string) => {
    const preset = routerModel.presets.find((entry) => entry.id === id);
    if (preset) onChange(applyPreset(draft, preset, routerModel, suggested));
  };
  return (
    <Select
      native
      label={getI18nOrFallback(t, "emissaryPresetLabel", "Preset")}
      value={activePreset(draft, routerModel, suggested)?.id ?? ""}
      placeholder={getI18nOrFallback(t, "emissaryPresetCustom", "Custom")}
      onChange={(event) => pick(event.target.value)}
      options={routerModel.presets.map(({ id, name }) => ({ value: id, label: name }))}
    />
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
  const removeLabel = getI18nOrFallback(t, "emissaryRemoveModel", `Remove ${model}`, { model });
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

/**
 * Adds a combo model to a label. A menu alone would map every model an arrow key passes, so the
 * choice counts once it is added.
 */
function AddModel({
  t,
  label,
  placeholder,
  options,
  onAdd,
}: {
  t: any;
  label: string;
  placeholder: string;
  options: { value: string; label: string; disabled: boolean }[];
  onAdd: (model: string) => void;
}) {
  const [choice, setChoice] = useState("");
  // The chosen model can leave the menu, or be blocked by a load.
  const canAdd = options.some(({ value, disabled }) => value === choice && !disabled);
  return (
    <div className="flex items-center gap-1.5">
      <div className="min-w-0 flex-1">
        <Select
          native
          nativeSize="sm"
          aria-label={getI18nOrFallback(t, "emissaryAddModel", `Add a model for ${label}`, {
            label,
          })}
          value={canAdd ? choice : ""}
          placeholder={placeholder}
          onChange={(event) => setChoice(event.target.value)}
          options={options}
        />
      </div>
      <Button
        size="sm"
        variant="outline"
        disabled={!canAdd}
        onClick={() => {
          onAdd(choice);
          setChoice("");
        }}
      >
        {getI18nOrFallback(t, "emissaryAdd", "Add")}
      </Button>
    </div>
  );
}

/** The combo models picked for a label, and the menu that adds one. */
function TargetPicker({
  t,
  label,
  targets,
  suggested,
  comboModels,
  usageProblems,
  onTargets,
}: {
  t: any;
  label: string;
  targets: string[];
  suggested: string[];
  comboModels: string[];
  usageProblems: Record<string, string>;
  onTargets: (targets: string[]) => void;
}) {
  const noUsage = getI18nOrFallback(t, "emissaryNoUsage", "Can't report usage");
  const notInCombo = getI18nOrFallback(t, "emissaryNotInCombo", "Not in this combo");
  const problemOf = (model: string) => {
    if (!comboModels.includes(model)) return notInCombo;
    return usageProblems[model] ? noUsage : null;
  };
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      {targets.map((model) => (
        <MappedModel
          key={model}
          t={t}
          model={model}
          isSuggested={suggested.includes(model)}
          problem={problemOf(model)}
          onRemove={() => onTargets(targets.filter((target) => target !== model))}
        />
      ))}
      <AddModel
        t={t}
        label={label}
        placeholder={
          targets.length > 0
            ? getI18nOrFallback(t, "emissaryAddAnother", "Add another model")
            : getI18nOrFallback(t, "emissaryNotRouted", "Not routed")
        }
        onAdd={(model) => onTargets([...targets, model])}
        options={comboModels
          .filter((model) => !targets.includes(model))
          .map((model) => {
            const isBlocked = Boolean(usageProblems[model]);
            const text = isBlocked ? `${model} (${noUsage})` : model;
            return { value: model, label: text, disabled: isBlocked };
          })}
      />
    </div>
  );
}

interface MappingProps extends FieldProps {
  comboModels: string[];
  usageProblems: Record<string, string>;
  release: EmissaryRelease | null;
  /** The last effort flag of every label, also of those that aren't routed now. */
  efforts: Record<string, boolean>;
}

function LabelName({ t, label, release }: Pick<MappingProps, "t" | "release"> & { label: string }) {
  const isListed = !release || release.routerModel.models.some((model) => model.label === label);
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5 md:min-h-9">
      <span className="break-all font-mono text-xs font-semibold text-text-main">{label}</span>
      {release?.unpriced.includes(label) && (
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
  );
}

/** One Emissary label: the combo models it stands for and its effort flag. */
function LabelRow({
  t,
  draft,
  onChange,
  label,
  comboModels,
  usageProblems,
  release,
  efforts,
}: MappingProps & { label: string }) {
  const mapping = draft.models?.find((entry) => entry.label === label);
  const hasEfforts = release !== null && supportsEffort(release.routerModel, label);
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
      <LabelName t={t} label={label} release={release} />
      <TargetPicker
        t={t}
        label={label}
        targets={mapping?.targets ?? []}
        suggested={release?.suggested[label] ?? []}
        comboModels={comboModels}
        usageProblems={usageProblems}
        onTargets={(targets) =>
          onChange(setLabelTargets(draft, label, targets, hasEfforts && efforts[label]))
        }
      />
      <div className="flex items-center md:min-h-9">
        <Checkbox
          className="text-xs"
          label={getI18nOrFallback(t, "emissaryEffortLabel", "Effort routing")}
          checked={mapping?.effortRouting ?? false}
          disabled={!mapping || !hasEfforts}
          onChange={(event) => setEffort(event.target.checked)}
        />
      </div>
    </div>
  );
}

/** One row per label of the router model (or of the saved mapping), then the unusable models. */
function MappingRows(props: MappingProps) {
  const { t, draft, release, comboModels, usageProblems } = props;
  const mapped = (draft.models ?? []).flatMap(({ targets }) => targets);
  const unmapped = comboModels
    .filter((model) => !mapped.includes(model) && !usageProblems[model])
    .join(", ");
  const entries = [...(release?.routerModel.models ?? []), ...(draft.models ?? [])];
  const labels = [...new Set(entries.map(({ label }) => label))];
  const problems = Object.entries(usageProblems);
  return (
    <div className="mt-3">
      {mapped.length > 0 && unmapped && (
        <p className="mb-3 break-words text-xs text-warning">
          {getI18nOrFallback(
            t,
            "emissaryUnmapped",
            `Not mapped yet, so Emissary never picks: ${unmapped}`,
            { models: unmapped }
          )}
        </p>
      )}
      <div className={cn("hidden pb-1 text-xs text-text-muted md:grid", MAPPING_COLUMNS)}>
        <span>{getI18nOrFallback(t, "emissaryModelColumn", "Emissary model")}</span>
        <span>{getI18nOrFallback(t, "emissaryTargetsColumn", "Combo models")}</span>
      </div>
      {labels.map((label) => (
        <LabelRow key={label} {...props} label={label} />
      ))}
      {problems.length > 0 && (
        <ul className="my-3 space-y-1 text-xs text-warning">
          {problems.map(([model, message]) => (
            <li key={model}>
              <span className="break-all font-mono">{model}</span>: {message}
            </li>
          ))}
        </ul>
      )}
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
        error={isUnmapped ? emissaryProblemText(t, { field: "default", message: "" }) : undefined}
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
  return <p className="mt-3 text-xs text-warning">{emissaryProblemText(t, problem)}</p>;
}

function Notes({ t }: { t: any }) {
  return (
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
  );
}

/**
 * Combo-builder section for the `emissary` router: saved key, router model, the mapping of its
 * labels to this combo's models, and the options. Stored as `config.emissary`.
 */
export default function EmissarySettingsSection({
  t,
  value,
  steps = [],
  connections = [],
  onChange,
}: {
  t: any;
  value: unknown;
  /** The combo's own model steps. */
  steps?: EmissaryStep[];
  connections?: EmissaryConnectionOption[];
  onChange: UpdateDraft;
}) {
  const draft = readEmissaryDraft(value);
  const { loaded, loading, error, load, reset } = useRouterModels(t, draft, steps, onChange);
  const release = findRelease(loaded, draft.routerModel);
  const [efforts, setEfforts] = useState<Record<string, boolean>>({});
  const update: UpdateDraft = (next) => {
    const flags = (draft.models ?? []).map(({ label, effortRouting }) => [label, effortRouting]);
    setEfforts((known) => ({ ...known, ...Object.fromEntries(flags) }));
    onChange(next);
  };
  const fields = { t, draft, onChange: update };
  const pickKey = (connectionId: string | undefined) => {
    reset();
    onChange(patchEmissaryDraft(draft, { connectionId }));
  };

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
          onPick={pickKey}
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
          <div className="mt-3 grid grid-cols-1 items-start gap-3 md:grid-cols-2">
            <RouterModelField {...fields} loaded={loaded} release={release} />
            {release && release.routerModel.presets.length > 0 && (
              <PresetField {...fields} release={release} />
            )}
          </div>
          <MappingRows
            {...fields}
            comboModels={[...new Set(steps.map(({ model }) => model))]}
            usageProblems={loaded?.usageProblems ?? {}}
            release={release}
            efforts={efforts}
          />
          <OptionFields {...fields} />
          <AdvancedFields {...fields} />
        </>
      )}
      <DraftProblem t={t} draft={draft} />
      <Notes t={t} />
    </Card.Section>
  );
}
