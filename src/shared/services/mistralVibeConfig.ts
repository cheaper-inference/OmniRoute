import path from "node:path";

import { parse as parseToml, stringify as stringifyToml } from "smol-toml";

import { resolveVibeHome } from "@/lib/oauth/utils/vibeAuthImport";

export const MISTRAL_VIBE_TOOL_ID = "mistral-vibe";
export const MISTRAL_VIBE_PROVIDER_NAME = "omniroute";
export const MISTRAL_VIBE_MODEL_ALIAS = "omniroute";
export const MISTRAL_VIBE_API_KEY_ENV_VAR = "OMNIROUTE_API_KEY";

export interface MistralVibeProviderConfig {
  name: string;
  api_base: string | null;
  api_key_env_var: string | null;
  api_style: string | null;
  backend: string | null;
  emits_finish_reason?: boolean;
}

export interface MistralVibeModelConfig {
  name: string;
  provider: string;
  alias: string | null;
}

export interface MistralVibeSettings {
  activeModel: string | null;
  provider: MistralVibeProviderConfig | null;
  model: MistralVibeModelConfig | null;
  hasOmniRoute: boolean;
}

export interface MistralVibeApplyOptions {
  baseUrl: string;
  model: string;
  apiKeyEnvVar?: string;
}

export function resolveMistralVibeConfigPath(env: NodeJS.ProcessEnv = process.env): string {
  return path.join(resolveVibeHome(env), "config.toml");
}

export function resolveMistralVibeEnvPath(env: NodeJS.ProcessEnv = process.env): string {
  return path.join(resolveVibeHome(env), ".env");
}

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function asString(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

function normalizeProvider(raw: unknown): MistralVibeProviderConfig | null {
  const rec = asRecord(raw);
  const name = asString(rec.name);
  if (!name) return null;
  return {
    name,
    api_base: asString(rec.api_base),
    api_key_env_var: asString(rec.api_key_env_var),
    api_style: asString(rec.api_style),
    backend: asString(rec.backend),
    ...(typeof rec.emits_finish_reason === "boolean"
      ? { emits_finish_reason: rec.emits_finish_reason }
      : {}),
  };
}

function normalizeModel(raw: unknown): MistralVibeModelConfig | null {
  const rec = asRecord(raw);
  const name = asString(rec.name);
  const provider = asString(rec.provider);
  if (!name || !provider) return null;
  return {
    name,
    provider,
    alias: asString(rec.alias),
  };
}

/** Parse the Mistral Vibe `config.toml` fields that OmniRoute manages. */
export function parseMistralVibeConfig(toml: string): MistralVibeSettings {
  const doc = toml.trim() ? asRecord(parseToml(toml)) : {};
  const activeModel = asString(doc.active_model);
  const providers = Array.isArray(doc.providers) ? doc.providers : [];
  const models = Array.isArray(doc.models) ? doc.models : [];

  const provider =
    providers.map(normalizeProvider).find((p) => p?.name === MISTRAL_VIBE_PROVIDER_NAME) ?? null;

  const omniModels = models
    .map(normalizeModel)
    .filter((m): m is MistralVibeModelConfig => m?.provider === MISTRAL_VIBE_PROVIDER_NAME);
  const model =
    omniModels.find((m) => m.alias === MISTRAL_VIBE_MODEL_ALIAS) ?? omniModels[0] ?? null;

  const hasOmniRoute = Boolean(
    provider?.api_base &&
    model?.name &&
    (activeModel === MISTRAL_VIBE_MODEL_ALIAS || activeModel === model.name)
  );

  return { activeModel, provider, model, hasOmniRoute };
}

/** Add or update OmniRoute's `[[providers]]`, `[[models]]`, and `active_model` in `config.toml`. */
export function applyMistralVibeConfig(toml: string, options: MistralVibeApplyOptions): string {
  const doc = toml.trim() ? { ...asRecord(parseToml(toml)) } : {};
  const existingProviders = Array.isArray(doc.providers) ? [...doc.providers] : [];
  const existingModels = Array.isArray(doc.models) ? [...doc.models] : [];

  const nextProvider = {
    name: MISTRAL_VIBE_PROVIDER_NAME,
    api_base: options.baseUrl,
    api_key_env_var: options.apiKeyEnvVar?.trim() || MISTRAL_VIBE_API_KEY_ENV_VAR,
    api_style: "openai",
    backend: "generic",
    emits_finish_reason: true,
  };

  const providerIdx = existingProviders.findIndex(
    (item) => asString(asRecord(item).name) === MISTRAL_VIBE_PROVIDER_NAME
  );
  if (providerIdx >= 0) {
    existingProviders[providerIdx] = {
      ...asRecord(existingProviders[providerIdx]),
      ...nextProvider,
    };
  } else {
    existingProviders.push(nextProvider);
  }

  const nextModel = {
    name: options.model,
    provider: MISTRAL_VIBE_PROVIDER_NAME,
    alias: MISTRAL_VIBE_MODEL_ALIAS,
  };

  const modelIdx = existingModels.findIndex((item) => {
    const rec = asRecord(item);
    return (
      asString(rec.provider) === MISTRAL_VIBE_PROVIDER_NAME &&
      asString(rec.alias) === MISTRAL_VIBE_MODEL_ALIAS
    );
  });
  if (modelIdx >= 0) {
    existingModels[modelIdx] = {
      ...asRecord(existingModels[modelIdx]),
      ...nextModel,
    };
  } else {
    existingModels.push(nextModel);
  }

  doc.active_model = MISTRAL_VIBE_MODEL_ALIAS;
  doc.providers = existingProviders;
  doc.models = existingModels;

  return `${stringifyToml(doc).trimEnd()}\n`;
}

/** Remove OmniRoute's `[[providers]]` and `[[models]]` entries from `config.toml`. */
export function resetMistralVibeConfig(toml: string): string {
  if (!toml.trim()) return "";
  const doc = { ...asRecord(parseToml(toml)) };

  const remainingProviders = Array.isArray(doc.providers)
    ? doc.providers.filter((item) => asString(asRecord(item).name) !== MISTRAL_VIBE_PROVIDER_NAME)
    : [];
  const models = Array.isArray(doc.models) ? doc.models : [];
  const isOmniRouteModel = (item: unknown) =>
    asString(asRecord(item).provider) === MISTRAL_VIBE_PROVIDER_NAME;
  const remainingModels = models.filter((item) => !isOmniRouteModel(item));

  if (remainingProviders.length > 0) doc.providers = remainingProviders;
  else delete doc.providers;

  if (remainingModels.length > 0) doc.models = remainingModels;
  else delete doc.models;

  const activeModel = asString(doc.active_model);
  const selects = (item: unknown) =>
    asString(asRecord(item).alias) === activeModel || asString(asRecord(item).name) === activeModel;
  const selectionRemoved =
    activeModel === MISTRAL_VIBE_MODEL_ALIAS || models.filter(isOmniRouteModel).some(selects);
  if (activeModel && selectionRemoved && !remainingModels.some(selects)) {
    const fallback = remainingModels.map(normalizeModel).find(Boolean);
    if (fallback) {
      doc.active_model = fallback.alias || fallback.name;
    } else {
      delete doc.active_model;
    }
  }

  if (Object.keys(doc).length === 0) return "";
  return `${stringifyToml(doc).trimEnd()}\n`;
}

function formatEnvValue(value: string): string {
  // Quote safely without shell interpolation; strip newlines so a key cannot inject lines.
  const sanitized = value.replace(/[\r\n\0]/g, "");
  return JSON.stringify(sanitized);
}

/** Set or replace a single `KEY="value"` entry inside `$VIBE_HOME/.env`. */
export function upsertVibeEnvKey(contents: string, key: string, value: string): string {
  const lines = contents ? contents.split(/\r?\n/) : [];
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  const nextLine = `${key}=${formatEnvValue(value)}`;
  const keyPrefix = new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=`);
  let replaced = false;
  const updated = lines.map((line) => {
    if (!replaced && keyPrefix.test(line)) {
      replaced = true;
      return nextLine;
    }
    return line;
  });
  if (!replaced) updated.push(nextLine);
  return `${updated.join("\n")}\n`;
}

/** Remove a `KEY=...` entry from `$VIBE_HOME/.env`, leaving other keys (e.g. MISTRAL_API_KEY) intact. */
export function removeVibeEnvKey(contents: string, key: string): string {
  if (!contents.trim()) return contents;
  const keyPrefix = new RegExp(`^\\s*(?:export\\s+)?${key}\\s*=`);
  const filtered = contents.split(/\r?\n/).filter((line) => !keyPrefix.test(line));
  while (filtered.length > 0 && filtered[filtered.length - 1] === "") filtered.pop();
  return filtered.length > 0 ? `${filtered.join("\n")}\n` : "";
}
