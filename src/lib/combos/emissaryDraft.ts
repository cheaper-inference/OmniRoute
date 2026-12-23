/**
 * Combo-builder draft helpers for the `emissary` router's `config.emissary` block. Client-safe.
 * A draft can be incomplete while the form is being filled in; an empty field is left out of it,
 * because the schema coerces `""` and `null` to 0. It never holds a key or a URL.
 */
import type { EmissaryRouterModel } from "@omniroute/open-sse/services/emissary/client.ts";
import {
  EMISSARY_PROVIDER_ID,
  emissaryRoutingConfigSchema,
  type EmissaryRoutingConfig,
} from "@omniroute/open-sse/services/emissary/schema.ts";

import { pickDisplayValue } from "@/shared/utils/maskEmail";

import { getComboModelString, type ComboModelStep } from "./steps";

export const EMISSARY_ROUTER_STRATEGY = "emissary";

export type EmissaryDraft = Partial<EmissaryRoutingConfig>;
type EmissaryMapping = EmissaryRoutingConfig["models"][number];
type EmissaryPreset = EmissaryRouterModel["presets"][number];
/** Label -> the combo's models that look like it. */
type SuggestedTargets = Record<string, string[]>;

/** The 200 answer of `POST /api/combos/emissary/router-models`. */
export interface EmissaryRouterModelsPayload {
  default: string | null;
  routerModels: EmissaryRouterModel[];
  suggestedMapping: Record<string, SuggestedTargets>;
  unpricedLabels: Record<string, string[]>;
  usageProblems: Record<string, string>;
}

/** What Emissary says about the draft's router model, once loaded. */
export interface EmissaryRelease {
  routerModel: EmissaryRouterModel;
  suggested: SuggestedTargets;
  unpriced: string[];
}

export interface EmissaryConnectionOption {
  id: string;
  name: string;
}

/** The step fields the router-models route accepts; it refuses any other. */
export interface EmissaryStep {
  model: string;
  providerId?: string;
  connectionId?: string;
  allowedConnectionIds?: string[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function withoutUndefined<T extends object>(fields: T): T {
  return Object.fromEntries(Object.entries(fields).filter(([, value]) => value !== undefined)) as T;
}

function readMapping(value: unknown): EmissaryMapping[] {
  if (!isRecord(value) || typeof value.label !== "string" || !Array.isArray(value.targets)) {
    return [];
  }
  const targets = value.targets.filter((target) => typeof target === "string");
  return [{ label: value.label, targets, effortRouting: value.effortRouting === true }];
}

/** Read `config.emissary` into a draft, ignoring unknown fields and values of the wrong type. */
export function readEmissaryDraft(value: unknown): EmissaryDraft {
  const raw = isRecord(value) ? value : {};
  const text = (field: unknown) => (typeof field === "string" ? field : undefined);
  const number = (field: unknown) => (typeof field === "number" ? field : undefined);
  const flag = (field: unknown) => (typeof field === "boolean" ? field : undefined);
  return withoutUndefined<EmissaryDraft>({
    connectionId: text(raw.connectionId),
    routerModel: text(raw.routerModel),
    models: Array.isArray(raw.models) ? raw.models.flatMap(readMapping) : undefined,
    default: text(raw.default),
    confidence: number(raw.confidence),
    isZdr: flag(raw.isZdr),
    timeoutMs: number(raw.timeoutMs),
    circuitBreakerEnabled: flag(raw.circuitBreakerEnabled),
    circuitBreakerCooldownSeconds: number(raw.circuitBreakerCooldownSeconds),
  });
}

/** Merge a patch; a field set to `undefined` is removed. */
export function patchEmissaryDraft(draft: EmissaryDraft, patch: EmissaryDraft): EmissaryDraft {
  return withoutUndefined({ ...draft, ...patch });
}

export function findRelease(
  payload: EmissaryRouterModelsPayload | null,
  id: string | undefined
): EmissaryRelease | null {
  const routerModel = payload?.routerModels.find((model) => model.id === id);
  if (!payload || !routerModel) return null;
  return {
    routerModel,
    suggested: payload.suggestedMapping[routerModel.id] ?? {},
    unpriced: payload.unpricedLabels[routerModel.id] ?? [],
  };
}

export function supportsEffort(routerModel: EmissaryRouterModel, label: string): boolean {
  return routerModel.models.some((model) => model.label === label && model.efforts.length > 0);
}

/**
 * Route the preset's labels with its default, confidence and effort flags. Targets already picked
 * for a label are kept, the others come from the suggestions, and a label without any is left out.
 */
export function applyPreset(
  draft: EmissaryDraft,
  preset: Pick<EmissaryPreset, "models" | "default" | "effortRouting" | "confidence">,
  routerModel: EmissaryRouterModel,
  suggested: SuggestedTargets
): EmissaryDraft {
  const labels = [...new Set(preset.models)];
  const picked = new Map((draft.models ?? []).map(({ label, targets }) => [label, targets]));
  const taken = new Set(labels.flatMap((label) => picked.get(label) ?? []));
  const models = labels.flatMap((label): EmissaryMapping[] => {
    const targets =
      picked.get(label) ?? (suggested[label] ?? []).filter((target) => !taken.has(target));
    if (targets.length === 0) return [];
    const effortRouting =
      preset.effortRouting.includes(label) && supportsEffort(routerModel, label);
    return [{ label, targets, effortRouting }];
  });
  const defaultIsRouted = models.some(({ label }) => label === preset.default);
  return patchEmissaryDraft(draft, {
    routerModel: routerModel.id,
    models,
    default: defaultIsRouted ? preset.default : models[0]?.label,
    confidence: preset.confidence ?? routerModel.recommendedConfidence ?? draft.confidence,
  });
}

/** Switch to a router model: its first preset, else every label with a pick or a suggestion. */
export function applyRouterModel(
  draft: EmissaryDraft,
  routerModel: EmissaryRouterModel,
  suggested: SuggestedTargets
): EmissaryDraft {
  const everyLabel = {
    models: routerModel.models.map(({ label }) => label),
    default: draft.default ?? "",
    effortRouting: (draft.models ?? []).flatMap((entry) =>
      entry.effortRouting ? [entry.label] : []
    ),
    confidence: null,
  };
  return applyPreset(draft, routerModel.presets[0] ?? everyLabel, routerModel, suggested);
}

/** The preset the draft still equals; `undefined` once the user changed something it sets. */
export function activePreset(
  draft: EmissaryDraft,
  routerModel: EmissaryRouterModel,
  suggested: SuggestedTargets
): EmissaryPreset | undefined {
  const settings = ({ models = [], default: fallback, confidence }: EmissaryDraft) =>
    JSON.stringify([
      fallback,
      confidence,
      models.map(({ label, targets, effortRouting }) => [label, targets, effortRouting]).sort(),
    ]);
  const current = settings(draft);
  return routerModel.presets.find(
    (preset) => settings(applyPreset(draft, preset, routerModel, suggested)) === current
  );
}

/**
 * Map a label to these combo models, taking them away from other labels; an empty list unroutes
 * it. The default is left alone even when its label is unrouted, so it can't change unnoticed.
 * `effortRouting` is for a label that wasn't routed.
 */
export function setLabelTargets(
  draft: EmissaryDraft,
  label: string,
  targets: string[],
  effortRouting = false
): EmissaryDraft {
  const current = draft.models ?? [];
  const isRouted = current.some((entry) => entry.label === label);
  const models = (isRouted ? current : [...current, { label, targets, effortRouting }])
    .map((entry) => ({
      ...entry,
      targets:
        entry.label === label
          ? targets
          : entry.targets.filter((target) => !targets.includes(target)),
    }))
    .filter((entry) => entry.targets.length > 0);
  return patchEmissaryDraft(draft, { models, default: draft.default ?? models[0]?.label });
}

/** A new draft starts on Emissary's default router model; a saved one keeps its mapping. */
export function applyLoadedRouterModels(
  draft: EmissaryDraft,
  payload: EmissaryRouterModelsPayload
): EmissaryDraft {
  if (draft.routerModel) {
    const saved = findRelease(payload, draft.routerModel);
    if (!saved) return draft;
    const models = draft.models?.map((entry) => ({
      ...entry,
      effortRouting: entry.effortRouting && supportsEffort(saved.routerModel, entry.label),
    }));
    return patchEmissaryDraft(draft, { models });
  }
  const first =
    findRelease(payload, payload.default ?? undefined) ??
    findRelease(payload, payload.routerModels[0]?.id);
  return first ? applyRouterModel(draft, first.routerModel, first.suggested) : draft;
}

/** What the save would refuse in this block, checked with the same schema. */
export function emissaryDraftProblem(
  draft: EmissaryDraft
): { field: string; message: string } | null {
  const issue = emissaryRoutingConfigSchema.safeParse(draft).error?.issues[0];
  return issue ? { field: issue.path.join("."), message: issue.message } : null;
}

/**
 * The first mapped model that left the combo. Models that differ only in the provider prefix can be
 * the same one under an alias, which only the save can tell.
 */
function removedTarget({ models = [] }: EmissaryDraft, steps: unknown[]): string | undefined {
  const modelId = (model: string) => model.slice(model.indexOf("/") + 1);
  const inCombo = new Set(toEmissarySteps(steps).map(({ model }) => modelId(model)));
  return models.flatMap(({ targets }) => targets).find((target) => !inCombo.has(modelId(target)));
}

/**
 * What keeps a plan from being saved while the `emissary` router is in use: an unfinished block, or
 * a mapped model that left the combo (field `targets`, with the model as the message).
 */
export function emissarySaveProblem(
  plan: { models: unknown[]; strategy: string; config: Record<string, unknown> } | undefined
): { field: string; message: string } | null {
  if (!plan || plan.models.length === 0 || plan.strategy !== "auto") return null;
  const { routerStrategy, emissary } = plan.config;
  if (routerStrategy !== EMISSARY_ROUTER_STRATEGY) return null;
  const draft = readEmissaryDraft(emissary);
  const removed = removedTarget(draft, plan.models);
  return emissaryDraftProblem(draft) ?? (removed ? { field: "targets", message: removed } : null);
}

/** The config patch for picking a router strategy: a first-time `emissary` gets the first key. */
export function routerStrategyPatch(
  routerStrategy: string,
  config: Record<string, unknown>,
  connections: EmissaryConnectionOption[] = []
): Record<string, unknown> {
  const isNew = routerStrategy === EMISSARY_ROUTER_STRATEGY && config.emissary === undefined;
  return isNew && connections[0]
    ? { routerStrategy, emissary: { connectionId: connections[0].id } }
    : { routerStrategy };
}

/**
 * Make each block one the save accepts, because the schema checks it under every strategy and would
 * refuse the combo for something the user can't see. Fields the form doesn't know are removed, and
 * an unfinished block is left out. While `emissary` is in use, `emissarySaveProblem` stops the save
 * of an unfinished one first.
 */
export function cleanEmissaryBlocks<
  T extends Record<string, { config?: Record<string, unknown> } | undefined>,
>(drafts: T): T {
  return Object.fromEntries(
    Object.entries(drafts).map(([endpoint, draft]) => {
      const emissary = draft?.config?.emissary;
      if (emissary === undefined || emissaryRoutingConfigSchema.safeParse(emissary).success) {
        return [endpoint, draft];
      }
      const known = readEmissaryDraft(emissary);
      const config = withoutUndefined({
        ...draft?.config,
        emissary: emissaryDraftProblem(known) ? undefined : known,
      });
      return [endpoint, { ...draft, config }];
    })
  ) as T;
}

/** The combo's own model steps; combo references and wildcards can't be mapped. */
export function toEmissarySteps(steps: unknown[]): EmissaryStep[] {
  return steps.flatMap((step) => {
    if (isRecord(step) && step.kind !== undefined && step.kind !== "model") return [];
    const model = getComboModelString(step);
    if (!model || model.includes("*")) return [];
    const { providerId, connectionId, allowedConnectionIds } = step as Partial<ComboModelStep>;
    return [
      withoutUndefined({
        model,
        providerId: providerId || undefined,
        connectionId: connectionId || undefined,
        allowedConnectionIds: allowedConnectionIds?.length ? allowedConnectionIds : undefined,
      }),
    ];
  });
}

/** Saved Emissary keys as id and display name; nothing else of a connection reaches the form. */
export function toEmissaryConnections(
  connections: unknown[],
  showEmails: boolean
): EmissaryConnectionOption[] {
  return connections.flatMap((connection) => {
    if (!isRecord(connection) || connection.provider !== EMISSARY_PROVIDER_ID) return [];
    const id = String(connection.id);
    const names = [connection.name, connection.email].filter((name) => typeof name === "string");
    return [{ id, name: pickDisplayValue(names, showEmails, `Account #${id.slice(0, 6)}`) }];
  });
}
