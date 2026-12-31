/**
 * Combo response-quality validation extracted from combo.ts.
 *
 * `validateResponseQuality` (bounded SSE peek + non-streaming content check) and
 * `toRetryAfterDisplayValue` moved out of the combo.ts god-file (Quality Gate v2
 * / Fase 9). Logic unchanged; re-exported from combo.ts for compatibility.
 */

import {
  createSSEDataLineNormalizer,
  hasOpenAIFinishReason,
  isKnownNonClaudeStreamPayload,
  isOpenAIChoicesPayload,
} from "../../utils/streamHelpers.ts";
import { sanitizeErrorMessage } from "../../utils/errorSanitization.ts";
import { normalizeStreamFailurePayload } from "../../utils/streamErrorFormat.ts";
import { isContentPolicyRefusal } from "../../utils/contentPolicyError.ts";
import { normalizeOpenAICompatibleFinishReason } from "../../utils/finishReason.ts";
import { evaluateResponseValidation, type ResponseValidationConfig } from "./responseValidation.ts";
import { getReasoningTokens } from "../../../src/lib/usage/tokenAccounting.ts";
import { REASONING_BUFFER_MIN_TRIGGER } from "../reasoningTokenBuffer.ts";
import { isDeliberateEmptyResponsesTerminal } from "../../translator/helpers/responsesTerminalStatus.ts";
import { emptyTurnFailure } from "./emptyTurnFailover.ts";
import type { ComboRetryAfter } from "./types.ts";
import {
  asObject,
  checkNonStreamingModelUnavailable,
  contentBlockStartIsRealSignal,
  createDeprecationPeekState,
  type DeprecationPeekState,
  evaluateDeprecationTextChunk,
  extractFirstChoiceText,
  extractStreamingAssistantTextAndSignal,
  isEmptyResponsesAnnouncement,
  isRecord,
  type StreamingUpstreamFailure,
} from "./deprecationPeek.ts";
export type { StreamingUpstreamFailure } from "./deprecationPeek.ts";
import {
  classifyPreContentReadFailure,
  safeStreamReadMessage,
  hasTransportReplayBoundary,
  hasObservedTransportReplayVeto,
  isStreamingUpstreamError,
} from "./preContentTransportFailure.ts";

/**
 * #12659: below this actual `completion_tokens` count, a reasoning-truncated
 * response is a deliberate tiny-budget capability probe (#10281, e.g. Claude
 * Code's `/model` check sending `max_tokens: 1`) rather than a genuine
 * exhaustion of a real reasoning budget -- `completion_tokens` cannot exceed
 * the caller's `max_tokens`, so a tiny count here proves a tiny budget was
 * requested without needing to thread the request body through the combo
 * dispatch call sites. Reuses #10281's own threshold constant instead of
 * duplicating the magic number; every existing #3587 exhaustion regression
 * case (512/1024/4096 completion_tokens) sits well above it.
 */
function isTinyBudgetTruncation(completionTokens: number): boolean {
  return completionTokens > 0 && completionTokens < REASONING_BUFFER_MIN_TRIGGER;
}

function hasMeaningfulErrorField(json: Record<string, unknown>): boolean {
  const rawError = json.error;
  return (
    (typeof rawError === "string" && rawError.length > 0) ||
    (!!rawError && typeof rawError === "object" && Object.keys(rawError).length > 0)
  );
}

function hasVisibleContentPart(part: unknown): boolean {
  if (!isRecord(part)) return false;
  if (typeof part.text === "string" && part.text.trim().length > 0) return true;
  return part.type === "image_url" || part.type === "input_audio" || part.type === "file";
}

function hasVisibleContent(content: unknown): boolean {
  if (Array.isArray(content)) return content.some(hasVisibleContentPart);
  if (content === null || content === undefined || content === "") return false;
  return typeof content !== "string" || content.trim().length > 0;
}

function isReasoningOnlyMessage(message: Record<string, unknown>): boolean {
  if (hasVisibleContent(message.content)) return false;
  const reasoningContent = message.reasoning_content ?? message.reasoning;
  if (typeof reasoningContent !== "string" || reasoningContent.trim().length === 0) return false;
  const toolCalls = message.tool_calls;
  return !((Array.isArray(toolCalls) && toolCalls.length > 0) || isRecord(message.function_call));
}

function extractReasoningOnlyChoice(json: Record<string, unknown>): Record<string, unknown> | null {
  if (hasMeaningfulErrorField(json)) return null;
  const choices = json.choices;
  if (!Array.isArray(choices) || !isRecord(choices[0])) return null;
  const message = choices[0].message || choices[0].delta;
  return isRecord(message) && isReasoningOnlyMessage(message) ? choices[0] : null;
}

/**
 * Issue #3587 / #12659: Detect reasoning-budget exhaustion on an OpenAI-shape
 * JSON completion. Returns `"tiny_probe"` for tiny capability probes, a reason
 * string for real truncation, or `null` otherwise.
 */
function detectReasoningTruncation(json: Record<string, unknown>): "tiny_probe" | string | null {
  const firstChoice = extractReasoningOnlyChoice(json);
  if (!firstChoice) return null;
  const finishReason =
    typeof firstChoice.finish_reason === "string" ? firstChoice.finish_reason : "";
  const usage = isRecord(json.usage) ? json.usage : undefined;
  const completionTokens = usage ? Number(usage.completion_tokens) || 0 : 0;
  if (finishReason === "length" || finishReason === "max_tokens") {
    return isTinyBudgetTruncation(completionTokens)
      ? "tiny_probe"
      : `reasoning truncated at token limit (finish_reason: ${finishReason}) — no content output`;
  }
  if (!usage || finishReason === "stop" || completionTokens <= 0) return null;
  const reasoningTokens = getReasoningTokens(usage);
  if (reasoningTokens < completionTokens * 0.9) return null;
  return isTinyBudgetTruncation(completionTokens)
    ? "tiny_probe"
    : `reasoning consumed ${reasoningTokens}/${completionTokens} tokens — no content output`;
}

/**
 * Detects tool_calls entries within one assistant message that repeat the
 * exact same function name + arguments verbatim -- always a bug (no
 * legitimate use calls one tool twice with identical arguments in the same
 * turn), and a real observed failure mode of at least one free-tier
 * streaming model (minimax-m3:free via OpenRouter/GMICloud, 2026-09-02:
 * duplicated a heartbeat_respond call byte-for-byte, confirmed at the raw
 * SSE wire level -- an upstream bug, not an OmniRoute reconstruction
 * artifact). Used two ways: to fail a non-streaming response over to a
 * sibling combo target (see validateResponseQuality below), and, post-
 * stream, to flag an already-relayed streaming response as an on-spec
 * violation despite its clean HTTP 200 (see attemptLogging.ts's
 * persistAttemptLogs) -- a streaming response can't be retried once real
 * content has started reaching the client (the quality-gate peek below only
 * ever validates the START of a stream, by design, to avoid buffering the
 * whole response and defeating streaming's latency purpose), so flagging it
 * after the fact is what's actually achievable for that path.
 */
export function findToolCallSpecViolation(responseBody: unknown): string | null {
  const json = isRecord(responseBody) ? responseBody : null;
  const choices = json?.choices;
  const firstChoice = Array.isArray(choices) ? choices[0] : null;
  const message = isRecord(firstChoice) ? firstChoice.message : null;
  const toolCalls = isRecord(message) ? message.tool_calls : null;
  if (!Array.isArray(toolCalls) || toolCalls.length < 2) return null;

  const seen = new Set<string>();
  for (const call of toolCalls) {
    const fn = isRecord(call) ? call.function : null;
    if (!isRecord(fn) || typeof fn.name !== "string" || typeof fn.arguments !== "string") {
      continue;
    }
    const signature = `${fn.name}\u0000${fn.arguments}`;
    if (seen.has(signature)) return `duplicate tool_calls entry for "${fn.name}"`;
    seen.add(signature);
  }
  return null;
}

export function toRetryAfterDisplayValue(value: ComboRetryAfter): string | Date {
  if (typeof value !== "number") return value;
  if (value > 0 && value < 1_000_000_000) {
    return new Date(Date.now() + value * 1000);
  }
  return new Date(value);
}

// Issue #6427: some providers mask credit/quota exhaustion behind an HTTP 200 —
// either an OpenAI-shape top-level `error` object, or a known exhaustion phrase
// living in the error envelope itself (never in assistant prose — see
// `extractEnvelopeErrorText`). Single-quantifier-per-token-class alternation,
// no nested/overlapping quantifiers — cannot backtrack catastrophically.
const EXHAUSTION_MARKER_PATTERN =
  /\b(insufficient\s+credit|insufficient\s+balance|quota\s+exceeded|out\s+of\s+credits?|credit\s+exhausted)\b/i;

// Issue #19278: some providers (observed: Pollinations) go further — the billing
// error IS the assistant content of an otherwise clean 200 completion ("The
// account behind this API key doesn't have enough credits"). The envelope check
// above cannot see it. This pattern requires an explicit account-exhaustion
// statement, never action-only billing guidance: "please top up" and "purchase
// credits" also appear in legitimate help text. It is additionally gated on
// absent/zero completion_tokens and on the short notice window below, so real
// generated prose cannot trip it.
const MASKED_BILLING_LACKS_CREDITS_PATTERN =
  /(?:\bnot|n['’]t)\s+(?:have\s+)?enough\s+credits?\b|\bcredit\s+balance\s+(?:is\s+)?(?:too\s+low|exhausted|empty)\b|\bout\s+of\s+funds\b/i;

// Issues #19278/#20528: a masked billing notice is a short canned message (the
// observed Pollinations text is ~230 chars). Genuine prose grows past this
// bound and releases the deferred content verdict — the same anti-false-positive
// contract as FAKE_SUCCESS_MAX_CONTENT_LENGTH (#13461), with headroom for
// longer provider wordings.
const MASKED_BILLING_NOTICE_MAX = 512;
const MASKED_BILLING_CONTENT_REASON = "upstream exhaustion marker in assistant content";

// Conditional or hypothetical framing ("if you don't have enough credits…") is the
// assistant giving advice, not the upstream declaring the account empty: an upstream
// that has already decided the account is exhausted does not hedge. Usage-less
// conditional advice is still rejected per-request (non-streaming), but it must never
// carry the account-level quota metadata that parks the connection for later draws.
const CONDITIONAL_INTRODUCER_RE =
  /\b(?:if|when|whenever|unless|in\s+case|assuming|suppose|should)\b/i;

/**
 * True only when the lacks-credits match stands as a direct declarative statement —
 * not inside a conditional clause introduced since the last sentence boundary.
 */
function isDirectExhaustionStatement(text: string): boolean {
  const match = MASKED_BILLING_LACKS_CREDITS_PATTERN.exec(text);
  if (!match) return false;
  const clause =
    text
      .slice(0, match.index)
      .split(/[.!?;]+/)
      .pop() ?? "";
  return !CONDITIONAL_INTRODUCER_RE.test(clause);
}

// The deferral itself must stay narrow: ordinary short answers are committed
// immediately even when an upstream error follows them in the same parse pass.
// Hold only text that already looks like the observed billing notice prelude or
// one of the exhaustion markers whose wording may still be arriving in pieces.
const MASKED_STREAM_NOTICE_HINT_PATTERN =
  /\b(account\s+behind\s+this\s+api(?:\s+key)?|enough\s+credits?|not\s+enough\s+credits?|please\s+top\s+up|top\s+up\s+to\s+continue|purchase\s+(more\s+)?credits?|add\s+credits?\s+to\s+continue|credit\s+balance|recharge\s+(your|the)\s+account|out\s+of\s+funds)\b/i;

interface MaskedBillingPeekState {
  text: string;
  hasPositiveCompletionUsage: boolean;
  holdInCurrentPass: boolean;
  /** `data: [DONE]` or a usage-only chunk arrived in this network read. */
  sawStreamEndInCurrentPass: boolean;
}

function createMaskedBillingPeekState(): MaskedBillingPeekState {
  return {
    text: "",
    hasPositiveCompletionUsage: false,
    holdInCurrentPass: false,
    sawStreamEndInCurrentPass: false,
  };
}

function capturePositiveCompletionUsage(
  parsed: Record<string, unknown>,
  state: MaskedBillingPeekState
): void {
  const usage = isRecord(parsed.usage) ? parsed.usage : null;
  if (typeof usage?.completion_tokens === "number" && usage.completion_tokens > 0) {
    state.hasPositiveCompletionUsage = true;
  }
}

/** Usage with no choice entries: no `choices` key, or the canonical `choices: []` chunk. */
function isUsageOnlyChunk(parsed: Record<string, unknown>): boolean {
  return isRecord(parsed.usage) && (!Array.isArray(parsed.choices) || parsed.choices.length === 0);
}

function appendMaskedBillingText(state: MaskedBillingPeekState, text: string): void {
  if (state.text.length >= MASKED_BILLING_NOTICE_MAX) return;
  state.text += text.slice(0, MASKED_BILLING_NOTICE_MAX - state.text.length);
}

function canHoldMaskedBillingText(state: MaskedBillingPeekState): boolean {
  return (
    state.text.length > 0 &&
    state.text.length < MASKED_BILLING_NOTICE_MAX &&
    MASKED_STREAM_NOTICE_HINT_PATTERN.test(state.text) &&
    !state.hasPositiveCompletionUsage
  );
}

function buildMaskedBillingFailure(): StreamingUpstreamFailure {
  return {
    status: 402,
    type: "insufficient_quota",
    code: "credits_exhausted",
    // Fixed diagnostic only: the assistant text can identify the tenant/account.
    message: MASKED_BILLING_CONTENT_REASON,
    requestScoped: false,
    retryable: false,
  };
}

function maskedBillingFailureForPass(
  state: MaskedBillingPeekState,
  hasTerminalEvidence: boolean
): StreamingUpstreamFailure | null {
  if (!state.holdInCurrentPass || !hasTerminalEvidence) return null;
  if (state.hasPositiveCompletionUsage || !isDirectExhaustionStatement(state.text)) {
    return null;
  }
  return buildMaskedBillingFailure();
}

interface SsePeekFrameContext {
  sse: SseLifecycleFlags;
  openAi: OpenAiLifecycleFlags;
  deprecation: DeprecationPeekState;
  maskedBilling: MaskedBillingPeekState;
  preContentTransportRecovery: boolean;
  onStructuredSse: () => void;
  onTerminator: () => void;
  onTransportReplayBoundary: () => void;
  onUpstreamFailure: (failure: StreamingUpstreamFailure | null) => void;
}

function evaluateSseTextSignal(
  parsed: Record<string, unknown>,
  text: string,
  ctx: SsePeekFrameContext
): StreamingPeekOutcome {
  const res = evaluateDeprecationTextChunk(text, ctx.deprecation);
  if (res.failure) ctx.onUpstreamFailure(res.failure);
  if (res.outcome === "error") return res.outcome;
  if (!isOpenAIChoicesPayload(parsed)) return res.outcome ?? null;

  appendMaskedBillingText(ctx.maskedBilling, text);
  if (res.outcome === "content" && canHoldMaskedBillingText(ctx.maskedBilling)) {
    ctx.maskedBilling.holdInCurrentPass = true;
    return null;
  }
  return res.outcome ?? null;
}

function evaluateSseContentSignal(
  parsed: Record<string, unknown>,
  eventType: string,
  ctx: SsePeekFrameContext
): StreamingPeekOutcome {
  const signal = extractStreamingAssistantTextAndSignal(parsed, eventType);
  const claudeRealContent = applySseLifecycleEvent(eventType, parsed, ctx.sse);
  if (ctx.sse.hasLifecycleEnd) ctx.onTerminator();

  if (signal.nonTextSignal) {
    ctx.deprecation.sawContentSignal = true;
    ctx.deprecation.checkDone = true;
    return "content";
  }
  if (signal.text) {
    const outcome = evaluateSseTextSignal(parsed, signal.text, ctx);
    if (outcome) return outcome;
  } else if (
    claudeRealContent ||
    (!isEmptyResponsesAnnouncement(parsed, eventType) &&
      isKnownNonClaudeStreamPayload(parsed, eventType))
  ) {
    ctx.deprecation.sawContentSignal = true;
    ctx.deprecation.checkDone = true;
    return "content";
  }
  if (signal.hasTerminalFinish) ctx.onTerminator();
  return null;
}

function evaluateSseFrameOutcome(
  parsed: Record<string, unknown>,
  eventType: string,
  ctx: SsePeekFrameContext,
  isTerminalUsageOnly: boolean
): StreamingPeekOutcome {
  ctx.onStructuredSse();
  capturePositiveCompletionUsage(parsed, ctx.maskedBilling);
  if (isUsageOnlyChunk(parsed)) ctx.maskedBilling.sawStreamEndInCurrentPass = true;
  applyOpenAiLifecycleEvent(parsed, ctx.openAi);
  if (ctx.openAi.hasTerminalMarker) ctx.onTerminator();
  if (ctx.preContentTransportRecovery && hasTransportReplayBoundary(parsed, eventType)) {
    ctx.onTransportReplayBoundary();
  }
  if (isStreamingUpstreamError(parsed, eventType)) {
    ctx.onUpstreamFailure(classifyStreamingUpstreamFailure(parsed));
    return "error";
  }
  if (isTerminalUsageOnly) ctx.onTerminator();
  return evaluateSseContentSignal(parsed, eventType, ctx);
}

/**
 * Collect the small set of top-level "error envelope" strings a 200 response may
 * carry alongside (or instead of) a normal completion: the OpenAI-shape `error`
 * object's `message`/`code`/`type`, a bare string `error`, or sibling top-level
 * `message`/`detail` fields some providers use for the same purpose. Deliberately
 * does NOT look inside `choices[].message.content` — assistant prose that merely
 * mentions "quota" or "credits" must never be misclassified as an upstream failure.
 */
function extractEnvelopeErrorText(json: Record<string, unknown>): string | null {
  const parts: string[] = [];
  const err = json.error;
  if (err && typeof err === "object") {
    const e = err as Record<string, unknown>;
    if (typeof e.message === "string") parts.push(e.message);
    if (typeof e.code === "string") parts.push(e.code);
    if (typeof e.type === "string") parts.push(e.type);
  } else if (typeof err === "string" && err.length > 0) {
    parts.push(err);
  }
  if (typeof json.message === "string") parts.push(json.message);
  if (typeof json.detail === "string") parts.push(json.detail);
  return parts.length > 0 ? parts.join(" ") : null;
}

/** Mutable lifecycle flags threaded through {@link applySseLifecycleEvent}. */
interface SseLifecycleFlags {
  hasMessageStart: boolean;
  hasContentBlock: boolean;
  hasNonThinkingContentBlock: boolean;
  hasRealContent: boolean;
  hasLifecycleEnd: boolean;
  hasMessageStop: boolean;
  stopReason: string | null;
}

function isThinkingBlockStart(parsed: Record<string, unknown>): boolean {
  const blockType = asObject(parsed, "content_block")?.type;
  return blockType === "thinking" || blockType === "redacted_thinking";
}

function isThinkingBlockDelta(parsed: Record<string, unknown>): boolean {
  const deltaType = asObject(parsed, "delta")?.type;
  return deltaType === "thinking_delta" || deltaType === "signature_delta";
}

/**
 * A content_block_delta is real signal when it carries non-empty text/thinking,
 * or any input_json_delta fragment — even an empty-string first chunk proves a
 * tool_use block is actively streaming its arguments.
 */
function contentBlockDeltaIsRealSignal(parsed: Record<string, unknown>): boolean {
  const delta = asObject(parsed, "delta");
  if (!delta) return false;
  const deltaType = typeof delta.type === "string" ? delta.type : "";
  if (deltaType === "input_json_delta") return true;
  if (deltaType !== "text_delta" && deltaType !== "thinking_delta") return false;
  const text = delta.text ?? delta.thinking;
  return typeof text === "string" && text.length > 0;
}

/** Maximum time to wait for a content verdict after the first lifecycle progress event. */
export const STREAM_PEEK_PROGRESS_GRACE_MS = 1000;

function hasOpenAIRoleDelta(parsed: Record<string, unknown>): boolean {
  const choices = parsed.choices;
  return (
    Array.isArray(choices) &&
    choices.some((choice) => {
      const delta = isRecord(choice) ? choice.delta : null;
      const role = isRecord(delta) ? delta.role : null;
      return typeof role === "string" && role.length > 0;
    })
  );
}

/** These frames signal a turn has started, including turns with silent thinking. */
function isLifecycleProgressEvent(eventType: string, parsed: Record<string, unknown>): boolean {
  switch (eventType) {
    case "message_start":
    case "content_block_start":
    case "response.created":
    case "response.in_progress":
      return true;
    case "content_block_delta": {
      const deltaType = asObject(parsed, "delta")?.type;
      return (
        deltaType === "thinking_delta" ||
        deltaType === "signature_delta" ||
        deltaType === "input_json_delta"
      );
    }
    default:
      return isOpenAIChoicesPayload(parsed) && hasOpenAIRoleDelta(parsed);
  }
}

/** A message_delta closes the lifecycle once it carries a stop_reason. */
function messageDeltaEndsLifecycle(parsed: Record<string, unknown>): boolean {
  return asObject(parsed, "delta")?.stop_reason != null;
}

/**
 * Mutable OpenAI-shape lifecycle flags (#7285) — tracked independently of
 * {@link SseLifecycleFlags} because the truncation signal here (a stream that
 * closes without ever carrying `finish_reason` or a `[DONE]` sentinel) is
 * orthogonal to the Claude event switch and must fire even when
 * `hasOpenAICompatibleStreamValue()` never sees real content (e.g. a
 * role-only delta).
 */
interface OpenAiLifecycleFlags {
  hasChoicePayload: boolean;
  hasTerminalMarker: boolean;
}

/** Update `flags` in place from one parsed OpenAI-shape SSE `data:` payload. */
function applyOpenAiLifecycleEvent(
  parsed: Record<string, unknown>,
  flags: OpenAiLifecycleFlags
): void {
  if (!isOpenAIChoicesPayload(parsed)) return;
  flags.hasChoicePayload = true;
  if (hasOpenAIFinishReason(parsed)) flags.hasTerminalMarker = true;
}

/**
 * Apply a single parsed Claude SSE event to the peeked lifecycle `flags`
 * (mutated in place). Extracted from `parseAccumulatedSse`'s inline switch to
 * keep that function under the complexity/line ratchets — logic unchanged.
 *
 * Returns true once REAL content (not just an empty content_block_start) is
 * detected — the caller should stop peeking and treat the stream as non-empty.
 */
function applySseLifecycleEvent(
  eventType: string,
  parsed: Record<string, unknown>,
  flags: SseLifecycleFlags
): boolean {
  switch (eventType) {
    case "message_start":
      flags.hasMessageStart = true;
      return false;
    case "content_block_start":
      flags.hasContentBlock = true;
      if (!isThinkingBlockStart(parsed)) flags.hasNonThinkingContentBlock = true;
      if (!contentBlockStartIsRealSignal(parsed)) return false;
      flags.hasRealContent = true;
      return true;
    case "content_block_delta":
      flags.hasContentBlock = true;
      if (!isThinkingBlockDelta(parsed)) flags.hasNonThinkingContentBlock = true;
      if (!contentBlockDeltaIsRealSignal(parsed)) return false;
      flags.hasRealContent = true;
      return true;
    case "content_block_stop":
      flags.hasContentBlock = true;
      return false;
    case "message_stop":
      flags.hasLifecycleEnd = true;
      flags.hasMessageStop = true;
      return false;
    case "message_delta": {
      const stopReason = asObject(parsed, "delta")?.stop_reason;
      if (typeof stopReason === "string") flags.stopReason = stopReason;
      if (messageDeltaEndsLifecycle(parsed)) flags.hasLifecycleEnd = true;
      return false;
    }
    default:
      return false;
  }
}

function hasText(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

function isResponsesJson(json: Record<string, unknown>): boolean {
  if (json.object === "response") return true;
  if (json.object !== undefined || Array.isArray(json.choices) || !Array.isArray(json.output)) {
    return false;
  }
  return (
    json.output.length === 0 || json.output.some((item) => isRecord(item) && hasText(item.type))
  );
}

function responsesApiOutputHasContent(output: unknown): boolean {
  return (
    Array.isArray(output) &&
    output.some((item) => {
      if (!item || typeof item !== "object") return false;
      const record = item as Record<string, unknown>;
      if (record.type !== "message") return Boolean(record.type);
      const content = record.content;
      return (
        Array.isArray(content) &&
        content.some((part) => {
          if (!isRecord(part)) return false;
          return hasText(part.text) || (part.type === "refusal" && hasText(part.refusal));
        })
      );
    })
  );
}

function claudeJsonHasContent(
  content: unknown[],
  stopReason: unknown,
  permitsEmptyTurn: () => boolean
): boolean {
  const finish = normalizeOpenAICompatibleFinishReason(stopReason);
  if (stopReason === "refusal" || finish === "length") return true;
  if (content.length === 0 && (stopReason === "end_turn" || stopReason === "stop_sequence")) {
    return permitsEmptyTurn();
  }
  return content.some((block) => {
    if (!isRecord(block)) return false;
    if (block.type === "text") return hasText(block.text) && block.text !== "(empty response)";
    return hasText(block.type) || hasText(block.text) || hasText(block.thinking);
  });
}

function geminiPartHasContent(part: unknown): boolean {
  if (!isRecord(part)) return false;
  return (
    hasText(part.text) ||
    isRecord(part.functionCall) ||
    isRecord(part.executableCode) ||
    isRecord(part.codeExecutionResult) ||
    hasText(asObject(part, "inlineData")?.data) ||
    hasText(asObject(part, "inline_data")?.data) ||
    hasText(asObject(part, "fileData")?.fileUri)
  );
}

function geminiJsonHasContent(json: Record<string, unknown>): boolean {
  const blockReason = asObject(json, "promptFeedback")?.blockReason;
  if (normalizeOpenAICompatibleFinishReason(blockReason) === "content_filter") return true;
  if (!Array.isArray(json.candidates)) return false;
  return json.candidates.some((candidate: unknown) => {
    if (!isRecord(candidate)) return false;
    const finish = normalizeOpenAICompatibleFinishReason(candidate.finishReason);
    const parts = asObject(candidate, "content")?.parts;
    return (
      finish === "content_filter" ||
      finish === "length" ||
      (Array.isArray(parts) && parts.some(geminiPartHasContent))
    );
  });
}

function isGeminiJson(json: Record<string, unknown>): boolean {
  return Array.isArray(json.candidates) || isRecord(json.promptFeedback);
}

function isEmptyAlternativeJson(
  json: Record<string, unknown>,
  permitsEmptyTurn: () => boolean
): boolean {
  if (Array.isArray(json.content)) {
    return !claudeJsonHasContent(json.content, json.stop_reason, permitsEmptyTurn);
  }
  if (isGeminiJson(json)) return !geminiJsonHasContent(json);
  if (isRecord(json.response) && isGeminiJson(json.response)) {
    return !geminiJsonHasContent(json.response);
  }
  if ("text" in json) return !hasText(json.text);
  // Keep other structured payloads (for example embeddings) opaque to the chat quality gate.
  return Object.keys(json).length === 0;
}

export interface ResponseQualityResult {
  valid: boolean;
  reason?: string;
  clonedResponse?: Response;
  upstreamFailure?: StreamingUpstreamFailure;
  /**
   * True when the rejection is caused by the caller's request shape/budget
   * (e.g. tight `max_tokens` exhausted by reasoning) rather than upstream
   * model or connection health. Combos still fail over for this request, but
   * must not record a model lockout or replay the same provider/model.
   */
  requestScoped?: boolean;
}

function classifyStreamingUpstreamFailure(parsed: unknown): StreamingUpstreamFailure | null {
  const normalized = normalizeStreamFailurePayload(parsed);
  if (!normalized) return null;
  const type = normalized.type?.trim().toLowerCase() || "";
  const code = normalized.code?.trim().toLowerCase() || "";
  // The disconnect guard's synthetic empty-turn error uses the generic wire code.
  // Flag it separately so opt-in recovery can prefer a sibling without a lockout.
  const emptyContent =
    normalized.message === "Provider returned empty content" || code === "empty_content";
  const requestScoped =
    isContentPolicyRefusal(normalized) ||
    type === "invalid_request_error" ||
    code === "invalid_request_error" ||
    type === "context_length_exceeded" ||
    code === "context_length_exceeded" ||
    type === "context_window_exceeded" ||
    code === "context_window_exceeded";
  const message = sanitizeErrorMessage(normalized.message).slice(0, 300);
  return {
    status: normalized.status,
    ...(type ? { type } : {}),
    ...(code ? { code } : {}),
    ...(message ? { message } : {}),
    requestScoped,
    retryable: !requestScoped && normalized.status >= 500,
    ...(emptyContent ? { emptyContent: true } : {}),
  };
}

function describeStreamingFailure(failure: StreamingUpstreamFailure | null): string {
  if (!failure) return "streaming upstream error";
  const identity = failure.type || failure.code || `HTTP ${failure.status}`;
  return failure.message
    ? `streaming upstream error: ${identity}: ${failure.message}`
    : `streaming upstream error: ${identity}`;
}

type StreamingPeekOutcome = "content" | "error" | null;
type StreamingPeekRead = ReadableStreamReadResult<Uint8Array>;

function readSsePeek(
  read: Promise<StreamingPeekRead>,
  aborted: Promise<"aborted"> | null,
  progressDeadline: number | null
): Promise<StreamingPeekRead | "aborted" | "grace"> {
  const readers: Promise<StreamingPeekRead | "aborted" | "grace">[] = [read];
  if (aborted) readers.push(aborted);
  if (progressDeadline === null) return Promise.race(readers);

  let timer: ReturnType<typeof setTimeout>;
  readers.push(
    new Promise<"grace">((resolve) => {
      timer = setTimeout(() => resolve("grace"), Math.max(0, progressDeadline - Date.now()));
    })
  );
  return Promise.race(readers).finally(() => clearTimeout(timer));
}

function parseJsonRecord(data: string): Record<string, unknown> | null {
  try {
    return JSON.parse(data) as Record<string, unknown>;
  } catch {
    return null;
  }
}

/** Validate successful JSON bodies, or inspect a bounded prefix of an SSE body. */
export async function validateResponseQuality(
  response: Response,
  isStreaming: boolean,
  log: { warn?: (...args: unknown[]) => void },
  responseValidation?: ResponseValidationConfig | null,
  signal?: AbortSignal | null,
  trustedEmptyTurn: boolean | (() => boolean) = false,
  preContentTransportRecovery = false
): Promise<ResponseQualityResult> {
  const permitsEmptyTurn = () =>
    typeof trustedEmptyTurn === "function" ? trustedEmptyTurn() : trustedEmptyTurn;
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  // Issue #3685: For Claude SSE streaming responses, use a BOUNDED PEEK to
  // detect the empty-content-block pattern (content_filter stop_reason with
  // no content_block_* events) WITHOUT de-streaming non-empty responses.
  //
  // Parse SSE events incrementally. Stop buffering once a content_block_* event
  // or a known non-Claude SSE payload appears, replay the buffered prefix, then
  // pipe the original reader so the rest of the stream keeps flowing normally.
  // Only fail over when a complete Claude lifecycle ends without content_block.
  //
  // Some upstreams answer a streaming request with JSON. Validate the actual body format.
  if (isStreaming && !isJson) {
    if (!contentType.includes("text/event-stream")) {
      return { valid: true };
    }

    if (!response.body) {
      return { valid: true };
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    const cancelPeekReader = (reason?: unknown) => {
      try {
        void reader.cancel(reason).catch(() => {});
      } catch {
        /* best effort */
      }
      try {
        reader.releaseLock();
      } catch {
        /* already released */
      }
    };

    // Raw Uint8Array chunks accumulated so far — used to replay the prefix
    // in the returned clonedResponse.
    const bufferedChunks: Uint8Array[] = [];
    // #11804 / #7849: a combo peek that never sees a content verdict used to
    // retain every chunk until the upstream closed. A long stream then grew
    // the V8 heap without bound. Stop retaining once this many bytes are held
    // and forward the rest. Empty-lifecycle failover still runs for streams
    // that end under the cap.
    const PEEK_BYTE_CAP = 1_048_576;
    let bufferedBytes = 0;
    // Decoded text accumulated across chunks for incremental SSE parsing.
    // Only the tail of the most-recently-processed line window remains here
    // between iterations (incomplete lines are deferred to the next chunk).
    let decodedSoFar = "";

    // SSE lifecycle state.
    //
    // #1382: hasContentBlock only means "a content_block_* event was observed"
    // — it does NOT mean the block carried usable content. A content_block_start
    // for a text/thinking block routinely opens with empty text (real content
    // arrives via subsequent content_block_delta events); some upstreams
    // (reported: DeepSeek/GLM via claude→openai translation on tool-heavy
    // requests) open and close such a block without ever emitting a delta.
    // hasRealContent tracks whether we've actually seen usable output: a
    // tool_use/redacted_thinking block start (self-evidently real, even before
    // any delta), or a delta carrying non-empty text/thinking/tool-input.
    const sse: SseLifecycleFlags = {
      hasMessageStart: false,
      hasContentBlock: false,
      hasNonThinkingContentBlock: false,
      hasRealContent: false,
      hasLifecycleEnd: false,
      hasMessageStop: false,
      stopReason: null,
    };
    // #7285: OpenAI-shape lifecycle tracking, parallel to `sse` above.
    const openAi: OpenAiLifecycleFlags = { hasChoicePayload: false, hasTerminalMarker: false };
    // User log 1784230812441-bf3789: the previous `!sawAnyBytes` gate below let
    // ANY byte — even unparseable garbage with no SSE framing at all — pass
    // combo failover through. These two flags are tracked in parallel to
    // `sse`/`openAi` above and only tighten the GENERIC done-branch gate
    // further down; the #1382 (`sse.hasRealContent`) and #7285
    // (`openAi.hasTerminalMarker`) branches are untouched.
    //   - sawStructuredSSE — a parseable `event:` or `data:` frame was seen,
    //     even one that carries no recognised content (ping/metadata) — the
    //     #3399 pass-through contract for those streams is preserved.
    //   - sawTerminator     — a recognised terminator arrived: `data: [DONE]`,
    //     an OpenAI `finish_reason` (mirrors `openAi.hasTerminalMarker`), a
    //     Claude `message_stop`/`message_delta` with `stop_reason` (mirrors
    //     `sse.hasLifecycleEnd`), or a terminal `usage`-only chunk (new).
    let sawStructuredSSE = false;
    let upstreamFailure: StreamingUpstreamFailure | null = null;
    let sawTerminator = false;
    let transportReplayBoundary = false;
    const deprecation = createDeprecationPeekState();
    const maskedBilling = createMaskedBillingPeekState();
    const sseFrameContext: SsePeekFrameContext = {
      sse,
      openAi,
      deprecation,
      maskedBilling,
      preContentTransportRecovery,
      onStructuredSse: () => {
        sawStructuredSSE = true;
      },
      onTerminator: () => {
        sawTerminator = true;
      },
      onTransportReplayBoundary: () => {
        transportReplayBoundary = true;
      },
      onUpstreamFailure: (failure) => {
        upstreamFailure = failure ?? upstreamFailure;
      },
    };
    // Set when the streaming peek loop hits an "outcome === content" verdict
    // (a content_block_* event observed). Guards the catch-block failover
    // check below so a stream that already produced content before an error
    // is not misclassified as "aborted before content" (#12723 follow-up).
    let anyContentFound = false;
    let progressDeadline: number | null = null;
    const sseLineNormalizer = createSSEDataLineNormalizer();
    let pendingEventType = "";

    /**
     * Parse any complete SSE lines from `decodedSoFar`, updating lifecycle
     * flags in the closure. The last (potentially incomplete) line is kept in
     * `decodedSoFar` for the next iteration.
     *
     * Returns "content" once REAL content (not just an empty content_block_start)
     * is detected, or "error" when the upstream reports a failure before content.
     * Otherwise peeking continues.
     */
    // Some providers send a terminal `usage`-only chunk (no `choices`) as the
    // final SSE frame instead of a `[DONE]`/`finish_reason` marker. Excludes
    // Responses API `response.*` events, which have their own dedicated
    // handling via `isKnownNonClaudeStreamPayload`.
    function isTerminalUsageOnlyChunk(parsed: Record<string, unknown>, eventType: string): boolean {
      return Boolean(
        parsed.usage &&
        typeof parsed.usage === "object" &&
        !Array.isArray(parsed.choices) &&
        !eventType.startsWith("response.")
      );
    }

    // Consume one normalized SSE line: track `event:` framing / keepalives /
    // `[DONE]` terminators in the enclosing state, and return the JSON-parsed
    // `data:` payload when (and only when) the line carries one.
    function consumeSseLine(line: string): Record<string, unknown> | null {
      const trimmed = line.trim();

      if (trimmed.startsWith("event:")) {
        pendingEventType = trimmed.slice(6).trim();
        // An `event:` line is structured SSE framing on its own, even
        // before any `data:` payload arrives (e.g. a bare keepalive ping).
        sawStructuredSSE = true;
        return null;
      }

      if (!trimmed.startsWith("data:")) {
        if (!trimmed) pendingEventType = "";
        return null;
      }

      const data = trimmed.slice(5).trim();
      if (!data) return null;
      if (data === "[DONE]") {
        // #7285: `[DONE]` is itself a terminal marker for OpenAI-shape
        // streams, even when no earlier chunk carried `finish_reason`.
        openAi.hasTerminalMarker = true;
        sawTerminator = true;
        maskedBilling.sawStreamEndInCurrentPass = true;
        return null;
      }

      return parseJsonRecord(data);
    }

    function parseAccumulatedSse(): StreamingPeekOutcome {
      const lines = decodedSoFar.split(/\r?\n/);
      // Retain the potentially-incomplete trailing fragment.
      decodedSoFar = lines[lines.length - 1];
      maskedBilling.holdInCurrentPass = false;
      maskedBilling.sawStreamEndInCurrentPass = false;

      for (const line of sseLineNormalizer.normalize(lines.slice(0, -1))) {
        const parsed = consumeSseLine(line);
        if (!parsed) continue;

        const eventType =
          (typeof parsed.type === "string" ? parsed.type : null) || pendingEventType || "";
        pendingEventType = "";
        const outcome = evaluateSseFrameOutcome(
          parsed,
          eventType,
          sseFrameContext,
          isTerminalUsageOnlyChunk(parsed, eventType)
        );
        if (outcome) return outcome;
        if (deprecation.sawContentSignal && sawTerminator && !maskedBilling.holdInCurrentPass) {
          deprecation.checkDone = true;
          return "content";
        }
        if (isLifecycleProgressEvent(eventType, parsed)) {
          progressDeadline ??= Date.now() + STREAM_PEEK_PROGRESS_GRACE_MS;
        }
      }

      if (maskedBilling.holdInCurrentPass) {
        // Everything already buffered in this network read has been evaluated.
        // Reject only when this read also carried `data: [DONE]` or a usage-only chunk.
        // A bare finish_reason is not enough: the usage chunk that
        // `stream_options.include_usage` adds can still arrive in the next read and
        // show real output. Otherwise commit to the ordinary content verdict.
        const failure = maskedBillingFailureForPass(
          maskedBilling,
          maskedBilling.sawStreamEndInCurrentPass
        );
        if (failure) {
          upstreamFailure = failure;
          return "error";
        }
        return "content";
      }
      return null;
    }

    /**
     * Build a Response whose body first replays all bytes in `bufferedChunks`,
     * then forwards the source, starting with any read already in flight.
     * Preserves the original response's status, statusText, and headers.
     */
    function buildReplayResponse(inFlightRead?: Promise<StreamingPeekRead>): Response {
      // Snapshot the prefix so mutations after this point don't affect it.
      const prefix = bufferedChunks.slice();
      let prefixIdx = 0;
      let replayCancelled = false;
      let carriedRead = inFlightRead;
      const releasedByGrace = inFlightRead !== undefined;
      const managesReader = preContentTransportRecovery || releasedByGrace;
      const stream = new ReadableStream<Uint8Array>({
        async pull(controller) {
          // 1. Drain the buffered prefix one chunk at a time.
          if (prefixIdx < prefix.length) {
            controller.enqueue(prefix[prefixIdx++]);
            return;
          }
          // 2. Forward the remainder from the original reader.
          try {
            const read = carriedRead ?? reader.read();
            carriedRead = undefined;
            const { done, value } = await read;
            if (replayCancelled) return;
            if (done) {
              if (managesReader) cancelPeekReader();
              controller.close();
            } else {
              controller.enqueue(value);
            }
          } catch (error) {
            if (managesReader) cancelPeekReader();
            if (replayCancelled) return;
            if (releasedByGrace) controller.error(error);
            else controller.close();
          }
        },
        ...(managesReader
          ? {
              cancel(reason: unknown) {
                replayCancelled = true;
                carriedRead = undefined;
                cancelPeekReader(reason);
              },
            }
          : {}),
      });
      return new Response(stream, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      });
    }

    // Client-abort awareness for the peek: a read() on a stalled upstream (long
    // prefill) otherwise stays pending until the first byte, long after the
    // client is gone.
    let onAbort: (() => void) | null = null;
    const abortedPromise = signal
      ? new Promise<"aborted">((resolve) => {
          onAbort = () => resolve("aborted");
          if (signal.aborted) onAbort();
          else signal.addEventListener("abort", onAbort, { once: true });
        })
      : null;
    // Main bounded-peek loop.
    try {
      while (true) {
        // Give a pending deprecation notice or an observed terminal frame the
        // release's existing verdict, even if the grace would expire first.
        const deadline = deprecation.sawContentSignal || sawTerminator ? null : progressDeadline;
        const read = reader.read();
        const next = await readSsePeek(read, abortedPromise, deadline);
        if (next === "grace") {
          return { valid: true, clonedResponse: buildReplayResponse(read) };
        }
        if (next === "aborted") {
          // Same as the error path: never await cancel() on a tee branch.
          if (preContentTransportRecovery) cancelPeekReader(signal?.reason);
          else reader.cancel(signal?.reason).catch(() => {});
          return { valid: true };
        }
        const { done, value } = next;

        if (done) {
          // Stream finished — flush the TextDecoder and parse any remaining text.
          const tail = decoder.decode(undefined, { stream: false });
          if (tail) decodedSoFar += tail;
          if (decodedSoFar.trim()) decodedSoFar += "\n\n";
          const terminalOutcome = parseAccumulatedSse();

          if (terminalOutcome === "error") {
            const reason = describeStreamingFailure(upstreamFailure);
            log.warn?.(
              "COMBO",
              `Streaming response reported an upstream error before content — marking as invalid for combo failover (${reason})`
            );
            return {
              valid: false,
              reason,
              ...(upstreamFailure ? { upstreamFailure } : {}),
            };
          }

          if (deprecation.sawContentSignal) {
            return { valid: true, clonedResponse: buildReplayResponse() };
          }

          if (sse.hasMessageStart && sse.hasLifecycleEnd && !sse.hasRealContent) {
            // A first-party Claude empty turn with an ordinary stop is a valid
            // response. Require the final message_stop and NO opened blocks:
            // an empty start/stop block (#1382) or content_filter still fails over.
            // A refusal is final on any provider: the client must see it.
            if (
              sse.hasMessageStop &&
              !sse.hasNonThinkingContentBlock &&
              (sse.stopReason === "refusal" ||
                (permitsEmptyTurn() &&
                  (sse.stopReason === "end_turn" || sse.stopReason === "stop_sequence")))
            ) {
              return { valid: true, clonedResponse: buildReplayResponse() };
            }
            // Complete Claude lifecycle with zero content blocks, or with
            // content_block_start/stop pairs that never carried real text/
            // thinking/tool_use content (#1382 — tool-heavy claude→openai
            // requests against upstreams like DeepSeek/GLM can "complete" a
            // lifecycle around an empty block) → failover.
            log.warn?.(
              "COMBO",
              sse.hasContentBlock
                ? "Streaming Claude response has complete lifecycle but its content block(s) carried no usable text/tool_use — marking as invalid for combo failover"
                : "Streaming Claude response has complete lifecycle but zero content blocks (content_filter?) — marking as invalid for combo failover"
            );
            return { valid: false, reason: "streaming empty content block" };
          }

          // Stream ended with a truly EMPTY body (e.g. Gemini returning HTTP
          // 200 with zero bytes), or with bytes that never formed a single
          // recognizable SSE frame and never signalled termination — mark as
          // invalid for combo failover so the sibling model gets tried.
          // Streams that carried ANY structured SSE activity (an explicit
          // `data: [DONE]`, ping/metadata events, an incomplete Claude
          // lifecycle) or a recognised terminator keep the pass-through
          // contract (#3399/#3685): those are handled by the stream-readiness
          // timeout, not failover.
          //
          // Tightened after user log 1784230812441-bf3789: the previous
          // `!sawAnyBytes` check let ANY byte — even unparseable garbage that
          // never produced a single structured SSE frame — pass through,
          // leaving the downstream SSE parser hung on a half-finished stream.
          if (!sse.hasContentBlock && !sawTerminator && !sawStructuredSSE) {
            log.warn?.(
              "COMBO",
              "Streaming response ended with no recognized content or SSE terminator — marking as invalid for combo failover"
            );
            return { valid: false, reason: "streaming no recognized content" };
          }

          // Issue #7285: an OpenAI-shape stream (`choices[]` chunks) that
          // closes without ever carrying `finish_reason` or a `[DONE]`
          // sentinel, and without producing recognized content, is a
          // truncated response — failover to a sibling combo target rather
          // than forwarding the incomplete stream as a success. Does not
          // affect Claude-shape streams (`openAi.hasChoicePayload` stays
          // false for those) and does not regress the #3399/#3685
          // pass-through contract: a healthy stream exits the peek loop
          // early via the `foundContent` branch above and never reaches here.
          if (openAi.hasChoicePayload && !openAi.hasTerminalMarker) {
            log.warn?.(
              "COMBO",
              "Streaming OpenAI-shape response ended with no finish_reason or [DONE] — marking as invalid for combo failover"
            );
            return { valid: false, reason: "streaming openai truncated without finish_reason" };
          }

          // Issue #10404: an OpenAI-shape stream that DOES reach a terminal
          // marker (finish_reason / [DONE]) but never carried any real
          // content, reasoning, or tool_calls in any chunk — an upstream
          // that burns the whole generation budget and returns
          // completion_tokens:0 with an HTTP 200. Real content exits early
          // via `isKnownNonClaudeStreamPayload` detecting content/reasoning/
          // tool_calls (`hasOpenAICompatibleStreamValue`),
          // so a tool_calls-only stream already exits early via the
          // `outcome === "content"` branch above and never reaches here —
          // this branch only fires on genuinely empty completions.
          if (openAi.hasChoicePayload && openAi.hasTerminalMarker) {
            if (permitsEmptyTurn()) return { valid: true, clonedResponse: buildReplayResponse() };
            log.warn?.(
              "COMBO",
              "Streaming OpenAI-shape response reached finish_reason/[DONE] with no content, reasoning, or tool_calls — marking as invalid for combo failover"
            );
            return { valid: false, reason: "streaming openai terminated with empty completion" };
          }

          // Incomplete lifecycle or non-Claude stream — replay all buffered
          // bytes. The reader is exhausted so the forwarding reader will
          // immediately signal done.
          const clonedResponse = buildReplayResponse();
          return { valid: true, clonedResponse };
        }

        // Accumulate raw bytes for potential replay.
        bufferedChunks.push(value);
        bufferedBytes += value.byteLength;

        // Decode incrementally (stream:true keeps multi-byte char state).
        decodedSoFar += decoder.decode(value, { stream: true });
        const outcome = parseAccumulatedSse();

        if (outcome === "error") {
          // Do not await cancellation of a Response.clone() tee branch: the
          // promise may remain pending until the client-facing branch drains.
          if (preContentTransportRecovery) cancelPeekReader();
          else reader.cancel().catch(() => {});
          const reason = describeStreamingFailure(upstreamFailure);
          log.warn?.(
            "COMBO",
            `Streaming response reported an upstream error before content — marking as invalid for combo failover (${reason})`
          );
          return {
            valid: false,
            reason,
            ...(upstreamFailure ? { upstreamFailure } : {}),
          };
        }

        if (outcome === "content") {
          anyContentFound = true;
          // A content_block_* event was found — stop peeking. Return a
          // clonedResponse that replays all buffered bytes (the current chunk
          // is already in bufferedChunks) and then forwards the remainder of
          // the original reader unchanged.
          const clonedResponse = buildReplayResponse();
          return { valid: true, clonedResponse };
        }

        if (bufferedBytes >= PEEK_BYTE_CAP) {
          log.warn?.(
            "COMBO",
            `Streaming peek reached ${PEEK_BYTE_CAP} bytes before a content verdict — forwarding the rest without further buffering`
          );
          const clonedResponse = buildReplayResponse();
          return { valid: true, clonedResponse };
        }
      }
    } catch (streamErr) {
      // If reading the stream fails due to a locked stream or pipe error,
      // the content cannot be verified — mark as invalid for combo failover.
      // A locked ReadableStream means the response body is already consumed
      // or corrupted (e.g. "Invalid state: The ReadableStream is locked").
      // Broad match: Chrome/V8 throws "body used already", Firefox throws
      // "ReadableStream is locked", etc.
      const errMsg = preContentTransportRecovery
        ? safeStreamReadMessage(streamErr)
        : streamErr instanceof Error
          ? streamErr.message
          : String(streamErr);
      if (preContentTransportRecovery) cancelPeekReader();
      let lockedTypeError = false;
      if (preContentTransportRecovery) {
        try {
          lockedTypeError = streamErr instanceof TypeError;
        } catch {
          /* malformed error */
        }
      } else lockedTypeError = streamErr instanceof TypeError;
      if (
        lockedTypeError &&
        (errMsg.includes("locked") ||
          errMsg.includes("disturbed") ||
          errMsg.includes("used already"))
      ) {
        return { valid: false, reason: "stream locked or disturbed" };
      }
      if (preContentTransportRecovery) {
        const disposition = classifyPreContentReadFailure(streamErr);
        if (signal?.aborted || disposition?.kind === "abort") return { valid: true };
        if (disposition?.kind === "transport") {
          if (
            anyContentFound ||
            sse.hasContentBlock ||
            sawTerminator ||
            transportReplayBoundary ||
            hasObservedTransportReplayVeto(response)
          )
            return { valid: true };
          const message = "Upstream stream transport failed before usable output";
          const reason = `${message} (${disposition.code})`;
          try {
            log.warn?.("COMBO", reason);
          } catch {
            /* diagnostics cannot replace the failure */
          }
          return {
            valid: false,
            reason,
            upstreamFailure: {
              status: 502,
              type: "stream_error",
              code: "stream_terminated",
              message,
              requestScoped: false,
              retryable: true,
              transportReadFailure: true,
            },
          };
        }
      }
      // Cursor empty-turn and stream-timeout read errors are hop failures.
      // Any other pre-content read error still passes through; broadening this
      // to every combo made a network reset fail over the whole chain.
      const cursorEmptyBeforeContent =
        !anyContentFound &&
        !sse.hasContentBlock &&
        !sawTerminator &&
        /no usable content|cursor-agent stream timed out/i.test(errMsg);
      if (cursorEmptyBeforeContent) {
        log.warn?.(
          "COMBO",
          `Streaming response aborted before content (${errMsg}) — marking as invalid for combo failover`
        );
        return { valid: false, reason: `streaming aborted before content: ${errMsg}` };
      }
      // Tokens already started — client-facing stream is committed. Leave the
      // rest to the stream-readiness / idle timeout.
      return { valid: true };
    } finally {
      if (signal && onAbort) signal.removeEventListener("abort", onAbort);
    }
  }

  if (!isJson && !contentType.includes("text/")) {
    return { valid: true };
  }

  let cloned: Response;
  try {
    cloned = response.clone();
  } catch {
    return { valid: true };
  }

  let text: string;
  try {
    text = await cloned.text();
  } catch {
    return { valid: true };
  }

  if (!text || text.trim().length === 0) {
    return { valid: false, reason: "empty response body" };
  }

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    // An SSE stream body is expected for streamed upstreams. Besides `data:` and
    // `event:` frames, the SSE spec also allows comment lines that begin with a
    // colon (`:`), which providers use for keep-alives while the model is still
    // generating — e.g. OpenRouter emits `: OPENROUTER PROCESSING` on slower /
    // reasoning responses. A stream that opens with such a comment (or with
    // leading whitespace/newlines) is still a valid stream, not malformed JSON,
    // so trim and recognize the comment prefix before rejecting. Without this,
    // otherwise-good streamed completions get failed as "not valid JSON".
    const trimmed = text.trimStart();
    if (trimmed.startsWith("data:") || trimmed.startsWith("event:") || trimmed.startsWith(":")) {
      return { valid: true };
    }
    return { valid: false, reason: "response is not valid JSON" };
  }

  // Feature 4985: apply the combo's configured response-body predicate. A failure here
  // fails over to the next target via the same path as the built-in empty-content checks.
  if (responseValidation) {
    const verdict = evaluateResponseValidation(json, responseValidation);
    if (!verdict.valid) {
      const truncation = isRecord(json) ? detectReasoningTruncation(json) : null;
      return {
        valid: false,
        reason: verdict.reason,
        ...(truncation && truncation !== "tiny_probe" ? { requestScoped: true } : {}),
      };
    }
  }

  if (!isRecord(json)) {
    return Array.isArray(json) && json.length > 0
      ? { valid: true }
      : { valid: false, reason: "empty JSON response" };
  }

  // Issue #6427: a masked 200 — an OpenAI-shape top-level `error` object, or a
  // known exhaustion phrase in the error envelope — is a failure regardless of
  // whether `choices`/`output` also look structurally present (some providers
  // echo a stub completion alongside the error). Checked unconditionally, before
  // any shape-specific branch, so it can't be shadowed by an otherwise-valid body.
  const rawError = json?.error;
  if (hasMeaningfulErrorField(json)) {
    const envelopeText = extractEnvelopeErrorText(json);
    const errMsg =
      rawError &&
      typeof rawError === "object" &&
      typeof (rawError as Record<string, unknown>).message === "string"
        ? ((rawError as Record<string, unknown>).message as string)
        : envelopeText || JSON.stringify(rawError).substring(0, 200);
    return { valid: false, reason: `upstream error in 200 body: ${errMsg}` };
  }
  {
    const envelopeText = extractEnvelopeErrorText(json);
    if (envelopeText && EXHAUSTION_MARKER_PATTERN.test(envelopeText)) {
      const snippet = envelopeText.length > 80 ? `${envelopeText.slice(0, 80)}…` : envelopeText;
      return { valid: false, reason: `upstream exhaustion marker in 200 body: ${snippet}` };
    }
  }
  {
    // Issue #19278: masked 200 whose billing failure lives inside the assistant
    // content itself. The explicit-exhaustion pattern, the zero/absent
    // completion_tokens gate and the short-notice window keep the #6427
    // anti-false-positive contract — prose that merely discusses quota/credits
    // either carries real usage or outgrows the canned-notice window.
    const usage = isRecord(json.usage) ? json.usage : null;
    const completionTokens =
      typeof usage?.completion_tokens === "number" ? (usage.completion_tokens as number) : 0;
    const contentText = extractFirstChoiceText(json);
    if (
      completionTokens <= 0 &&
      contentText &&
      contentText.length < MASKED_BILLING_NOTICE_MAX &&
      MASKED_BILLING_LACKS_CREDITS_PATTERN.test(contentText)
    ) {
      if (!isDirectExhaustionStatement(contentText)) {
        // Conditional billing advice: reject this request, but without the structured
        // quota metadata — the account itself was never declared exhausted.
        return {
          valid: false,
          reason: MASKED_BILLING_CONTENT_REASON,
        };
      }
      return {
        valid: false,
        reason: MASKED_BILLING_CONTENT_REASON,
        upstreamFailure: buildMaskedBillingFailure(),
      };
    }
  }
  const modelUnavailable = checkNonStreamingModelUnavailable(json);
  if (modelUnavailable) return modelUnavailable;

  const emptyFailure = emptyTurnFailure(json, permitsEmptyTurn());
  if (emptyFailure) return { valid: false, reason: emptyFailure };

  const choices = json?.choices;
  if (isResponsesJson(json)) {
    if (
      !responsesApiOutputHasContent(json.output) &&
      !(isDeliberateEmptyResponsesTerminal(json) && permitsEmptyTurn())
    )
      return { valid: false, reason: "empty_choices" };
    const status = typeof json.status === "string" ? json.status : "";
    // Same terminal set as detectMalformedNonStream (diagnostics.ts). A combo
    // whose members are a reasoning model returns status:"incomplete" on a
    // small max_output_tokens; rejecting that here fails every target over
    // and the client still sees 502 after the direct path was fixed.
    // "canceled" matches the SSE parser fallback spelling.
    if (status && !["completed", "done", "incomplete", "cancelled", "canceled"].includes(status)) {
      return { valid: false, reason: "no_terminal" };
    }
    return {
      valid: true,
      clonedResponse: new Response(text, {
        status: response.status,
        statusText: response.statusText,
        headers: response.headers,
      }),
    };
  }

  if (!Array.isArray(choices)) {
    return isJson && isEmptyAlternativeJson(json, permitsEmptyTurn)
      ? { valid: false, reason: "empty content in JSON response" }
      : { valid: true };
  }
  if (choices.length === 0) {
    // A bare JSON choices array is empty. Envelopes can carry other response data.
    return isJson && Object.keys(json).length === 1
      ? { valid: false, reason: "empty_choices" }
      : { valid: true };
  }

  const firstChoice = choices[0];
  const message = firstChoice?.message || firstChoice?.delta;
  if (!message) {
    if (hasText(firstChoice?.text)) return { valid: true };
    return { valid: false, reason: "choice has no message object" };
  }

  const content = message.content;
  const toolCalls = message.tool_calls;
  // Issue #2341: Reasoning models (Kimi-K2.5-TEE, GLM-5-TEE, etc.) emit their
  // output in `reasoning_content` (or `reasoning`) with `content: null`. The
  // validator used to flag those as empty and trigger a false-positive 502
  // fallback. Count a non-empty reasoning_content as valid output too.
  const reasoningContent = message.reasoning_content ?? message.reasoning;
  const hasReasoningContent =
    typeof reasoningContent === "string" && reasoningContent.trim().length > 0;
  // Issue #7000: content can be a string, an array of content parts
  // (multimodal), or null. An empty array [] or an array of empty parts
  // must NOT count as valid content — only arrays with at least one
  // non-empty text/image part do.
  const hasContent = hasVisibleContent(content) || hasReasoningContent;
  const hasToolCalls =
    (Array.isArray(toolCalls) && toolCalls.length > 0) || isRecord(message.function_call);

  const specViolation = findToolCallSpecViolation(json);
  if (specViolation) {
    return { valid: false, reason: specViolation };
  }

  const hasRefusal = typeof message.refusal === "string" && message.refusal.trim().length > 0;
  if (!hasContent && !hasToolCalls && !hasRefusal && !hasText(firstChoice.text)) {
    // finish_reason "length" is a truncated completion (max_tokens hit), the
    // same case the Claude shape exempts as stop_reason "max_tokens" (#12968).
    // A thinking model that spends the whole budget before any visible token
    // is a valid response, not a reason to fail the combo target over.
    // "content_filter" with native trust is a translated Claude refusal: the model
    // declined, so the next target would only be asked to answer what it refused.
    if (
      firstChoice?.finish_reason === "length" ||
      ((firstChoice?.finish_reason === "stop" || firstChoice?.finish_reason === "content_filter") &&
        permitsEmptyTurn())
    ) {
      return {
        valid: true,
        clonedResponse: new Response(text, {
          status: response.status,
          statusText: response.statusText,
          headers: response.headers,
        }),
      };
    }
    return { valid: false, reason: "empty content and no tool_calls in response" };
  }

  // Issue #3587: Reasoning models (deepseek-v4-flash, nemotron, etc.) may consume
  // ALL max_tokens for reasoning_tokens, leaving content empty. When content is
  // empty but reasoning_content exists, and usage shows reasoning consumed nearly
  // all completion tokens, treat as invalid so the combo loop retries with more
  // tokens or falls back to a non-reasoning model.
  const truncation = detectReasoningTruncation(json);
  if (truncation === "tiny_probe") return { valid: true };
  if (truncation) return { valid: false, reason: truncation, requestScoped: true };

  return {
    valid: true,
    clonedResponse: new Response(text, {
      status: response.status,
      statusText: response.statusText,
      headers: response.headers,
    }),
  };
}

/**
 * Release the peek-and-abandon clone used by {@link validateResponseQuality}.
 *
 * The quality check clones the upstream response, reads the clone only until the
 * first content block, then hands back a `clonedResponse` that callers on the
 * streaming path DISCARD (they forward the original, untouched response). Because
 * a `Response.clone()` tees the body, that abandoned branch would otherwise buffer
 * the entire remaining body in memory until the original finishes streaming.
 *
 * Cancelling the abandoned branch releases that buffer. Per the ReadableStream tee
 * contract, cancelling one branch does NOT cancel the shared source while the other
 * branch (the original response being streamed to the client) is still active, so
 * this is safe. No-op when the clone fell back to the original (clone unsupported)
 * or when quality reading already exhausted the body (no `clonedResponse`).
 */
export function releaseQualityClone(
  clone: Response,
  original: Response,
  quality: { clonedResponse?: Response }
): void {
  if (clone === original) return;
  void quality.clonedResponse?.body?.cancel().catch(() => {});
}

/**
 * Cancel every response branch after a failed quality check when the caller is
 * discarding the upstream response and falling back to another target.
 *
 * Streaming validation cancels its reader, but a reader on a `Response.clone()`
 * tee cannot cancel the shared source until the untouched original branch is
 * cancelled too. Best-effort cancellation of both branches also releases an
 * unread quality clone for non-streaming failures.
 */
export function releaseRejectedQualityResponse(clone: Response, original: Response): void {
  if (clone !== original) {
    void clone.body?.cancel().catch(() => {});
  }
  void original.body?.cancel().catch(() => {});
}
