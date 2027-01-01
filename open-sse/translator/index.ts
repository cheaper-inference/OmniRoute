import { FORMATS } from "./formats.ts";
import { keepRuleEffort, stripRuleEffortFieldsForChat } from "./helpers/reasoningRuleFields.ts";
import { mapChatResponseFormatToResponsesText } from "./request/openai-responses/toResponses.ts";
import {
  ensureToolCallIds,
  fixMissingToolResponses,
  repairDisplacedToolResults,
  stripOrphanedToolResults,
} from "./helpers/toolCallHelper.ts";
import {
  NON_ANTHROPIC_THINKING_PLACEHOLDER,
  clientAsksDefaultCacheTtl,
  enforceCacheControlBlockLimit,
  prepareClaudeRequest,
} from "./helpers/claudeHelper.ts";
import { filterToOpenAIFormat } from "./helpers/openaiHelper.ts";
import { raiseResponsesOutputFloor } from "../utils/responsesOutputFloor.ts";
import { foldResponsesOutputLimit } from "./helpers/outputLimitFields.ts";
import { flattenRequestToolsInPlace } from "./helpers/responsesToolFlatten.ts";
import { normalizeToolSchemaTypes } from "./helpers/toolSchemaTypeNormalizer.ts";
import { addExplicitCacheMarkers } from "./helpers/explicitCacheMarkers.ts";
import {
  providerHonorsOpenAIFormatCacheControl,
  providerAcceptsPromptCacheBreakpoint,
  resolveConnectionCacheOverride,
} from "../utils/cacheControlPolicy.ts";
import {
  isInternalReasoningPlaceholder,
  requiresReasoningContentPresence,
} from "../utils/reasoningPlaceholder.ts";
import { acceptsReasoningOnlyTurns } from "../utils/reasoningOnlyTurn.ts";
import {
  coerceToolSchemas,
  injectEmptyReasoningContentForToolCalls,
  injectOptionalEnumOmissionForTools,
  injectOptionalStringOmissionForTools,
  sanitizeToolDescriptions,
} from "./helpers/schemaCoercion.ts";
import { getRequestTranslator, getResponseTranslator } from "./registry.ts";
import { bootstrapTranslatorRegistry } from "./bootstrap.ts";
import { scopeGeminiThoughtSignatureNamespace } from "../services/geminiThoughtSignatureStore.ts";
import { endClaudeTurnForChat } from "./response/claude-to-openai.ts";
import { extractResponsesWebSearchEvidence } from "./response/openai-responses/pureHelpers.ts";
import {
  hasThinkingConfig,
  normalizeThinkingConfig,
  shouldPreserveClaudeThinkingSignatures,
} from "../services/provider.ts";
import { applyThinkingBudget } from "../services/thinkingBudget.ts";
import { applyReasoningRuleDirective } from "@/lib/reasoningRouting/policy";
import { getModelPreserveVideoUrl } from "@/lib/db/models/modelPreserveVideoUrl";
import { getResolvedModelCapabilities, supportsReasoning } from "../services/modelCapabilities.ts";
import { requestMediaRefs, assertCIMediaPreserved } from "./helpers/mediaIntegrity.ts";
import { normalizeRoles, resolvePreserveDeveloperRole } from "../services/roleNormalizer.ts";
import { hoistLeadingSystemMessage } from "./helpers/strictSystemHoist.ts";
import { ensurePoeUserTurnHasText } from "./helpers/poeImageOnlyUserTurn.ts";
import { acceptsInlineToolAdditions, hoistToolAdditions } from "./helpers/claudeDeferredTools.ts";
import { ownMessages } from "./helpers/callerMessages.ts";
import { unwrapChatCustomTools } from "./helpers/chatCustomTools.ts";
import { isStrictResponsesToolHistoryEnabled } from "./helpers/responsesToolHistory.ts";
import {
  buildAssistantMessageCacheKey,
  buildToolCallCacheKey,
  isPreserveOnlyReasoningReplayModel,
  lookupReasoning,
  recordReplay,
  requiresReasoningReplay,
} from "../services/reasoningCache.ts";
import {
  mergeResponsesReasoningEffort,
  REASONING_SUMMARY_OPT_OUT_MARKER,
  RESPONSES_STORE_MARKER,
} from "./request/openai-responses/helpers.ts";
import { applyReasoningInputPolicy } from "../services/reasoningInputPolicy.ts";
import { normalizeReasoningRequest } from "@/shared/reasoning/effortStandardization";
import { hoistSystemDirectiveEffort } from "./request/claude-to-openai.ts";
import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { defaultImageDetail } from "../handlers/chatCore/opencodeImageDetail.ts";

bootstrapTranslatorRegistry();
export { register } from "./registry.ts";

function normalizeResponsesInputItem(item) {
  if (typeof item === "string") {
    return {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: item }],
    };
  }

  if (!item || typeof item !== "object") return item;

  if (item.type || item.role) {
    return item.type ? item : { type: "message", ...item };
  }

  if (typeof item.text === "string") {
    return {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: item.text }],
    };
  }

  return item;
}

// Fold a stray top-level Chat-Completions-shaped `reasoning_effort` into the Responses-shaped
// `reasoning.effort`, in place, and drop the top-level key. An explicit nested effort wins; the
// other `reasoning` fields are kept. This exists for the SAME-FORMAT lane (source === target ===
// OPENAI_RESPONSES), where translateRequest skips the Chat-to-Responses converter (#7631).
function promoteStrayReasoningEffort(body, model: unknown) {
  if (!Object.hasOwn(body, "reasoning_effort")) return body;
  const reasoning = mergeResponsesReasoningEffort(
    body.reasoning,
    body.reasoning_effort,
    model ?? body.model
  );
  if (reasoning !== undefined) body.reasoning = reasoning;
  delete body.reasoning_effort;
  return body;
}

// The Responses shape is flat ({type, name, schema, strict}); the Chat shape nests json_schema.
function promoteResponseFormatToText(normalized) {
  mapChatResponseFormatToResponsesText(normalized, normalized);
  if (normalized.text == null) normalized.text = { format: normalized.response_format };
}

function normalizeOpenAIResponsesRequest(body, model: unknown) {
  if (!body || typeof body !== "object") return body;

  const normalized = promoteStrayReasoningEffort({ ...body }, model);
  if (Array.isArray(normalized.tools)) {
    normalized.tools = normalizeToolSchemaTypes({ tools: normalized.tools }).tools;
  }

  flattenRequestToolsInPlace(normalized);

  // #10165 safety net: if a chat-shaped body reached Responses normalization
  // without input, promote messages → input and map token/format fields.
  if (normalized.input == null && Array.isArray(normalized.messages)) {
    normalized.input = normalized.messages;
    delete normalized.messages;
  }
  foldResponsesOutputLimit(normalized);
  if (normalized.response_format != null && normalized.text == null) {
    promoteResponseFormatToText(normalized);
    delete normalized.response_format;
  } else if (normalized.response_format != null) {
    delete normalized.response_format;
  }

  if (typeof normalized.input === "string") {
    normalized.input = [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_text", text: normalized.input }],
      },
    ];
    return normalized;
  }

  if (Array.isArray(normalized.input)) {
    normalized.input = normalized.input.map(normalizeResponsesInputItem);
    return normalized;
  }

  if (normalized.input && typeof normalized.input === "object") {
    normalized.input = [normalizeResponsesInputItem(normalized.input)];
    return normalized;
  }

  return normalized;
}

function hasNonEmptyReasoningContent(message: Record<string, unknown>): boolean {
  return typeof message.reasoning_content === "string" && message.reasoning_content.length > 0;
}

function isReasoningOnlyReplayTarget(provider: unknown, model: unknown): boolean {
  const normalizedProvider = String(provider ?? "")
    .trim()
    .toLowerCase();
  const normalizedModel = String(model ?? "")
    .trim()
    .toLowerCase();
  // DeepSeek V4 and Xiaomi MiMo both enforce "pass reasoning_content back on
  // subsequent turns" even on PLAIN (non-tool-call) assistant turns. Without
  // replaying on those turns the upstream 400s with "Param Incorrect: The
  // reasoning_content in the thinking mode must be passed back to the API."
  // (deepseek #1682, xiaomi-mimo 9router#1321/#1337).
  return (
    normalizedProvider === "deepseek" ||
    /(^|\/)deepseek/i.test(normalizedModel) ||
    normalizedProvider === "xiaomi-mimo" ||
    /(^|\/)mimo/i.test(normalizedModel) ||
    requiresReasoningReplay({
      provider: normalizedProvider,
      model: normalizedModel,
      allowLegacyFallback: false,
    })
  );
}

/**
 * Projects the pivot transcript down to what `buildAssistantMessageCacheKey`
 * digests (`role`, `name`, `content`, and `tool_calls[].{type, function.name,
 * function.arguments}`). The caller keeps the result for the whole request, so
 * nothing the digest ignores is retained: `reasoning_content` is dropped (the
 * write side receives the upstream reasoning separately) and tool-call ids are
 * dropped. `content` is shared by reference — the digest only reads it, and the
 * Responses conversion that follows re-references content parts without mutating
 * them.
 */
function snapshotReasoningReplayHistory(
  messages: Array<Record<string, unknown>>
): Array<Record<string, unknown>> {
  return messages.map((message) => {
    const record = message && typeof message === "object" ? message : {};
    const snapshot: Record<string, unknown> = { role: record.role };
    if (record.name !== undefined) snapshot.name = record.name;
    if (record.content !== undefined) snapshot.content = record.content;
    if (Array.isArray(record.tool_calls)) {
      snapshot.tool_calls = record.tool_calls.map((toolCall) => {
        const call = (toolCall ?? {}) as Record<string, unknown>;
        const fn = (call.function ?? {}) as Record<string, unknown>;
        return { type: call.type, function: { name: fn.name, arguments: fn.arguments } };
      });
    }
    return snapshot;
  });
}

type OpenAIReplayOptions = {
  canReplayReasoningOnly: boolean;
  requiresExplicitReasoningReplay: boolean;
  provider: string;
  model: string;
  reasoningCacheScope?: string | null;
  videoTranscriptSensitive?: boolean;
};

function replayCacheKeyForMessage(
  messages: Array<Record<string, unknown>>,
  messageIndex: number,
  options: OpenAIReplayOptions,
  toolCalls: unknown[],
  hasToolCalls: boolean,
  scoped: boolean
): string {
  if (hasToolCalls) {
    const first = toolCalls[0];
    const id =
      first && typeof first === "object" && !Array.isArray(first)
        ? (first as Record<string, unknown>).id
        : undefined;
    if (typeof id !== "string") return "";
    return scoped
      ? buildToolCallCacheKey(options.reasoningCacheScope, id, options.provider, options.model)
      : buildToolCallCacheKey(options.reasoningCacheScope, id);
  }
  return scoped
    ? buildAssistantMessageCacheKey(
        options.reasoningCacheScope,
        messages,
        messageIndex,
        options.provider,
        options.model
      )
    : buildAssistantMessageCacheKey(options.reasoningCacheScope, messages, messageIndex);
}

function lookupOpenAIReplayReasoning(
  messages: Array<Record<string, unknown>>,
  messageIndex: number,
  options: OpenAIReplayOptions,
  toolCalls: unknown[]
): string | null {
  if (options.videoTranscriptSensitive) return null;
  const hasToolCalls = toolCalls.length > 0;
  const cacheKey = replayCacheKeyForMessage(
    messages,
    messageIndex,
    options,
    toolCalls,
    hasToolCalls,
    true
  );
  if (!cacheKey) return null;
  const cached = lookupReasoning(cacheKey, options.provider, options.model);
  if (cached) return cached;
  const legacyKey = replayCacheKeyForMessage(
    messages,
    messageIndex,
    options,
    toolCalls,
    hasToolCalls,
    false
  );
  if (!legacyKey || legacyKey === cacheKey) return null;
  return lookupReasoning(legacyKey, options.provider, options.model);
}

function replayOpenAIReasoningMessage(
  messages: Array<Record<string, unknown>>,
  messageIndex: number,
  options: OpenAIReplayOptions
): void {
  const message = messages[messageIndex];
  if (!message || message.role !== "assistant") return;

  // Moonshot `partial` messages are output prefixes, not completed prior turns.
  if (message.partial === true) {
    if (message.reasoning_content === "") delete message.reasoning_content;
    return;
  }

  if (
    !hasNonEmptyReasoningContent(message) &&
    typeof message.reasoning === "string" &&
    message.reasoning.trim().length > 0
  ) {
    message.reasoning_content = message.reasoning;
  }
  // Serde-based upstreams (z-ai GLM, Moonshot Kimi) alias `reasoning` to
  // `reasoning_content`, so a turn carrying both is rejected with 400
  // "duplicate field `reasoning_content`" (9router#4841). Once
  // `reasoning_content` holds the text it is the canonical carrier.
  if (typeof message.reasoning === "string" && hasNonEmptyReasoningContent(message)) {
    delete message.reasoning;
  }

  const toolCalls = Array.isArray(message.tool_calls) ? message.tool_calls : [];
  const hasToolCalls = toolCalls.length > 0;
  const shouldReplayReasoningOnly =
    !hasToolCalls && options.canReplayReasoningOnly && !hasNonEmptyReasoningContent(message);

  if (!hasToolCalls && !shouldReplayReasoningOnly) {
    if (
      message.reasoning_content === "" ||
      isInternalReasoningPlaceholder(message.reasoning_content)
    ) {
      delete message.reasoning_content;
    }
    return;
  }

  if (hasNonEmptyReasoningContent(message)) {
    if (!isInternalReasoningPlaceholder(message.reasoning_content)) return;
    delete message.reasoning_content;
  }

  const cached = lookupOpenAIReplayReasoning(messages, messageIndex, options, toolCalls);
  if (cached) {
    message.reasoning_content = cached;
    recordReplay();
    return;
  }

  if (options.requiresExplicitReasoningReplay) {
    if (message.reasoning_content === "") delete message.reasoning_content;
    // Presence-enforcing upstreams (opencode console gateways, Xiaomi MiMo)
    // 400 when a thinking-mode replay turn lacks the reasoning field — even on
    // a reasoning-cache miss, where the original summary is unavailable. Emit
    // the internal sentinel so the Responses converter still emits the
    // reasoning_text item; the echo coming back is stripped on the way in by
    // isInternalReasoningPlaceholder(), so it never re-poisons cache or
    // history (#9573). DeepSeek itself accepts an ABSENT field — untouched.
    if (
      !message.reasoning_content &&
      (hasToolCalls || shouldReplayReasoningOnly) &&
      requiresReasoningContentPresence(options.provider, options.model)
    ) {
      message.reasoning_content = NON_ANTHROPIC_THINKING_PLACEHOLDER;
    }
    return;
  }

  if ((hasToolCalls || shouldReplayReasoningOnly) && !message.reasoning_content) {
    if (requiresReasoningContentPresence(options.provider, options.model)) {
      message.reasoning_content = NON_ANTHROPIC_THINKING_PLACEHOLDER;
    } else {
      delete message.reasoning_content;
    }
  }
}

/** @param options.normalizeToolCallId - When true, use 9-char tool call ids (e.g. Mistral); when false, leave ids as-is */
/** @param options.preserveDeveloperRole - true: keep developer for OpenAI format; false: map to system; undefined: provider default (resolvePreserveDeveloperRole) */
/** @param options.preserveCacheControl - When true, preserve client-side cache_control markers (for Claude Code, etc.) */
// Translate request: source -> openai -> target
// Client-only assistant "echo" fields that strict OpenAI-compatible upstreams (e.g.
// Mistral) reject with 422 extra_forbidden when sent back as input history. They carry
// no value upstream and are dropped on the OpenAI target path (#1649). `audio` is
// deliberately NOT included: OpenAI audio models reference a prior assistant audio
// response by id on multi-turn, so stripping it would break that (Mistral never emits
// audio, so it is never present there).
const OPENAI_INCOMPATIBLE_ECHO_FIELDS = [
  "reasoning_content",
  "reasoning",
  "refusal",
  "annotations",
  "cache_control",
];

/** A top-level `thread` object marks a Claude message-threads delta body. */
function carriesMessageThread(body: unknown): boolean {
  const thread = (body as { thread?: unknown } | null)?.thread;
  return thread !== null && typeof thread === "object" && !Array.isArray(thread);
}

/**
 * Translate a request between protocols, applying target-specific compatibility rules and
 * enforcing attachment preservation for CI dispatch.
 */
export function translateRequest(
  sourceFormat,
  targetFormat,
  model,
  body,
  stream = true,
  credentials = null,
  provider = null,
  reqLogger = null,
  options?: {
    normalizeToolCallId?: boolean;
    preserveDeveloperRole?: boolean;
    preserveCacheControl?: boolean;
    signatureNamespace?: string | null;
    preCompressionBody?: Record<string, unknown> | null;
    reasoningCacheScope?: string | null;
    /** Video-derived requests must not replay retained reasoning from previous turns. */
    videoTranscriptSensitive?: boolean;
    /** Receives the normalized OpenAI-format transcript the reasoning replay pass
     *  digested for a Responses-API target. A Responses body carries `input`, not
     *  `messages`, so the caller cannot recover that transcript from the returned
     *  body; the replay cache keys plain (non-tool-call) assistant turns on exactly
     *  this transcript, and the write side must digest the same one (#1682). */
    onReasoningReplayHistory?: (messages: Array<Record<string, unknown>>) => void;
    /** UA-detected GitHub Copilot client. Forwarded to translators via the
     *  transient `_copilotClient` credential flag (see openai-responses → openai). */
    copilotClient?: boolean;
    /** OpenCode client: an image it sent without `detail` gets "high" (opencodeImageDetail.ts). */
    opencodeClient?: boolean;
    /** Per-conversation key for the Antigravity upstream sessionId (prompt-cache scope). */
    antigravitySessionKey?: string | null;
  }
) {
  if (sourceFormat === FORMATS.OPENAI_RESPONSE) sourceFormat = FORMATS.OPENAI_RESPONSES;
  if (targetFormat === FORMATS.OPENAI_RESPONSE) targetFormat = FORMATS.OPENAI_RESPONSES;

  // Only Anthropic holds message-thread state. A `thread` delta (the message-threads beta) omits
  // the earlier turns, so a translated route would answer with no history. Refuse it with the
  // code that makes Claude Code resend the full conversation. Same gate as the tool additions.
  if (
    sourceFormat === FORMATS.CLAUDE &&
    !(targetFormat === FORMATS.CLAUDE && acceptsInlineToolAdditions(provider)) &&
    carriesMessageThread(body)
  ) {
    throw Object.assign(new Error("message threads are not supported on translated routes"), {
      statusCode: 400,
      errorType: "invalid_request_error",
      details: { error_code: "thread_unsupported_request" },
    });
  }
  // Claude Code inline-tools `tool_addition` blocks only reach Anthropic-native targets;
  const originalCIMedia =
    provider === "cheaperinference" || provider === "cinf" ? requestMediaRefs(body) : null;
  // everywhere else their definitions move into tools[] (copy-on-write).
  const hoistDeferredTools =
    sourceFormat === FORMATS.CLAUDE &&
    !(targetFormat === FORMATS.CLAUDE && acceptsInlineToolAdditions(provider));
  let result = ownMessages(
    normalizeReasoningRequest(hoistDeferredTools ? hoistToolAdditions(body) : body, provider)
  );
  const use9CharId = options?.normalizeToolCallId === true;
  const preserveDeveloperRole = options?.preserveDeveloperRole;
  const connectionCacheOverride = resolveConnectionCacheOverride(
    (credentials as { providerSpecificData?: unknown } | null)?.providerSpecificData
  );
  const normalizedProvider = String(provider ?? "");
  const normalizedModel = String(model ?? "");
  const isKimiCoding =
    normalizedProvider === "kimi-coding" || normalizedProvider === "kimi-coding-apikey";

  // GLM-family upstreams (Z.AI / Zhipu console gateways) reject messages arrays
  // with no role:"user" turn (400 [1214] "The messages parameter is illegal").
  // Pure tool-loop continuations from coding agents produce exactly that shape
  // after Claude→OpenAI conversion, so flag those providers to have the source→
  // openai translator append a synthetic user turn when none survives.
  const isGlmFamilyUpstream =
    ["opencode-go", "opencode-zen"].includes(normalizedProvider) ||
    /glm|zhipu|z-ai/i.test(normalizedModel);

  // Claude → OpenAI shaped targets take the turn's effort from the last system directive.
  // The steps below read only the top-level effort, so move it there first. A `default` rule
  // was matched without seeing the directive and would overwrite it: the directive stays in
  // the messages and the translator reads it from there.
  if (
    sourceFormat === FORMATS.CLAUDE &&
    targetFormat !== FORMATS.CLAUDE &&
    (targetFormat === FORMATS.OPENAI || !getRequestTranslator(sourceFormat, targetFormat)) &&
    (result as { _omnirouteReasoningRule?: { effortMode?: string } })._omnirouteReasoningRule
      ?.effortMode !== "default"
  ) {
    result = hoistSystemDirectiveEffort(result);
  }

  // Phase 2: Apply thinking budget control before normalization. Gemini targets receive
  // the model so a native thinkingLevel reaches the translator instead of a lossy budget.
  // Claude -> Antigravity is excluded: claude-to-openai drops the level on the hub path.
  const readsNativeGeminiLevel =
    targetFormat === FORMATS.GEMINI ||
    (targetFormat === FORMATS.ANTIGRAVITY && sourceFormat !== FORMATS.CLAUDE);
  result = applyThinkingBudget(
    result,
    null,
    readsNativeGeminiLevel ? normalizedModel : undefined,
    normalizedProvider,
    sourceFormat === FORMATS.CLAUDE && targetFormat === FORMATS.CLAUDE,
    sourceFormat === FORMATS.GEMINI && !readsNativeGeminiLevel
  );
  // Explicit reasoning-routing policies are final. The marker is internal and is
  // consumed here before any provider translation can see it.
  const rule = result?._omnirouteReasoningRule;
  const appliedRuleEffort = Boolean(
    rule?.id && ["force", "default"].includes(rule?.effortMode) && rule?.targetEffort
  );
  result = applyReasoningRuleDirective(result);

  // Normalize thinking config: remove if lastMessage is not user
  normalizeThinkingConfig(result);

  // Resolve the replay contract before Responses input is converted: conversion
  // must know whether reasoning items are protocol history rather than display metadata.
  const resolvedCapabilities = getResolvedModelCapabilities({
    provider: normalizedProvider,
    model: normalizedModel,
  });
  const replayRequirements = {
    provider: normalizedProvider,
    model: normalizedModel,
    thinkingEnabled: hasThinkingConfig(result),
    supportsReasoning: supportsReasoning({
      provider: normalizedProvider,
      model: normalizedModel,
    }),
    interleavedField: resolvedCapabilities?.interleavedField ?? null,
  };
  const isReasoner = requiresReasoningReplay(replayRequirements);
  // Opt-in: Qoder's HTTP route takes the client's assistant reasoning_content as history.
  // Only the field is kept; the replay pass (cache lookups, placeholders) stays off.
  const keepClientReasoning =
    normalizedProvider === "qoder" && isRegisteredFeatureFlagEnabled("QODER_REASONING_PASSTHROUGH");
  const requiresExplicitReasoningReplay = requiresReasoningReplay({
    ...replayRequirements,
    allowLegacyFallback: false,
  });
  const preserveResponsesReasoning = sourceFormat === FORMATS.OPENAI_RESPONSES && isReasoner;

  // In strict tool-history mode the Responses translator validates the history, so do not
  // normalize malformed arguments or synthesize empty outputs before that boundary. Reordering
  // a displaced tool result next to its call invents nothing, so it applies in both modes.
  const strictResponsesHistory =
    targetFormat === FORMATS.OPENAI_RESPONSES && isStrictResponsesToolHistoryEnabled();

  // Ensure tool_calls have id; optionally normalize to 9-char for providers like Mistral
  if (!strictResponsesHistory) ensureToolCallIds(result, { use9CharId });

  // Fix missing tool responses (insert empty tool_result if needed)
  repairDisplacedToolResults(result);
  if (!strictResponsesHistory) fixMissingToolResponses(result);

  // Claude reconciliation preserves orphaned tool output as labelled user text.
  // Keep the raw result carriers until the target translator can perform that
  // lossless conversion; other target formats retain the strict orphan filter.
  if (targetFormat !== FORMATS.CLAUDE && !strictResponsesHistory) {
    stripOrphanedToolResults(result);
  }

  // Normalize roles: developer→system unless preserved, system→user for incompatible models.
  // This handles (1) sourceFormat openai with messages containing developer → non-openai target
  // or preserveDeveloperRole=false, and (2) all other paths where result.messages already exists.
  if (result.messages && Array.isArray(result.messages)) {
    result.messages = normalizeRoles(
      result.messages,
      provider || "",
      model || "",
      targetFormat,
      preserveDeveloperRole
    );
  }

  // #7293: hoist any system message at index > 0 onto index 0 for providers that reject
  // a non-first system role (systemMessageMustBeFirst() — same source of truth as the
  // memory-injection half, #6135/PR#6225). Runs for every path — including same-format
  // (OpenAI→OpenAI) passthrough, where none of the format-specific translators below
  // execute — so a client-injected mid-array system message (OpenCode/Kilo Code style
  // clients) is still normalized before reaching the upstream. No-op for non-strict
  // providers and for already-compliant requests (prompt-cache prefix stability).
  //
  // #13948: excluded when sourceFormat===CLAUDE, because claude-to-openai.ts's
  // demoteMidSystem already enforces this same restriction, in position, for every
  // provider on that path. Running this pre-translation hoist first relocated the
  // mid-array system message to index 0 of the *Claude* array before translation, so
  // the demote-in-place downstream inherited the wrong (hoisted) position instead of
  // the original chronological one — reordering the conversation. claude-to-openai.ts
  // is the only request translator registered for CLAUDE→OPENAI (bootstrap.ts), so no
  // other path is left unprotected by skipping the hoist here.
  if (
    targetFormat === FORMATS.OPENAI &&
    sourceFormat !== FORMATS.CLAUDE &&
    result.messages &&
    Array.isArray(result.messages)
  ) {
    result.messages = hoistLeadingSystemMessage(result.messages, provider);
  }

  // GLM-family upstreams (Z.AI / Zhipu console gateways) reject messages arrays
  // with no role:"user" turn (400 [1214] "The messages parameter is illegal") —
  // ALSO on the SAME-FORMAT (openai→openai) lane, where no source→openai
  // translator runs to apply the _ensureUserTurn credential flag. Agent
  // tool-loop continuations reach exactly that shape when every inbound user
  // turn was tool_result-only and context compression evicted the original
  // prompt (production evidence: opencode-go/glm-5.3-flash, 37× in one day).
  // Mirrors claude-to-openai.ts's _ensureUserTurn branch: appending at the end
  // keeps every earlier byte identical for upstream prompt caches.
  if (
    isGlmFamilyUpstream &&
    targetFormat === FORMATS.OPENAI &&
    Array.isArray(result.messages) &&
    !result.messages.some(
      (m) => m && typeof m === "object" && (m as Record<string, unknown>).role === "user"
    )
  ) {
    result.messages.push({ role: "user", content: "(continue)" });
  }

  // If same format, skip translation steps
  if (sourceFormat !== targetFormat) {
    // Check for direct translation path first (e.g., Claude → Gemini)
    const directTranslator = getRequestTranslator(sourceFormat, targetFormat);
    if (directTranslator && sourceFormat !== FORMATS.OPENAI && targetFormat !== FORMATS.OPENAI) {
      // Thread the routed provider id so target translators can apply provider-specific
      // quirks (e.g. Vertex rejects function_call.id — #3440).
      // Also thread signatureNamespace so Claude→Gemini can re-attach cached
      // thoughtSignature on tool-use history (#8979 / #2504 parity with the hub path).
      const hasNs = options?.signatureNamespace != null;
      const hasProvider = provider != null;
      const agySessionKey = options?.antigravitySessionKey || null;
      const directCredentials =
        hasNs || hasProvider || agySessionKey
          ? {
              ...(credentials && typeof credentials === "object" ? credentials : {}),
              ...(agySessionKey ? { _antigravitySessionKey: agySessionKey } : {}),
              ...(hasProvider ? { _provider: provider } : {}),
              ...(hasNs
                ? {
                    _signatureNamespace: scopeGeminiThoughtSignatureNamespace(
                      options.signatureNamespace,
                      model
                    ),
                  }
                : {}),
            }
          : credentials;
      result = directTranslator(model, result, stream, directCredentials);
    } else {
      // Fallback: hub-and-spoke via OpenAI
      // Step 1: source -> openai (if source is not openai)
      if (sourceFormat !== FORMATS.OPENAI) {
        const toOpenAI = getRequestTranslator(sourceFormat, FORMATS.OPENAI);
        if (toOpenAI) {
          // Forward Copilot UA marker to source→openai translators only.
          const hasTargetHint = targetFormat != null;
          // #2069 — forward the cache_control-preservation intent so the
          // source→openai translator (e.g. claudeToOpenAIRequest) keeps the
          // client's breakpoints — but ONLY for providers that honor explicit
          // OpenAI-format cache_control (DashScope/alibaba, Xiaomi MiMo). Generic
          // / implicit-cache OpenAI providers (openai/codex/azure) must still be
          // stripped.
          const preserveCacheControl =
            options?.preserveCacheControl === true &&
            providerHonorsOpenAIFormatCacheControl(provider, connectionCacheOverride, model);
          // Routed provider id lets claudeToOpenAIRequest keep service_tier only for
          // targets that accept it.
          const hasStep1Provider = provider != null;
          const step1Credentials =
            options?.copilotClient ||
            hasTargetHint ||
            hasStep1Provider ||
            preserveCacheControl ||
            preserveResponsesReasoning ||
            isGlmFamilyUpstream
              ? {
                  ...(credentials && typeof credentials === "object" ? credentials : {}),
                  ...(options?.copilotClient ? { _copilotClient: true } : {}),
                  ...(hasTargetHint ? { _targetFormat: targetFormat } : {}),
                  ...(hasStep1Provider ? { _provider: provider } : {}),
                  ...(preserveCacheControl ? { _preserveCacheControl: true } : {}),
                  ...(preserveResponsesReasoning ? { _preserveReasoningContent: true } : {}),
                  ...(isGlmFamilyUpstream ? { _ensureUserTurn: true } : {}),
                }
              : credentials;
          const converted = toOpenAI(model, result, stream, step1Credentials);
          result = keepRuleEffort(converted as Record<string, unknown>, result, sourceFormat, rule);
          // Responses creates messages after the initial role pass; normalize before
          // Gemini targets consume the pivot and discard unsupported developer turns.
          if (
            sourceFormat === FORMATS.OPENAI_RESPONSES &&
            (targetFormat === FORMATS.GEMINI || targetFormat === FORMATS.ANTIGRAVITY) &&
            Array.isArray(result.messages)
          ) {
            result.messages = normalizeRoles(
              result.messages,
              provider || "",
              model || "",
              targetFormat,
              preserveDeveloperRole
            );
          }
          // Log OpenAI intermediate format
          reqLogger?.logOpenAIRequest?.(result);
        }
      }

      // Reasoning replay for Responses-API targets runs on the OpenAI pivot, before
      // the Responses conversion discards `messages`. It used to be gated on
      // `sourceFormat === "openai"`, which left Anthropic Messages clients (Claude →
      // OpenAI → Responses) with no replay at all: the generic pass further down only
      // sees `result.messages`, and a Responses body has none. The pivot is the same
      // transcript the replay cache keys plain turns on, so report it to the caller
      // for the write side (#1682 — DeepSeek requires every prior turn's reasoning
      // once `tools` is present). Known divergence: a `_ensureUserTurn` synthetic
      // user turn appended by step 1 is part of this transcript but not of the
      // client's next request, so that (tool-loop-only) shape keys a plain turn
      // the next read cannot match — it degrades to a cache miss, never a wrong hit.
      if (
        targetFormat === FORMATS.OPENAI_RESPONSES &&
        isReasoner &&
        Array.isArray(result.messages)
      ) {
        const messages = result.messages as Array<Record<string, unknown>>;
        const replayOptions: OpenAIReplayOptions = {
          canReplayReasoningOnly: isReasoningOnlyReplayTarget(normalizedProvider, normalizedModel),
          requiresExplicitReasoningReplay,
          provider: normalizedProvider,
          model: normalizedModel,
          reasoningCacheScope: options?.reasoningCacheScope,
          videoTranscriptSensitive: options?.videoTranscriptSensitive,
        };
        for (let messageIndex = 0; messageIndex < messages.length; messageIndex += 1) {
          replayOpenAIReasoningMessage(messages, messageIndex, replayOptions);
        }
        options?.onReasoningReplayHistory?.(snapshotReasoningReplayHistory(messages));
      }

      // Step 2: openai -> target (if target is not openai)
      if (targetFormat !== FORMATS.OPENAI) {
        // Every client format is Chat here and an omitted image detail is still visible; the
        // Responses translator below fills it with "auto". Only `messages` is replaced, because
        // step 1 can attach non-enumerable metadata to `result`.
        if (options?.opencodeClient && Array.isArray(result.messages)) {
          result.messages = defaultImageDetail({ messages: result.messages }, true).messages;
        }
        const fromOpenAI = getRequestTranslator(FORMATS.OPENAI, targetFormat);
        if (fromOpenAI) {
          // Only the Responses target knows Chat freeform tools.
          if (targetFormat !== FORMATS.OPENAI_RESPONSES) unwrapChatCustomTools(result);
          const hasNs = options?.signatureNamespace != null;
          const hasPreCompression = options?.preCompressionBody != null;
          const hasCopilot = options?.copilotClient === true;
          const hasProvider = provider != null;
          const videoSensitive = options?.videoTranscriptSensitive === true;
          const agySessionKey = options?.antigravitySessionKey || null;
          // Client cache markers survive the OpenAI -> Claude step only when the caller preserves them.
          const keepClientMarkers =
            options?.preserveCacheControl === true && targetFormat === FORMATS.CLAUDE;
          const translationCredentials =
            hasNs ||
            hasPreCompression ||
            hasCopilot ||
            hasProvider ||
            videoSensitive ||
            keepClientMarkers ||
            agySessionKey
              ? {
                  ...(credentials && typeof credentials === "object" ? credentials : {}),
                  ...(agySessionKey ? { _antigravitySessionKey: agySessionKey } : {}),
                  ...(hasNs
                    ? {
                        _signatureNamespace: scopeGeminiThoughtSignatureNamespace(
                          options.signatureNamespace,
                          model
                        ),
                        // Raw connection id (chatCore threads the serving connection as
                        // signatureNamespace): openai-to-claude binds the Claude signed-
                        // thinking restore on it (#17324 — signatures are org-scoped).
                        _connectionId: options.signatureNamespace,
                      }
                    : {}),
                  ...(hasPreCompression ? { _preCompressionBody: options.preCompressionBody } : {}),
                  ...(hasCopilot ? { _copilotClient: true } : {}),
                  ...(keepClientMarkers ? { _preserveCacheControl: true } : {}),
                  // Routed provider id so target translators can apply provider-specific
                  // quirks (e.g. Vertex rejects function_call.id — #3440).
                  ...(hasProvider ? { _provider: provider } : {}),
                  // Video-derived requests must not replay retained Claude signed thinking.
                  ...(videoSensitive ? { _videoTranscriptSensitive: true } : {}),
                }
              : credentials;
          // #9780 — carry the Responses namespace identity map across the pivot.
          // Target translators return a brand-new object (buildKiroPayload et
          // al.), dropping the non-enumerable property step 1 attached; the
          // #7936 seam then gets null and namespace sub-tool calls come back
          // flattened, which Codex rejects with `unsupported call: <name>`.
          const identityMap = (result as Record<string, unknown>)._namespaceToolIdentityMap;
          const translated = fromOpenAI(model, result, stream, translationCredentials);
          if (
            identityMap instanceof Map &&
            translated &&
            typeof translated === "object" &&
            !((translated as Record<string, unknown>)._namespaceToolIdentityMap instanceof Map)
          ) {
            Object.defineProperty(translated, "_namespaceToolIdentityMap", {
              value: identityMap,
              enumerable: false,
              configurable: true,
              writable: true,
            });
          }
          result = translated;
        }
      }
    }
  }

  // Rule application uses multiple carriers for existing translators. Remove
  // effort-only foreign fields once conversion to Chat is complete.
  if (targetFormat === FORMATS.OPENAI && appliedRuleEffort) {
    result = stripRuleEffortFieldsForChat(result);
  }

  // #2069 - only pass explicit breakpoints to providers that honor them.
  const preserveOpenAICacheControl =
    targetFormat === FORMATS.OPENAI &&
    options?.preserveCacheControl === true &&
    providerHonorsOpenAIFormatCacheControl(provider, connectionCacheOverride, model);

  // Always normalize to clean OpenAI format when target is OpenAI
  // This handles hybrid requests (e.g., OpenAI messages + Claude tools)
  if (targetFormat === FORMATS.OPENAI) {
    result = filterToOpenAIFormat(result, {
      normalizeFileUrls: normalizedProvider === "cheaperinference" || normalizedProvider === "cinf",
      preserveCacheControl: preserveOpenAICacheControl,
      preservePromptCacheBreakpoint: providerAcceptsPromptCacheBreakpoint(provider),
      // #4849 regression guard: keep client reasoning_content for replay providers.
      preserveReasoningContent: isReasoner || keepClientReasoning,
      keepReasoningOnlyTurns: isReasoner && acceptsReasoningOnlyTurns(normalizedProvider),
      // Per-provider/model preserveVideoUrl flag from compat overrides.
      // Falls back to true for moonshot/kimi when unset (legacy behavior).
      // gemini-web uploads video parts itself (open-sse/executors/gemini-web/attachments.ts).
      preserveVideoUrl:
        getModelPreserveVideoUrl(normalizedProvider, normalizedModel, sourceFormat) ??
        (normalizedProvider === "moonshot" ||
          normalizedProvider === "kimi" ||
          normalizedProvider === "cheaperinference" ||
          normalizedProvider === "cinf" ||
          normalizedProvider === "gemini-web"),
      // Same decision normalizeRoles made above — never undo it here.
      preserveDeveloperRole: resolvePreserveDeveloperRole(preserveDeveloperRole, provider),
    });
    // OpenRouter relays explicit breakpoints to Anthropic, which allows 4 at most. The Claude
    // path enforces this in prepareClaudeRequest; this OpenAI-format path had no cap.
    if (preserveOpenAICacheControl && normalizedProvider === "openrouter") {
      enforceCacheControlBlockLimit(result);
    }
    result = addExplicitCacheMarkers(result, body, provider, model, connectionCacheOverride);
  }

  // Final step: prepare request for Claude format endpoints
  // Preserve cache_control when:
  // 1. Claude passthrough mode (Claude → Claude), OR
  // 2. Explicitly requested via options (for caching-aware clients like Claude Code)
  // When preserve-mode has nothing to preserve (the client sent no cache_control
  // anywhere), fall back to the standard heuristic so the request never ships
  // with zero prompt-cache breakpoints. Translator-path only — the CC relay
  // path keeps its "never supplement" contract.
  if (targetFormat === FORMATS.CLAUDE) {
    const isClaudePassthrough = sourceFormat === FORMATS.CLAUDE;
    const preserveCache = isClaudePassthrough || options?.preserveCacheControl === true;
    const preserveThinkingSignatures = shouldPreserveClaudeThinkingSignatures(
      provider,
      (credentials as { providerSpecificData?: unknown } | null)?.providerSpecificData ?? null
    );
    result = prepareClaudeRequest(result, provider, preserveCache, model, {
      fallbackToHeuristicWhenNoMarkers: true,
      reasoningCacheScope: options?.reasoningCacheScope,
      honorClientTtl: clientAsksDefaultCacheTtl(body),
      preserveThinkingSignatures,
    });
  }

  // Normalize openai-responses input shape for providers that require list input.
  if (targetFormat === FORMATS.OPENAI_RESPONSES) {
    result = normalizeOpenAIResponsesRequest(result, model);
    raiseResponsesOutputFloor(result, provider);
    // #12128: Sanitize reasoning input items for Responses targets (strip plaintext content for opaque backends)
    applyReasoningInputPolicy(result as Record<string, unknown>, "responses", {
      provider,
      targetFormat,
      preserveEncryptedReasoning:
        (credentials as { providerSpecificData?: { preserveEncryptedReasoning?: boolean } } | null)
          ?.providerSpecificData?.preserveEncryptedReasoning === true,
      onIncompatibleReasoning: "drop",
    });
  }

  // Second role normalization: only for OPENAI_RESPONSES. Here messages are built from input
  // after the translation step, so the first normalizeRoles (above) did not see them. For
  // sourceFormat openai with messages already on the body, the first block handles developer
  // → system (non-openai target or preserveDeveloperRole=false); no second pass needed.
  if (
    sourceFormat === FORMATS.OPENAI_RESPONSES &&
    result.messages &&
    Array.isArray(result.messages)
  ) {
    result.messages = normalizeRoles(
      result.messages,
      provider || "",
      model || "",
      targetFormat,
      preserveDeveloperRole
    );
  }

  if (result.tools !== undefined) {
    // Plain-string omission must run before coerceToolSchemas() strips `default`,
    // so defaulted optional strings stay unsentinelled. Enum injection stays after
    // coercion to preserve the #7023 pipeline.
    if (targetFormat === FORMATS.OPENAI_RESPONSES) {
      result.tools = injectOptionalStringOmissionForTools(result.tools);
    }
    result.tools = coerceToolSchemas(result.tools);
    result.tools = sanitizeToolDescriptions(result.tools);
    if (targetFormat === FORMATS.OPENAI_RESPONSES) {
      result.tools = injectOptionalEnumOmissionForTools(result.tools);
    }
  }

  if (
    targetFormat === FORMATS.OPENAI &&
    !requiresExplicitReasoningReplay &&
    result.messages &&
    Array.isArray(result.messages)
  ) {
    result.messages = injectEmptyReasoningContentForToolCalls(result.messages, provider, model);
  }

  // Ensure unique tool_call ids on final payload (translators may have introduced duplicates)
  ensureToolCallIds(result, { use9CharId });
  repairDisplacedToolResults(result);
  fixMissingToolResponses(result);
  stripOrphanedToolResults(result);

  if (result.tools) {
    result.tools = coerceToolSchemas(result.tools);
    result.tools = sanitizeToolDescriptions(result.tools);
  }

  // Reasoning Replay Cache (#1628): Re-inject cached reasoning_content for
  // thinking-mode models (DeepSeek V4, Kimi K2, Qwen-Thinking, etc.) when
  // clients omit it from the conversation history. Without this, DeepSeek V4
  // returns 400: "The reasoning_content in the thinking mode must be passed
  // back to the API."
  // isReasoner / normalizedProvider / normalizedModel / resolvedCapabilities were
  // resolved up-front (before the OpenAI-format filter) so the #4849 reasoning strip
  // could honor reasoning-replay providers.
  if (isReasoner && result.messages && Array.isArray(result.messages)) {
    const canReplayReasoningOnly = isReasoningOnlyReplayTarget(normalizedProvider, normalizedModel);

    for (const [messageIndex, msg] of result.messages.entries()) {
      if (msg.role !== "assistant") continue;
      // Moonshot `partial` messages are output prefixes, not completed prior
      // assistant turns. Never attach replayed or placeholder reasoning to them.
      if (msg.partial === true) {
        if (msg.reasoning_content === "") delete msg.reasoning_content;
        continue;
      }

      // Detect tool calls in either format
      const hasToolCalls = Array.isArray(msg.tool_calls) && msg.tool_calls.length > 0;
      // Claude format: tool_use lives in content[] blocks, not msg.tool_calls
      const hasToolUseBlocks =
        !hasToolCalls &&
        Array.isArray(msg.content) &&
        msg.content.some((b) => b?.type === "tool_use");

      // For DeepSeek replay targets, a plain (non-tool-call) assistant turn must
      // ALSO carry reasoning_content in thinking mode, or DeepSeek V4+ returns 400:
      // "The reasoning_content in the thinking mode must be passed back to the API."
      // Enter the replay path when the field is MISSING or empty (#1682) — not only
      // when it is already present (the previous gate only matched messages that
      // already had the field, so stripped-history turns from clients like Cursor
      // were skipped and forwarded without reasoning_content).
      const shouldReplayReasoningOnly =
        !hasToolCalls &&
        !hasToolUseBlocks &&
        canReplayReasoningOnly &&
        !hasNonEmptyReasoningContent(msg);

      if (!hasToolCalls && !hasToolUseBlocks && !shouldReplayReasoningOnly) {
        // Strip empty or placeholder reasoning_content on non-tool-call messages
        // we are NOT replaying. The placeholder is request scaffolding, never
        // real reasoning — forwarding it makes the model continue its chain of
        // thought FROM that text (echo → empty stop, #9573).
        if (msg.reasoning_content === "" || isInternalReasoningPlaceholder(msg.reasoning_content)) {
          delete msg.reasoning_content;
        }
        continue;
      }

      if (hasToolUseBlocks) {
        // ── Claude-format message ──
        // Has tool_use blocks but no thinking block yet.
        // Reasoning models (Kimi K2, etc.) require a thinking block before tool_use
        // on multi-turn or they regenerate the same tool call infinitely.
        const thinkingBlock = msg.content.find(
          (b) => b?.type === "thinking" || b?.type === "redacted_thinking"
        );
        const hasNonEmptyClientThinking =
          thinkingBlock?.type === "thinking" &&
          typeof thinkingBlock.thinking === "string" &&
          thinkingBlock.thinking.trim().length > 0;
        if (thinkingBlock && (!isKimiCoding || hasNonEmptyClientThinking)) continue;

        const toolUseBlocks = msg.content.filter((b) => b?.type === "tool_use");
        const firstToolUseId = toolUseBlocks[0]?.id;
        const firstToolUseIdx = msg.content.findIndex((b) => b?.type === "tool_use");

        // Client reasoning wins above. Otherwise try authentic replay before
        // retaining Kimi Code's empty protocol marker as the final fallback.
        if (firstToolUseId && !options?.videoTranscriptSensitive) {
          const toolCacheKey = buildToolCallCacheKey(
            options?.reasoningCacheScope,
            firstToolUseId,
            normalizedProvider,
            normalizedModel
          );
          const legacyToolCacheKey = buildToolCallCacheKey(
            options?.reasoningCacheScope,
            firstToolUseId
          );
          const cached =
            lookupReasoning(toolCacheKey, normalizedProvider, normalizedModel) ??
            (legacyToolCacheKey !== toolCacheKey
              ? lookupReasoning(legacyToolCacheKey, normalizedProvider, normalizedModel)
              : null);
          if (cached) {
            if (thinkingBlock) {
              thinkingBlock.type = "thinking";
              thinkingBlock.thinking = cached;
              delete thinkingBlock.data;
              delete thinkingBlock.signature;
            } else {
              msg.content.splice(firstToolUseIdx, 0, {
                type: "thinking",
                thinking: cached,
              });
            }
            recordReplay();
            continue;
          }
        }
        if (isKimiCoding) {
          if (thinkingBlock) {
            thinkingBlock.type = "thinking";
            thinkingBlock.thinking = "";
            delete thinkingBlock.data;
            delete thinkingBlock.signature;
          } else {
            msg.content.splice(firstToolUseIdx, 0, { type: "thinking", thinking: "" });
          }
          continue;
        }
        if (requiresExplicitReasoningReplay) continue;
        // Preservation-only models (Qwen4 preserve_thinking) accept real
        // reasoning but do not require a synthetic thinking block on a miss.
        if (
          isPreserveOnlyReasoningReplayModel(normalizedModel) &&
          !requiresReasoningContentPresence(normalizedProvider, normalizedModel)
        ) {
          continue;
        }
        msg.content.splice(firstToolUseIdx, 0, {
          type: "thinking",
          thinking: NON_ANTHROPIC_THINKING_PLACEHOLDER,
        });
        continue;
      }

      // ── OpenAI-format message ──
      replayOpenAIReasoningMessage(result.messages, messageIndex, {
        canReplayReasoningOnly,
        requiresExplicitReasoningReplay,
        provider: normalizedProvider,
        model: normalizedModel,
        reasoningCacheScope: options?.reasoningCacheScope,
        videoTranscriptSensitive: options?.videoTranscriptSensitive,
      });
    }
  } else if (
    !isReasoner &&
    targetFormat === FORMATS.OPENAI &&
    result.messages &&
    Array.isArray(result.messages)
  ) {
    // Bedrock reads system markers and hoisted tool markers from the message.
    const keepMessageCacheControl = preserveOpenAICacheControl && normalizedProvider === "bedrock";
    for (const msg of result.messages) {
      for (const field of OPENAI_INCOMPATIBLE_ECHO_FIELDS) {
        if (field === "cache_control" && keepMessageCacheControl) continue;
        if (msg[field] !== undefined) {
          if (!(keepClientReasoning && field === "reasoning_content")) delete msg[field];
        }
      }
    }
  }

  // #<store-marker-leak>: a Responses-source request stashes the client's
  // `store` intent under this internal marker (see the Responses -> OpenAI
  // step above) so a later OpenAI -> Responses re-conversion can restore it
  // as `store`. When the destination stays in Chat Completions shape (no
  // such re-conversion happens), nothing else consumes the marker, and it
  // was leaking verbatim into the real upstream request body — e.g. OpenAI
  // itself rejects it with "Unknown parameter: '_omnirouteResponsesStore'".
  // Always drop it here: any handler that still needs the client's original
  // `store` value would have already read the marker before this point.
  if (RESPONSES_STORE_MARKER in result) {
    delete result[RESPONSES_STORE_MARKER];
  }

  // #18124: only the Codex executor understands the reasoning-summary opt-out
  // marker; any other provider would forward it verbatim to its upstream.
  if (REASONING_SUMMARY_OPT_OUT_MARKER in result && provider !== "codex") {
    delete result[REASONING_SUMMARY_OPT_OUT_MARKER];
  }

  // #7293 follow-up: the pre-translation hoist above normalizes the *source*
  // message array, which a target translator can then undo. `claudeToOpenAI`
  // pushes `body.system` as a fresh leading system message before appending the
  // converted messages, so an already-hoisted system lands at index 1 again;
  // a Responses-source request has no `messages` at all until translation, so
  // the earlier call is a no-op for it. Re-run on the final outbound array —
  // it is the only shape the upstream actually sees. Idempotent: same array
  // reference for non-strict providers and already-compliant requests, so
  // prompt-cache prefixes stay stable.
  if (targetFormat === FORMATS.OPENAI && result.messages && Array.isArray(result.messages)) {
    result.messages = hoistLeadingSystemMessage(result.messages, provider);
    // Poe rejects image-only user turns (400 "invalid request error"); give them a
    // text part. Poe-only — every other provider keeps the exact same payload.
    result.messages = ensurePoeUserTurnHasText(result.messages, provider);
  }

  assertCIMediaPreserved(originalCIMedia, result);
  return result;
}

// Shared per-stream web-search evidence record (created on first use).
function getResponsesWebSearchEvidence(state) {
  const existing = state._responsesWebSearchEvidence;
  const evidence =
    existing && typeof existing === "object" && Array.isArray(existing.calls)
      ? existing
      : { calls: [], citations: [] };
  state._responsesWebSearchEvidence = evidence;
  return evidence;
}

// Merge a call into the recorded ones: a later record for the same id fills in the
// query / sources instead of duplicating the call.
function mergeResponsesWebSearchCall(evidence, call) {
  const previous = evidence.calls.find((entry) => entry.id === call.id);
  if (!previous) {
    evidence.calls.push(call);
    return;
  }
  if (call.query) previous.query = call.query;
  if (call.items.length > 0) previous.items = call.items;
}

// Accumulate the per-chunk web-search evidence (see extractResponsesWebSearchEvidence)
// on the shared stream state. `output_item.added` announces a call without its action
// and `output_item.done` carries the resolved action, so a later record for the same id
// merges instead of duplicating the call.
function accumulateResponsesWebSearchEvidence(state, chunk) {
  if (!state || typeof state !== "object") return;
  const { call, citations, revokeCallId, revokeCallIds } = extractResponsesWebSearchEvidence(chunk);
  const revokedCallIds = revokeCallIds ?? (revokeCallId ? [revokeCallId] : []);
  if (!call && citations.length === 0 && revokedCallIds.length === 0) return;
  const evidence = getResponsesWebSearchEvidence(state);
  // Drop placeholders resolved as unfinished calls or non-search actions before emitting.
  if (revokedCallIds.length > 0) {
    evidence.calls = evidence.calls.filter((entry) => !revokedCallIds.includes(entry.id));
  }
  if (call) mergeResponsesWebSearchCall(evidence, call);
  for (const citation of citations) evidence.citations.push(citation);
}

// Translate response chunk: target -> openai -> source
export function translateResponse(targetFormat, sourceFormat, chunk, state) {
  // If same format, return as-is — but never propagate the null/flush signal as a
  // literal `[null]`, which leaks an empty `data: null` SSE event between chunks and
  // crashes strict clients (#1052).
  if (sourceFormat === targetFormat) {
    return chunk == null ? [] : [chunk];
  }

  let results = [chunk];
  let openaiResults = null; // Store OpenAI intermediate results

  // Claude Code WebSearch bridge, record half. A native Responses upstream (Codex)
  // reports a server-side search as `web_search_call` items + `url_citation`
  // annotations; accumulate them on the shared state so the OpenAI→Claude step below
  // can emit the Anthropic server_tool_use + web_search_tool_result pair via the shared
  // emitter. Recording is silent, so a Chat Completions client's stream is unchanged
  // (only a CLAUDE client's output differs) and it is a no-op for every other target.
  // Kept here (the hub entry point) rather than inside the Responses→OpenAI translator,
  // whose size is frozen by the file-size ratchet; the extractor itself is pure and
  // lives in that translator's leaf helpers.
  if (targetFormat === FORMATS.OPENAI_RESPONSES) {
    accumulateResponsesWebSearchEvidence(state, chunk);
  }

  // Check for direct translation path first (e.g., Gemini → Claude)
  const directTranslator = getResponseTranslator(targetFormat, sourceFormat);
  if (directTranslator && targetFormat !== FORMATS.OPENAI && sourceFormat !== FORMATS.OPENAI) {
    const converted = directTranslator(chunk, state);
    if (converted) {
      results = Array.isArray(converted) ? converted : [converted];
    } else {
      results = [];
    }
    return results;
  }

  // Chat is the hub format: a cut Claude stream has no second step to end the turn for this client.
  if (chunk === null && targetFormat === FORMATS.CLAUDE && sourceFormat === FORMATS.OPENAI) {
    return endClaudeTurnForChat(state);
  }

  // Fallback: hub-and-spoke via OpenAI
  // Step 1: target -> openai (if target is not openai)
  if (targetFormat !== FORMATS.OPENAI) {
    const toOpenAI = getResponseTranslator(targetFormat, FORMATS.OPENAI);
    if (toOpenAI) {
      results = [];
      const converted = toOpenAI(chunk, state);
      if (converted) {
        results = Array.isArray(converted) ? converted : [converted];
        openaiResults = results; // Store OpenAI intermediate
      }
    }
  }

  // Step 2: openai -> source (if source is not openai)
  if (sourceFormat !== FORMATS.OPENAI) {
    const fromOpenAI = getResponseTranslator(FORMATS.OPENAI, sourceFormat);
    if (fromOpenAI) {
      const finalResults = [];
      for (const r of results) {
        const converted = fromOpenAI(r, state);
        if (converted) {
          finalResults.push(...(Array.isArray(converted) ? converted : [converted]));
        }
      }
      // Flush: pass null to source-format translator even when Step 1 produced no output.
      // This is critical for formats like openai-responses that emit terminal events
      // (e.g., response.completed with total_tokens) in their flush handler.
      if (chunk === null && results.length === 0) {
        const converted = fromOpenAI(null, state);
        if (converted) {
          finalResults.push(...(Array.isArray(converted) ? converted : [converted]));
        }
      }
      results = finalResults;
    }
  }

  // Attach OpenAI intermediate results for logging
  if (openaiResults && sourceFormat !== FORMATS.OPENAI && targetFormat !== FORMATS.OPENAI) {
    (results as { _openaiIntermediate?: unknown })._openaiIntermediate = openaiResults;
  }

  return results;
}

// Check if translation needed
export function needsTranslation(sourceFormat, targetFormat) {
  return sourceFormat !== targetFormat;
}

// Initialize state for streaming response based on format
export function initState(sourceFormat) {
  // Base state for all formats
  const base = {
    messageId: null,
    model: null,
    textBlockStarted: false,
    thinkingBlockStarted: false,
    inThinkingBlock: false,
    currentBlockIndex: null,
    toolCalls: new Map(),
    finishReason: null,
    finishReasonSent: false,
    usage: null,
    contentBlockIndex: -1,
    // Client thinking intent threaded from the request side. The response
    // translator only relays upstream reasoning (thinking blocks) when the
    // client explicitly opted in — otherwise DeepSeek/GLM reasoning_content
    // would leak into the UI as a thinking block it never asked for.
    requestedThinking: false,
  };

  // Add openai-responses specific fields
  if (sourceFormat === FORMATS.OPENAI_RESPONSES) {
    return {
      ...base,
      seq: 0,
      responseId: `resp_${Date.now()}`,
      created: Math.floor(Date.now() / 1000),
      started: false,
      msgTextBuf: {},
      msgItemAdded: {},
      msgContentAdded: {},
      msgItemDone: {},
      reasoningId: "",
      reasoningIndex: -1,
      reasoningBuf: "",
      reasoningPartAdded: false,
      reasoningDone: false,
      inThinking: false,
      parseTextualReasoningTags: false,
      funcArgsBuf: {},
      funcArgsEscapeState: {},
      funcNames: {},
      funcCallIds: {},
      funcArgsDone: {},
      funcItemAdded: {},
      funcItemDone: {},
      completedOutputItems: [],
      completedSent: false,
    };
  }

  return base;
}

// Initialize all translators (no-op, kept for backward compatibility)
export function initTranslators() {
  bootstrapTranslatorRegistry();
}
