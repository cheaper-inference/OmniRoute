/**
 * Prepare an isolated body for one upstream attempt. Model constraints and defaults
 * run before operator payload rules; target sanitation and tool/cache/image handling
 * run afterward. The mutable recovery transcript never receives derived defaults.
 */

import { isMistralProvider } from "../../config/mistralProvider.ts";
import {
  applyConfiguredPayloadRules,
  resolvePayloadRuleProtocols,
} from "../../services/payloadRules.ts";
import {
  getDetectedLimit,
  getEffectiveToolLimit,
  getKnownToolLimit,
} from "../../services/toolLimitDetector.ts";
import { OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME } from "../../services/webSearchFallback.ts";
import { OMNIROUTE_WEB_FETCH_FALLBACK_TOOL_NAME } from "../../services/webFetchInterception.ts";
import { CLAUDE_OAUTH_TOOL_PREFIX } from "../../translator/request/openai-to-claude.ts";
import { fitThinkingToMaxTokens } from "../../translator/request/openai-to-claude/thinkingBudget.ts";
import { claudeThinkingFromOpenAIRequest } from "../../translator/request/openai-to-claude/thinkingConfig.ts";
import {
  applyToolDisclosure,
  collectHistoryToolNames,
  type ToolDisclosureConfig,
} from "../../utils/toolDisclosure.ts";
import {
  isOpenCodeLane,
  providerSupportsCaching,
  resolveConnectionCacheOverride,
  type ConnectionCacheOverride,
} from "../../utils/cacheControlPolicy.ts";
import { FORMATS } from "../../translator/formats.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";
import { getHeaderValueCaseInsensitive } from "./headers.ts";
import { defaultImageDetail } from "./opencodeImageDetail.ts";
import { raiseResponsesOutputFloor } from "../../utils/responsesOutputFloor.ts";
import {
  liftTranslatedSystemPrompt,
  restoreTranslatedSystemPrompt,
} from "../../utils/responsesInstructionsAsDeveloper.ts";
import { splitClaudeEffortSuffix } from "../../config/providerModels.ts";
import { acceptsThinkingDisabled } from "../../config/thinkingDisabledProviders.ts";
import { getThinkingBudgetConfig, ThinkingMode } from "../../services/thinkingBudget.ts";
import { resolveClaudeSessionCacheKey } from "./claudeSessionCacheKey.ts";
import { dedupeBuiltinWebTools } from "./webToolDedup.ts";
import { stripInternalBodyFields } from "../../config/cliFingerprints.ts";
import { readBodyReasoningEffort } from "../../executors/base/reasoningEffort.ts";
import { sanitizeRequestForResolvedTarget } from "../../services/targetRequestSanitizer.ts";
import { getForcedReasoningEffort } from "../../utils/reasoningRuleContext.ts";
import { resolveReasoningControl } from "../../utils/reasoningControl.ts";
import { getModelSpec, normalizeThinkingForModel } from "@/shared/constants/modelSpecs.ts";
import { normalizeReasoningRequest } from "@/shared/reasoning/effortStandardization.ts";
import {
  normalizeClaudeAdaptiveThinking,
  normalizeClaudeDisabledThinkingEffort,
} from "../../services/claudeAdaptiveThinking.ts";
import { normalizeClaudeHaikuConstraints } from "../../services/claudeHaikuConstraints.ts";
import { hasExplicitReasoningField } from "../../services/adaptiveEffort.ts";
import { applyDefaultReasoningEffort } from "../../services/defaultReasoningEffort.ts";
import { normalizeAntLingThinking } from "../../services/antLingThinking.ts";
import { normalizeMimoThinking } from "../../services/mimoThinking.ts";
import {
  isOpencodeGoProvider,
  stripBooleanReasoning,
} from "../../services/opencodeReasoningSanitizer.ts";
import { getUnsupportedParams } from "../../config/providerRegistry.ts";
import { stripUnsupportedParams } from "./unsupportedParamsStrip.ts";
import {
  stripGpt5SamplingWhenReasoning,
  stripGpt5ReasoningWhenTools,
  foldReasoningForOpenAIChat,
} from "../../services/gpt5SamplingGuard.ts";
import { wireAdaptiveEffort, type AdaptiveEffortContext } from "./adaptiveEffortWiring.ts";
import { stripClientTierFields } from "./clientTierFieldStrip.ts";
import { applyModelRequestDefaults } from "../../services/modelRequestDefaults.ts";
import type { ModelRequestDefaults } from "../../config/modelRequestDefaults.ts";
import { applyModelReasoningEffort, applyModelServiceTier } from "./serviceTier.ts";
import type { ModelServiceTierSelection } from "../../utils/modelServiceTier.ts";
import { applySessionPromptCacheKey, originalCacheSession } from "./sessionPromptCacheKey.ts";
import { deriveStableUUIDv4, getCodexPromptCacheKeyScope } from "../../config/codexIdentity.ts";
import {
  hasGeminiWebEffortPolicy,
  mapPreparedGeminiWebEffort,
} from "./requestedModelValidation.ts";

type LoggerLike =
  | { debug?: (...args: unknown[]) => void; warn?: (tag: string, message: string) => void }
  | null
  | undefined;
type Body = Record<string, unknown>;
type CredentialsLike =
  | {
      apiKey?: unknown;
      accessToken?: unknown;
      connectionId?: unknown;
      providerSpecificData?: Record<string, unknown> | null;
    }
  | null
  | undefined;

function buildAppliedRulesSummary(
  applied: Array<{ type: string; path: string; value?: unknown }>
): string {
  return applied
    .map((rule) => {
      if (rule.type === "filter") return `${rule.type}:${rule.path}`;
      const serializedValue = JSON.stringify(rule.value);
      const safeValue =
        typeof serializedValue === "string" && serializedValue.length > 80
          ? `${serializedValue.slice(0, 77)}...`
          : serializedValue;
      return `${rule.type}:${rule.path}=${safeValue}`;
    })
    .join(", ");
}

function applyConfiguredReasoningControl(
  body: Body,
  provider: string | null | undefined,
  targetFormat: string,
  credentials: CredentialsLike,
  reasoningControl: "chat-template" | "openai"
): { body: Body; requiresNativeOff: boolean } {
  if (
    !provider?.startsWith("openai-compatible-") ||
    targetFormat !== FORMATS.OPENAI ||
    reasoningControl !== "chat-template" ||
    !Array.isArray(body.messages) ||
    body.input !== undefined
  ) {
    return { body, requiresNativeOff: false };
  }

  const forcedEffort = getForcedReasoningEffort(credentials);
  const requestedEffort = readBodyReasoningEffort(body);
  const effectiveEffort = (forcedEffort ?? requestedEffort)?.trim().toLowerCase();
  if (!forcedEffort && effectiveEffort !== "none") {
    return { body, requiresNativeOff: false };
  }

  const rawTemplateKwargs = body.chat_template_kwargs;
  const templateKwargs =
    rawTemplateKwargs && typeof rawTemplateKwargs === "object" && !Array.isArray(rawTemplateKwargs)
      ? (rawTemplateKwargs as Body)
      : null;
  if (rawTemplateKwargs !== undefined && !templateKwargs && !forcedEffort) {
    const error = new Error(
      'chat_template_kwargs must be an object when reasoningControl is "chat-template"'
    ) as Error & { statusCode: number; errorType: string };
    error.statusCode = 400;
    error.errorType = "reasoning_control_invalid_template_kwargs";
    throw error;
  }

  const thinkingEnabled = effectiveEffort !== "none";
  const nextTemplateKwargs = forcedEffort
    ? { ...(templateKwargs ?? {}), thinking: thinkingEnabled, enable_thinking: thinkingEnabled }
    : { thinking: false, enable_thinking: false, ...(templateKwargs ?? {}) };

  const next: Body = { ...body, chat_template_kwargs: nextTemplateKwargs };
  if (effectiveEffort !== "none") return { body: next, requiresNativeOff: false };

  delete next.reasoning_effort;
  if (next.reasoning && typeof next.reasoning === "object" && !Array.isArray(next.reasoning)) {
    const reasoning = { ...(next.reasoning as Body) };
    delete reasoning.effort;
    if (Object.keys(reasoning).length === 0) delete next.reasoning;
    else next.reasoning = reasoning;
  }
  if (
    next.output_config &&
    typeof next.output_config === "object" &&
    !Array.isArray(next.output_config)
  ) {
    const outputConfig = { ...(next.output_config as Body) };
    delete outputConfig.effort;
    if (Object.keys(outputConfig).length === 0) delete next.output_config;
    else next.output_config = outputConfig;
  }
  const requiresNativeOff = Boolean(
    forcedEffort === "none" ||
    (nextTemplateKwargs.thinking !== true && nextTemplateKwargs.enable_thinking !== true)
  );
  return { body: next, requiresNativeOff };
}

// The web_search / web_fetch fallback stands in for a hosted tool the client declared,
// and the router executes its calls itself. Tools are sorted by name (#12234) before
// namespaces are flattened, so behind a large MCP catalog the fallback sat past the
// cap and was cut: the model never saw a search tool. Keep it; the rest fills the room
// that is left, in order.
const FALLBACK_TOOL_NAMES = new Set([
  OMNIROUTE_WEB_SEARCH_FALLBACK_TOOL_NAME,
  OMNIROUTE_WEB_FETCH_FALLBACK_TOOL_NAME,
]);

function isFallbackTool(tool: unknown): boolean {
  if (!tool || typeof tool !== "object") return false;
  const record = tool as Record<string, unknown>;
  const fn = record.function as Record<string, unknown> | undefined;
  const name = typeof record.name === "string" ? record.name : fn?.name;
  if (typeof name !== "string") return false;
  // Claude-format targets carry the OAuth prefix (openai-to-claude.ts).
  const unprefixed = name.startsWith(CLAUDE_OAUTH_TOOL_PREFIX)
    ? name.slice(CLAUDE_OAUTH_TOOL_PREFIX.length)
    : name;
  return FALLBACK_TOOL_NAMES.has(unprefixed);
}

function capToolList(tools: unknown[], limit: number, keepNames: ReadonlySet<string>): unknown[] {
  // Kept ahead of the cap: the fallback tools, the tool a forced tool_choice names, and the
  // tools the conversation already called (the same set tool disclosure never drops).
  const pinned = (tool: unknown) => isFallbackTool(tool) || keepNames.has(toolDisplayName(tool));
  let pinnedRoom = Math.min(limit, tools.filter(pinned).length);
  let room = limit - pinnedRoom;
  return tools.filter((tool) => (pinned(tool) ? pinnedRoom-- > 0 : room-- > 0));
}

const MAX_LOGGED_DROPPED_TOOLS = 15;

function toolDisplayName(tool: unknown): string {
  if (!tool || typeof tool !== "object") return "?";
  const record = tool as Record<string, unknown>;
  const fn = record.function as Record<string, unknown> | undefined;
  const name = typeof record.name === "string" ? record.name : fn?.name;
  return typeof name === "string" ? name : "?";
}

// Cap the list and make the loss visible: one WARN line naming (a bounded sample of)
// the dropped tools, so a missing tool is never silent (#18120).
function applyToolCap(
  bodyToSend: Body,
  tools: unknown[],
  limit: number,
  provider: string | null | undefined,
  log?: LoggerLike
): Body {
  const keepNames = new Set<string>();
  collectHistoryToolNames(bodyToSend, keepNames);
  const truncatedTools = capToolList(tools, limit, keepNames);
  const kept = new Set(truncatedTools);
  const dropped = tools.filter((tool) => !kept.has(tool)).map(toolDisplayName);
  const sample = dropped.slice(0, MAX_LOGGED_DROPPED_TOOLS).join(", ");
  const more =
    dropped.length > MAX_LOGGED_DROPPED_TOOLS
      ? ` (+${dropped.length - MAX_LOGGED_DROPPED_TOOLS} more)`
      : "";
  log?.warn?.(
    "TOOL_LIMIT",
    `Truncated ${tools.length} tools to ${limit} for ${provider}; dropped: ${sample}${more}`
  );
  return { ...bodyToSend, tools: truncatedTools };
}

function parseDeclaredMaxTools(
  providerSpecificData?: Record<string, unknown> | null
): number | null {
  if (!providerSpecificData || typeof providerSpecificData !== "object") return null;
  const raw = providerSpecificData.maxTools;
  if (typeof raw === "number" && Number.isInteger(raw) && raw > 0) {
    return raw;
  }
  if (typeof raw === "string" && /^\d+$/.test(raw.trim())) {
    const parsed = Number.parseInt(raw.trim(), 10);
    if (parsed > 0) return parsed;
  }
  return null;
}

function truncateToolList(
  bodyToSend: Body,
  provider: string | null | undefined,
  bypassDefaultToolLimit: boolean,
  targetFormat: string | null | undefined,
  log?: LoggerLike,
  providerSpecificData?: Record<string, unknown> | null
): Body {
  if (!Array.isArray(bodyToSend.tools)) return bodyToSend;

  const declaredMaxTools = parseDeclaredMaxTools(providerSpecificData);
  const detectedLimit = getDetectedLimit(provider);

  if (declaredMaxTools !== null) {
    const effectiveLimit =
      detectedLimit !== null ? Math.min(declaredMaxTools, detectedLimit) : declaredMaxTools;
    if (bodyToSend.tools.length > effectiveLimit) {
      bodyToSend = applyToolCap(bodyToSend, bodyToSend.tools, effectiveLimit, provider, log);
    }
    return bodyToSend;
  }

  const knownLimit = getKnownToolLimit(provider);
  if (knownLimit !== null) {
    if (bodyToSend.tools.length > knownLimit) {
      bodyToSend = applyToolCap(bodyToSend, bodyToSend.tools, knownLimit, provider, log);
    }
    return bodyToSend;
  }

  if (bypassDefaultToolLimit === true) return bodyToSend;
  // The Anthropic Messages API has no tool-count limit: the generic default cap is meant
  // for OpenAI-style providers and silently dropped Claude Code built-ins (#18120).
  // Documented or learned limits (handled above) still apply.
  if (targetFormat === FORMATS.CLAUDE) return bodyToSend;

  const effectiveToolLimit = getEffectiveToolLimit(provider);
  if (bodyToSend.tools.length > effectiveToolLimit) {
    bodyToSend = applyToolCap(bodyToSend, bodyToSend.tools, effectiveToolLimit, provider, log);
  }
  return bodyToSend;
}

// OpenCode's model-derived cache support only describes implicit prefix caching. Nothing shows
// its gateway accepts this field, so only an explicit connection opt-in sends it (#18787).
function providerRejectsPromptCacheKey(
  provider: string | null | undefined,
  connectionCacheOverride: ConnectionCacheOverride | null
): boolean {
  if (provider === "nvidia") return true;
  return isOpenCodeLane(provider) && connectionCacheOverride?.supportsPromptCaching !== true;
}

// A Responses body carries its stable prefix in `instructions` plus leading
// system/developer input items; normalize it into the message shape the prefix analyzer reads.
function responsesBodyPrefixMessages(body: Body): Array<{ role: string; content: string }> {
  const messages: Array<{ role: string; content: string }> = [];
  if (typeof body.instructions === "string" && body.instructions.length > 0) {
    messages.push({ role: "system", content: body.instructions });
  }
  if (!Array.isArray(body.input)) return messages;
  for (const item of body.input) {
    const record = item && typeof item === "object" ? (item as Body) : null;
    if (record?.role !== "system" && record?.role !== "developer") break;
    messages.push({
      role: "system",
      content:
        typeof record.content === "string" ? record.content : JSON.stringify(record.content ?? ""),
    });
  }
  return messages;
}

// Mistral and xAI accept `prompt_cache_key` on their Responses endpoints too. xAI's default
// connections still get none: `providerSupportsCaching` needs the connection's own opt-in.
// Opt-in (RESPONSES_PROMPT_CACHE_KEY): the public OpenAI Responses API gets the derived key too.
function responsesTakesPromptCacheKey(provider: string | null | undefined): boolean {
  if (isMistralProvider(provider) || provider === "xai") return true;
  return provider === "openai" && isRegisteredFeatureFlagEnabled("RESPONSES_PROMPT_CACHE_KEY");
}

// Inject prompt_cache_key only for providers that support it.
async function injectPromptCacheKey(
  bodyToSend: Body,
  provider: string | null | undefined,
  targetFormat: string,
  connectionCacheOverride: ConnectionCacheOverride | null,
  clientHeaders?: unknown
): Promise<Body> {
  const sessionKey =
    providerSupportsCaching(
      provider,
      undefined,
      connectionCacheOverride,
      bodyToSend.model as string
    ) && !providerRejectsPromptCacheKey(provider, connectionCacheOverride)
      ? resolveClaudeSessionCacheKey(bodyToSend, provider, targetFormat, clientHeaders)
      : null;
  if (sessionKey) return { ...bodyToSend, prompt_cache_key: sessionKey };
  const isChat = targetFormat === FORMATS.OPENAI && Array.isArray(bodyToSend.messages);
  const isResponses =
    targetFormat === FORMATS.OPENAI_RESPONSES && responsesTakesPromptCacheKey(provider);
  if (
    (isChat || isResponses) &&
    providerSupportsCaching(
      provider,
      undefined,
      connectionCacheOverride,
      bodyToSend.model as string
    ) &&
    !bodyToSend.prompt_cache_key &&
    !providerRejectsPromptCacheKey(provider, connectionCacheOverride)
  ) {
    const { analyzePrefix } = await import("@/lib/promptCache");
    const analysis = analyzePrefix(
      isChat ? (bodyToSend.messages as never) : responsesBodyPrefixMessages(bodyToSend)
    );
    // No prefix (the first turn is already the user's): the analyzer's legacy empty-content
    // hash is one constant, so every such body would share one cache key. Send none, as the
    // affinity path does (promptCacheAffinity.ts).
    if (analysis.prefixEndIdx >= 0) {
      bodyToSend = { ...bodyToSend, prompt_cache_key: `omni-${analysis.prefixHash.slice(0, 32)}` };
    }
  }
  return bodyToSend;
}

type PrepareUpstreamBodyOptions = {
  translatedBody: Body;
  modelToCall: string;
  provider: string | null | undefined;
  targetFormat: string;
  credentials: CredentialsLike;
  originModel?: string | null;
  /** The body already carries the level that the route took off a Claude model id. */
  hasClaudeRouteEffort?: boolean;
  resolvedThinkingEffort?: string | null;
  defaultThinkingEffort?: string | null;
  modelServiceTier?: ModelServiceTierSelection;
  requestedUnavailableGeminiWebEffort?: "xhigh" | "max" | null;
  bypassDefaultToolLimit?: boolean;
  isOpencodeClient?: boolean;
  /** Raw (pre-translation) request body — turn-scoped signals for adaptive effort (#13448). */
  rawBody?: Body;
  modelRequestDefaultsOutputLimit?: number;
  modelRequestDefaultsById?: ReadonlyMap<string, ModelRequestDefaults>;
  /** Authenticated OmniRoute key ID, never an inbound identity hint. */
  cachePrincipalId?: string | null;
  /** Incoming client request — read for the x-omniroute-effort header (#13448). */
  clientRawRequest?: { headers?: unknown; body?: unknown } | undefined;
  /** Opt-in relevance-based tool selection (settings.toolDisclosure); null/absent = off. */
  toolDisclosure?: ToolDisclosureConfig | null;
  log?: LoggerLike;
};

/**
 * Providers whose docs or model list confirm `reasoning.effort` on Responses for the levels in the
 * registry. One that is missing here keeps its default level until a source confirms what it takes.
 * The Codex executors read the suffix themselves.
 */
const RESPONSES_EFFORT_SUFFIX_PROVIDERS = new Set([
  "openai",
  "xai",
  "xai-oauth",
  "grok-cli",
  "muse-code",
  "perplexity-agent",
  "opencode-zen",
]);

/**
 * Translation drops an effort the model does not list, such as "none", so the request is read too:
 * a choice the client or a reasoning rule made must not be replaced by the suffix.
 */
function requestChoosesEffort(rawBody: Body | undefined, provider: string): boolean {
  if (!rawBody) return false;
  return (
    readBodyReasoningEffort(rawBody) !== null ||
    requestsDisabledThinking(rawBody) ||
    reasoningRuleOptOutMode(rawBody) !== null ||
    expressesEffortOptOut(rawBody, provider)
  );
}

/** True when the client chose the level of this request by model id (`gpt-6-astra-low`) alone. */
export function usesModelIdEffort(
  options: Pick<
    PrepareUpstreamBodyOptions,
    | "provider"
    | "targetFormat"
    | "modelToCall"
    | "originModel"
    | "resolvedThinkingEffort"
    | "rawBody"
    | "credentials"
    | "modelServiceTier"
  >
): boolean {
  const { provider, targetFormat, modelToCall, originModel, resolvedThinkingEffort } = options;
  return (
    targetFormat === FORMATS.OPENAI_RESPONSES &&
    Boolean(resolvedThinkingEffort) &&
    modelToCall === originModel &&
    Boolean(provider) &&
    RESPONSES_EFFORT_SUFFIX_PROVIDERS.has(provider) &&
    !options.modelServiceTier?.effort &&
    !getForcedReasoningEffort(options.credentials) &&
    !requestChoosesEffort(options.rawBody, provider)
  );
}

function applyModelIdEffort(body: Body, options: PrepareUpstreamBodyOptions): Body {
  if (!usesModelIdEffort(options) || readBodyReasoningEffort(body) !== null) return body;
  const reasoning = body.reasoning && typeof body.reasoning === "object" ? body.reasoning : {};
  return { ...body, reasoning: { ...reasoning, effort: options.resolvedThinkingEffort } };
}

/** True when the level of this request comes from the model id, on Responses or on Chat. */
function hasEffortSuffix(opts: PrepareUpstreamBodyOptions): boolean {
  return (
    usesModelIdEffort(opts) ||
    (opts.targetFormat === FORMATS.OPENAI &&
      opts.modelToCall === opts.originModel &&
      Boolean(opts.resolvedThinkingEffort))
  );
}

function applySavedModelRequestDefaults(opts: PrepareUpstreamBodyOptions, body: Body): Body {
  const { modelToCall, provider, targetFormat, rawBody, credentials, modelServiceTier } = opts;
  const defaults = opts.modelRequestDefaultsById?.get(modelToCall);
  if (!provider || !defaults) return body;
  const withDefaults = applyModelRequestDefaults(body, {
    source: (opts.clientRawRequest?.body as Body | undefined) ?? rawBody,
    provider,
    model: modelToCall,
    format: targetFormat,
    defaults,
    spec: getModelSpec(modelToCall),
    outputLimit: opts.modelRequestDefaultsOutputLimit,
    hasForcedReasoning: Boolean(
      getForcedReasoningEffort(credentials) ||
      opts.hasClaudeRouteEffort ||
      rawBody?._omnirouteReasoningRule ||
      modelServiceTier?.effort ||
      hasEffortSuffix(opts)
    ),
  });
  // A saved `maxTokens` default is written after the translation floored the value.
  if (targetFormat === FORMATS.OPENAI_RESPONSES) raiseResponsesOutputFloor(withDefaults, provider);
  return withDefaults;
}

/** Providers that take thinking as a plain on/off switch, in the shape each one documents. */
function normalizeThinkingSwitch(body: Body, provider: string | null | undefined): Body {
  if (provider === "xiaomi-mimo") return normalizeMimoThinking(body);
  if (provider === "ant-ling") return normalizeAntLingThinking(body);
  return body;
}

function hasClaudeOutputEffort(body?: Body): boolean {
  return (body?.output_config as Body | undefined)?.effort !== undefined;
}

function applyClaudeEffortThinking(body: Body, effortBody: Body, model: string): void {
  const toolChoice = body.tool_choice;
  const choiceType = (toolChoice as Body | undefined)?.type;
  if (toolChoice === "any" || choiceType === "any" || choiceType === "tool") return;

  const { thinking, effort } = claudeThinkingFromOpenAIRequest(effortBody, model);
  if (!thinking) return;
  const fitted = fitThinkingToMaxTokens(
    model,
    Number(body.max_tokens) || 0,
    thinking,
    "cheaperinference"
  );
  if (!fitted.thinking) return;
  body.thinking = fitted.thinking;
  body.max_tokens = fitted.maxTokens;
  if (effort) body.output_config = { ...(body.output_config as Body | undefined), effort };
  delete body.temperature;
}

function canApplyCheaperInferenceVariantThinking(
  { provider, targetFormat, translatedBody, rawBody }: PrepareUpstreamBodyOptions,
  hadExplicitReasoning: boolean
): boolean {
  // Translation can consume explicit choices such as reasoning_effort: "none".
  return (
    provider === "cheaperinference" &&
    targetFormat === FORMATS.CLAUDE &&
    !hasClaudeOutputEffort(translatedBody) &&
    !(rawBody && (hasExplicitReasoningField(rawBody) || hasClaudeOutputEffort(rawBody))) &&
    !hadExplicitReasoning
  );
}

// #19862: an effort opt-out (none or off) reaches Claude-format targets as
// `thinking: {type: "disabled"}`, in every form the translator reads: `reasoning_effort`, the
// Responses `reasoning.effort`, the canonical `effort` and `reasoning.enabled: false` (both
// folded by normalizeReasoningRequest). Only the providers in config/thinkingDisabledProviders.ts
// have a verified contract that accepts that field. Every other provider receives no thinking field for that opt-out,
// as before, whether the opt-out came from the client body, from the body the route derived from it
// (the no-think/ alias, the /v1beta Gemini thinkingLevel) or from a reasoning rule whose target is
// none. A disabled thinking object in the routed body (the client's, the /v1/messages alias, the
// classifier shim) is not touched, unless a forced none rule cleared it, and neither is a disabled
// that a saved model default adds after the translation (with or without an effort opt-out) or
// that comes from the operator's custom budget.
// The Chat no-think/ alias replaces the client's object there, so that object no longer counts,
// and an enabled object does not count either: when the disabled comes with one, operator AUTO
// mode stripped it and kept only the opt-out.
const THINKING_OPT_OUT_EFFORTS = new Set(["none", "off"]);

function expressesEffortOptOut(source: Body, provider: string): boolean {
  const normalized = normalizeReasoningRequest(source, provider) as Body;
  const reasoning = normalized.reasoning;
  const nestedEffort =
    reasoning && typeof reasoning === "object" && !Array.isArray(reasoning)
      ? (reasoning as Body).effort
      : undefined;
  // The translator reads reasoning_effort first and the Responses reasoning.effort after it.
  const effort = normalized.reasoning_effort ?? nestedEffort;
  return typeof effort === "string" && THINKING_OPT_OUT_EFFORTS.has(effort.trim().toLowerCase());
}

function hasDisabledThinkingObject(body: Body | undefined): boolean {
  const thinking = body?.thinking;
  return !!thinking && typeof thinking === "object" && (thinking as Body).type === "disabled";
}

// A thinking level of none becomes that same disabled object (normalizeThinkingLevel in
// services/thinkingBudget.ts, which reads thinkingLevel first and thinking_level after it).
function requestsDisabledThinking(body: Body | undefined): boolean {
  const level = body?.thinkingLevel || body?.thinking_level;
  return (
    hasDisabledThinkingObject(body) || (typeof level === "string" && level.toLowerCase() === "none")
  );
}

// The reasoning-routing directive (src/lib/reasoningRouting/policy.ts) that translateRequest
// applies: its target none becomes reasoning_effort "none" before the Claude mapping.
function reasoningRuleOptOutMode(rawBody: Body | undefined): unknown {
  const rule = rawBody?._omnirouteReasoningRule as Body | undefined;
  if (!rule?.id || typeof rule.targetEffort !== "string") return null;
  return rule.targetEffort.trim().toLowerCase() === "none" ? rule.effortMode : null;
}

function clientRequestedEffortOptOut(
  source: Body,
  rawBody: Body | undefined,
  provider: string
): boolean {
  const ruleMode = reasoningRuleOptOutMode(rawBody);
  // A forced none rule clears every reasoning control first, a thinking object included.
  if (ruleMode === "force") return true;
  // A disabled thinking object in the routed body (the client's, the /v1/messages no-think/
  // alias, the classifier shim) is what reaches the provider, as before. The Chat no-think/ alias
  // replaces the client's object with reasoning_effort "none" there, so the client body alone
  // does not keep the field, and neither does an enabled object that operator AUTO mode stripped.
  // A thinking level of none counts as the disabled object it becomes.
  if (requestsDisabledThinking(rawBody ?? source)) return false;
  if (ruleMode === "default") return true;
  // The routed body carries what the route derived from the client body: the Chat no-think/
  // alias and the /v1beta Gemini thinkingLevel both become reasoning_effort "none" there.
  return (
    expressesEffortOptOut(source, provider) ||
    (!!rawBody && typeof rawBody === "object" && expressesEffortOptOut(rawBody, provider))
  );
}

function dropUnverifiedEffortOptOut(
  body: Body,
  opts: PrepareUpstreamBodyOptions,
  translatedDisabled: boolean
): Body {
  const { provider, rawBody } = opts;
  if (!provider || acceptsThinkingDisabled(provider)) return body;
  // A custom operator budget sets the thinking field itself, so its disabled is the operator's.
  if (getThinkingBudgetConfig().mode === ThinkingMode.CUSTOM) return body;
  // Only a disabled the translation produced is the opt-out's: a saved model default's stays.
  if (!translatedDisabled || !hasDisabledThinkingObject(body)) return body;
  const source = (opts.clientRawRequest?.body as Body | undefined) ?? rawBody;
  if (!source || typeof source !== "object") return body;
  if (!clientRequestedEffortOptOut(source, rawBody, provider)) return body;
  const { thinking: _optOut, ...rest } = body;
  return rest as Body;
}

function maybeApplyCheaperInferenceVariantThinking(
  body: Body,
  opts: PrepareUpstreamBodyOptions,
  canApplyVariantThinking: boolean
): void {
  if (!canApplyVariantThinking) return;

  // Only the effort an effort-variant id (`<model>-high`) resolved to becomes thinking: it
  // is the client's explicit choice. Catalog and model-spec default efforts add no thinking,
  // as for every other provider that receives Claude-format requests.
  const { modelToCall, resolvedThinkingEffort } = opts;
  if (modelToCall !== opts.originModel || !resolvedThinkingEffort) return;
  // An opt-out variant (`<model>-none`, `<model>-off`) asks for no thinking: it adds no field
  // and leaves temperature and max_tokens as they are.
  if (THINKING_OPT_OUT_EFFORTS.has(resolvedThinkingEffort.trim().toLowerCase())) return;
  applyClaudeEffortThinking(body, { reasoning_effort: resolvedThinkingEffort }, modelToCall);
}

function buildAdaptiveEffortContext(
  opts: PrepareUpstreamBodyOptions,
  hadExplicitReasoning: boolean
): AdaptiveEffortContext {
  return {
    rawBody: opts.rawBody as AdaptiveEffortContext["rawBody"],
    clientRawRequest: opts.clientRawRequest,
    // Constraints can strip an explicit control. Suppress only header inference,
    // not resolution of an explicit auto effort that survived normalization.
    headerEffort: hadExplicitReasoning ? null : undefined,
    targetFormat: opts.targetFormat,
    provider: opts.provider,
    model: opts.modelToCall,
    codexThinking: opts.credentials?.providerSpecificData?._omnirouteCodexThinking,
  };
}

/**
 * A budget stands for an effort only when it is the client's own level signal: the client sent the
 * number and named no effort. This reads the request, because the translated body cannot tell. The
 * translator fills in a missing budget and drops an effort sent next to a `thinking` object, and
 * the route strips an effort suffix from the model id. Only the Claude wire has output_config, and
 * the effort header must still be able to set it.
 */
function mayDeriveEffort(opts: PrepareUpstreamBodyOptions): boolean {
  const { targetFormat, rawBody, clientRawRequest } = opts;
  if (targetFormat !== FORMATS.CLAUDE || !rawBody) return false;
  const sentBudget = Number((rawBody.thinking as Body | null | undefined)?.budget_tokens) > 0;
  const headers = clientRawRequest?.headers as Record<string, unknown> | Headers | undefined;
  const namedEffort =
    readBodyReasoningEffort(rawBody) ||
    rawBody.thinkingLevel ||
    rawBody.thinking_level ||
    opts.resolvedThinkingEffort ||
    splitClaudeEffortSuffix(opts.originModel).effort ||
    getHeaderValueCaseInsensitive(headers, "x-omniroute-effort");
  return sentBudget && !namedEffort;
}

/**
 * The budget as the client sent it. The translator shrinks it to fit under max_tokens, and the
 * smaller number would pick a lower effort. A budget the operator set is left alone.
 */
function clientThinkingBudget(rawBody: PrepareUpstreamBodyOptions["rawBody"]): number | undefined {
  if (getThinkingBudgetConfig().mode !== ThinkingMode.PASSTHROUGH) return undefined;
  if (rawBody?._omnirouteReasoningRule) return undefined;
  return Number((rawBody?.thinking as Body | null | undefined)?.budget_tokens) || undefined;
}

function normalizeAttemptBody(opts: PrepareUpstreamBodyOptions): Body {
  const { modelToCall, provider, targetFormat, log } = opts;
  const modifiedBody = applyAttemptModelModifiers(opts);
  const translatedDisabled = hasDisabledThinkingObject(modifiedBody);
  const translatedBody = applySavedModelRequestDefaults(opts, modifiedBody);
  // Capture intent before constraints remove unsupported fields. Removed explicit
  // choices must not turn into permission to inject automatic defaults.
  const templateKwargs =
    translatedBody.chat_template_kwargs &&
    typeof translatedBody.chat_template_kwargs === "object" &&
    !Array.isArray(translatedBody.chat_template_kwargs)
      ? (translatedBody.chat_template_kwargs as Body)
      : null;
  const hasExplicitTemplateReasoning =
    provider?.startsWith("openai-compatible-") &&
    targetFormat === FORMATS.OPENAI &&
    Array.isArray(translatedBody.messages) &&
    translatedBody.input === undefined &&
    (typeof templateKwargs?.thinking === "boolean" ||
      typeof templateKwargs?.enable_thinking === "boolean");
  const hadExplicitReasoning =
    hasExplicitReasoningField(translatedBody) || hasExplicitTemplateReasoning;
  const canApplyVariantThinking = canApplyCheaperInferenceVariantThinking(
    opts,
    hadExplicitReasoning
  );
  // Codex's Responses transform normalizes input into new item records before
  // mutation and independently copies its mutable tools/reasoning fields.
  // Keep the potentially huge input history shared until that boundary: the
  // no-rule payload path is also a no-op. All other targets retain full
  // isolation until their executor mutation paths can be audited separately.
  const attemptSource =
    provider === "codex" && targetFormat === FORMATS.OPENAI_RESPONSES
      ? translatedBody
      : structuredClone(translatedBody);
  let bodyToSend: Body = { ...attemptSource, model: modelToCall };
  bodyToSend = normalizeThinkingForModel(bodyToSend, modelToCall);
  bodyToSend = dropUnverifiedEffortOptOut(bodyToSend, opts, translatedDisabled);
  maybeApplyCheaperInferenceVariantThinking(bodyToSend, opts, canApplyVariantThinking);
  bodyToSend = normalizeClaudeAdaptiveThinking(
    bodyToSend,
    modelToCall,
    mayDeriveEffort(opts),
    clientThinkingBudget(opts.rawBody)
  );
  bodyToSend = normalizeClaudeDisabledThinkingEffort(bodyToSend, modelToCall, provider);
  bodyToSend = normalizeClaudeHaikuConstraints(bodyToSend, modelToCall);
  bodyToSend = applyModelIdEffort(bodyToSend, opts);
  if (targetFormat === FORMATS.OPENAI && !hadExplicitReasoning) {
    const isOriginModel = modelToCall === opts.originModel;
    bodyToSend = applyDefaultReasoningEffort(
      bodyToSend,
      modelToCall,
      isOriginModel ? opts.resolvedThinkingEffort : undefined,
      isOriginModel ? opts.defaultThinkingEffort : undefined
    );
  }
  // Resolve automatic effort per attempt before provider/model effort clamping.
  if (!hasExplicitTemplateReasoning) {
    bodyToSend = wireAdaptiveEffort(
      bodyToSend,
      buildAdaptiveEffortContext(opts, hadExplicitReasoning)
    );
  }
  bodyToSend = normalizeThinkingSwitch(bodyToSend, provider);
  if (isOpencodeGoProvider(provider)) bodyToSend = stripBooleanReasoning(bodyToSend);
  const { strippedParams } = stripUnsupportedParams(
    bodyToSend,
    getUnsupportedParams(provider, modelToCall)
  );
  if (strippedParams.length > 0) {
    log?.warn?.(
      "PARAMS",
      `Stripped unsupported params for ${modelToCall}: ${strippedParams.join(", ")}`
    );
  }
  bodyToSend = stripGpt5SamplingWhenReasoning(bodyToSend, provider, modelToCall, log);
  bodyToSend = stripGpt5ReasoningWhenTools(bodyToSend, provider, modelToCall, targetFormat, log);

  // All models, including universal/context-handoff summary models, pass through
  // this shared pre-executor boundary. Remove OmniRoute-only routing markers here
  // so custom executors that serialize their own request bodies cannot leak them.
  // keepExecutorMarkers: `_native*Passthrough` is read by the executor further down
  // (codex.ts/xai.ts) and deleted there; applyFingerprint() strips it at
  // serialization. Removing it here would disable native passthrough (#14496).
  stripInternalBodyFields(bodyToSend, { keepExecutorMarkers: true });
  return bodyToSend;
}

function applyAttemptModelModifiers(opts: PrepareUpstreamBodyOptions): Body {
  const { translatedBody, modelServiceTier, credentials, targetFormat } = opts;
  if (!modelServiceTier) return translatedBody;
  const withTier = applyModelServiceTier(
    translatedBody,
    modelServiceTier,
    credentials?.providerSpecificData
  );
  if (getForcedReasoningEffort(credentials)) return withTier;
  return applyModelReasoningEffort(withTier, modelServiceTier.effort, targetFormat);
}

/**
 * A Codex connection on the opt-in `thread` prompt-cache scope gets its key aligned to the
 * converged thread-id by the executor; a synthesized session key would override it (#21317).
 */
function codexThreadScopeOwnsCacheKey(
  provider: string | null | undefined,
  credentials: CredentialsLike
): boolean {
  return (
    provider === "codex" &&
    getCodexPromptCacheKeyScope(credentials?.providerSpecificData) === "thread"
  );
}

function applyPreparedSessionCacheKey(
  bodyToSend: Body,
  opts: PrepareUpstreamBodyOptions,
  finalWireModel: string,
  connectionCacheOverride: ConnectionCacheOverride | null
): Body {
  const { provider, targetFormat, credentials } = opts;
  if (codexThreadScopeOwnsCacheKey(provider, credentials)) return bodyToSend;
  if (
    [FORMATS.OPENAI, FORMATS.CODEX, FORMATS.OPENAI_RESPONSES].includes(targetFormat) &&
    (provider === "codex" || provider === "openai" || provider?.startsWith("openai-compatible-")) &&
    providerSupportsCaching(provider, undefined, connectionCacheOverride, finalWireModel) &&
    !providerRejectsPromptCacheKey(provider, connectionCacheOverride)
  ) {
    return applySessionPromptCacheKey(bodyToSend, {
      rawBody: opts.rawBody,
      headers: opts.clientRawRequest?.headers,
      principalId: opts.cachePrincipalId,
      provider,
      connectionId: credentials?.connectionId,
      model: finalWireModel,
    });
  }
  return bodyToSend;
}

function restoreGeminiWebEffortBeforePayloadRules(
  body: Body,
  opts: PrepareUpstreamBodyOptions
): Body {
  // Generic preparation may strip the client's effort. Let explicit payload
  // rules see it before mapping the effective Gemini Web attempt to high.
  const effort = opts.requestedUnavailableGeminiWebEffort;
  if (hasGeminiWebEffortPolicy(opts.provider) && effort && readBodyReasoningEffort(body) === null) {
    return { ...body, reasoning_effort: effort };
  }
  return body;
}

function applyPreparedGeminiWebEffort(
  body: Body,
  opts: PrepareUpstreamBodyOptions,
  payloadRuleResult: Awaited<ReturnType<typeof applyConfiguredPayloadRules>>
): Body {
  if (!hasGeminiWebEffortPolicy(opts.provider)) return body;
  return mapPreparedGeminiWebEffort(
    body,
    payloadRuleResult.payload,
    opts.translatedBody,
    Boolean(opts.requestedUnavailableGeminiWebEffort),
    payloadRuleResult.applied
  );
}

/**
 * Sign in with ChatGPT caches a prompt prefix per conversation, and the backend routes that
 * cache on the `session_id` header the chatgpt executor mirrors from `prompt_cache_key`.
 * `/v1/messages` clients (Claude Code) identify their conversation through headers or
 * `metadata.user_id`, both of which the Claude → Responses translation drops. Resolve that
 * identity from the pre-translation request and derive a tenant/account/model-scoped UUID so
 * every turn of a conversation sends the same key, even when the first user message (for
 * example a refreshed `<system-reminder>` block) changes; without it the executor can only
 * fall back to a content anchor that rotates with the first turn and collides across sessions
 * sharing an opening message.
 */
function applyChatGptSessionPromptCacheKey(
  bodyToSend: Body,
  opts: PrepareUpstreamBodyOptions,
  finalWireModel: string
): Body {
  if (opts.provider !== "chatgpt") return bodyToSend;
  if (typeof bodyToSend.prompt_cache_key === "string" && bodyToSend.prompt_cache_key.trim()) {
    return bodyToSend;
  }
  const explicit = opts.rawBody?.prompt_cache_key;
  if (typeof explicit === "string" && explicit.trim()) {
    return { ...bodyToSend, prompt_cache_key: explicit };
  }
  const session = originalCacheSession(opts.clientRawRequest?.headers, opts.rawBody);
  if (!session) return bodyToSend;
  const seed = JSON.stringify([
    "omniroute:chatgpt-prompt-cache-key:v1",
    opts.cachePrincipalId ?? null,
    opts.provider,
    opts.credentials?.connectionId ?? null,
    finalWireModel,
    session,
  ]);
  return { ...bodyToSend, prompt_cache_key: deriveStableUUIDv4(seed) };
}

export async function prepareUpstreamBody(opts: PrepareUpstreamBodyOptions): Promise<Body> {
  const {
    modelToCall,
    provider,
    targetFormat,
    credentials,
    bypassDefaultToolLimit = false,
    isOpencodeClient = false,
    log,
  } = opts;

  let bodyToSend = stripClientTierFields(
    normalizeAttemptBody(opts),
    credentials?.providerSpecificData
  );
  bodyToSend = restoreGeminiWebEffortBeforePayloadRules(bodyToSend, opts);
  const payloadRuleModel =
    typeof bodyToSend.model === "string" && bodyToSend.model.length > 0
      ? bodyToSend.model
      : modelToCall;
  const payloadRuleProtocols = resolvePayloadRuleProtocols({ provider, targetFormat });
  // Rules see the system prompt in `instructions` even where the translator moved it into `input`.
  const { body: bodyForRules, lifted } = liftTranslatedSystemPrompt(
    bodyToSend,
    opts.translatedBody
  );
  const payloadRuleResult = await applyConfiguredPayloadRules(
    bodyForRules,
    payloadRuleModel,
    payloadRuleProtocols
  );
  bodyToSend = restoreTranslatedSystemPrompt(payloadRuleResult.payload, lifted);

  if (payloadRuleResult.applied.length > 0) {
    log?.debug?.(
      "PAYLOAD_RULES",
      `Applied ${payloadRuleResult.applied.length} rule(s) for ${payloadRuleModel} (${payloadRuleProtocols.join(", ")}): ${buildAppliedRulesSummary(payloadRuleResult.applied)}`
    );
  }

  const finalWireModel =
    typeof bodyToSend.model === "string" && bodyToSend.model.length > 0
      ? bodyToSend.model
      : modelToCall;
  const finalReasoningControl = resolveReasoningControl(
    credentials?.providerSpecificData,
    finalWireModel
  );
  const reasoningControlResult = applyConfiguredReasoningControl(
    bodyToSend,
    provider,
    targetFormat,
    credentials,
    finalReasoningControl
  );
  bodyToSend = reasoningControlResult.body;
  bodyToSend = sanitizeRequestForResolvedTarget(bodyToSend, {
    provider,
    model: finalWireModel,
    log,
  });
  if (reasoningControlResult.requiresNativeOff) {
    const nativeKwargs =
      bodyToSend.chat_template_kwargs &&
      typeof bodyToSend.chat_template_kwargs === "object" &&
      !Array.isArray(bodyToSend.chat_template_kwargs)
        ? (bodyToSend.chat_template_kwargs as Body)
        : null;
    if (nativeKwargs?.thinking !== false && nativeKwargs?.enable_thinking !== false) {
      const error = new Error(
        'reasoningControl "chat-template" required native off switches, but target parameter filters removed them'
      ) as Error & { statusCode: number; errorType: string };
      error.statusCode = 400;
      error.errorType = "reasoning_control_configuration_conflict";
      throw error;
    }
  }
  // After the sanitizers, which read `reasoning.effort`, and after payload rules can add it.
  bodyToSend = foldReasoningForOpenAIChat(bodyToSend, provider, targetFormat);
  bodyToSend = applyPreparedGeminiWebEffort(bodyToSend, opts, payloadRuleResult);
  bodyToSend = defaultImageDetail(bodyToSend, isOpencodeClient);
  // Relevance selection runs before the provider cap so the cap keeps the useful tools.
  const disclosure = applyToolDisclosure(bodyToSend, opts.toolDisclosure, {
    rawBody: opts.rawBody,
    toolNamePrefix: CLAUDE_OAUTH_TOOL_PREFIX,
    isPinnedTool: isFallbackTool,
    onError: (error) =>
      log?.warn?.("TOOL_DISCLOSURE", `Selection failed, sending all tools: ${String(error)}`),
  });
  if (disclosure.stats) {
    bodyToSend = disclosure.body;
    log?.debug?.(
      "TOOL_DISCLOSURE",
      `Kept ${disclosure.stats.after}/${disclosure.stats.before} tools by relevance`
    );
  }
  bodyToSend = truncateToolList(
    bodyToSend,
    provider,
    bypassDefaultToolLimit ?? false,
    targetFormat,
    log,
    credentials?.providerSpecificData
  );
  // After selection and the cap: a built-in web tool goes only when its MCP replacement survived.
  bodyToSend = dedupeBuiltinWebTools(bodyToSend, opts.clientRawRequest?.headers);
  const connectionCacheOverride = resolveConnectionCacheOverride(credentials?.providerSpecificData);
  bodyToSend = applyPreparedSessionCacheKey(
    bodyToSend,
    opts,
    finalWireModel,
    connectionCacheOverride
  );
  bodyToSend = applyChatGptSessionPromptCacheKey(bodyToSend, opts, finalWireModel);
  bodyToSend = await injectPromptCacheKey(
    bodyToSend,
    provider,
    targetFormat,
    connectionCacheOverride,
    opts.clientRawRequest?.headers
  );

  return bodyToSend;
}
