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
 *   nace/drex-max-v1.2 or nace/drex-max-finance → console.nace.ai /v1/systemone
 *
 * The route can also resolve a registered custom System One node.
 */

import {
  SUBQ_SYSTEMONE_MODEL,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_URL,
} from "./providers/registry/subq/index.ts";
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

const BUILTIN_SYSTEM_ONE_PREFIXES = new Set([
  TYPESAFE_SYSTEMONE_PROVIDER_ID,
  OPENROUTER_DECISIONS_PROVIDER_ID,
  OLLAMA_LOCAL_SYSTEMONE_PROVIDER_ID,
  SUBQ_SYSTEMONE_PROVIDER_ID,
  NACE_SYSTEMONE_PROVIDER_ID,
  ...CLOUDFLARE_SYSTEMONE_PREFIXES.map((prefix) => prefix.slice(0, -1)),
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
  | "nace"
  | "custom";

export interface SystemOneTarget {
  backend: SystemOneBackend;
  /** Provider or custom node id used for credential lookup. */
  provider: string;
  /** Model id forwarded upstream (gateway prefix stripped). */
  upstreamModel: string;
  /**
   * Empty for "cloudflare" (the URL needs the connection's account id) and for
   * "ollama-local" (the URL is the connection's base URL).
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

/**
 * Resolve the request model to a backend. Pure — unit-tested directly.
 *
 * `openrouter/…` explicitly picks the OpenRouter alpha decisions endpoint and
 * may name any decisions-capable vendor id (`typesafe/jev-1.13`,
 * `inception/mercury-decide:free`, …). `typesafe/…` and bare `jev-*` aliases
 * route natively; versioned aliases (jev-1.13, jev-1.14, …) are forwarded
 * verbatim even though only `jev-latest`/`jev-preview` are advertised —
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
  const ollamaLocal = resolveOllamaLocalTarget(trimmed);
  if (ollamaLocal !== undefined) return ollamaLocal;
  if (trimmed === `${SUBQ_SYSTEMONE_PROVIDER_ID}/${SUBQ_SYSTEMONE_MODEL.id}`) {
    return {
      backend: "subq",
      provider: SUBQ_SYSTEMONE_PROVIDER_ID,
      upstreamModel: SUBQ_SYSTEMONE_MODEL.id,
      upstreamUrl: SUBQ_SYSTEMONE_URL,
    };
  }
  const naceModel = NACE_SYSTEMONE_MODELS.find(
    ({ id }) => trimmed === `${NACE_SYSTEMONE_PROVIDER_ID}/${id}`
  );
  if (naceModel) {
    return {
      backend: NACE_SYSTEMONE_PROVIDER_ID,
      provider: NACE_SYSTEMONE_PROVIDER_ID,
      upstreamModel: naceModel.id,
      upstreamUrl: NACE_SYSTEMONE_URL,
    };
  }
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
