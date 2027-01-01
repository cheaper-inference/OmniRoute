/**
 * chatCore Claude effort-variant normalizer (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * The Claude / Claude-Code model picker (e.g. VS Code's "Effort" slider) advertises
 * claude-...-{low,medium,high,xhigh,max}. Anthropic has no such model, so the suffixed id 404s
 * upstream. This strips it back to the real base id and surfaces the level as reasoning_effort so
 * the OpenAI→Claude translator / Claude-Code bridge can turn it into Claude thinking/effort config.
 * An explicit client-supplied effort always wins; native Claude passthrough (sourceFormat === claude)
 * is left untouched (it carries its own `thinking`). The body is mutated in place (model +
 * reasoning_effort), byte-identical to the previous inline block; the new effectiveModel and an
 * optional log line are returned for the handler to apply.
 */

import {
  getModelsByProviderId,
  splitClaudeEffortSuffix,
  supportsClaudeMaxEffort,
  supportsXHighEffort,
} from "../../config/providerModels.ts";
import { isAdaptiveThinkingOnly } from "../../services/claudeAdaptiveThinking.ts";
import { resolveProviderModelAlias } from "../../services/modelCanonicalization.ts";
import { isClaudeCodeCompatibleProvider } from "../../services/claudeCodeCompatible.ts";
import { FORMATS } from "../../translator/formats.ts";
import { isKnownClaudeEffortBaseModel } from "../../utils/claudeEffortVariants.ts";
import { isAntigravityLiteralTierModelId } from "../../utils/antigravityLiteralModelIds.ts";
import { isDevinLiteralModelIdProvider } from "../../utils/devinLiteralModelIds.ts";

/**
 * True when the client already supplied an explicit reasoning effort (top-level reasoning_effort,
 * reasoning.effort, or output_config.effort) — in which case the stripped suffix must not overwrite
 * it. A blank string counts as "not supplied". Each field is checked on its own, so a blank
 * reasoning_effort does not hide an explicit output_config.effort.
 */
function isExplicitEffortValue(value: unknown): boolean {
  return value !== undefined && value !== null && value !== "";
}

function hasExplicitClaudeEffort(claudeBody: Record<string, unknown>): boolean {
  return [
    claudeBody.reasoning_effort,
    (claudeBody.reasoning as Record<string, unknown> | undefined)?.effort,
    (claudeBody.output_config as Record<string, unknown> | undefined)?.effort,
  ].some(isExplicitEffortValue);
}

function isCursorProvider(provider: string | null | undefined): boolean {
  return (
    provider === "cursor" || provider === "cu" || provider === "cursor-api" || provider === "cua"
  );
}

function isAdaptiveClaudeThinking(body: Record<string, unknown>): boolean {
  const thinking = body.thinking;
  return (
    !!thinking &&
    typeof thinking === "object" &&
    !Array.isArray(thinking) &&
    (thinking as Record<string, unknown>).type === "adaptive"
  );
}

/**
 * True when a catalog entry says which efforts the model accepts. An entry without this metadata
 * (for example a Vertex listing of a Claude model) cannot decide, so the lookup goes on to the
 * claude and anthropic catalogs.
 */
function hasEffortMetadata(entry: {
  supportedThinkingEfforts?: unknown;
  supportsXHighEffort?: unknown;
}): boolean {
  return (
    (Array.isArray(entry.supportedThinkingEfforts) && entry.supportedThinkingEfforts.length > 0) ||
    typeof entry.supportsXHighEffort === "boolean"
  );
}

function isEffortSupportedForClaudeModel(
  provider: string | null | undefined,
  model: string,
  effort: string
): boolean {
  for (const candidate of [provider, "claude", "anthropic"]) {
    if (!candidate) continue;
    const entry = getModelsByProviderId(candidate).find((item) => item.id === model);
    if (!entry || !hasEffortMetadata(entry)) continue;
    if (Array.isArray(entry.supportedThinkingEfforts) && entry.supportedThinkingEfforts.length) {
      return entry.supportedThinkingEfforts.some(
        (supported) => String(supported).toLowerCase() === effort
      );
    }
    if (effort === "xhigh" && entry.supportsXHighEffort === false) return false;
    if (effort === "max") return supportsClaudeMaxEffort(model);
    return true;
  }
  if (effort === "xhigh") return supportsXHighEffort(provider ?? "claude", model);
  if (effort === "max") return supportsClaudeMaxEffort(model);
  return true;
}

/**
 * The base model id that {@link applyClaudeEffortVariant} dispatches for a Claude
 * effort-variant id (`claude-opus-5-5-high` → `claude-opus-5-5`), or `null` when the
 * id is sent upstream as-is (no effort suffix, not a Claude effort base, or a lane
 * that keeps tier ids literal: Cursor, Devin CLI, Antigravity Claude 5.x tiers).
 * Cost accounting uses it to price a variant like the model that actually served it.
 */
export function resolveClaudeEffortVariantBase(
  provider: string | null | undefined,
  model: string
): { baseModel: string; effort: string } | null {
  // Cursor advertises native effort-suffixed ids. Its executor resolves exact
  // live-catalog ids before applying its own suffix fallback; stripping here
  // destroys that information before the executor can see it.
  if (isCursorProvider(provider)) return null;
  // Devin CLI catalogs embed the effort tier in the model id itself
  // (`claude-opus-5-low` is a distinct upstream model). Stripping the suffix
  // would dispatch a base id that does not exist upstream, so keep the id
  // literal for these providers regardless of the Claude-family name.
  if (isDevinLiteralModelIdProvider(provider)) return null;
  // Antigravity Claude 5.x tiers are distinct upstream ids (`claude-opus-5-5-high`);
  // the bare base id does not exist on the Cloud Code backend.
  if (isAntigravityLiteralTierModelId(provider, model)) return null;
  if (typeof model !== "string") return null;

  const { baseModel, effort } = splitClaudeEffortSuffix(model);
  if (!effort) return null;
  const isDirectClaudeLane = provider === "claude" || isClaudeCodeCompatibleProvider(provider);
  // Anthropic's dotted catalog aliases must resolve before checking the known base.
  const knownBase =
    provider === "anthropic"
      ? (resolveProviderModelAlias(provider, baseModel) ?? baseModel)
      : baseModel;
  if (!isDirectClaudeLane && !isKnownClaudeEffortBaseModel(knownBase)) return null;
  // The suffixed id was resolved before it was split, so the provider alias (for example the
  // dotted `claude-haiku-4.5` that Anthropic only accepts as `claude-haiku-4-5`) has to be
  // applied to the base id here too.
  return { baseModel: resolveProviderModelAlias(provider, baseModel) ?? baseModel, effort };
}

/** Providers whose own docs confirm the effort levels that the registry lists for Claude models. */
const ROUTE_EFFORT_PROVIDERS = new Set(["claude", "anthropic"]);

/**
 * The route splits a registered variant (`claude-opus-5-5-high`) before the handler runs: the id
 * arrives as the base model and only `resolvedThinkingEffort` still carries the level.
 *
 * On a model that still takes a thinking budget (Opus 4.6, Sonnet 4.6), translation turns the level
 * into that budget and raises `max_tokens` to fit it, far above what the client set. Those models
 * keep their default, except on a native Claude request, which takes the level as it is.
 */
function routeEffortVariant(
  provider: string | null | undefined,
  model: string,
  sourceFormat: string,
  effort: string | null | undefined
): { baseModel: string; effort: string } | null {
  if (!provider || !ROUTE_EFFORT_PROVIDERS.has(provider) || !effort) return null;
  if (!isKnownClaudeEffortBaseModel(model)) return null;
  if (sourceFormat !== FORMATS.CLAUDE && !isAdaptiveThinkingOnly(model)) return null;
  return { baseModel: model, effort };
}

/** Set when the level in the request is the one the route took off the id. */
export type RouteEffort = {
  /** Translation turned thinking on for that level: the client had not asked for it. */
  addsThinking: boolean;
};

function withAdaptiveOutputConfigEffort(
  claudeBody: Record<string, unknown>,
  provider: string | null | undefined,
  model: string,
  effort: string
): boolean {
  if (
    !isAdaptiveClaudeThinking(claudeBody) ||
    !isEffortSupportedForClaudeModel(provider, model, effort)
  ) {
    return false;
  }
  const existing = claudeBody.output_config;
  const existingOutputConfig =
    existing && typeof existing === "object" && !Array.isArray(existing)
      ? (existing as Record<string, unknown>)
      : {};
  claudeBody.output_config = { ...existingOutputConfig, effort };
  return true;
}

function applyClaudeEffortBody(
  body: unknown,
  sourceFormat: string,
  provider: string | null | undefined,
  resolvedBase: string,
  effort: string
): "reasoning_effort" | "output_config.effort" | null {
  if (!body || typeof body !== "object" || Array.isArray(body)) return null;
  const claudeBody = body as Record<string, unknown>;
  claudeBody.model = resolvedBase;
  if (hasExplicitClaudeEffort(claudeBody)) return null;
  if (sourceFormat !== FORMATS.CLAUDE) {
    claudeBody.reasoning_effort = effort;
    return "reasoning_effort";
  }
  return withAdaptiveOutputConfigEffort(claudeBody, provider, resolvedBase, effort)
    ? "output_config.effort"
    : null;
}

export function applyClaudeEffortVariant(opts: {
  provider: string | null | undefined;
  effectiveModel: string;
  /** Mutated in place (model + reasoning_effort) when an effort suffix is stripped. */
  body: unknown;
  sourceFormat: string;
  /** The level the route already took off the requested id. */
  resolvedThinkingEffort?: string | null;
}): { effectiveModel: string; routeEffort?: RouteEffort; log: string | null } {
  const { provider, body, sourceFormat } = opts;
  const suffixVariant = resolveClaudeEffortVariantBase(provider, opts.effectiveModel);
  const variant =
    suffixVariant ??
    routeEffortVariant(provider, opts.effectiveModel, sourceFormat, opts.resolvedThinkingEffort);
  if (!variant) return { effectiveModel: opts.effectiveModel, log: null };

  const { baseModel: resolvedBase, effort } = variant;
  const clientSetThinking = Boolean((body as Record<string, unknown> | null)?.thinking);
  const appliedVia = applyClaudeEffortBody(body, sourceFormat, provider, resolvedBase, effort);
  return {
    effectiveModel: resolvedBase,
    ...(appliedVia && !suffixVariant && { routeEffort: { addsThinking: !clientSetThinking } }),
    log: `Claude effort variant: stripped "-${effort}" → ${resolvedBase}${
      appliedVia ? ` (${appliedVia}=${effort})` : ""
    }`,
  };
}
