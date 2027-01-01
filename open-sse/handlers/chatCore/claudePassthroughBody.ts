/**
 * chatCore pure Claude → Claude passthrough request body (chatCore god-file decomposition, slice 2).
 *
 * Extracted byte-identically from handleChatCore's translation step (the `isClaudePassthrough`
 * branch). Forwards the client's Messages API body as-is without an OpenAI round-trip — the
 * Claude→OpenAI→Claude double translation was lossy and corrupted payloads at high context
 * (150+ msgs, 100+ tools; #1359). Claude Code sends well-formed Messages API payloads, so they are
 * trusted regardless of combo strategy or cache_control settings; only the Anthropic-specific
 * hygiene below is applied. Returns the body to dispatch. The reasoning-rule directive helper
 * (src/lib/reasoningRouting) is injected by the handler so this engine leaf takes no new
 * open-sse → src import edge.
 */

import { getRegistryModelThinkingEfforts } from "../../config/providerRegistry.ts";
import { readBodyReasoningEffort } from "../../executors/base/reasoningEffort.ts";
import { shouldUseMidConversationSystem } from "../../executors/claudeIdentity.ts";
import { detachClaudeCodeRewriteTargets } from "../../executors/claudeOauthBodyIsolation.ts";
import { rejectsThinkingDisabled } from "../../services/claudeAdaptiveThinking.ts";
import { ensureCacheControlOnLastUserMessage } from "../../services/claudeCodeConstraints.ts";
import { hoistDeferredToolsForTarget } from "../../translator/helpers/claudeDeferredTools.ts";
import {
  disableManualThinkingWithoutFinalBlock,
  dropClearThinkingEdits,
  dropIncompatibleClaudeThinking,
  ensurePassthroughCacheBreakpoints,
  splitMisplacedToolResults,
  type ClaudeRequestBody,
} from "../../translator/helpers/claudeHelper.ts";
import { FORMATS } from "../../translator/formats.ts";
import type { ConnectionCacheOverride } from "../../utils/cacheControlPolicy.ts";
import { hasActiveClaudeThinking } from "../../utils/thinkingBudget.ts";
import { isForcedToolChoice } from "../../utils/toolChoice.ts";
import { sanitizeAnthropicPassthroughHistory } from "./anthropicPassthroughHistory.ts";
import { normalizeAdvisorToolModels } from "./claudeAdvisorTool.ts";
import {
  extractSystemRoleMessages,
  hoistLeadingTextSystemMessages,
  liftSystemRoleMessages,
  relocateDirectiveOnlyMessages,
} from "./claudeSystemRole.ts";
import type { ClaudeMessage } from "./claudeMessageTypes.ts";
import { stripOutputConfigFormatForCompat } from "./outputConfigFormatStrip.ts";
import { stripClaudeRejectedTopLevelFields } from "./passthroughHelpers.ts";

const BILLING_LINE = /^x-anthropic-billing-header:[^\n]*(?:\r?\n)?/i;

// Claude Code's billing line rotates every turn. A non-Claude target cannot use it, and it breaks
// that target's prompt-cache prefix. Replace the system value; never mutate the client's array.
// shortcut: the line stays for provider claude/anthropic or a "claude" model name, so an
// anthropic-compatible-* target keeps it only for a Claude model; a custom host that proxies
// real Claude under another name keeps losing the line.
function dropBillingLine(body: Record<string, unknown>): void {
  const { system } = body;
  if (typeof system === "string") {
    const text = system.replace(BILLING_LINE, "");
    if (text) body.system = text;
    else delete body.system;
  } else if (Array.isArray(system)) {
    body.system = system.flatMap((block) => {
      const text = block?.text;
      if (typeof text !== "string" || !BILLING_LINE.test(text)) return [block];
      const rest = text.replace(BILLING_LINE, "");
      return rest ? [{ ...block, text: rest }] : [];
    });
  }
}

function isReasoningOff(effort: unknown): boolean {
  return typeof effort === "string" && /^(?:none|off)$/i.test(effort.trim());
}

/**
 * Whether the model can still reason after an effort opt-out, so that dropping the effort would
 * leave it at its default, which is higher than "low": it always reasons, the client sent active
 * thinking, or the executor will remove the disabled object (Claude OAuth beside a forced tool).
 * In the last two cases "low" goes only to a model that declares it: Sonnet 4.5 has no levels.
 */
function needsLowestEffort(
  body: Record<string, unknown>,
  provider: string,
  model: string
): boolean {
  if (rejectsThinkingDisabled(model)) return true;
  const losesDisabledThinking = provider === "claude" && isForcedToolChoice(body.tool_choice);
  if (!losesDisabledThinking && !hasActiveClaudeThinking(body)) return false;
  return getRegistryModelThinkingEfforts(provider, model)?.includes("low") === true;
}

/**
 * Messages has no "none"/"off" effort level: left in the body, the executor's effort clamp raises
 * it to the model's lowest level ("low"). Send the opt-out as disabled thinking instead, and keep
 * "low" only where the model can still reason. A top-level `effort: "off"` decides only when the
 * body has none of the fields the executor reads. `effort: "none"` does not arrive here as such:
 * the route has copied it to `reasoning_effort`, where it wins over `reasoningEffort` and
 * `output_config.effort`. The body is a shallow copy shared across combo legs, so nested objects
 * are replaced, never written into.
 */
function sendEffortOptOutAsDisabledThinking(
  body: Record<string, unknown>,
  provider: string,
  model: string
): void {
  if (!isReasoningOff(readBodyReasoningEffort(body) ?? body.effort)) return;
  delete body.reasoning_effort;
  delete body.reasoningEffort;
  delete body.reasoning;
  delete body.effort;
  const outputConfig = body.output_config as Record<string, unknown> | null | undefined;
  if (needsLowestEffort(body, provider, model)) {
    body.output_config = { ...outputConfig, effort: "low" };
  } else if (isReasoningOff(outputConfig?.effort)) {
    const { effort: _optOut, ...rest } = outputConfig;
    if (Object.keys(rest).length > 0) body.output_config = rest;
    else delete body.output_config;
  }
  if (rejectsThinkingDisabled(model)) return;
  // The client's own thinking object wins over an effort field, as on the Chat route.
  if (body.thinking && typeof body.thinking === "object") return;
  body.thinking = { type: "disabled" };
  // Anthropic answers 400 to clear_thinking edits while thinking is off.
  dropClearThinkingEdits(body as ClaudeRequestBody);
}

type LoggerLike = { debug?: (...args: unknown[]) => void } | null | undefined;

type ClaudePassthroughBodyInput = {
  body: Record<string, unknown>;
  provider: string;
  clientHeaders: Headers | Record<string, unknown> | null | undefined;
  isClaudeCodeSemanticPassthrough: boolean;
  effectiveModel: string;
  targetFormat: string;
  preserveCacheControl: boolean;
  connectionCacheOverride?: ConnectionCacheOverride | null;
  normalizeClaudeUpstreamMessages: (
    payload: Record<string, unknown>,
    options?: { preserveToolResultBlocks?: boolean; forcedEffort?: boolean }
  ) => void;
  applyReasoningRuleDirective: (bodyInput: unknown, targetFormat?: "claude") => unknown;
  log?: LoggerLike;
};

/**
 * Anthropic-native upstreams only (OAuth `claude`, API-key `anthropic`, `anthropic-compatible-*`):
 * third-party Claude-shape providers have their own (or no) caching semantics. A connection's
 * cache override is the operator's opt-out.
 */
function acceptsInjectedCacheBreakpoints(
  provider: string,
  connectionCacheOverride: ConnectionCacheOverride | null | undefined
): boolean {
  if (
    provider !== "claude" &&
    provider !== "anthropic" &&
    !provider.startsWith("anthropic-compatible-")
  ) {
    return false;
  }
  return (
    connectionCacheOverride?.supportsPromptCaching !== false &&
    connectionCacheOverride?.cacheControlPassthrough !== "strip"
  );
}

/** Apply documented API system-turn ordering without changing the existing OAuth policy. */
function normalizeSemanticSystemRoles(
  payload: Record<string, unknown>,
  provider: string,
  model: string,
  forcedEffort: boolean
): void {
  if (provider === "anthropic") {
    const route = { provider, sourceFormat: FORMATS.CLAUDE, model, forcedEffort };
    liftSystemRoleMessages(payload, route);
  } else if (provider === "claude" && shouldUseMidConversationSystem(payload, model)) {
    hoistLeadingTextSystemMessages(payload);
    relocateDirectiveOnlyMessages(payload);
  } else {
    extractSystemRoleMessages(payload);
  }
}

function normalizeSemanticMessages(
  translatedBody: Record<string, unknown>,
  provider: string,
  effectiveModel: string,
  isFirstPartyAnthropic: boolean,
  forcedEffort: boolean
): void {
  // Legacy models reject role:"system" messages. Supported models accept
  // them behind a beta, and hoisting them breaks the prompt cache prefix.
  // The native OAuth policy remains unchanged. The regular API has a separate
  // documented, model-and-shape-scoped policy for plain text system turns.
  normalizeSemanticSystemRoles(translatedBody, provider, effectiveModel, forcedEffort);
  if (Array.isArray(translatedBody.messages)) {
    translatedBody.messages = splitMisplacedToolResults(
      translatedBody.messages as ClaudeMessage[]
    ) as typeof translatedBody.messages;
  }
  if (isFirstPartyAnthropic) {
    ensureCacheControlOnLastUserMessage(translatedBody, { countTools: provider === "anthropic" });
  }
}

function migrateOutputFormat(translatedBody: Record<string, unknown>): void {
  // Migrate deprecated top-level `output_format` → `output_config.format`.
  // Anthropic returns a 400 on the legacy field; some clients (e.g. ForgeCode)
  // still emit it. Preserves an existing output_config.format if present.
  if (translatedBody.output_format !== undefined) {
    // Copy-on-write: output_config may be the caller's shared object (shallow
    // body copy per combo leg); writing format into it leaks to the other legs.
    const oc =
      translatedBody.output_config && typeof translatedBody.output_config === "object"
        ? { ...(translatedBody.output_config as Record<string, unknown>) }
        : {};
    if (oc.format === undefined) oc.format = translatedBody.output_format;
    translatedBody.output_config = oc;
    delete translatedBody.output_format;
  }
}

export function buildClaudePassthroughBody({
  body,
  provider,
  clientHeaders,
  isClaudeCodeSemanticPassthrough,
  effectiveModel,
  targetFormat,
  preserveCacheControl,
  connectionCacheOverride,
  normalizeClaudeUpstreamMessages,
  applyReasoningRuleDirective,
  log,
}: ClaudePassthroughBodyInput): Record<string, unknown> {
  // Read the rule before applyReasoningRuleDirective removes its marker.
  const rule = body._omnirouteReasoningRule as { effortMode?: unknown } | undefined;
  const forcedEffort = rule?.effortMode === "force";
  // applyReasoningRuleDirective returns unknown; the hoist helper requires a record.
  const claudePassthroughBody = applyReasoningRuleDirective({ ...body }, "claude");
  const translatedBody = hoistDeferredToolsForTarget(
    claudePassthroughBody !== null &&
      typeof claudePassthroughBody === "object" &&
      !Array.isArray(claudePassthroughBody)
      ? (claudePassthroughBody as Record<string, unknown>)
      : { ...(body as Record<string, unknown>) },
    provider
  );
  translatedBody._disableToolPrefix = true;
  // A combo replays the caller's body on its next step, and the rewrites below (system-role
  // hoisting re-anchors cache_control onto a preceding block) write into blocks: copy them first.
  detachClaudeCodeRewriteTargets(translatedBody);
  dropIncompatibleClaudeThinking(translatedBody, provider, effectiveModel);

  const isFirstPartyAnthropic = provider === "claude" || provider === "anthropic";
  if (!isFirstPartyAnthropic && !/claude/i.test(effectiveModel)) {
    dropBillingLine(translatedBody);
  }
  // Sanitize historical thinking-block signatures for first-party Anthropic (OAuth + API key).
  // Only Anthropic's first-party API validates these signatures (token-bound); third-party
  // Claude-shape providers do not. See redactPassthroughThinkingSignatures + issue #2454.
  if (isFirstPartyAnthropic) {
    // Also drops foreign server_tool_use ids (z.ai `call_…`) that fail ^srvtoolu_ (9router#3685).
    translatedBody.messages = sanitizeAnthropicPassthroughHistory(
      translatedBody.messages
    ) as typeof translatedBody.messages;
    // Manual `enabled` thinking needs a thinking block on the final tool_use turn; with none
    // left (unsigned ones were dropped) turn thinking off instead of injecting a placeholder.
    disableManualThinkingWithoutFinalBlock(translatedBody as ClaudeRequestBody);
    sendEffortOptOutAsDisabledThinking(translatedBody, provider, effectiveModel);

    stripClaudeRejectedTopLevelFields(translatedBody, clientHeaders);
  }
  if (provider === "claude" || provider === "anthropic") {
    // Claude Code names the advisor tool's model with the OmniRoute alias (claude-opus-5.5).
    normalizeAdvisorToolModels(translatedBody);
  }

  if (isClaudeCodeSemanticPassthrough) {
    normalizeSemanticMessages(
      translatedBody,
      provider,
      effectiveModel,
      isFirstPartyAnthropic,
      forcedEffort
    );
  } else {
    // Same guard as the CC-bridge path: only preserve tool_result blocks
    // for Anthropic-native targets. See issue #13971. This branch only runs
    // under isClaudePassthrough (sourceFormat === targetFormat === CLAUDE,
    // defined in handleChatCore), so targetFormat === FORMATS.CLAUDE always holds
    // here — the guard is a no-op on this call site, kept for symmetry with the
    // CC-bridge one rather than a change to code the issue said not to touch.
    normalizeClaudeUpstreamMessages(translatedBody, {
      preserveToolResultBlocks: targetFormat === FORMATS.CLAUDE,
      forcedEffort,
    });
    // Marker-less Anthropic clients (e.g. Cursor) ship zero cache
    // breakpoints through pure passthrough, re-billing the full prefix
    // every turn (678M uncached prompt tokens/week observed). Inject the
    // standard breakpoints ONLY when the body carries none anywhere —
    // a client that manages its own markers stays byte-untouched.
    if (acceptsInjectedCacheBreakpoints(provider, connectionCacheOverride)) {
      ensurePassthroughCacheBreakpoints(translatedBody as ClaudeRequestBody, provider);
    }
  }

  log?.debug?.("FORMAT", `claude passthrough (preserveCache=${preserveCacheControl})`);

  migrateOutputFormat(translatedBody);

  // Fix #1719: Strip output_config.format for non-Anthropic Claude-compatible providers
  // (first-party `claude` OAuth and `anthropic` API-key keep it).
  // Third-party Claude endpoints (MiniMax, DeepSeek via aggregators) reject this field
  // with 400 errors since they don't support Anthropic's structured output / json_schema.
  stripOutputConfigFormatForCompat(translatedBody, provider);
  return translatedBody;
}
