/**
 * chatCore Codex service-tier resolvers (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * Pure, side-effect-free extraction of the two service-tier resolvers that used to be inline
 * closures at the top of handleChatCore. Both are no-ops for non-Codex providers; for Codex they
 * read the client-supplied `service_tier`, normalize it, and fall back to the per-connection
 * request defaults. Behaviour is byte-identical to the previous inline code — the handler now binds
 * `provider`/`providerSpecificData` once and delegates here.
 */

import {
  getCodexRequestDefaults,
  normalizeCodexServiceTier,
  type CodexServiceTier,
} from "@/lib/providers/requestDefaults";
import { scopeCodexServiceTierDefault } from "../../config/codexServiceTierModels.ts";
import { FORMATS } from "../../translator/formats.ts";
import type { ModelServiceTierSelection } from "../../utils/modelServiceTier.ts";

export { isOpenAIResponsesStoreEnabled } from "@/lib/providers/requestDefaults";

type RequestBody = Record<string, unknown>;

export function selectModelServiceTier(
  selection: ModelServiceTierSelection | undefined,
  provider: string,
  targetFormat: string
): ModelServiceTierSelection | undefined {
  if (provider !== "openai" && provider !== "codex") return undefined;
  if (targetFormat !== FORMATS.OPENAI && targetFormat !== FORMATS.OPENAI_RESPONSES)
    return undefined;
  return selection;
}

export function applyModelServiceTier(
  body: RequestBody,
  selection: ModelServiceTierSelection | undefined,
  providerSpecificData: { blockClientTierFields?: unknown } | undefined
): RequestBody {
  if (!selection || providerSpecificData?.blockClientTierFields === true) return body;
  return { ...body, service_tier: selection.tier };
}

function withEffort(value: unknown, effort: string): RequestBody {
  const existing = value && typeof value === "object" && !Array.isArray(value) ? value : {};
  return { ...existing, effort };
}

export function applyModelReasoningEffort(
  body: RequestBody,
  effort: string | undefined,
  format: string
): RequestBody {
  if (!effort) return body;
  if (format === FORMATS.OPENAI_RESPONSES) {
    return { ...body, reasoning: withEffort(body.reasoning, effort) };
  }
  if (format === FORMATS.CLAUDE) {
    return { ...body, output_config: withEffort(body.output_config, effort) };
  }
  if (format === FORMATS.OPENAI) {
    return { ...body, reasoning_effort: effort };
  }
  return body;
}

export { getCodexRequestDefaults };

/** The effective service tier carried through a request: "standard" or a normalized Codex tier. */
export type EffectiveServiceTier = "standard" | CodexServiceTier;

const CLAUDE_API_PROVIDERS = new Set(["anthropic", "claude"]);

/** Claude fast mode is billed like a priority tier: `speed` of the request or `usage.speed`. */
function claudeSpeedTier(speed: unknown): EffectiveServiceTier | null {
  if (speed === "fast") return "priority";
  return speed === "standard" ? "standard" : null;
}

/**
 * Resolve the effective service tier for the *outbound* request. For Claude, `speed: "fast"` is
 * "priority". Other non-Codex providers are always "standard". For Codex, a valid client
 * `service_tier` wins; otherwise the per-connection request default applies, falling back to
 * "standard".
 */
export function resolveEffectiveServiceTier(
  provider: string | null | undefined,
  providerSpecificData: unknown,
  requestBody?: unknown
): EffectiveServiceTier {
  const requestRecord =
    requestBody && typeof requestBody === "object" && !Array.isArray(requestBody)
      ? (requestBody as Record<string, unknown>)
      : {};
  if (CLAUDE_API_PROVIDERS.has(provider ?? "")) {
    return claudeSpeedTier(requestRecord.speed) ?? "standard";
  }
  if (provider !== "codex") return "standard";
  const rawServiceTier = requestRecord.service_tier;
  if (typeof rawServiceTier === "string" && rawServiceTier.trim().length > 0) {
    const normalizedServiceTier = normalizeCodexServiceTier(rawServiceTier);
    if (normalizedServiceTier) return normalizedServiceTier;
  }
  return (
    scopeCodexServiceTierDefault(
      getCodexRequestDefaults(providerSpecificData).serviceTier,
      requestRecord.model
    ) ?? "standard"
  );
}

/**
 * The tier of the body that was sent to Claude. It can differ from the client's request: a resend
 * on standard speed, a blocked field and a translated request carry no `speed`. Null for others.
 */
export function resolveSentClaudeTier(
  provider: string | null | undefined,
  sentBody: unknown
): EffectiveServiceTier | null {
  if (!CLAUDE_API_PROVIDERS.has(provider ?? "")) return null;
  return resolveEffectiveServiceTier(provider, null, sentBody);
}

/**
 * Resolve the service tier *reported by the upstream* response. Non-Codex providers and missing
 * payloads return null (caller keeps the prior value). For Codex, reads a top-level `service_tier`
 * and otherwise descends through nested `response` envelopes up to `maxDepth` levels.
 */
export function resolveReportedServiceTier(
  provider: string | null | undefined,
  payload?: unknown,
  maxDepth = 3
): EffectiveServiceTier | null {
  if (maxDepth <= 0 || !payload || typeof payload !== "object" || Array.isArray(payload)) {
    return null;
  }
  const record = payload as Record<string, unknown>;
  if (CLAUDE_API_PROVIDERS.has(provider ?? "")) {
    return claudeSpeedTier((record.usage as { speed?: unknown } | undefined)?.speed);
  }
  if (provider !== "codex") return null;
  const rawServiceTier = record.service_tier;
  if (typeof rawServiceTier === "string" && rawServiceTier.trim().length > 0) {
    const normalizedServiceTier = normalizeCodexServiceTier(rawServiceTier);
    if (normalizedServiceTier) return normalizedServiceTier;
  }
  return resolveReportedServiceTier(provider, record.response, maxDepth - 1);
}
