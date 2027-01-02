// Provider-aware reasoning_effort sanitation (xhigh/max normalization + reject strip).
// Extracted verbatim from base.ts. Deps are config/services only (no host import → no cycle).
import { GPT_6_3_ASTRA } from "../../config/gpt62Models.ts";
import { isMistralProvider, mistralReasoningEffort } from "../../config/mistralProvider.ts";
import { PROVIDER_CLAUDE } from "../../services/systemTransforms.ts";
import { isClaudeCodeCompatible } from "../../services/provider.ts";
import {
  supportsClaudeMaxEffort,
  supportsXHighEffort,
  supportsXHighEffortForMaxNormalization,
  getProviderModel,
  getProviderModels,
} from "../../config/providerModels.ts";
import { getRegistryEntry } from "../../config/providerRegistry.ts";
import {
  getLearnedReasoningEffort,
  clampToLearned,
  REASONING_EFFORT_ORDER,
} from "../../services/learnedReasoningEffortCaps.ts";
import { isBasetenReasoningModel, mapBasetenReasoningParams } from "./basetenReasoning.ts";
import { isK31MappableEffort, isKimiK31Model } from "../../utils/kimiK31.ts";
import { isRegisteredFeatureFlagEnabled } from "../../utils/registeredFeatureFlag.ts";

/**
 * Sanitize reasoning_effort for providers that don't accept all values.
 *
 * The claude→openai translator may emit reasoning_effort=max/xhigh when the
 * client sends output_config.effort=max on a Claude-shape request. Combined with
 * runtime alias remapping (e.g. claude-opus-4-6 → mimo/mimo-v2.5-pro), this
 * routes xhigh to OpenAI-shape providers that don't accept the value:
 *
 *   xiaomi-mimo : low|medium|high only — 400 literal_error on xhigh
 *   mistral     : devstral models reject reasoning_effort entirely
 *   github      : claude/haiku/oswe models reject reasoning_effort entirely
 *
 * Each rejection burns a combo fallback attempt before reaching a working
 * provider. Apply provider-aware sanitation here (after transformRequest, so
 * reintroductions by per-provider transforms are also caught) before fetch.
 * xhigh support is opt-out: pass through unchanged unless the registry marks
 * a model as unsupported. Literal max support is provider-specific and
 * intentionally separate: some upstreams accept max even when they do not
 * accept xhigh. For OpenAI-shape providers, max normalizes to xhigh by default
 * and falls back to high only for explicit xhigh opt-outs.
 */
export const MISTRAL_NO_REASONING_EFFORT_PATTERN = /devstral/i;
// GitHub Copilot Claude routing is granular (upstream port: decolua/9router#791):
//   ✅ Pass through — Claude Opus 4.6, Claude Sonnet 4.6. Copilot routes both to
//      Anthropic's chat/completions surface, which honors reasoning_effort and
//      emits visible reasoning tokens (verified upstream: 3× token increase
//      between low/medium/high).
//   ❌ Strip — Claude Haiku 4.5 and Claude Opus 4.7 (rejected upstream by
//      Copilot's Claude backend), older Claude variants, all `haiku`-named
//      models, and the `oswe-*` family (Raptor) which still rejects
//      reasoning_effort.
// Order matters: the opt-in check must run BEFORE the broad Claude/haiku/oswe strip.
export const GITHUB_REASONING_EFFORT_OPT_IN_PATTERN = /claude[-_.]?(?:opus|sonnet)[-_.]?4[-_.]6/i;
export const GITHUB_NO_REASONING_EFFORT_PATTERN = /(claude|haiku|oswe)/i;
const NVIDIA_GLM_52_PATTERN = /z-ai\/glm-5\.2\b/i;

/**
 * Model families whose top reasoning tier in their native API or upstream gateways
 * is `max` (rather than `xhigh`):
 *   - GLM 5.1+ / 6.0+ (Z.AI / Zhipu GLM-5.1, GLM-5.2, GLM-5.3, GLM-5.3-flash, GLM-5.4, GLM-6...)
 *   - DeepSeek V4+ (Flash, Pro, Flash-Vision, ...)
 *   - Moonshot Kimi K3+ (Kimi K3, K4...)
 */
export const MAX_TIER_REASONING_MODEL_PATTERN =
  /(?:^|\/|\b)(?:glm-(?:5\.[1-9]|5\.\d+|[6-9]|\d{2,})|deepseek-v(?:[4-9]|\d{2,})|kimi-k(?:[3-9]|\d{2,}))/i;

/**
 * xAI grok-4.20 (-reasoning and -non-reasoning, dated id or not, with or without a client
 * `-{level}` suffix) takes no reasoning effort at all, `none` included. Same rule as the
 * xAI model catalog in vercel/ai (`xai-model-catalog.ts`, reasoningEfforts [] / false).
 */
export const XAI_NO_REASONING_EFFORT_PATTERN =
  /(?:^|\/)grok-4\.20(?:-\d{4})?-(?:non-)?reasoning(?:-(?:low|medium|high|xhigh))?$/i;
/** GPT-6 SKUs reject reasoning effort `minimal`; Astra, 6.1 Sol and 6.2 also reject `none`. */
export const GPT6_REJECTS_MINIMAL_PATTERN = /(?:^|\/)gpt-6(?:\.\d+)?-(?:astra|sol|terra|luna)$/i;
export const GPT6_REJECTS_NONE_PATTERN =
  /(?:^|\/)gpt-6(?:-astra|\.1-sol|\.2-(?:astra|sol)|\.3-astra)$/i;

export const O1_O3_REASONING_MODELS_PATTERN = /(?:^|\/|\b)(?:o1-mini|o1|o3-mini|o3-pro|o3)(?:$|-)/i;
export const O1_PREVIEW_PATTERN = /(?:^|\/|\b)o1-preview(?:$|-)/i;
export const MUSE_SPARK_PATTERN = /(?:^|\/|\b)muse-spark/i;
export const MUSE_SPARK_12_PATTERN = /(?:^|\/|\b)muse-spark-1\.2(?:$|-|\b)/i;
export const MINIMAX_REASONING_PATTERN = /(?:^|\/|\b)minimax(?:-m3|-m2)/i;
export const MINIMAX_M31_PATTERN = /(?:^|\/|\b)minimax-m3\.1(?:-|\b)/i;
export const GROK_45_PATTERN = /(?:^|\/|\b)grok-4\.5/i;
export const GROK_46_PATTERN = /(?:^|\/|\b)grok-4\.6/i;
export const GLM_53_FAMILY_PATTERN = /(?:^|\/|\b)glm-5\.3(?:$|-)/i;
export const GLM_52_FAMILY_PATTERN = /(?:^|\/|\b)glm-5\.2(?:$|-)/i;
/**
 * Xiaomi MiMo V2.5 and V2.6 ids (`mimo-v2.5`, `mimo-v2.5-pro`, `mimo-v2.6-pro`,
 * `mimo-v2.6-flash`). The trailing `(?:$|-)` keeps the unsuffixed V2 line
 * (`mimo-v2-flash`, `mimo-v2-omni`) and later minors (`mimo-v2.7`) out.
 */
export const MIMO_V25_V26_PATTERN = /(?:^|\/|\b)mimo-v2\.[56](?:$|-)/i;

export function isCommandCodeProvider(provider: string): boolean {
  return provider === "command-code" || provider === "cmd" || provider === "command_code";
}

/**
 * Command Code models whose chat endpoint accepts `reasoning_effort: "off"` and
 * then returns reasoning_tokens 0 (probed live 2026-12-15, #22965). Models that
 * cannot turn thinking off answer `"off"` with a 400 that names no accepted set
 * (`Model "Qwen/Qwen3.7-Flash" does not support reasoning_effort "off"`), so
 * nothing outside this list is sent `off`.
 */
const COMMAND_CODE_THINKING_OFF_MODELS = new Set(["xiaomi/mimo-v2.6-flash", "tencent/hy4-flash"]);

function commandCodeCanTurnThinkingOff(model: string): boolean {
  return COMMAND_CODE_THINKING_OFF_MODELS.has(model.trim().toLowerCase());
}

export function isOllamaCloudProvider(provider: string): boolean {
  return provider === "ollama-cloud" || provider === "ollamacloud" || provider === "ollama_cloud";
}

export function isOpencodeGoProvider(provider: string): boolean {
  return provider === "opencode-go" || provider === "opencode-zen" || provider === "opencode_go";
}

export function isSenseNovaDeepSeekV4Flash(provider: string, model: string | undefined): boolean {
  const modelStr = (model || "").toLowerCase();
  const isDeepSeekV4Flash =
    /(?:^|\/)deepseek-v4-flash(?:$|-)/.test(modelStr) && !modelStr.includes("vision");
  if (!isDeepSeekV4Flash) return false;
  if (provider === "sensenova" || provider === "snova") return true;
  return /(?:^|\/)snova(?:\/|$)/.test(modelStr);
}

type ReasoningSanitizeLog = {
  info?: (tag: string, msg: string) => void;
};

function isNvidiaGlm52(provider: string, model: string | undefined): boolean {
  return provider === "nvidia" && NVIDIA_GLM_52_PATTERN.test(model || "");
}

type NvidiaGlm52EffortInfo = {
  reasoning: Record<string, unknown> | null;
  effortStr: string;
};

/** Pulls a normalized (lowercased) effort string out of top-level or nested `reasoning.effort`. */
function extractNvidiaGlm52Effort(b: Record<string, unknown>): NvidiaGlm52EffortInfo | null {
  const reasoning =
    b.reasoning && typeof b.reasoning === "object" && !Array.isArray(b.reasoning)
      ? (b.reasoning as Record<string, unknown>)
      : null;
  const effort = b.reasoning_effort ?? reasoning?.effort;
  if (effort === undefined) return null;

  const effortStr = typeof effort === "string" ? effort.toLowerCase() : "";
  if (!effortStr) return null;

  return { reasoning, effortStr };
}

/** Builds `chat_template_kwargs.enable_thinking`, or null when the existing kwargs shape is unusable. */
function buildNvidiaGlm52TemplateKwargs(
  rawTemplateKwargs: unknown,
  effortStr: string
): Record<string, unknown> | null {
  if (
    rawTemplateKwargs !== undefined &&
    (!rawTemplateKwargs ||
      typeof rawTemplateKwargs !== "object" ||
      Array.isArray(rawTemplateKwargs))
  ) {
    return null;
  }

  const templateKwargs = {
    ...((rawTemplateKwargs as Record<string, unknown> | undefined) ?? {}),
  };
  if (!Object.prototype.hasOwnProperty.call(templateKwargs, "enable_thinking")) {
    templateKwargs.enable_thinking = effortStr !== "none";
  }
  return templateKwargs;
}

/** Returns a copy of `b` with `reasoning_effort`/`reasoning.effort` replaced by `templateKwargs`. */
function withNvidiaGlm52TemplateKwargs(
  b: Record<string, unknown>,
  templateKwargs: Record<string, unknown>,
  reasoning: Record<string, unknown> | null
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...b, chat_template_kwargs: templateKwargs };
  delete next.reasoning_effort;
  if (reasoning) {
    const nextReasoning = { ...reasoning };
    delete nextReasoning.effort;
    if (Object.keys(nextReasoning).length === 0) delete next.reasoning;
    else next.reasoning = nextReasoning;
  }
  return next;
}

/**
 * Map OmniRoute's reasoning-effort inputs onto the binary thinking switch exposed by
 * NVIDIA's hosted GLM-5.2 chat template. This runs before DefaultExecutor's unsupported
 * parameter stripping so a nested `reasoning.effort` is not discarded first, and is also
 * reused by the final provider sanitizer for non-default execution paths.
 */
export function mapNvidiaGlm52ReasoningParams(
  body: unknown,
  provider: string,
  model: string | undefined,
  log?: ReasoningSanitizeLog | null
): unknown {
  if (!isNvidiaGlm52(provider, model)) return body;
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;

  const b = body as Record<string, unknown>;
  const info = extractNvidiaGlm52Effort(b);
  if (!info) return body;

  const templateKwargs = buildNvidiaGlm52TemplateKwargs(b.chat_template_kwargs, info.effortStr);
  if (!templateKwargs) return body;

  const next = withNvidiaGlm52TemplateKwargs(b, templateKwargs, info.reasoning);
  log?.info?.(
    "REASONING_SANITIZE",
    `nvidia/${model || ""}: mapped reasoning effort to enable_thinking`
  );
  return next;
}

export function supportsMaxEffortForProvider(provider: string, model: string): boolean {
  const resolvedModelId = getProviderModel(provider, model)?.id || model;

  const isClaude =
    (provider === PROVIDER_CLAUDE ||
      provider === "anthropic" ||
      isClaudeCodeCompatible(provider)) &&
    supportsClaudeMaxEffort(resolvedModelId);
  const isOpencodeGo = isOpencodeGoProvider(provider);
  const isOllamaCloud = isOllamaCloudProvider(provider);
  const isMoonshotK3 = /^kimi-k3(?:$|[.-])/i.test(resolvedModelId);
  const isCommandCode = isCommandCodeProvider(provider);
  const isMaxTierModel =
    MAX_TIER_REASONING_MODEL_PATTERN.test(resolvedModelId) ||
    MAX_TIER_REASONING_MODEL_PATTERN.test(model);
  return (
    isClaude || isOpencodeGo || isOllamaCloud || isMoonshotK3 || isCommandCode || isMaxTierModel
  );
}

// ── Effort carrier helpers (#7044) ────────────────────────────────────────────
// OmniRoute carries the requested effort on up to four shapes:
//   1. top-level `reasoning_effort`        — OpenAI / OmniRoute-internal
//   2. top-level `reasoningEffort`         — camel-case alias of (1), sent by
//      some clients; folded into `reasoning_effort` (canonical wins on
//      conflict) and stripped before dispatch to OpenAI-shape upstreams
//   3. `reasoning.effort`                  — OpenAI Responses shape
//   4. `output_config.effort`              — Anthropic Messages native (Claude Code / Claude passthrough)
// Carrier (4) was previously invisible to this sanitizer, so a native Claude request
// carrying `output_config.effort: "xhigh"` reached providers that don't accept xhigh
// (e.g. claude-sonnet-4-6, supportsXHighEffort=false) unchanged → HTTP 400 (#7044).
interface EffortCarriers {
  reasoning: Record<string, unknown> | null;
  outputConfig: Record<string, unknown> | null;
  hasTopLevelReasoningEffort: boolean;
  hasCamelCaseReasoningEffort: boolean;
  hasReasoningEffort: boolean;
  hasOutputConfigEffort: boolean;
  effort: unknown;
}

function readEffortCarriers(b: Record<string, unknown>): EffortCarriers {
  const reasoning =
    b.reasoning && typeof b.reasoning === "object" && !Array.isArray(b.reasoning)
      ? (b.reasoning as Record<string, unknown>)
      : null;
  const outputConfig =
    b.output_config && typeof b.output_config === "object" && !Array.isArray(b.output_config)
      ? (b.output_config as Record<string, unknown>)
      : null;
  const hasTopLevelReasoningEffort = Object.prototype.hasOwnProperty.call(b, "reasoning_effort");
  // Own-property only. An own `undefined` counts as absent: the entry fold in
  // `sanitizeReasoningEffortForProvider` gates its copy on a defined value
  // (identity preserved), `camelEffort` below only promotes strings, and
  // `writeEffortValue` only writes from a defined alias value.
  const hasCamelCaseReasoningEffort = Object.prototype.hasOwnProperty.call(b, "reasoningEffort");
  const hasReasoningEffort = !!(
    reasoning && Object.prototype.hasOwnProperty.call(reasoning, "effort")
  );
  const hasOutputConfigEffort = !!(
    outputConfig && Object.prototype.hasOwnProperty.call(outputConfig, "effort")
  );
  const camelEffort = typeof b.reasoningEffort === "string" ? b.reasoningEffort : undefined;
  const effort = b.reasoning_effort ?? camelEffort ?? reasoning?.effort ?? outputConfig?.effort;
  return {
    reasoning,
    outputConfig,
    hasTopLevelReasoningEffort,
    hasCamelCaseReasoningEffort,
    hasReasoningEffort,
    hasOutputConfigEffort,
    effort,
  };
}

const K31_NATIVE_PROVIDERS = new Set(["moonshot", "kimi", "kimi-coding", "kimi-coding-apikey"]);

/**
 * K3.1 rejects off-thinking and unknown effort values, so preserve them for
 * the upstream 400 instead of silently clamping to an accepted tier. Only the
 * mappable tiers fall through to the regular clamp.
 */
function shouldPreserveK31Effort(provider: string, model: string, effort: string): boolean {
  if (!K31_NATIVE_PROVIDERS.has(provider) || !isKimiK31Model(model)) return false;
  return !isK31MappableEffort(effort);
}

/** Write a normalized effort value back to every carrier that was present.
 * A present camel-case alias counts as a present top-level carrier: the body
 * did carry a top-level effort, and the value lands on the canonical field.
 * An own `undefined` alias counts as absent: nothing is promoted from it. */
function writeEffortValue(
  b: Record<string, unknown>,
  value: string,
  c: EffortCarriers
): Record<string, unknown> {
  const next: Record<string, unknown> = { ...b };
  if (
    c.hasTopLevelReasoningEffort ||
    (c.hasCamelCaseReasoningEffort && b.reasoningEffort !== undefined)
  )
    next.reasoning_effort = value;
  if (c.hasReasoningEffort && c.reasoning) next.reasoning = { ...c.reasoning, effort: value };
  if (c.hasOutputConfigEffort && c.outputConfig)
    next.output_config = { ...c.outputConfig, effort: value };
  return next;
}

/**
 * The effort the outgoing body actually asks for, across all three carriers.
 * Used by the reactive 4xx probe in `base.ts` to decide which tier to step
 * down to, so it must report what is on the wire — not what the registry says
 * the model supports.
 */
export function readBodyReasoningEffort(body: unknown): string | null {
  if (!body || typeof body !== "object") return null;
  const effort = readEffortCarriers(body as Record<string, unknown>).effort;
  return typeof effort === "string" ? effort : null;
}

/**
 * Write `value` onto every carrier the body already uses, leaving the shape of
 * the body untouched — the reactive probe rewrites one field of the request
 * that is already on its way upstream, so it must not reshape anything else.
 */
export function writeBodyReasoningEffort(body: unknown, value: string): unknown {
  if (!body || typeof body !== "object" || typeof value !== "string") return body;
  const record = body as Record<string, unknown>;
  const next = writeEffortValue(record, value, readEffortCarriers(record));
  delete next.reasoningEffort;
  return next;
}

/** Strip the effort field from every carrier that was present. */
function stripEffortValue(b: Record<string, unknown>, c: EffortCarriers): Record<string, unknown> {
  const next: Record<string, unknown> = { ...b };
  delete next.reasoningEffort;
  if (c.hasTopLevelReasoningEffort) delete next.reasoning_effort;
  if (c.hasReasoningEffort && c.reasoning) {
    const r: Record<string, unknown> = { ...c.reasoning };
    delete r.effort;
    if (Object.keys(r).length === 0) delete next.reasoning;
    else next.reasoning = r;
  }
  if (c.hasOutputConfigEffort && c.outputConfig) {
    const oc: Record<string, unknown> = { ...c.outputConfig };
    delete oc.effort;
    if (Object.keys(oc).length === 0) delete next.output_config;
    else next.output_config = oc;
  }
  return next;
}

function mapLlmtrReasoning(body: Record<string, unknown>, controls: EffortCarriers) {
  const native = body.reasoning;
  if (native == null && controls.effort == null) return body;

  const effort = typeof controls.effort === "string" ? controls.effort.toLowerCase() : "";
  const next = stripEffortValue(body, controls);
  // LLMTR Chat Completions accepts a boolean switch for reasoning.
  next.reasoning =
    typeof native === "boolean"
      ? native
      : controls.reasoning?.enabled !== false && effort !== "none" && effort !== "off";
  return next;
}

export function isHetznerQwen38Model(
  provider: string | null | undefined,
  model: string | undefined
): boolean {
  return provider === "hetzner" && /^(?:hetzner\/)?(?:qwen\/)?qwen3\.8-27b$/i.test(model || "");
}

const HETZNER_QWEN38_EFFORT_ALIASES = new Map([
  ["minimal", "low"],
  ["high", "xhigh"],
  ["max", "xhigh"],
  ["ultra", "xhigh"],
]);

function normalizeHetznerQwen38Effort(body: Record<string, unknown>): Record<string, unknown> {
  const { enable_thinking, thinking_budget: _legacyBudget, ...rest } = body;
  const carriers = readEffortCarriers(body);
  if (carriers.effort === undefined && enable_thinking === false) {
    return { ...rest, reasoning_effort: "none" };
  }
  const effort = typeof carriers.effort === "string" ? carriers.effort.trim().toLowerCase() : "";
  if (effort === "auto") return stripEffortValue(rest, carriers);
  const mapped = HETZNER_QWEN38_EFFORT_ALIASES.get(effort);
  if (mapped) return writeEffortValue(rest, mapped, carriers);
  if (Object.hasOwn(body, "enable_thinking") || Object.hasOwn(body, "thinking_budget")) return rest;
  return body;
}

/**
 * Hetzner turns Qwen4 35B reasoning off with `reasoning_effort: "none"`; its documentation has no
 * `enable_thinking`. An explicit effort wins over the switch.
 */
function mapHetznerQwen4ThinkingOff(
  body: Record<string, unknown>,
  provider: string,
  model: string | undefined
): Record<string, unknown> {
  if (provider !== "hetzner" || body.enable_thinking !== false) return body;
  if (!/^(?:hetzner\/)?qwen\/qwen4-35b-a3b$/i.test(model || "")) return body;
  const { enable_thinking: _off, thinking_budget: _budget, ...rest } = body;
  if (readEffortCarriers(body).effort !== undefined) return rest;
  return { ...rest, reasoning_effort: "none" };
}

/**
 * True for Mistral models that take no `reasoning_effort`: the Devstral family, and models
 * Mistral's own catalog lists without `supportsReasoning`. Reads that catalog directly because
 * `getProviderModel()` falls through to other providers' entries and fuzzy matches, which would
 * judge an uncatalogued reasoning model such as `mistral-small-2603` by an unrelated entry.
 * Uncatalogued ids keep the field, so a new upstream model is not silently downgraded.
 */
function mistralRejectsReasoningEffort(model: string, provider: string): boolean {
  if (MISTRAL_NO_REASONING_EFFORT_PATTERN.test(model)) return true;
  const modelId = model.replace(/^(?:mistral|mistral-vibe)\//, "");
  const catalogued =
    getProviderModels(provider).find(
      (entry) => entry.id === modelId || entry.aliases?.includes(modelId)
    ) ??
    (provider !== "mistral"
      ? getProviderModels("mistral").find(
          (entry) => entry.id === modelId || entry.aliases?.includes(modelId)
        )
      : undefined);
  return catalogued !== undefined && catalogued.supportsReasoning !== true;
}

function isXaiProvider(provider: string): boolean {
  return provider === "xai" || provider === "xai-oauth" || provider === "xao";
}

/** GPT-6 SKUs 400 on `none` / `minimal`; `low` is the nearest accepted tier. */
function rejectsGpt6Effort(modelStr: string, effortStr: string): boolean {
  return (
    (effortStr === "minimal" && GPT6_REJECTS_MINIMAL_PATTERN.test(modelStr)) ||
    (effortStr === "none" && GPT6_REJECTS_NONE_PATTERN.test(modelStr))
  );
}

/** Providers/models that reject `reasoning_effort` outright, so it is stripped rather than clamped. */
function rejectsReasoningEffort(provider: string, modelStr: string): boolean {
  if (isMistralProvider(provider)) return mistralRejectsReasoningEffort(modelStr, provider);
  if (isXaiProvider(provider)) return XAI_NO_REASONING_EFFORT_PATTERN.test(modelStr);
  return (
    provider === "github" &&
    !GITHUB_REASONING_EFFORT_OPT_IN_PATTERN.test(modelStr) &&
    GITHUB_NO_REASONING_EFFORT_PATTERN.test(modelStr)
  );
}

/**
 * Cloudflare Workers AI models that reject the `none` carrier a `force` + `none`
 * rule emits (#18994), verified live 2026-11-05: gpt-oss-20b, nemotron-3-120b and
 * glm-4.7-flash answer `400 AiError: Invalid input (code 8001)`, and qwen3.8-27b
 * answers "Supported types are xhigh (default), medium, and low". gpt-oss-120b
 * publishes the same low|medium|high menu as gpt-oss-20b. All of them accept `low`.
 * The field cannot be dropped instead: an absent effort runs the model's default
 * tier (medium/xhigh), which reasons more than `low` on every one of them.
 * Other Workers AI models keep `none`: qwen3-30b-a3b accepts it and stops thinking
 * (Cloudflare then returns the answer in `reasoning_content` with `content: null`),
 * and glm-5.2, kimi-k2.6 and the deepseek-v4 family list it as supported.
 * glm-5.3 is handled by the GLM-5.3 family branch.
 */
export const CLOUDFLARE_NONE_REJECTING_MODEL_PATTERN =
  /(?:^|\/)(?:gpt-oss-|qwen3\.8-|nemotron-3-|glm-4\.7-flash)/i;

function rejectsCloudflareNoneEffort(provider: string, modelStr: string, effortStr: string) {
  return (
    provider === "cloudflare-ai" &&
    effortStr === "none" &&
    CLOUDFLARE_NONE_REJECTING_MODEL_PATTERN.test(modelStr)
  );
}

const MINIMAX_M31_FLOOR_EFFORTS = new Set(["none", "off", "minimal"]);

/**
 * Opt-in (MINIMAX_M31_FORCE_ADAPTIVE_THINKING, off by default): with it on, MiniMax-M3.1-Flash
 * requests get adaptive thinking and a `low` effort floor even when the client asked for none.
 */
function forcesMinimaxM31AdaptiveThinking(modelStr: string): boolean {
  return (
    MINIMAX_M31_PATTERN.test(modelStr) &&
    isRegisteredFeatureFlagEnabled("MINIMAX_M31_FORCE_ADAPTIVE_THINKING")
  );
}

/**
 * Coerces MiniMax-M3.1-Flash thinking to `adaptive`: an explicit `enabled` or
 * `disabled` type becomes `adaptive`, and the manual budget fields are dropped.
 * Runs only with MINIMAX_M31_FORCE_ADAPTIVE_THINKING on.
 */
function coerceMinimaxM31AdaptiveThinking(body: Record<string, unknown>): Record<string, unknown> {
  const thinkingObj = body.thinking;
  if (!thinkingObj || typeof thinkingObj !== "object" || Array.isArray(thinkingObj)) {
    return body;
  }
  const thinking = thinkingObj as Record<string, unknown>;
  const needsTypeCoercion = thinking.type === "enabled" || thinking.type === "disabled";
  const hasBudget = thinking.budget_tokens !== undefined || thinking.max_tokens !== undefined;
  if (!needsTypeCoercion && !hasBudget) return body;

  const nextThinking: Record<string, unknown> = { ...thinking };
  if (needsTypeCoercion) nextThinking.type = "adaptive";
  delete nextThinking.budget_tokens;
  delete nextThinking.max_tokens;
  return { ...body, thinking: nextThinking };
}

/**
 * Normalizes, caps, or strips `reasoning_effort` across carriers (`reasoning_effort`,
 * `reasoningEffort`, `reasoning.effort`, `output_config.effort`) according to the
 * resolved upstream provider and model capabilities.
 *
 * @param body - The request payload to sanitize.
 * @param provider - The upstream provider ID (e.g. "mistral", "openai").
 * @param model - The resolved model ID string.
 * @param log - Optional logger for sanitize events.
 * @returns The sanitized request body with unsupported effort values clamped or stripped.
 */
export function sanitizeReasoningEffortForProvider(
  body: unknown,
  provider: string,
  model: string | undefined,
  log?: ReasoningSanitizeLog | null
): unknown {
  if (!body || typeof body !== "object" || Array.isArray(body)) return body;
  const b = body as Record<string, unknown>;
  // Fold the camel-case alias into the canonical field before any early exit,
  // so every passthrough path below also drops it. Without the alias there is
  // no copy: working === body and every return below preserves identity.
  let working = b;
  if (
    Object.prototype.hasOwnProperty.call(b, "reasoningEffort") &&
    b.reasoningEffort !== undefined
  ) {
    const camel = b.reasoningEffort;
    const next: Record<string, unknown> = { ...b };
    delete next.reasoningEffort;
    if (
      typeof camel === "string" &&
      !Object.prototype.hasOwnProperty.call(next, "reasoning_effort")
    ) {
      next.reasoning_effort = camel;
    }
    working = next;
  }
  if (isNvidiaGlm52(provider, model)) {
    return mapNvidiaGlm52ReasoningParams(working, provider, model, log);
  }
  if (isBasetenReasoningModel(provider, model)) {
    return mapBasetenReasoningParams(working, provider, model, log);
  }
  if (isHetznerQwen38Model(provider, model)) return normalizeHetznerQwen38Effort(working);
  working = mapHetznerQwen4ThinkingOff(working, provider, model);

  const modelStr = model || "";
  const forceM31Adaptive = forcesMinimaxM31AdaptiveThinking(modelStr);
  if (forceM31Adaptive) {
    working = coerceMinimaxM31AdaptiveThinking(working);
  }

  const c = readEffortCarriers(working);
  if (provider === "llmtr") return mapLlmtrReasoning(working, c);
  if (c.effort === undefined) return working;
  const effortStr = typeof c.effort === "string" ? c.effort.toLowerCase() : "";

  if (shouldPreserveK31Effort(provider, modelStr, effortStr)) return working;

  // ── o1-preview: does not accept reasoning_effort parameter at all ─────────
  if (O1_PREVIEW_PATTERN.test(modelStr)) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: removed unsupported reasoning_effort for o1-preview`
    );
    return stripEffortValue(working, c);
  }

  if (rejectsReasoningEffort(provider, modelStr)) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: removed unsupported reasoning_effort ${effortStr}`
    );
    return stripEffortValue(working, c);
  }

  if (isMistralProvider(provider)) {
    const mapped = mistralReasoningEffort(modelStr, effortStr);
    if (mapped !== effortStr) {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: mapped reasoning_effort ${effortStr} → ${mapped}`
      );
      return writeEffortValue(working, mapped, c);
    }
  }

  if (rejectsGpt6Effort(modelStr, effortStr)) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → low (GPT-6 floor)`
    );
    return writeEffortValue(working, "low", c);
  }

  // Cohere's compat endpoint only accepts "high" (422 otherwise, #20363).
  if (provider === "cohere" && effortStr !== "high") return writeEffortValue(working, "high", c);

  // ── GLM-5.3 and GLM-5.3-FLASH specific rules ──────────────────────────────
  // Supported options: max (default & recommended), high, low.
  // none/minimal/low → low; medium/high → high; xhigh/max → max.
  // In addition, GLM-5.3+ forces thinking; thinking.type="disabled" is rejected upstream.
  if (GLM_53_FAMILY_PATTERN.test(modelStr)) {
    let mappedGlm53 = "max";
    if (effortStr === "none" || effortStr === "minimal" || effortStr === "low") {
      mappedGlm53 = "low";
    } else if (effortStr === "medium" || effortStr === "high") {
      mappedGlm53 = "high";
    } else if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      mappedGlm53 = "max";
    }
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: mapped reasoning_effort ${effortStr} → ${mappedGlm53} (GLM-5.3 contract)`
    );
    let updated = writeEffortValue(working, mappedGlm53, c);
    const thinkingObj = updated.thinking;
    if (
      thinkingObj &&
      typeof thinkingObj === "object" &&
      !Array.isArray(thinkingObj) &&
      (thinkingObj as Record<string, unknown>).type === "disabled"
    ) {
      updated = {
        ...updated,
        thinking: {
          ...(thinkingObj as Record<string, unknown>),
          type: "enabled",
        },
      };
    }
    return updated;
  }

  // ── GLM-5.2 specific rules ────────────────────────────────────────────────
  // none/minimal stop thinking (none); low/medium → high; xhigh/max → max; high → high.
  if (GLM_52_FAMILY_PATTERN.test(modelStr)) {
    let mappedGlm52 = "max";
    if (effortStr === "none" || effortStr === "minimal") {
      mappedGlm52 = "none";
    } else if (effortStr === "low" || effortStr === "medium") {
      mappedGlm52 = "high";
    } else if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      mappedGlm52 = "max";
    } else if (effortStr === "high") {
      mappedGlm52 = "high";
    }
    if (mappedGlm52 !== effortStr) {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: mapped reasoning_effort ${effortStr} → ${mappedGlm52} (GLM-5.2 contract)`
      );
      return writeEffortValue(working, mappedGlm52, c);
    }
    return working;
  }

  // ── Muse Spark models (muse-spark-1.2 vs 1.3+ / future versions) ───────
  // 1.2: Accepts minimal|low|medium|high|xhigh (no max).
  //      max/ultra → xhigh; none → minimal.
  // 1.3+ / future versions: Accepts minimal|low|medium|high|xhigh|max.
  //      ultra → max; none → minimal.
  if (MUSE_SPARK_12_PATTERN.test(modelStr)) {
    if (effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → xhigh (Muse Spark 1.2 ceiling)`
      );
      return writeEffortValue(working, "xhigh", c);
    }
    if (effortStr === "none") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort none → minimal (Muse Spark floor)`
      );
      return writeEffortValue(working, "minimal", c);
    }
    return working;
  }
  if (MUSE_SPARK_PATTERN.test(modelStr)) {
    if (effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ultra → max (Muse Spark ceiling)`
      );
      return writeEffortValue(b, "max", c);
    }
    if (effortStr === "none") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort none → minimal (Muse Spark floor)`
      );
      return writeEffortValue(b, "minimal", c);
    }
    return body;
  }

  // ── OpenAI o1 / o3-mini models ───────────────────────────────────────────
  // Accepts only low|medium|high. Clamp xhigh/max/ultra → high.
  if (O1_O3_REASONING_MODELS_PATTERN.test(modelStr)) {
    if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → high (o1/o3-mini ceiling)`
      );
      return writeEffortValue(working, "high", c);
    }
    return working;
  }

  // ── MiniMax models ───────────────────────────────────────────────────────
  // Accepts none|minimal|low|medium|high. Clamp xhigh/max/ultra → high.
  if (MINIMAX_REASONING_PATTERN.test(modelStr)) {
    // MiniMax M3.1 Flash accepts the graduated vocabulary low..max with always-on
    // adaptive thinking (registry: low|medium|high|xhigh|max + alwaysReasons).
    // Clamp ultra → max at the ceiling; with MINIMAX_M31_FORCE_ADAPTIVE_THINKING on,
    // also raise none|off|minimal → low at the floor.
    if (MINIMAX_M31_PATTERN.test(modelStr)) {
      if (effortStr === "ultra") {
        log?.info?.(
          "REASONING_SANITIZE",
          `${provider}/${modelStr}: clamped reasoning_effort ultra → max (MiniMax M3.1 ceiling)`
        );
        return writeEffortValue(working, "max", c);
      }
      if (forceM31Adaptive && MINIMAX_M31_FLOOR_EFFORTS.has(effortStr)) {
        log?.info?.(
          "REASONING_SANITIZE",
          `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → low (MiniMax M3.1 floor)`
        );
        return writeEffortValue(working, "low", c);
      }
      return working;
    }
    if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → high (MiniMax ceiling)`
      );
      return writeEffortValue(working, "high", c);
    }
    return working;
  }

  // ── xAI Grok models ──────────────────────────────────────────────────────
  // Grok 4.6 accepts low|medium|high|xhigh (clamp max/ultra → xhigh).
  // Grok 4.5 accepts low|medium|high (clamp xhigh/max/ultra → high).
  if (GROK_46_PATTERN.test(modelStr)) {
    if (effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → xhigh (Grok 4.6 ceiling)`
      );
      return writeEffortValue(working, "xhigh", c);
    }
    return working;
  }
  if (GROK_45_PATTERN.test(modelStr)) {
    if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → high (Grok 4.5 ceiling)`
      );
      return writeEffortValue(working, "high", c);
    }
    return working;
  }

  // ── Xiaomi MiMo V2.5 / V2.6 on OpenCode gateways ─────────────────────────
  // Live contract (probed 2026-10 against opencode-go, combo bypassed) for
  // `mimo-v2.6-pro` and `mimo-v2.6-flash`, applied to V2.5 as well:
  //   none | low | medium | high → accepted (`none` passes through)
  //   minimal | max | xhigh      → 400 "Invalid request parameters"
  // Ceiling: xhigh/max/ultra → high. Floor: minimal → low, the nearest
  // accepted rung (`low` is verified on both V2.6 models). Same shape as the
  // Muse Spark block above, which remaps the one rejected neighbour rather
  // than forwarding a value the gateway 400s.
  // The 400 names no enum, so parseReasoningEffortEnum returns null and the
  // learned clamp-and-retry does not run. The opt-in opaque probe (#14895,
  // OMNIROUTE_REASONING_EFFORT_PROBE_PROVIDERS, default off) steps one rung
  // down — max → xhigh — which this gateway also rejects, so it cannot reach
  // `high` after the max-tier rewrite below has already turned xhigh into max.
  //
  // The `-<tier>` aliases (`mimo-v2.5-max`) stay a separate parseEffortLevel
  // path and are not rewritten here. The opencode-go registry still lists
  // mimo-v2.5 supportedThinkingEfforts: ["high", "max"]. That row is the
  // suffix-alias catalog, and it disagrees with this flat-field clamp. Do not
  // "fix" that by letting flat max through: the opaque-400 probe test records
  // that mimo-v2.5-pro returns the same 400
  // (tests/unit/reasoning-effort-opaque-400-probe.test.ts). EFFORT_TIERS in
  // executors/opencode.ts documents that suffix table, not this contract.
  //
  // Family-scoped inside the OpenCode provider family (opencode-go,
  // opencode-zen, opencode, opencode_go). Those four all take the xhigh→max
  // rewrite below; gating on provider === "opencode-go" alone would leave the
  // same 400 on the other three. A provider-wide clamp would break models on
  // those gateways whose registry declares literal max (deepseek-v4-pro,
  // glm-5.2, kimi-k3, qwen3.7-plus, ox-alpha-free). OpenRouter is left alone:
  // this file already excludes it from the max rewrite because its API expects
  // xhigh, and the MiMo ceiling was not probed there. Command Code is left
  // alone because xhigh/max are native tiers on that validator.
  if (isOpencodeGoProvider(provider) && MIMO_V25_V26_PATTERN.test(modelStr)) {
    if (effortStr === "xhigh" || effortStr === "max" || effortStr === "ultra") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → high (MiMo ceiling)`
      );
      return writeEffortValue(working, "high", c);
    }
    if (effortStr === "minimal") {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort minimal → low (MiMo floor)`
      );
      return writeEffortValue(working, "low", c);
    }
    return working;
  }

  // `minimal` is a sub-`low` reasoning tier some catalogs advertise (e.g.
  // Muse Spark via models.dev) and the Codex provider accepts natively — but
  // Command Code rejects it outright:
  //   Validation error: Invalid option: expected one of
  //   "low"|"medium"|"high"|"xhigh"|"max" at "params.reasoning_effort"
  // Command Code rejects the OpenAI no-thinking carrier `none` with the same
  // error. That matters because a `force` + `none` reasoning-routing rule now
  // emits `reasoning_effort: "none"` (src/lib/reasoningRouting/policy.ts) so
  // that providers whose thinking defaults ON actually turn it off.
  // Map both to the closest supported value (`low`) for command-code only;
  // other providers (codex etc.) keep their native `minimal` handling.
  // Exception: a Responses-shaped body (`input`, no `messages`) is routed to
  // /provider/v1/responses (#14692), which DOES honor `reasoning.effort: "none"`
  // (verified live 2026-09-24: reasoning_tokens 0) — keep `none` there, or a
  // no-thinking request silently turns reasoning back on.
  // The chat endpoint's own no-thinking value is `off`, accepted only by models
  // that can turn thinking off (#22965). For those, `none` maps to `off`; `low`
  // would leave thinking on. `minimal` still asks for some reasoning, so it
  // stays on `low`.
  const commandCodeResponsesNone =
    effortStr === "none" && b.input !== undefined && b.messages === undefined;
  if (
    isCommandCodeProvider(provider) &&
    effortStr === "none" &&
    !commandCodeResponsesNone &&
    commandCodeCanTurnThinkingOff(modelStr)
  ) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: mapped reasoning_effort none → off (model can turn thinking off)`
    );
    return writeEffortValue(working, "off", c);
  }
  if (
    isCommandCodeProvider(provider) &&
    (effortStr === "minimal" || effortStr === "none") &&
    !commandCodeResponsesNone
  ) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: mapped reasoning_effort ${effortStr} → low`
    );
    return writeEffortValue(working, "low", c);
  }

  if (rejectsCloudflareNoneEffort(provider, modelStr, effortStr)) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: clamped reasoning_effort none → low (rejected by this Workers AI model)`
    );
    return writeEffortValue(working, "low", c);
  }

  if (
    isSenseNovaDeepSeekV4Flash(provider, modelStr) &&
    (effortStr === "xhigh" || effortStr === "max")
  ) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} to high (SenseNova DeepSeek V4 Flash ceiling)`
    );
    return writeEffortValue(working, "high", c);
  }

  // Providers and model families whose top reasoning tier is `max` natively
  // (or whose gateways expect `max` rather than OmniRoute's internal `xhigh`):
  //   - Ollama Cloud (`ollama-cloud` / `ollamacloud`)
  //   - OpenCode Go (`opencode-go` / `opencode-zen` / `opencode`)
  //   - GLM 5.1+ / 6.0+ (Z.AI / Zhipu GLM-5.1, GLM-5.2, GLM-5.3, GLM-5.4...)
  //   - DeepSeek V4+ (Flash, Pro, Vision, ...)
  //   - Kimi K3+ (Moonshot AI K3, K4, ...)
  // OpenRouter (pi#4055) is excluded because OpenRouter's normalized API expects xhigh.
  //
  // Command Code is deliberately NOT in this list. Its own validator advertises
  // `low|medium|high|xhigh|max` (the quoted enum in the `minimal` mapping above),
  // so `xhigh` is a native and distinct tier there. Rewriting it onto `max`
  // silently spends a different reasoning level than the caller asked for, and it
  // also overwrote the nested `reasoning.effort` carrier that the Responses path
  // reads. Unlisted models already pass `xhigh` through unchanged below via
  // supportsXHighEffort(); this early return used to preempt that.
  const isMaxTierTarget =
    provider !== "openrouter" &&
    (isOllamaCloudProvider(provider) ||
      isOpencodeGoProvider(provider) ||
      MAX_TIER_REASONING_MODEL_PATTERN.test(modelStr));

  // When OmniRoute has already learned this provider+model's accepted set and
  // it lacks `max` (e.g. a custom OpenAI-compatible host serving deepseek-v4-*
  // with a {..., high, xhigh} menu), the static rewrite would 400 forever:
  // skip it and let the learned set decide (port of decolua/9router#3939).
  const maxTierLearnedSet =
    isMaxTierTarget && effortStr === "xhigh" ? getLearnedReasoningEffort(provider, modelStr) : null;
  const learnedRejectsMax =
    maxTierLearnedSet !== null && maxTierLearnedSet.size > 0 && !maxTierLearnedSet.has("max");
  if (learnedRejectsMax && maxTierLearnedSet.has("xhigh")) return working;

  if (isMaxTierTarget && effortStr === "xhigh" && !learnedRejectsMax) {
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: normalized reasoning_effort xhigh → max`
    );
    return writeEffortValue(working, "max", c);
  }

  // Native DeepSeek (api.deepseek.com) — V4 Pro and Flash use the native
  // {low, high, max} vocabulary, while other model ids retain the {high, max}
  // floor. OmniRoute's internal top tier xhigh maps to DeepSeek's literal max,
  // while compatibility-only medium maps to high. `none` is already the OpenAI
  // no-thinking carrier and passes through unchanged.
  if (provider === "deepseek") {
    const isV4 = modelStr.toLowerCase().startsWith("deepseek-v4-");
    const mapped =
      effortStr === "xhigh"
        ? "max"
        : effortStr === "medium" || (effortStr === "low" && !isV4)
          ? "high"
          : null;
    if (mapped && mapped !== effortStr) {
      log?.info?.(
        "REASONING_SANITIZE",
        `deepseek/${modelStr}: normalized reasoning_effort ${effortStr} → ${mapped}`
      );
      return writeEffortValue(working, mapped, c);
    }
    return working;
  }

  // Generic learned clamp (downgrade-only: greatest accepted <= demand).
  // Sits AFTER the per-provider early returns by design: deepseek/command-code/
  // ollama-cloud have deliberate static translations that take precedence; the
  // learned set governs every other provider and all effort values, before the
  // xhigh/max static fallbacks below.
  const learnedSet = getLearnedReasoningEffort(provider, modelStr);
  if (learnedSet && learnedSet.size > 0 && !learnedSet.has(effortStr)) {
    const clamped = clampToLearned(effortStr, learnedSet);
    if (clamped && clamped !== effortStr) {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: clamped reasoning_effort ${effortStr} → ${clamped} (learned)`
      );
      return writeEffortValue(working, clamped, c);
    }
  }

  // Codex CLI's Persistent wire value is not a ranked tier. Keep it intact
  // before and after the executor checks the selected account in astraPolicy.
  if (
    provider === "codex" &&
    modelStr === GPT_6_3_ASTRA &&
    working.model === modelStr &&
    c.reasoning?.effort === "disabled" &&
    c.reasoning.context === "all_turns" &&
    !c.hasTopLevelReasoningEffort &&
    working.stream === true &&
    Array.isArray(working.input)
  ) {
    return working;
  }

  // ── explicit per-model capability clamp ──────────────────────────────────
  // When the registry declares supportedThinkingEfforts for this exact model
  // and the requested effort falls outside that vocabulary, remap to the
  // nearest declared tier: the smallest ranked value ≥ the request, else the
  // highest declared (a request above the ceiling lands on the ceiling).
  const providerModelIdForClamp = modelStr.startsWith(`${provider}/`)
    ? modelStr.slice(provider.length + 1)
    : modelStr;
  const declaredEfforts = (
    getProviderModels(provider).find(
      (entry) =>
        entry.id === providerModelIdForClamp || entry.aliases?.includes(providerModelIdForClamp)
    ) ??
    getRegistryEntry(provider)?.unlistedModels?.find(({ id }) => id === providerModelIdForClamp)
  )?.supportedThinkingEfforts;
  const declaredRanked = (Array.isArray(declaredEfforts) ? declaredEfforts : [])
    .map((tier) => ({ tier, rank: REASONING_EFFORT_ORDER.indexOf(tier) }))
    .filter((x) => x.rank >= 0)
    .sort((a, b) => a.rank - b.rank);
  if (declaredRanked.length > 0 && !declaredEfforts!.includes(effortStr)) {
    const requestedRank = REASONING_EFFORT_ORDER.indexOf(effortStr);
    const nearest =
      declaredRanked.find((x) => x.rank >= requestedRank) ??
      declaredRanked[declaredRanked.length - 1];
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: mapped reasoning_effort ${effortStr} → ${nearest.tier} (model accepts ${declaredEfforts!.join("/")})`
    );
    return writeEffortValue(working, nearest.tier, c);
  }

  const supportsXHigh = supportsXHighEffort(provider, modelStr);
  const supportsMax = supportsMaxEffortForProvider(provider, modelStr);

  // ── xhigh handling ──────────────────────────────────────────────────────
  // xhigh is OmniRoute-internal. Map it to the best effort the model accepts.
  if (effortStr === "xhigh") {
    if (supportsXHigh) return working; // model accepts xhigh natively
    if (supportsMax) {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: mapped reasoning_effort xhigh → max`
      );
      return writeEffortValue(working, "max", c);
    }
    // Model explicitly rejects xhigh — gracefully degrade to high (its highest standard tier)
    log?.info?.(
      "REASONING_SANITIZE",
      `${provider}/${modelStr}: downgraded reasoning_effort xhigh → high`
    );
    return writeEffortValue(working, "high", c);
  }

  // ── max handling ────────────────────────────────────────────────────────
  // NEW DEFAULT: pass max through unchanged. Most reasoning-capable APIs
  // accept max natively. Only degrade when we KNOW the model rejects it
  // (registry has supportsXHighEffort explicitly set to false AND it's not
  // in the supportsMax whitelist). Unknown models pass through — trust the
  // upstream, and if it 400s the user gets a clear signal. This prevents
  // new models from being unusable for weeks until they're whitelisted (#8057).
  if (effortStr === "max") {
    if (supportsMax) return working; // explicitly known to accept max

    // A model that explicitly advertises its accepted tiers is safe to normalize.
    // Keep the default pass-through for absent metadata: an unlisted model might
    // support literal `max`, and #8057 deliberately avoids blocking such models.
    const providerModelId = modelStr.startsWith(`${provider}/`)
      ? modelStr.slice(provider.length + 1)
      : modelStr;
    // Do not fall back to a globally registered model here. Identical ids can
    // have different upstream contracts across providers (for example, OpenCode
    // and SenseNova both expose deepseek-v4-flash with different max support).
    const explicitEfforts = getProviderModels(provider).find(
      (entry) => entry.id === providerModelId || entry.aliases?.includes(providerModelId)
    )?.supportedThinkingEfforts;
    const maxFallback =
      Array.isArray(explicitEfforts) && !explicitEfforts.includes("max")
        ? ["ultra", "xhigh", "high", "medium", "low"].find((tier) => explicitEfforts.includes(tier))
        : undefined;
    if (maxFallback) {
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: downgraded reasoning_effort max → ${maxFallback} (explicit model capability)`
      );
      return writeEffortValue(working, maxFallback, c);
    }

    if (!supportsXHighEffortForMaxNormalization(provider, modelStr)) {
      // Model is explicitly flagged as rejecting xhigh (and not in supportsMax) —
      // it likely only accepts standard tiers. Degrade to its highest: high.
      log?.info?.(
        "REASONING_SANITIZE",
        `${provider}/${modelStr}: downgraded reasoning_effort max → high (model rejects max/xhigh)`
      );
      return writeEffortValue(working, "high", c);
    }
    return working;
  }

  return working;
}
