import { ALIAS_TO_PROVIDER_ID } from "@omniroute/open-sse/services/providerAlias.ts";
import { getDbInstance } from "../core";
import { getModelCatalogCacheVersion } from "../readCache";
import { normalizeSyncedAvailableModels } from "./synced";
import { getKeyValue } from "./shared";
import { CI_INPUT_MODALITIES } from "@/shared/constants/cheaperInferenceInputModalities";

// ALIAS_TO_PROVIDER_ID defines agy as the short alias for antigravity. The two cards store
// synced catalogs under different IDs, so each model is also indexed under its sibling ID (#22781).
const AGY_ALIAS = "agy";
const SIBLING_PROVIDER_IDS = new Map<string, string>([
  [AGY_ALIAS, ALIAS_TO_PROVIDER_ID[AGY_ALIAS]],
  [ALIAS_TO_PROVIDER_ID[AGY_ALIAS], AGY_ALIAS],
]);

export type InputModalityMap = ReadonlyMap<string, ReadonlyMap<string, readonly string[]>> & {
  /** Model → live Codex connection IDs. Partial evidence, not a complete file allowlist. */
  readonly codexAudio?: ReadonlyMap<string, ReadonlySet<string>>;
};
let cache: { version: number; values: InputModalityMap } | undefined;

type AddModalities = (key: string, id: string, inputs: string[]) => void;

/** Index modalities under the sibling account and provider keys. */
function addUnderSiblingProvider(
  add: AddModalities,
  key: string,
  provider: string,
  id: string,
  inputs: string[]
): void {
  const sibling = SIBLING_PROVIDER_IDS.get(provider);
  if (!sibling) return;
  const suffix = key.includes(":") ? key.slice(key.indexOf(":")) : "";
  if (suffix) add(`${sibling}${suffix}`, id, inputs);
  add(sibling, id, inputs);
}

/** Read model input declarations with both account-specific and provider-wide lookup keys. */
export function listInputModalities(): InputModalityMap {
  const values = new Map<string, Map<string, string[]>>();
  const codexAudio = new Map<string, Set<string>>();
  const add = (key: string, id: string, inputs: string[]) => {
    const models = values.get(key) ?? new Map<string, string[]>();
    models.set(id, [...new Set([...(models.get(id) ?? []), ...inputs])]);
    values.set(key, models);
  };
  for (const row of getDbInstance()
    .prepare("SELECT key, value FROM key_value WHERE namespace = 'syncedAvailableModels'")
    .all()) {
    const { key, value } = getKeyValue(row);
    if (!key || !value) continue;
    const provider = key.split(":")[0];
    let parsed: unknown;
    try {
      parsed = JSON.parse(value);
    } catch {
      continue;
    }
    for (const model of normalizeSyncedAvailableModels(parsed, provider)) {
      if (key.startsWith("codex:") && model.supportsAudio) {
        const ids = codexAudio.get(model.id) ?? new Set<string>();
        ids.add(key.slice("codex:".length));
        codexAudio.set(model.id, ids);
      }
      if (!model.supportedInputTypes) continue;
      add(key, model.id, model.supportedInputTypes);
      add(provider, model.id, model.supportedInputTypes);
      addUnderSiblingProvider(add, key, provider, model.id, model.supportedInputTypes);
    }
  }
  return Object.assign(values, { codexAudio });
}

/** A pinned account must provide its own evidence. Unpinned catalogs use the provider union. */
export function hasCodexInlineAudio(
  model: string | null,
  connectionId?: string | null,
  bulk?: InputModalityMap
): boolean {
  if (!model) return false;
  const ids = (bulk ?? cachedInputModalities()).codexAudio?.get(model);
  return connectionId ? ids?.has(connectionId) === true : Boolean(ids?.size);
}

/** Refresh the cached modality declarations when the model catalog changes. */
function cachedInputModalities(): InputModalityMap {
  const version = getModelCatalogCacheVersion();
  if (cache?.version !== version) cache = { version, values: listInputModalities() };
  return cache.values;
}

/** Resolve declarations for this model/account, preserving unknown-model capability fallback. */
export function getInputModalities(
  provider: string | null,
  model: string | null,
  bulk?: InputModalityMap,
  connectionId?: string | null
): readonly string[] | undefined {
  if (!provider || !model) return undefined;
  const values = bulk ?? cachedInputModalities();
  const found = connectionId
    ? values.get(`${provider}:${connectionId}`)?.get(model)
    : values.get(provider)?.get(model);
  if (found) return found;
  if (provider === "cheaperinference" || provider === "cinf")
    return Object.hasOwn(CI_INPUT_MODALITIES, model) ? CI_INPUT_MODALITIES[model] : undefined;
  if (connectionId && values.get(provider)?.has(model)) return [];
  return undefined;
}
