/**
 * Token-limit resolution chain shared by contextManager.ts (compression)
 * and comboContextLimit.ts (combo windows). Leaf module: imports only the
 * registry, the model-capability DB reader, and the passthrough predicate —
 * never the context manager — so combo resolution no longer closes a cycle.
 */
import { REGISTRY } from "../config/providerRegistry.ts";
import {
  getCustomModelInputLimit,
  getModelContextLimit,
  type ModelCapabilityResolutionSnapshot,
} from "./modelCapabilities.ts";
import { isRegistryPassthroughProvider } from "./passthroughRegistry.ts";

/** Generic catch-all window used when no provider/model metadata resolves a limit. */
export const GENERIC_CONTEXT_FALLBACK_LIMIT = 128000;

// Default token limits per provider (fallbacks when not in registry)
const DEFAULT_LIMITS: Record<string, number> = {
  claude: 200000,
  openai: 128000,
  gemini: 1000000,
  codex: 400000,
  // HyperAgent Claude-family agents (fable/opus/sonnet) — 1M default; was falling
  // through to 128k and blocking normal agentic tool loops with huge catalogs.
  hyperagent: 1_000_000,
  ha: 1_000_000,
  default: GENERIC_CONTEXT_FALLBACK_LIMIT,
};

// Environment variable overrides (highest priority)
function getEnvOverride(provider: string): number | null {
  const envKey = `CONTEXT_LENGTH_${provider.toUpperCase().replace(/[^A-Z0-9]/g, "_")}`;
  const envValue = process.env[envKey];
  if (envValue) {
    const parsed = parseInt(envValue, 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  // Global override
  const globalValue = process.env.CONTEXT_LENGTH_DEFAULT;
  if (globalValue) {
    const parsed = parseInt(globalValue, 10);
    if (!isNaN(parsed) && parsed > 0) return parsed;
  }
  return null;
}

/**
 * True when the operator set a positive `CONTEXT_LENGTH_<PROVIDER>` /
 * `CONTEXT_LENGTH_DEFAULT` override. `resolveTokenLimit` treats it as a sourced
 * limit, so callers that gate on "has limit evidence" (combo catalog, #18609) must too.
 */
export function hasContextLengthEnvOverride(provider: string): boolean {
  return getEnvOverride(provider) !== null;
}

export type TokenLimitResolution = {
  limit: number;
  specific: boolean;
  /**
   * True only when `limit` is a passthrough provider's provider-wide default applied to a model
   * it has no data for. The upstream may serve a far larger window, so a caller must not reject
   * or rewrite a request on this number alone. Absent otherwise.
   */
  placeholder?: boolean;
};

/**
 * A passthrough provider forwards models its catalog never listed. For such a model the
 * provider-wide `defaultContextLength` is a placeholder; a model the registry entry lists
 * itself (by id or alias) keeps the default as its curated window, as does a provider that marks
 * its default `defaultContextLengthAuthoritative` (one backend, one real window for every model).
 */
function isUncatalogedPassthroughModel(
  provider: string,
  entry: {
    models?: ReadonlyArray<{ id: string; aliases?: readonly string[] }>;
    defaultContextLengthAuthoritative?: boolean;
  },
  model: string | null
): boolean {
  if (!model || entry.defaultContextLengthAuthoritative) return false;
  if (!isRegistryPassthroughProvider(provider)) return false;
  return !entry.models?.some((m) => m.id === model || m.aliases?.includes(model));
}

/** Step 3: provider registry default; a placeholder for uncataloged passthrough models. */
function resolveRegistryDefaultLimit(
  provider: string,
  model: string | null
): TokenLimitResolution | null {
  const registryEntry = REGISTRY[provider];
  const limit = registryEntry?.defaultContextLength;
  if (!limit) return null;
  return isUncatalogedPassthroughModel(provider, registryEntry, model)
    ? { limit, specific: false, placeholder: true }
    : { limit, specific: true };
}

const NAME_HINT_FAMILIES: ReadonlyArray<string> = ["gpt", "o1", "o3", "o4", "codex"];

/** Step 4: model-name hints for known provider families. */
function resolveModelNameHintLimit(lowerModel: string): TokenLimitResolution | null {
  if (lowerModel.includes("claude")) return { limit: DEFAULT_LIMITS.claude, specific: true };
  if (lowerModel.includes("gemini")) return { limit: DEFAULT_LIMITS.gemini, specific: true };
  if (NAME_HINT_FAMILIES.some((hint) => lowerModel.includes(hint))) {
    return { limit: DEFAULT_LIMITS.codex, specific: true };
  }
  return null;
}

/** Steps 3 to 5: the limits that do not come from the model's own data. */
function resolveDefaultLimit(provider: string, model: string | null): TokenLimitResolution {
  // 3. Check registry for provider default
  const registryDefault = resolveRegistryDefaultLimit(provider, model);
  if (registryDefault) return registryDefault;

  // 4. Check if model name hints at a known limit
  if (model) {
    const hint = resolveModelNameHintLimit(model.toLowerCase());
    if (hint) return hint;
  }

  // 5. Fallback to DEFAULT_LIMITS or default
  if (DEFAULT_LIMITS[provider]) return { limit: DEFAULT_LIMITS[provider], specific: true };
  return { limit: DEFAULT_LIMITS.default, specific: false };
}

/**
 * Same chain as getTokenLimit, but also reports whether the limit came from
 * a provider/model-specific source (env override, synced DB, registry,
 * name heuristic, curated per-provider default) or only from the generic
 * catch-all default, and whether it is a passthrough placeholder.
 */
export function resolveTokenLimit(
  provider: string,
  model: string | null = null,
  snapshot?: ModelCapabilityResolutionSnapshot | null
): TokenLimitResolution {
  // 1. Check environment variable override first
  const envOverride = getEnvOverride(provider);
  if (envOverride) return { limit: envOverride, specific: true };

  // 2. Check models.dev synced DB for per-model context limit
  if (model) {
    const dbLimit = getModelContextLimit(provider, model, snapshot);
    if (dbLimit && dbLimit > 0) return { limit: dbLimit, specific: true };
  }

  const fallback = resolveDefaultLimit(provider, model);
  const customInput = model ? getCustomModelInputLimit({ provider, model }, snapshot) : null;
  if (customInput === null) return fallback;
  // The input limit of a custom model raises a smaller default. Without a sourced window the
  // total stays unknown, and the input gate enforces the custom number on its own.
  const limit = Math.max(fallback.limit, customInput);
  return fallback.specific
    ? { limit, specific: true }
    : { limit, specific: false, placeholder: true };
}
