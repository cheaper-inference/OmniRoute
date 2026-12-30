/**
 * System One decisions registry (#13987) — pure backend resolution.
 *
 * Maps a client model id to the backend that serves it. No I/O; the route and
 * the proxy handler both live on top of this, mirroring rerankRegistry.
 *
 *   typesafe/jev-1.13            → native api.typesafe.ai   (model jev-1.13)
 *   jev-latest / (no model)      → native api.typesafe.ai   (default alias)
 *   openrouter/typesafe/jev-1.13 → openrouter alpha decisions (model typesafe/jev-1.13)
 *   openrouter/inception/…:free  → openrouter alpha decisions (model verbatim)
 *   cloudflare-ai/jev | cf/jev   → Workers AI /ai/run           (model typesafe/jev)
 *   cloudflare-ai/clef[-flash]   → Workers AI /ai/run/@cf/cloudflare/<model>
 *   ollama-local/<model>         → the ollama-local connection's /v1/systemone
 *   subq/subq-snap-preview       → api.subq.ai /v1/systemone
 *   liquid/d1.2                  → native api.liquid.ai decisions (model d1.2)
 *   nace/drex-max-v1.2 or nace/drex-max-finance → console.nace.ai /v1/systemone
 *   eu-jev/eu-jeff-latest        → eu-jev.com /v1/systemone
 *   aisenseapi/clef              → aisenseapi.com /services/v1/decide (no key needed)
 *   laya/<model>                 → the laya connection's /v1/systemone
 *   gemini/gemini-decision-1|2   → generativelanguage.googleapis.com /v1beta/decisions
 *
 * The route can also resolve a registered custom System One node.
 */

import {
  SUBQ_SYSTEMONE_MODEL,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_URL,
} from "./providers/registry/subq/index.ts";
import {
  AISENSE_MODELS,
  AISENSE_PROVIDER_ID,
  AISENSE_URL,
} from "./providers/registry/aisenseapi/index.ts";
import {
  EU_JEV_MODELS,
  EU_JEV_PROVIDER_ID,
  EU_JEV_URL,
} from "./providers/registry/eu-jev/index.ts";
import {
  NACE_SYSTEMONE_MODELS,
  NACE_SYSTEMONE_PROVIDER_ID,
  NACE_SYSTEMONE_URL,
} from "./providers/registry/nace/index.ts";

export const TYPESAFE_SYSTEMONE_PROVIDER_ID = "typesafe";
export const TYPESAFE_SYSTEMONE_BASE_URL = "https://api.typesafe.ai";
export const TYPESAFE_SYSTEMONE_URL = `${TYPESAFE_SYSTEMONE_BASE_URL}/v1/systemone`;
/** TypeSafe answers a bare or missing model with its latest Jev alias. */
export const TYPESAFE_SYSTEMONE_DEFAULT_MODEL = "jev-latest";
/**
 * Jev ids advertised as decisions rows in /v1/models and /v1/systemone/models (#22901). Each
 * one has a TypeSafe price row in DEFAULT_PRICING_INFERENCE; jev-latest resolves to jev-1.14.0.
 */
export const TYPESAFE_SYSTEMONE_MODELS = [
  { id: "jev-1.14.0", name: "Jev 1.14.0" },
  { id: "jev-1.13.0", name: "Jev 1.13.0" },
  { id: "jev-latest", name: "Jev latest" },
] as const;

export const OPENROUTER_DECISIONS_PROVIDER_ID = "openrouter";
export const OPENROUTER_DECISIONS_BASE_URL = "https://openrouter.ai";
export const OPENROUTER_DECISIONS_URL = `${OPENROUTER_DECISIONS_BASE_URL}/api/alpha/decisions`;

const OPENROUTER_EU_ORIGIN = "https://eu.openrouter.ai";
const OPENROUTER_EU_API_BASE_URL = `${OPENROUTER_EU_ORIGIN}/api/v1`;
export const OPENROUTER_EU_DECISIONS_URL = `${OPENROUTER_EU_ORIGIN}/api/alpha/decisions`;
export const OPENROUTER_EU_DECISION_MODEL = "microsoft/microsoft-decision-1.1";

export function isOpenRouterEuApiBaseUrl(value: unknown): boolean {
  if (typeof value !== "string") return false;
  const url = value.trim();
  return url === OPENROUTER_EU_API_BASE_URL || url === `${OPENROUTER_EU_API_BASE_URL}/`;
}

/** Google Gemini Decisions API (`POST /v1beta/decisions`). */
export const GEMINI_SYSTEMONE_PROVIDER_ID = "gemini";
export const GEMINI_DECISIONS_URL = "https://generativelanguage.googleapis.com/v1beta/decisions";
export const GEMINI_DECISIONS_CONTEXT_LENGTH = 262_144;
export const GEMINI_DECISIONS_INPUT_PRICE_PER_MILLION = 0.1;

export const GEMINI_SYSTEMONE_MODELS = [
  {
    id: "gemini-decision-1",
    name: "Gemini Decision 1",
    contextLength: GEMINI_DECISIONS_CONTEXT_LENGTH,
  },
  {
    id: "gemini-decision-2",
    name: "Gemini Decision 2",
    contextLength: GEMINI_DECISIONS_CONTEXT_LENGTH,
  },
] as const;

export const GEMINI_DECISION_MODEL_IDS: ReadonlySet<string> = new Set(
  GEMINI_SYSTEMONE_MODELS.map((model) => model.id)
);

/** Workers AI; the account id comes from the `cloudflare-ai` connection. */
export const CLOUDFLARE_SYSTEMONE_PROVIDER_ID = "cloudflare-ai";
export const CLOUDFLARE_SYSTEMONE_API_BASE = "https://api.cloudflare.com/client/v4/accounts";
/**
 * Public Cloudflare model id → Workers AI model. Allow-listed because the
 * Clef ids become part of the request path. Jev on Cloudflare draws AI Gateway
 * credits; Clef draws Workers AI neurons.
 */
export const CLOUDFLARE_SYSTEMONE_MODELS: Readonly<Record<string, string>> = {
  jev: "typesafe/jev",
  clef: "clef",
  "clef-flash": "clef-flash",
};
const CLOUDFLARE_SYSTEMONE_PREFIXES = ["cloudflare-ai/", "cf/"];

/**
 * Local Ollama (#14667). The URL comes from the `ollama-local` connection's base URL,
 * never from the request; the model id only travels in the JSON body.
 */
export const OLLAMA_LOCAL_SYSTEMONE_PROVIDER_ID = "ollama-local";
const OLLAMA_LOCAL_SYSTEMONE_PREFIX = "ollama-local/";
/** Plain Ollama model tags (`qwen3:8b`, `library/llama3.2:latest`); no whitespace or control chars. */
const OLLAMA_LOCAL_MODEL_ID = /^[A-Za-z0-9][A-Za-z0-9._:/-]{0,199}$/;

export const LUNAROUTE_SYSTEM_ONE_PROVIDER_ID = "lunaroute";
export const LUNAROUTE_SYSTEM_ONE_BASE_URL = "https://gw.lunaroute.com";
export const LUNAROUTE_SYSTEM_ONE_URL = `${LUNAROUTE_SYSTEM_ONE_BASE_URL}/v1/systemone`;
/** The catalog can publish synced decision models under the provider's short alias too. */
const LUNAROUTE_SYSTEM_ONE_PREFIXES = [`${LUNAROUTE_SYSTEM_ONE_PROVIDER_ID}/`, "lr/"];

export const LUNAROUTE_SYSTEM_ONE_MODELS = [
  {
    id: "clef-flash",
    name: "Clef Flash",
    contextLength: 8_192,
    maxInputTokens: 8_192,
    maxOutputTokens: 2_048,
    supportsVision: true,
  },
  {
    id: "djev",
    name: "djev",
    contextLength: 32_768,
    maxInputTokens: 32_768,
    maxOutputTokens: 1_024,
    supportsVision: true,
  },
] as const;

export const EVREN_SYSTEM_ONE_PROVIDER_ID = "evren";
export const EVREN_SYSTEM_ONE_URL = "https://evren-llmapi.ssyz.org.tr/v1/systemone";
export const EVREN_SYSTEM_ONE_MODELS = [
  {
    id: "laya",
    name: "Laya",
    contextLength: 8192,
    maxInputTokens: 8192,
    maxOutputTokens: undefined,
    supportsVision: false,
  },
  {
    id: "clef",
    name: "Clef",
    contextLength: 16000,
    maxInputTokens: 16000,
    maxOutputTokens: undefined,
    supportsVision: true,
  },
] as const;

export const EVREN_DECISION_MODEL_IDS: ReadonlySet<string> = new Set(
  EVREN_SYSTEM_ONE_MODELS.map((model) => model.id)
);

/** Return every statically discoverable System One model for the unified catalog. */
export function getAllSystemOneModels() {
  return [
    ...LUNAROUTE_SYSTEM_ONE_MODELS.map((model) => ({
      ...model,
      id: `${LUNAROUTE_SYSTEM_ONE_PROVIDER_ID}/${model.id}`,
      provider: LUNAROUTE_SYSTEM_ONE_PROVIDER_ID,
    })),
    ...EVREN_SYSTEM_ONE_MODELS.map((model) => ({
      ...model,
      id: `${EVREN_SYSTEM_ONE_PROVIDER_ID}/${model.id}`,
      provider: EVREN_SYSTEM_ONE_PROVIDER_ID,
    })),
  ];
}

/**
 * Alibaba DashScope decision models (System One protocol). The upstream is the
 * workspace's OpenAI-compatible surface — the general `dashscope.aliyuncs.com`
 * host or a dedicated `ws-….maas.aliyuncs.com` business space — rewritten to
 * `…/compatible-mode/v1/systemone`. The URL therefore comes from the `alibaba`
 * connection's base URL (falling back to the general host), while the model id
 * only travels in the JSON body.
 */
export const ALIBABA_SYSTEMONE_PROVIDER_ID = "alibaba";
const ALIBABA_SYSTEMONE_PREFIXES = ["alibaba/", "dashscope/"];
/**
 * DashScope decision model ids documented today (`decision-model` stable,
 * `decision-model-preview`). Allow-listed because the id is forwarded verbatim
 * as the request body `model`; unknown ids are rejected instead of proxied.
 */
export const ALIBABA_SYSTEMONE_MODELS: ReadonlySet<string> = new Set([
  "decision-model",
  "decision-model-preview",
]);
/** Model ids travel only inside the JSON body; keep them to a conservative charset. */
const ALIBABA_SYSTEMONE_MODEL_ID = /^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$/;

/**
 * Liquid AI's native decisions API (d1, d1.2, d1.2-ultra), on the same System One wire
 * as TypeSafe. The key comes from the `liquid` connection; the model id only travels
 * in the JSON body.
 */
export const LIQUID_SYSTEMONE_PROVIDER_ID = "liquid";
export const LIQUID_SYSTEMONE_URL = "https://api.liquid.ai/decisions/v1/systemone";
const LIQUID_SYSTEMONE_PREFIX = "liquid/";
const LIQUID_MODEL_ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,99}$/;

/**
 * Laya, a local decisions server. The URL comes from the `laya` connection. These are the
 * models it documents; it also takes Hugging Face ids.
 */
export const LAYA_SYSTEMONE_PROVIDER_ID = "laya";
export const LAYA_SYSTEMONE_MODELS = [
  { id: "english", name: "Laya English" },
  { id: "multilingual", name: "Laya Multilingual" },
  { id: "typed-decisions", name: "Laya Typed Decisions" },
] as const;

/** Providers with one fixed route and a closed model list. */
export const FIXED_SYSTEMONE_PROVIDERS: readonly {
  provider: "nace" | "eu-jev" | "aisenseapi";
  url: string;
  models: readonly { id: string; name: string }[];
}[] = [
  { provider: NACE_SYSTEMONE_PROVIDER_ID, url: NACE_SYSTEMONE_URL, models: NACE_SYSTEMONE_MODELS },
  { provider: EU_JEV_PROVIDER_ID, url: EU_JEV_URL, models: EU_JEV_MODELS },
  { provider: AISENSE_PROVIDER_ID, url: AISENSE_URL, models: AISENSE_MODELS },
];

const BUILTIN_SYSTEM_ONE_PREFIXES = new Set([
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
  OPENROUTER_DECISIONS_PROVIDER_ID,
  OLLAMA_LOCAL_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  LIQUID_SYSTEMONE_PROVIDER_ID,
  ...FIXED_SYSTEMONE_PROVIDERS.map(({ provider }) => provider),
  LAYA_SYSTEMONE_PROVIDER_ID,
  ...LUNAROUTE_SYSTEM_ONE_PREFIXES.map((prefix) => prefix.slice(0, -1)),
  GEMINI_SYSTEMONE_PROVIDER_ID,
  EVREN_SYSTEM_ONE_PROVIDER_ID,
  ...CLOUDFLARE_SYSTEMONE_PREFIXES.map((prefix) => prefix.slice(0, -1)),
  ...ALIBABA_SYSTEMONE_PREFIXES.map((prefix) => prefix.slice(0, -1)),
]);

export function isSystemOneBuiltinPrefix(prefix: string): boolean {
  const normalized = prefix.toLowerCase();
  return BUILTIN_SYSTEM_ONE_PREFIXES.has(normalized) || /^jev(?:-|$)/.test(normalized);
}

export type SystemOneBackend =
  | "typesafe"
  | "openrouter"
  | "openrouter-eu"
  | "cloudflare"
  | "ollama-local"
  | "subq"
  | "liquid"
  | "nace"
  | "eu-jev"
  | "aisenseapi"
  | "laya"
  | "gemini"
  | "custom"
  | "alibaba"
  | "lunaroute"
  | "evren";

export interface SystemOneTarget {
  backend: SystemOneBackend;
  /** Provider or custom node id used for credential lookup. */
  provider: string;
  /** Model id forwarded upstream (gateway prefix stripped). */
  upstreamModel: string;
  /**
   * Empty for "cloudflare" (the URL needs the connection's account id) and for
   * "ollama-local" and "laya" (the URL is the connection's base URL).
   */
  upstreamUrl: string;
}

function resolveCloudflareTarget(model: string): SystemOneTarget | null | undefined {
  const prefix = CLOUDFLARE_SYSTEMONE_PREFIXES.find((p) => model.startsWith(p));
  if (!prefix) return undefined;
  const id = model.slice(prefix.length);
  const upstreamModel = Object.hasOwn(CLOUDFLARE_SYSTEMONE_MODELS, id)
    ? CLOUDFLARE_SYSTEMONE_MODELS[id]
    : undefined;
  if (!upstreamModel) return null;
  return {
    backend: "cloudflare",
    provider: CLOUDFLARE_SYSTEMONE_PROVIDER_ID,
    upstreamModel,
    upstreamUrl: "",
  };
}

function resolveAlibabaTarget(model: string): SystemOneTarget | null | undefined {
  const prefix = ALIBABA_SYSTEMONE_PREFIXES.find((p) => model.startsWith(p));
  if (!prefix) return undefined;
  const id = model.slice(prefix.length);
  if (!ALIBABA_SYSTEMONE_MODEL_ID.test(id) || !ALIBABA_SYSTEMONE_MODELS.has(id)) return null;
  return {
    backend: "alibaba",
    provider: ALIBABA_SYSTEMONE_PROVIDER_ID,
    upstreamModel: id,
    upstreamUrl: "",
  };
}

function resolveOllamaLocalTarget(model: string): SystemOneTarget | null | undefined {
  if (!model.startsWith(OLLAMA_LOCAL_SYSTEMONE_PREFIX)) return undefined;
  const id = model.slice(OLLAMA_LOCAL_SYSTEMONE_PREFIX.length);
  if (!OLLAMA_LOCAL_MODEL_ID.test(id) || id.includes("..")) return null;
  return {
    backend: "ollama-local",
    provider: OLLAMA_LOCAL_SYSTEMONE_PROVIDER_ID,
    upstreamModel: id,
    upstreamUrl: "",
  };
}

function resolveLayaTarget(model: string): SystemOneTarget | null | undefined {
  const prefix = `${LAYA_SYSTEMONE_PROVIDER_ID}/`;
  if (!model.startsWith(prefix)) return undefined;
  const id = model.slice(prefix.length);
  if (!OLLAMA_LOCAL_MODEL_ID.test(id) || id.includes("..")) return null;
  return {
    backend: "laya",
    provider: LAYA_SYSTEMONE_PROVIDER_ID,
    upstreamModel: id,
    upstreamUrl: "",
  };
}

function resolveLiquidTarget(model: string): SystemOneTarget | null | undefined {
  if (!model.startsWith(LIQUID_SYSTEMONE_PREFIX)) return undefined;
  const id = model.slice(LIQUID_SYSTEMONE_PREFIX.length);
  if (!LIQUID_MODEL_ID.test(id) || id.includes("..")) return null;
  return {
    backend: "liquid",
    provider: LIQUID_SYSTEMONE_PROVIDER_ID,
    upstreamModel: id,
    upstreamUrl: LIQUID_SYSTEMONE_URL,
  };
}

function resolveLunaRouteTarget(trimmed: string): SystemOneTarget | null | undefined {
  const lunaroutePrefix = LUNAROUTE_SYSTEM_ONE_PREFIXES.find((p) => trimmed.startsWith(p));
  if (lunaroutePrefix) {
    const upstreamModel = trimmed.slice(lunaroutePrefix.length);
    if (!LUNAROUTE_SYSTEM_ONE_MODELS.some((model) => model.id === upstreamModel)) return null;
    return {
      backend: "lunaroute",
      provider: LUNAROUTE_SYSTEM_ONE_PROVIDER_ID,
      upstreamModel,
      upstreamUrl: LUNAROUTE_SYSTEM_ONE_URL,
    };
  }
  return undefined;
}

function resolveGeminiTarget(model: string): SystemOneTarget | null | undefined {
  const lower = model.toLowerCase();
  const prefix = `${GEMINI_SYSTEMONE_PROVIDER_ID}/`;
  const hasPrefix = lower.startsWith(prefix);
  const id = hasPrefix ? lower.slice(prefix.length) : lower;
  if (GEMINI_DECISION_MODEL_IDS.has(id)) {
    return {
      backend: "gemini",
      provider: GEMINI_SYSTEMONE_PROVIDER_ID,
      upstreamModel: id,
      upstreamUrl: GEMINI_DECISIONS_URL,
    };
  }
  return hasPrefix ? null : undefined;
}

function resolveFixedTarget(trimmed: string): SystemOneTarget | undefined {
  for (const { provider, url, models } of FIXED_SYSTEMONE_PROVIDERS) {
    const model = models.find(({ id }) => trimmed === `${provider}/${id}`);
    if (model) {
      return { backend: provider, provider, upstreamModel: model.id, upstreamUrl: url };
    }
  }
  return undefined;
}

function resolveReservedPrefixTarget(trimmed: string): SystemOneTarget | null | undefined {
  const evrenPrefix = `${EVREN_SYSTEM_ONE_PROVIDER_ID}/`;
  if (trimmed.startsWith(evrenPrefix)) {
    const upstreamModel = trimmed.slice(evrenPrefix.length);
    if (!EVREN_DECISION_MODEL_IDS.has(upstreamModel)) return null;
    return {
      backend: "evren",
      provider: EVREN_SYSTEM_ONE_PROVIDER_ID,
      upstreamModel,
      upstreamUrl: EVREN_SYSTEM_ONE_URL,
    };
  }
  const lunaroute = resolveLunaRouteTarget(trimmed);
  if (lunaroute !== undefined) return lunaroute;
  const laya = resolveLayaTarget(trimmed);
  if (laya !== undefined) return laya;
  return resolveFixedTarget(trimmed) ?? resolveGeminiTarget(trimmed);
}

/**
 * Resolve the request model to a backend. Pure — unit-tested directly.
 *
 * `openrouter/…` explicitly picks the OpenRouter alpha decisions endpoint and
 * may name any decisions-capable vendor id (`typesafe/jev-1.13`,
 * `inception/mercury-decide:free`, …). `typesafe/…` and bare `jev-*` aliases
 * route natively; versioned aliases (jev-1.13, jev-1.14, …) are forwarded
 * verbatim even though the catalog advertises only TYPESAFE_SYSTEMONE_MODELS:
 * upstream accepts unlisted jev-* versions (#13987 Part 1).
 */
export function resolveSystemOneTarget(model: string | undefined): SystemOneTarget | null {
  const trimmed = (model ?? "").trim();
  if (!trimmed || trimmed === TYPESAFE_SYSTEMONE_DEFAULT_MODEL) {
    return {
      backend: "typesafe",
      provider: TYPESAFE_SYSTEMONE_PROVIDER_ID,
      upstreamModel: trimmed || TYPESAFE_SYSTEMONE_DEFAULT_MODEL,
      upstreamUrl: TYPESAFE_SYSTEMONE_URL,
    };
  }
  if (trimmed.startsWith("typesafe/")) {
    return {
      backend: "typesafe",
      provider: TYPESAFE_SYSTEMONE_PROVIDER_ID,
      upstreamModel: trimmed.slice("typesafe/".length),
      upstreamUrl: TYPESAFE_SYSTEMONE_URL,
    };
  }
  if (trimmed.startsWith("openrouter/")) {
    return {
      backend: "openrouter",
      provider: OPENROUTER_DECISIONS_PROVIDER_ID,
      upstreamModel: trimmed.slice("openrouter/".length),
      upstreamUrl: OPENROUTER_DECISIONS_URL,
    };
  }
  const cloudflare = resolveCloudflareTarget(trimmed);
  if (cloudflare !== undefined) return cloudflare;
  const alibaba = resolveAlibabaTarget(trimmed);
  if (alibaba !== undefined) return alibaba;
  const ollamaLocal = resolveOllamaLocalTarget(trimmed);
  if (ollamaLocal !== undefined) return ollamaLocal;
  const reserved = resolveReservedPrefixTarget(trimmed);
  if (reserved !== undefined) return reserved;
  if (trimmed === `${SUBQ_SYSTEMONE_PROVIDER_ID}/${SUBQ_SYSTEMONE_MODEL.id}`) {
    return {
      backend: "subq",
      provider: SUBQ_SYSTEMONE_PROVIDER_ID,
      upstreamModel: SUBQ_SYSTEMONE_MODEL.id,
      upstreamUrl: SUBQ_SYSTEMONE_URL,
    };
  }
  const liquid = resolveLiquidTarget(trimmed);
  if (liquid !== undefined) return liquid;
  if (/^jev[-/]/i.test(trimmed)) {
    return {
      backend: "typesafe",
      provider: TYPESAFE_SYSTEMONE_PROVIDER_ID,
      upstreamModel: trimmed,
      upstreamUrl: TYPESAFE_SYSTEMONE_URL,
    };
  }
  return null;
}
