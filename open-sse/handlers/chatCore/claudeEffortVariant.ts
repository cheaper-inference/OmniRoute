/**
 * chatCore Claude effort-variant normalizer (Quality Gate v2 / Fase 9 — chatCore god-file
 * decomposition, #3501).
 *
 * The Claude / Claude-Code model picker (e.g. VS Code's "Effort" slider) advertises
 * claude-...-{low,medium,high,xhigh,max}. Anthropic has no such model, so the suffixed id 404s
 * upstream. This strips it back to the real base id and surfaces the level as reasoning_effort so
 * the OpenAI→Claude translator / Claude-Code bridge can turn it into Claude thinking/effort config.
 * An explicit client-supplied effort always wins. Native passthrough consumes the selected
 * tier separately, after handling the client's native directives.
 */

import {
  findModelSpecIdByExactOrAlias,
  isAdaptiveThinkingOnly,
} from "@/shared/constants/modelSpecs";
import {
  CLAUDE_EFFORT_SUFFIXES,
  splitClaudeEffortSuffix,
  supportsDeclaredClaudeMaxEffort,
} from "../../config/providerModels.ts";
import {
  hasClaudeCodeOAuthToken,
  isClaudeCodeRequestClient,
  readClaudeCodeThinkingHeaders,
} from "../../executors/base/headers.ts";
import { resolveProviderModelAlias } from "../../services/modelCanonicalization.ts";
import { isClaudeCodeCompatibleProvider } from "../../services/claudeCodeCompatible.ts";
import { FORMATS } from "../../translator/formats.ts";
import {
  claudeEffortLevelsFor,
  isKnownClaudeEffortBaseModel,
} from "../../utils/claudeEffortVariants.ts";
import { isAntigravityLiteralTierModelId } from "../../utils/antigravityLiteralModelIds.ts";
import { isDevinLiteralModelIdProvider } from "../../utils/devinLiteralModelIds.ts";

/**
 * True when the client already supplied an explicit reasoning effort (top-level reasoning_effort,
 * reasoning.effort, or output_config.effort) — in which case the stripped suffix must not overwrite
 * it. A blank string counts as "not supplied".
 */
function hasExplicitClaudeEffort(claudeBody: Record<string, unknown>): boolean {
  const explicitEffort =
    claudeBody.reasoning_effort ??
    (claudeBody.reasoning as Record<string, unknown> | undefined)?.effort ??
    (claudeBody.output_config as Record<string, unknown> | undefined)?.effort;
  return !(explicitEffort === undefined || explicitEffort === null || explicitEffort === "");
}

function isCursorProvider(provider: string | null | undefined): boolean {
  return (
    provider === "cursor" || provider === "cu" || provider === "cursor-api" || provider === "cua"
  );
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

export function applyClaudeEffortVariant(opts: {
  provider: string | null | undefined;
  effectiveModel: string;
  /** Mutated in place (model + reasoning_effort) when an effort suffix is stripped. */
  body: unknown;
  sourceFormat: string;
}): { effectiveModel: string; effort?: string; log: string | null } {
  const { provider, body, sourceFormat } = opts;
  const variant = resolveClaudeEffortVariantBase(provider, opts.effectiveModel);
  if (!variant) return { effectiveModel: opts.effectiveModel, log: null };

  const { baseModel: resolvedBase, effort } = variant;
  if (body && typeof body === "object" && !Array.isArray(body)) {
    const claudeBody = body as Record<string, unknown>;
    claudeBody.model = resolvedBase;
    if (sourceFormat !== FORMATS.CLAUDE && !hasExplicitClaudeEffort(claudeBody)) {
      claudeBody.reasoning_effort = effort;
    }
  }
  return {
    effectiveModel: resolvedBase,
    effort,
    log: `Claude effort variant: stripped "-${effort}" → ${resolvedBase} (reasoning_effort=${effort})`,
  };
}

type Body = Record<string, unknown>;

function asRecord(value: unknown): Body | undefined {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as Body) : undefined;
}

function hasNativeExplicitEffort(body: Body): boolean {
  return [
    body.reasoning_effort,
    body.reasoningEffort,
    asRecord(body.reasoning)?.effort,
    asRecord(body.output_config)?.effort,
  ].some((effort) => effort != null && effort !== "");
}

function canSetNativeAdaptiveEffort(body: Body): boolean {
  const thinking = asRecord(body.thinking);
  const toolChoice = asRecord(body.tool_choice)?.type ?? body.tool_choice;
  return (
    thinking?.type === "adaptive" &&
    !Object.hasOwn(thinking, "budget_tokens") &&
    !Object.hasOwn(thinking, "max_tokens") &&
    toolChoice !== "any" &&
    toolChoice !== "tool" &&
    !hasNativeExplicitEffort(body) &&
    (body.output_config === undefined || asRecord(body.output_config) !== undefined)
  );
}

function supportsNativeClaudeAdaptiveEffort(
  provider: string,
  model: string,
  effort: string
): boolean {
  const specId = findModelSpecIdByExactOrAlias(model, { stripNamespace: false });
  // Claude 4.6 supports both adaptive and manual; newer adaptive models use the spec flag.
  if (
    !specId?.startsWith("claude-") ||
    (specId !== "claude-opus-4-6" &&
      specId !== "claude-sonnet-4-6" &&
      !isAdaptiveThinkingOnly(specId))
  ) {
    return false;
  }
  // Generated catalog variants omit max; an explicitly tiered provider row can still advertise it.
  return effort === "max"
    ? supportsDeclaredClaudeMaxEffort(provider, model)
    : claudeEffortLevelsFor(provider, model).includes(effort);
}

export function selectNativeClaudeEffort(opts: {
  provider: string;
  model: string;
  effort?: string | null;
  body: Body;
  translatedBody: Body;
  headers?: Record<string, string> | null;
  credentials?: Body | null;
}): { model: string; effort: string } | undefined {
  const { provider, model, effort, body, translatedBody, headers, credentials } = opts;
  if (
    (provider !== "claude" && provider !== "anthropic") ||
    !effort ||
    !canSetNativeAdaptiveEffort(body) ||
    !canSetNativeAdaptiveEffort(translatedBody) ||
    !supportsNativeClaudeAdaptiveEffort(provider, model, effort)
  ) {
    return;
  }
  // A directive may be kept in the history rather than hoisted to output_config.
  if (
    Array.isArray(body.messages) &&
    body.messages.some((message) => message?.role === "system" && hasNativeExplicitEffort(message))
  ) {
    return;
  }
  if (
    provider === "claude" &&
    (isClaudeCodeRequestClient(headers) || hasClaudeCodeOAuthToken(credentials))
  ) {
    const { headerEffort, headerThinking } = readClaudeCodeThinkingHeaders(headers);
    if (
      headerEffort === "off" ||
      CLAUDE_EFFORT_SUFFIXES.some((tier) => tier === headerEffort) ||
      headerThinking === "off"
    ) {
      return;
    }
  }
  return { model, effort };
}

export function applyNativeClaudeEffort(
  body: Body,
  model: string,
  selection?: { model: string; effort: string }
): Body {
  // Do not carry the selected model's tier to a sibling fallback model.
  if (selection?.model !== model || !canSetNativeAdaptiveEffort(body)) return body;
  return { ...body, output_config: { ...asRecord(body.output_config), effort: selection.effort } };
}
