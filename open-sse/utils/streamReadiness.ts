import {
  getEmptyTurnDiagnostics,
  hasTrustedEmptyTurnWithoutBlocks,
  inheritEmptyTurnPolicy,
} from "./emptyTurnPolicy.ts";
import { hasPartValue } from "./streamHelpers.ts";
import { normalizeStreamFailurePayload, type StreamFailurePayload } from "./streamErrorFormat.ts";
import { createPlanRefusalProbe } from "./planRefusalProbe.ts";
import { HTTP_STATUS } from "../config/constants.ts";
import { buildErrorBody, sanitizeErrorMessage } from "./error.ts";
import { MAX_PENDING_SSE_LINE_BYTES } from "./streamSummaryHelpers.ts";
import { classifyProviderSafetyError, type ProviderSafetyInput } from "./providerSafety.ts";
import {
  MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
  MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
  MALFORMED_TOOL_CALL_ARGUMENTS_TYPE,
  MalformedToolCallArgumentsError,
} from "../handlers/chatCore/malformedToolCallArguments.ts";
import {
  CODEX_REASONING_REPLAY_ERROR_CODE,
  matchesReasoningReplayRejectionMessage,
} from "../executors/codex/reasoningReplayRejection.ts";
import { selectHttpResponse } from "./providerHttpAttempts.ts";
import { notePhaseFirstUpstreamByte, type PhaseAttemptRef } from "./phaseTiming.ts";

/**
 * Record the first non-empty raw upstream chunk against its HTTP send so the
 * call log can separate upstream byte arrival from first parsed/forwarded
 * output (#23897). Callers that already hold the attempt selection pass it
 * explicitly; the response association is the fallback.
 */
type PhaseAttemptSource = PhaseAttemptRef | null | (() => PhaseAttemptRef | null);

function noteReadinessFirstByte(response: Response, phaseAttempt: PhaseAttemptSource): void {
  const resolved = typeof phaseAttempt === "function" ? phaseAttempt() : phaseAttempt;
  const selection = resolved ? null : selectHttpResponse(response);
  const ref = selection?.current ?? null;
  notePhaseFirstUpstreamByte(
    Date.now(),
    resolved ??
      (ref
        ? {
            attemptId: ref.record.id,
            attemptOrdinal: ref.record.ordinal,
            groupId: ref.groupId,
            connectionId: ref.record.connectionId ?? null,
            startedAt: ref.record.startedAt,
            endedAt: ref.record.endedAt,
          }
        : null)
  );
}

type StreamReadinessLogger = {
  debug?: (tag: string, message: string) => void;
  warn?: (tag: string, message: string) => void;
};

/**
 * Internal parked-stream marker header. Set by the parked-stream emitter on
 * its synthetic response so this guard can honor the parked state; stripped
 * from every client-facing rebuild below, so it never leaks downstream.
 * The value is always the generic `transient` qualifier.
 */
export const PARKED_STREAM_HEADER = "x-omniroute-parked-stream";
export const PARKED_STREAM_VALUE = "transient";

/** True when the response carries the parked-stream marker (fail-closed: false). */
export function isParkedResponse(response: Response): boolean {
  try {
    return response.headers.get(PARKED_STREAM_HEADER) === PARKED_STREAM_VALUE;
  } catch {
    return false;
  }
}

export type StreamReadinessResult =
  | { ok: true; response: Response }
  | {
      ok: false;
      response: Response;
      /** Sanitized operator-facing context for logs and persisted diagnostics. */
      reason: string;
      /** Stable internal text for retry, quota, and account-health classification. */
      classificationReason: string;
      /** First non-empty sanitized message from an error-only SSE payload. */
      upstreamDiagnostic?: string;
      code: string;
      type: string;
      /**
       * Arrival moment of the most recent RAW upstream chunk (keepalive pings
       * included) within the readiness window, on STREAM_READINESS_TIMEOUT
       * results only: null = zero bytes ever arrived (upstream fully silent);
       * an epoch-ms value = transport alive but no content event. Pure
       * telemetry — no routing or retry decision reads it.
       */
      anyByteAt?: number | null;
      /** An actual upstream rejection, not a readiness stall eligible for a probe retry. */
      upstreamFailure?: true;
      /** `error.code` of an error-only payload, as sent. Google puts the HTTP status there. */
      upstreamErrorCode?: unknown;
    };

/** Response-header carrier for the anyByteAt telemetry signal (see the type
 * above). "none" = zero bytes ever arrived; an epoch-ms number = the most
 * recent raw-chunk arrival. Lets external tooling (curl, dashboards, retries)
 * read the distinction straight off the 504 without touching the result object. */
export const ANY_BYTE_AT_HEADER = "X-OmniRoute-Any-Byte-At";

export function buildAnyByteAtHeader(anyByteAt: number | null): Record<string, string> {
  return { [ANY_BYTE_AT_HEADER]: anyByteAt === null ? "none" : String(anyByteAt) };
}

/** Log-line suffix naming which readiness-timeout shape occurred (see anyByteAt). */
function describeSilence(lastChunkAt: number | null): string {
  return lastChunkAt === null
    ? "ZERO raw bytes received (upstream went fully silent)"
    : "raw bytes received but no content event (transport alive, upstream stalled)";
}

export function parseAnyByteAtHeader(header: string | null | undefined): number | null | undefined {
  if (header == null || header === "") return undefined;
  if (header === "none") return null;
  const parsed = Number(header);
  if (Number.isFinite(parsed) && parsed > 0) return parsed;
  return undefined;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === "object" && !Array.isArray(value);
}

function hasNonEmptyString(value: unknown): boolean {
  return typeof value === "string" && value.length > 0;
}

// A Claude thinking or signature delta is proof the model is working, even
// when its payload carries no readable text (encrypted reasoning, empty
// signature envelope). Presence of a non-empty `thinking` or `signature`
// string on a typed delta object counts as liveness — never as user-visible
// output. Plain `signature: ""` bootstraps stay excluded: only a non-empty
// value passes.
function hasThinkingLiveness(value: Record<string, unknown>): boolean {
  const deltaType = value.type;
  if (deltaType !== "thinking_delta" && deltaType !== "signature_delta") return false;
  return hasNonEmptyString(value.thinking) || hasNonEmptyString(value.signature);
}

/**
 * #16438 content-probe semantics (EMPTY_STREAM_SIBLING_RECOVERY_ENABLED only): an
 * opaque signature is reasoning progress, not usable output, while a tool start (or a
 * Responses `item` carrying one) commits an action before its name/arguments arrive.
 * The default (`contentProbe: false`) keeps the release semantics untouched.
 */
type UsefulContentOptions = { contentProbe?: boolean };

function isUsefulToolSearchOrCompaction(
  value: Record<string, unknown>,
  contentProbe: boolean
): boolean {
  if (value.type === "compaction" && hasNonEmptyString(value.encrypted_content)) return true;
  if (value.type === "tool_search_call") {
    return contentProbe || isRecord(value.arguments) || hasNonEmptyString(value.call_id);
  }
  return contentProbe && (value.type === "function_call" || value.type === "tool_use");
}

// Image output has no text key to walk into. An empty image is not output.
function hasImageOutput(value: Record<string, unknown>): boolean {
  if (hasPartValue(value.images)) return true;
  const inline = value.inlineData ?? value.inline_data;
  if (isRecord(inline) && hasNonEmptyString(inline.data)) return true;
  const item = isRecord(value.item) ? value.item : value;
  return item.type === "image_generation_call" && hasNonEmptyString(item.result);
}

function hasUsefulValue(value: unknown, contentProbe = false): boolean {
  if (hasNonEmptyString(value)) return true;
  if (Array.isArray(value)) return value.some((item) => hasUsefulValue(item, contentProbe));
  if (!isRecord(value)) return false;

  // A Responses compaction item or native tool_search_call IS the turn's output.
  if (isUsefulToolSearchOrCompaction(value, contentProbe)) return true;
  if (hasImageOutput(value)) return true;
  if (!contentProbe && hasThinkingLiveness(value)) {
    return true;
  }

  for (const key of [
    "content",
    "text",
    "delta",
    "reasoning_content",
    "reasoning",
    // Mistral/Magistral thinking arrays and StepFun/OpenRouter reasoning_details are
    // valid model output — without these a reasoning-only stream was misclassified as
    // "no useful content" and turned into a spurious 502 (#2520).
    "thinking",
    "reasoning_details",
    "partial_json",
    "refusal",
    "arguments",
    "name",
    "thought",
    "error",
    "executableCode",
    "codeExecutionResult",
  ]) {
    const candidate = value[key];
    if (hasNonEmptyString(candidate)) return true;
    if (
      (Array.isArray(candidate) || isRecord(candidate)) &&
      hasUsefulValue(candidate, contentProbe)
    )
      return true;
  }

  for (const key of [
    "tool_calls",
    "tool_use",
    "function",
    "functionCall",
    "function_call",
    "function_call_output",
    "output",
    ...(contentProbe ? ["item"] : []),
    "content_block",
    "response",
    "choices",
    "candidates",
    "parts",
  ]) {
    if (hasUsefulValue(value[key], contentProbe)) return true;
  }

  return false;
}

function hasUsefulJsonPayload(payload: unknown, contentProbe = false): boolean {
  if (!isRecord(payload)) return false;
  return hasUsefulValue(payload, contentProbe);
}

function isPingEventType(type: string): boolean {
  return /^(?:ping|keepalive|heartbeat)$/i.test(type);
}

// Responses lifecycle frames that carry no model output. Counting them as readiness
// would hand the stream to the client before a following overload error, which blocks
// failover to another account. Only these two names are listed on purpose.
const NON_OUTPUT_LIFECYCLE_TYPES = new Set(["response.queued", "response.metadata"]);

function getPayloadType(payload: unknown, eventType = ""): string {
  if (!isRecord(payload)) return eventType;
  const type = payload.type ?? payload.event ?? payload.object;
  return typeof type === "string" ? type : eventType;
}

// Keys that indicate a frame carries (or is starting to carry) actual model
// output — as opposed to a bare `{error:{...}}` frame with no output signal
// at all. A stream that only ever emits error-only frames (e.g. a CLI
// passthrough executor's mid-stream spawn failure, #7503) must NOT be
// classified as "ready" — treating it as ready lets the malformed frame
// reach the client as a fake 200 success and blocks combo fallback to the
// next candidate.
const CONTENT_BEARING_KEYS = [
  "choices",
  "candidates",
  "content_block",
  "delta",
  "output",
  "response",
  "parts",
  "tool_calls",
  "tool_use",
  "function_call",
  "function_call_output",
];

function isErrorOnlyStructuredPayload(payload: Record<string, unknown>): boolean {
  if (!("error" in payload)) return false;
  // A relay forwarding a dead downstream sends `{choices: [], error}`: no completion in it.
  const emptyChoices =
    Array.isArray(payload.choices) && payload.choices.length === 0 && payload.error;
  return !CONTENT_BEARING_KEYS.some(
    (key) => key in payload && !(key === "choices" && emptyChoices)
  );
}

function isNonOutputLifecycle(payload: unknown, eventType: string): boolean {
  return (
    NON_OUTPUT_LIFECYCLE_TYPES.has(eventType) ||
    NON_OUTPUT_LIFECYCLE_TYPES.has(getPayloadType(payload, eventType))
  );
}

function hasNonPingStructuredPayload(payload: unknown, eventType = ""): boolean {
  const type = getPayloadType(payload, eventType);
  if (isPingEventType(eventType) || isPingEventType(type)) return false;
  if (isNonOutputLifecycle(payload, eventType)) return false;
  if (Array.isArray(payload)) return payload.length > 0;
  if (isRecord(payload)) {
    if (Object.keys(payload).length === 0) return false;
    return !isErrorOnlyStructuredPayload(payload);
  }
  return payload !== null && payload !== undefined;
}

export function hasUsefulStreamContent(text: string, options: UsefulContentOptions = {}): boolean {
  const lines = text.split(/\r?\n/);

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(":")) continue;
    if (/^event:\s*(?:ping|keepalive)$/i.test(trimmed)) continue;
    if (!trimmed.startsWith("data:")) continue;

    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") continue;

    try {
      if (hasUsefulJsonPayload(JSON.parse(data), options.contentProbe === true)) return true;
    } catch {
      // A non-JSON `data:` line is not useful stream content: skip it and
      // inspect the next line instead of failing the whole text.
      continue;
    }
  }

  return false;
}

// Terminal states where a completion legitimately carries no content, kept in
// step with errorClassifier.ts's LEGIT_EMPTY_OPENAI_FINISH / LEGIT_EMPTY_CLAUDE_STOP
// so the streaming and non-streaming empty-content checks agree.
const LEGIT_EMPTY_TERMINAL_REASONS = new Set([
  "length",
  "tool_calls",
  "content_filter",
  "max_tokens",
  "tool_use",
  "refusal",
]);

// #16438 content probe only (EMPTY_STREAM_SIBLING_RECOVERY_ENABLED): Claude terminals
// that also end a turn without content on purpose, so the probe must not turn them
// into a retryable empty_content failure. The default watcher keeps the set above.
const CONTENT_PROBE_LEGIT_EMPTY_TERMINAL_REASONS: ReadonlySet<string> = new Set([
  ...LEGIT_EMPTY_TERMINAL_REASONS,
  "pause_turn",
  "model_context_window_exceeded",
]);

// #16072: terminal states that say the turn ended NORMALLY with no content —
// the model's answer simply is "nothing to say" (agent "no reply needed"
// turns). These are the same clean empty terminators #15505 accepts for
// Claude-format streams (end_turn, stop_sequence) plus the OpenAI finish twin
// ("stop"). Distinct from LEGIT_EMPTY_TERMINAL_REASONS above, whose members
// describe terminations where content was legitimately absent for structural
// reasons (length cap, tool-call-only turns).
const NORMAL_STOP_TERMINALS: ReadonlyMap<string, Set<string>> = new Map([
  ["finish_reason", new Set(["stop"])],
  ["stop_reason", new Set(["end_turn", "stop_sequence"])],
]);

const TERMINAL_REASON_PATTERN = /"(finish_reason|stop_reason)"\s*:\s*"([^"]+)"/g;

const SSE_FIELD_LINE = /(?:^|\r?\n)\s*(?:data|event):/;

/** Same spirit as combo `isSubstantiveError` — non-empty string or non-empty object. */
function isSubstantiveErrorValue(value: unknown): boolean {
  if (value === null || value === undefined) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (typeof value === "object" && !Array.isArray(value)) {
    const record = value as Record<string, unknown>;
    if (hasNonEmptyString(record.message)) return true;
    return Object.keys(record).length > 0;
  }
  return value === true;
}

/**
 * True when an SSE frame already carries a structured upstream/client error
 * (OpenAI `error`, Claude `event:error` / `type:error`, Responses `response.failed`).
 * Used by #8649 so we do not invent "Provider returned empty content" after an
 * executor already emitted an actionable error (Claude #3685 / readiness #8972 parity).
 */
export function frameHasStructuredStreamError(frame: string): boolean {
  const lines = frame.split(/\r?\n/);
  let eventType = "";

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith(":")) continue;
    if (trimmed.startsWith("event:")) {
      eventType = trimmed.slice(6).trim();
      if (/^error$/i.test(eventType)) return true;
      continue;
    }
    if (!trimmed.startsWith("data:")) continue;

    const data = trimmed.slice(5).trim();
    if (!data || data === "[DONE]") continue;

    try {
      const parsed: unknown = JSON.parse(data);
      if (!isRecord(parsed)) continue;
      const type = getPayloadType(parsed, eventType);
      if (type === "error" || type === "response.failed" || eventType === "response.failed") {
        return true;
      }
      if (isSubstantiveErrorValue(parsed.error)) return true;
      const nestedResponse = isRecord(parsed.response) ? parsed.response : null;
      if (nestedResponse?.status === "failed" && nestedResponse.error != null) return true;
    } catch {
      // non-JSON data lines are not structured errors
    }
  }

  return false;
}

const CLAUDE_REASONING_DELTA_TYPES = new Set(["thinking_delta", "signature_delta"]);
const CLAUDE_REASONING_BLOCK_TYPES = new Set(["thinking", "redacted_thinking"]);
const RESPONSES_ITEM_EVENTS = new Set(["response.output_item.added", "response.output_item.done"]);

function hasGeminiReasoningProgress(payload: Record<string, unknown>): boolean {
  if (!Array.isArray(payload.candidates)) return false;
  return payload.candidates.some((candidate) => {
    if (!isRecord(candidate) || !isRecord(candidate.content)) return false;
    const parts = candidate.content.parts;
    return (
      Array.isArray(parts) &&
      parts.some((part) => isRecord(part) && hasNonEmptyString(part.thoughtSignature))
    );
  });
}

function hasChatReasoningProgress(payload: Record<string, unknown>): boolean {
  if (!Array.isArray(payload.choices)) return false;
  return payload.choices.some((choice) => {
    if (!isRecord(choice) || !isRecord(choice.delta)) return false;
    const delta = choice.delta;
    if (typeof delta.reasoning_content === "string" || typeof delta.reasoning === "string")
      return true;
    return (
      Array.isArray(delta.reasoning_details) &&
      delta.reasoning_details.some((detail) => {
        if (!isRecord(detail)) return false;
        if (detail.type === "reasoning.encrypted") return hasNonEmptyString(detail.data);
        return detail.type === "reasoning.text" && hasNonEmptyString(detail.signature);
      })
    );
  });
}

function isReasoningProgressPayload(payload: Record<string, unknown>, type: string): boolean {
  if (type === "content_block_delta") {
    const delta = isRecord(payload.delta) ? payload.delta : null;
    return typeof delta?.type === "string" && CLAUDE_REASONING_DELTA_TYPES.has(delta.type);
  }
  if (type === "content_block_start") {
    const block = isRecord(payload.content_block) ? payload.content_block : null;
    return typeof block?.type === "string" && CLAUDE_REASONING_BLOCK_TYPES.has(block.type);
  }
  if (RESPONSES_ITEM_EVENTS.has(type)) {
    return isRecord(payload.item) && payload.item.type === "reasoning";
  }
  return (
    type.startsWith("response.reasoning") ||
    hasGeminiReasoningProgress(payload) ||
    hasChatReasoningProgress(payload)
  );
}

/**
 * True when an SSE frame shows a reasoning model still working: a Claude thinking block
 * (start, thinking_delta or signature_delta, even with no visible thinking text) or an
 * OpenAI Responses reasoning item, Gemini thought signature, or Chat reasoning delta.
 * Encrypted/signature-only Chat reasoning details also count. These frames are not model output —
 * an encrypted or omitted thought is not something the client can show, so
 * hasUsefulStreamContent stays false for them (#8649). They signal reasoning activity
 * to the content-stall watchdog; an explicitly empty delta does not prove token emission.
 */
export function isReasoningProgressFrame(frame: string): boolean {
  if (!/thinking|signature|reasoning|thoughtSignature/.test(frame)) return false;
  let eventType = "";
  for (const line of frame.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith("event:")) {
      eventType = trimmed.slice(6).trim();
      continue;
    }
    if (!trimmed.startsWith("data:")) continue;
    try {
      const parsed: unknown = JSON.parse(trimmed.slice(5).trim());
      if (isRecord(parsed) && isReasoningProgressPayload(parsed, getPayloadType(parsed, eventType)))
        return true;
    } catch {
      // non-JSON data lines carry no reasoning signal
    }
  }
  return false;
}

// Bounded prefix match on the Responses compaction lifecycle event family
// (today only `response.compaction.compacting` is observed in the wild).
const COMPACTION_PROGRESS_TYPE_PATTERN = /^response\.compaction\./;

/**
 * #17826: a Responses remote-compaction progress frame (`event:
 * response.compaction.compacting`). Compaction is upstream model work with no
 * user-visible output, so it must restart the content-stall budget exactly
 * like a reasoning frame — and never count as content, or a compaction-only
 * stream would slip past the #8649 empty-output guard. The whole
 * `response.compaction.*` family counts; the terminal variant carries the
 * turn's compaction output and is already cleared as content by the normal
 * content scan before this signal is consulted.
 */
export function isCompactionProgressFrame(frame: string): boolean {
  if (!frame.includes("response.compaction.")) return false;
  for (const line of frame.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith("event:")) {
      if (COMPACTION_PROGRESS_TYPE_PATTERN.test(trimmed.slice(6).trim())) return true;
      continue;
    }
    if (!trimmed.startsWith("data:")) continue;
    try {
      const parsed: unknown = JSON.parse(trimmed.slice(5).trim());
      if (
        isRecord(parsed) &&
        typeof parsed.type === "string" &&
        COMPACTION_PROGRESS_TYPE_PATTERN.test(parsed.type)
      )
        return true;
    } catch {
      // non-JSON data lines carry no compaction signal
    }
  }
  return false;
}

export type StreamContentWatcher = {
  /** Feed a decoded slice of the client-facing stream. Safe to call with partial frames. */
  note: (text: string) => void;
  /** Flush any buffered trailing frame; call once the stream is done. */
  finish: () => void;
  /** True once any frame carried real model output (text, reasoning, or a tool call). */
  sawContent: () => boolean;
  /**
   * Reasoning-progress frames (isReasoningProgressFrame) seen before the first real
   * output. Grows while a reasoning model thinks without visible output.
   */
  reasoningProgress: () => number;
  /**
   * #17826: Responses compaction progress frames (isCompactionProgressFrame)
   * seen before the first real output. Same contract as reasoningProgress —
   * liveness only, never content.
   */
  compactionProgress: () => number;
  /** True once a terminal state was seen where emitting no content is valid. */
  sawLegitEmptyTerminal: () => boolean;
  /**
   * True once a terminal frame declared a NORMAL stop (finish_reason "stop",
   * stop_reason "end_turn"/"stop_sequence") — the upstream's own verdict that
   * the turn is complete, even when no content followed (#16072). Not updated once
   * content is seen: the verdict only matters for a stream that carried no content.
   */
  sawNormalStopTerminal: () => boolean;
  /**
   * True once the stream looked like SSE at all. Not every body reaching the
   * client wrapper is event-stream — a plain JSON completion is forwarded
   * through the same path — and a non-SSE body has no `data:` frames to judge,
   * so callers must not read emptiness into it.
   */
  sawSseFrame: () => boolean;
  /**
   * True once a substantive SSE error frame was seen. Separate from sawContent
   * so #8649 can stand down without treating errors as model output.
   */
  sawError: () => boolean;
};

/**
 * Watch a client-facing SSE stream for whether it ever produced actual model
 * output, so a stream that terminates cleanly while carrying nothing can be
 * reported instead of closing as a silent empty turn (#8649).
 *
 * Frames are buffered until a blank-line boundary so a delta split across two
 * network chunks is still scanned as one payload. The buffer is bounded — a
 * single frame larger than the cap is scanned in pieces, which can only ever
 * lose content-detection precision in the direction of "saw content", never
 * toward a false empty.
 *
 * Also tracks `sawError` so an already-emitted structured error is not rewritten
 * as empty content (parity with Claude #3685 `lifecycle.hasError` and readiness #8972).
 */
export function createStreamContentWatcher(
  options: UsefulContentOptions = {}
): StreamContentWatcher {
  const contentProbe = options.contentProbe === true;
  const legitEmptyReasons: ReadonlySet<string> = contentProbe
    ? CONTENT_PROBE_LEGIT_EMPTY_TERMINAL_REASONS
    : LEGIT_EMPTY_TERMINAL_REASONS;
  const MAX_BUFFERED = 64 * 1024;
  let pending = "";
  let content = false;
  let legitEmpty = false;
  let normalStop = false;
  let sse = false;
  let error = false;
  let progress = 0;
  let compaction = 0;

  const inspect = (frame: string): void => {
    if (!frame) return;
    if (!sse && SSE_FIELD_LINE.test(frame)) sse = true;
    if (!error && frameHasStructuredStreamError(frame)) error = true;
    if (!content && hasUsefulStreamContent(frame, { contentProbe })) content = true;
    if (!content && isReasoningProgressFrame(frame)) progress += 1;
    if (!content && isCompactionProgressFrame(frame)) compaction += 1;
    if (!normalStop) {
      for (const match of frame.matchAll(TERMINAL_REASON_PATTERN)) {
        const reasons = NORMAL_STOP_TERMINALS.get(match[1] ?? "");
        if (reasons?.has(match[2] ?? "")) {
          normalStop = true;
          break;
        }
      }
    }
    if (legitEmpty) return;
    for (const match of frame.matchAll(TERMINAL_REASON_PATTERN)) {
      if (legitEmptyReasons.has(match[2])) {
        legitEmpty = true;
        return;
      }
    }
  };

  return {
    note(text: string): void {
      // Once content is proven every reader is satisfied (each tests `!sawContent()` or ORs
      // it with the other flags), so later frames are not parsed or buffered and the
      // other flags keep the value they had at that point.
      if (!text || content) return;
      pending += text;
      for (;;) {
        const boundary = pending.search(/\r?\n\r?\n/);
        if (boundary === -1) break;
        inspect(pending.slice(0, boundary));
        pending = pending.slice(boundary).replace(/^\r?\n\r?\n/, "");
        if (content) {
          pending = "";
          return;
        }
      }
      if (pending.length > MAX_BUFFERED) {
        inspect(pending);
        pending = "";
      }
    },
    finish(): void {
      if (!content) inspect(pending);
      pending = "";
    },
    sawContent: () => content,
    reasoningProgress: () => progress,
    compactionProgress: () => compaction,
    sawLegitEmptyTerminal: () => legitEmpty,
    sawNormalStopTerminal: () => normalStop,
    sawSseFrame: () => sse,
    sawError: () => error,
  };
}

// Executors that write a classified failure (mapped status, code, type) as the first frame of a
// 200 stream. The gate returns that status instead of the STREAM_EARLY_EOF 502, so a throttled
// account is not retried on the same connection. Kiro maps its AWS exception frames this way.
const CLASSIFIED_FAILURE_PROVIDERS: ReadonlySet<string> = new Set(["cursor", "kiro", "amazon-q"]);

type StreamReadinessSignalState = {
  currentEvent: string;
  dataLines: string[];
  pendingLine: string;
  upstreamDiagnostic: string | null;
  cursorFailure?: StreamFailurePayload | null;
  /** #17049: protocol fields of the first error-only frame, classified once at EOF. */
  upstreamErrorFields: ProviderSafetyInput | null;
  /** Data bytes of finished `response.queued` / `response.metadata` events (not readiness signals). */
  lifecycleBytes: number;
};

function resetCurrentEvent(state: StreamReadinessSignalState): void {
  state.currentEvent = "";
  state.dataLines = [];
}

/**
 * Record the first error-only frame: its sanitized message as the diagnostic and, for
 * #17049, its protocol fields. Classification is deferred to EOF so the feature-flag
 * lookup never runs inside the timed read loop.
 */
function recordErrorOnlyFrame(
  state: StreamReadinessSignalState,
  payload: Record<string, unknown>
): void {
  const error = payload.error;
  const rawMessage =
    typeof error === "string"
      ? error
      : isRecord(error) && typeof error.message === "string"
        ? error.message
        : "";
  const diagnostic = sanitizeErrorMessage(rawMessage).trim();
  if (diagnostic) state.upstreamDiagnostic = diagnostic;
  if (!isRecord(error)) return;
  state.upstreamErrorFields = {
    status: error.status_code ?? error.status ?? payload.status_code ?? payload.status,
    code: error.code,
    type: error.type,
    message: rawMessage,
  };
}

function processStreamReadinessEvent(state: StreamReadinessSignalState): boolean {
  const eventType = state.currentEvent;
  const data = state.dataLines.join("\n").trim();
  resetCurrentEvent(state);

  if (isPingEventType(eventType) || !data || data === "[DONE]") return false;

  try {
    const payload: unknown = JSON.parse(data);
    // Cursor emits classified terminal failures as chat chunks (with choices).
    // Consume them at the existing pre-handoff boundary, not as readiness/success.
    // Stop at the same first event as before; never probe a healthy stream ahead.
    if (state.cursorFailure !== undefined && isRecord(payload) && isRecord(payload.error)) {
      state.cursorFailure = normalizeStreamFailurePayload(payload);
      return true;
    }
    if (!state.upstreamDiagnostic && isRecord(payload) && isErrorOnlyStructuredPayload(payload)) {
      recordErrorOnlyFrame(state, payload);
    }
    if (isNonOutputLifecycle(payload, eventType)) state.lifecycleBytes += Buffer.byteLength(data);
    return hasNonPingStructuredPayload(payload, eventType);
  } catch {
    // A non-JSON payload under data: (a proxy error page, a raw log line, a
    // truncated fragment) is not a readiness signal. The previous non-empty
    // tolerance released such garbage as a false 200; refusing it here lets a
    // non-SSE text upstream fail with a classified error instead. Only a
    // non-ping JSON payload under data: is a signal.
    return false;
  }
}

function processStreamReadinessLine(state: StreamReadinessSignalState, line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith(":")) {
    if (!trimmed) return processStreamReadinessEvent(state);
    return false;
  }

  if (trimmed.startsWith("event:")) {
    state.currentEvent = trimmed.slice(6).trim();
    return false;
  }

  if (trimmed.startsWith("data:")) {
    state.dataLines.push(trimmed.slice(5).trimStart());
  }

  // Any other line outside data: is not a readiness signal. A structural SSE
  // field (id: / retry:) carries no payload — `retry:` commonly opens a stream
  // and some servers stamp `id:` on every frame including pings — so it must not
  // release the gate. Keeping it refused also leaves a non-SSE text upstream (a
  // raw HTML page, a bare log line) failing with a classified error instead of
  // being replayed as a false 200.
  return false;
}

function appendStreamReadinessSignal(state: StreamReadinessSignalState, chunk: string): boolean {
  const lines = `${state.pendingLine}${chunk}`.split(/\r?\n/);
  state.pendingLine = lines.pop() ?? "";

  for (const line of lines) {
    if (processStreamReadinessLine(state, line)) return true;
  }

  return false;
}

/** True when a decoded chunk holds only SSE comment lines (heartbeats). */
function isCommentOnlyChunk(chunk: string): boolean {
  let seenLine = false;
  for (const line of chunk.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    seenLine = true;
    if (!trimmed.startsWith(":")) return false;
  }
  return seenLine;
}

function finishStreamReadinessSignal(state: StreamReadinessSignalState): boolean {
  if (state.pendingLine && processStreamReadinessLine(state, state.pendingLine)) return true;
  state.pendingLine = "";
  return processStreamReadinessEvent(state);
}

export function hasStreamReadinessSignal(text: string): boolean {
  const state: StreamReadinessSignalState = {
    currentEvent: "",
    dataLines: [],
    pendingLine: "",
    upstreamDiagnostic: null,
    upstreamErrorFields: null,
    lifecycleBytes: 0,
  };
  if (appendStreamReadinessSignal(state, text)) return true;
  return finishStreamReadinessSignal(state);
}

function createErrorResponse(
  status: number,
  message: string,
  code: string,
  type: string,
  upstreamDiagnostic?: string,
  extraHeaders?: Record<string, string>
): Response {
  return new Response(
    JSON.stringify(
      buildErrorBody(
        status,
        message,
        upstreamDiagnostic ? { error: { message: upstreamDiagnostic } } : undefined,
        { code, type }
      )
    ),
    { status, headers: { "Content-Type": "application/json", ...extraHeaders } }
  );
}

/**
 * #17049: terminal readiness failure for an explicit provider safety stop that arrived as
 * an error-only frame on a 200 stream. Same envelope as an HTTP-level stop (403/400,
 * `invalid_request_error`, safety code), so neither the early-EOF retry, the readiness
 * stall retry nor combo failover re-sends the stopped conversation.
 */
function buildSafetyStopReadiness(
  safety: { status: number; code: string },
  failure: { reason: string; classificationReason: string; upstreamDiagnostic?: string },
  options: { provider?: string | null; model?: string | null; log?: StreamReadinessLogger | null }
): Extract<StreamReadinessResult, { ok: false }> {
  const { reason, classificationReason, upstreamDiagnostic } = failure;
  options.log?.warn?.(
    "STREAM",
    `${classificationReason}: provider safety stop ${safety.code} (${options.provider || "provider"}/${options.model || "unknown"})`
  );
  return {
    ok: false,
    reason,
    classificationReason,
    ...(upstreamDiagnostic ? { upstreamDiagnostic } : {}),
    code: safety.code,
    type: "invalid_request_error",
    response: createErrorResponse(
      safety.status,
      upstreamDiagnostic || "Upstream request refused",
      safety.code,
      "invalid_request_error"
    ),
  };
}

export function prependBufferedChunks(
  chunks: Uint8Array[],
  reader: ReadableStreamDefaultReader<Uint8Array>,
  pendingRead?: Promise<ReadableStreamReadResult<Uint8Array>> | null
): ReadableStream<Uint8Array> {
  let bufferedIndex = 0;
  let readInFlight = false;
  let cancelRequested = false;
  let readerReleased = false;

  const releaseReader = () => {
    if (readerReleased) return;
    readerReleased = true;
    reader.releaseLock();
  };

  const cancelReader = (reason: unknown) => {
    if (cancelRequested) return;
    cancelRequested = true;

    try {
      // The provider controls this promise and may never settle. Cancellation
      // of the replay stream must remain bounded, so cleanup is deliberately
      // fire-and-forget while the in-flight read releases the lock in `pull`.
      void reader.cancel(reason).catch(() => {});
    } catch {
      // A synchronous cancellation failure is cleanup-only; the downstream
      // stream has already been cancelled by its consumer.
    }

    if (!readInFlight) releaseReader();
  };

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (cancelRequested) return;

      // Replay exactly one readiness chunk per demand. Reading the source
      // eagerly here would let a subsequent source error clear this queue
      // before the consumer has observed the buffered prefix.
      if (bufferedIndex < chunks.length) {
        controller.enqueue(chunks[bufferedIndex]);
        bufferedIndex += 1;
        return;
      }

      readInFlight = true;
      try {
        const next = pendingRead ?? reader.read();
        pendingRead = null;
        const { done, value } = await next;
        if (cancelRequested) return;
        if (done) {
          releaseReader();
          controller.close();
        } else if (value) {
          controller.enqueue(value);
        }
      } catch (error) {
        releaseReader();
        if (!cancelRequested) controller.error(error);
      } finally {
        readInFlight = false;
        if (cancelRequested) releaseReader();
      }
    },
    cancel(reason) {
      cancelReader(reason);
    },
  });
}

function isDeadlineAbortReason(reason: unknown): boolean {
  return (
    reason instanceof Error &&
    (reason.name === "TimeoutError" || reason.name === "BodyTimeoutError")
  );
}

// Ceiling on the bytes of finished events held before the first readiness signal. Comment-only
// or non-JSON bodies never signal readiness, so without it they grow with upstream rate x
// deadline. The readiness signal is only read at the blank line that ends an event, so the
// event that is still arriving is not counted here: one large first event (an inline base64
// image) must pass, as it does on the stream path. That event has its own limit,
// MAX_PENDING_SSE_LINE_BYTES. Finished `response.queued` / `response.metadata` events are left
// out of this count: a Responses provider can send one above 1 MiB before its first output
// event, and that request must not fail on every attempt. Their bytes have the same
// MAX_PENDING_SSE_LINE_BYTES limit, so the body stays bounded.
const PRE_SIGNAL_MAX_BYTES = 1024 * 1024;

type OpenEvent = { bytes: number; tail: string };

/**
 * Bytes of the event that is still arriving: everything after the last blank line seen so far.
 * `tail` keeps the last characters, so a blank line split across two chunks is still found.
 */
function advanceOpenEvent(open: OpenEvent, chunk: string): OpenEvent {
  const joined = open.tail + chunk;
  let boundaryEnd = -1;
  for (const match of joined.matchAll(/\r?\n\r?\n/g)) boundaryEnd = match.index + match[0].length;
  return {
    bytes:
      boundaryEnd === -1
        ? open.bytes + Buffer.byteLength(chunk)
        : Buffer.byteLength(joined.slice(boundaryEnd)),
    tail: joined.slice(-3),
  };
}

/** The limit a body with no readiness signal has passed, as a 504 reason, or null. */
function preSignalOverflow(finished: number, open: number, lifecycle: number): string | null {
  if (finished > PRE_SIGNAL_MAX_BYTES) {
    return `Stream sent ${finished} bytes of events without a non-ping SSE event (limit=${PRE_SIGNAL_MAX_BYTES})`;
  }
  if (open > MAX_PENDING_SSE_LINE_BYTES) {
    return `Stream sent an SSE event of ${open} bytes without ending it (limit=${MAX_PENDING_SSE_LINE_BYTES})`;
  }
  if (lifecycle > MAX_PENDING_SSE_LINE_BYTES) {
    return `Stream sent ${lifecycle} bytes of response.queued or response.metadata events without output (limit=${MAX_PENDING_SSE_LINE_BYTES})`;
  }
  return null;
}

class StreamReadinessReadTimeout extends Error {
  constructor() {
    super("STREAM_READINESS_TIMEOUT");
  }
}

function readWithTimeout(
  read: Promise<ReadableStreamReadResult<Uint8Array>>,
  timeoutMs: number
): Promise<ReadableStreamReadResult<Uint8Array>> {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new StreamReadinessReadTimeout()), timeoutMs);
    read.then(
      (value) => {
        clearTimeout(timeout);
        resolve(value);
      },
      (error) => {
        clearTimeout(timeout);
        reject(error);
      }
    );
  });
}

export async function ensureStreamReadiness(
  response: Response,
  options: {
    timeoutMs: number;
    /** Hard ceiling for liveness-extended deadlines. When omitted, no hard ceiling
     *  is applied beyond `timeoutMs`. */
    maxTimeoutMs?: number;
    provider?: string | null;
    model?: string | null;
    log?: StreamReadinessLogger | null;
    /** Brief content check after the first lifecycle event; expiry hands off, never aborts. */
    contentProbeMs?: number;
    /** Longest wait for a ChatGPT plan refusal behind the opening events (#23854). */
    planRefusalProbeMs?: number;
    /** Request signal. An abort on it that is not a deadline is a client disconnect, not a stall. */
    signal?: AbortSignal | null;
    /** Attempt identity (or resolver) for the first-byte phase mark when the response is already rewrapped. */
    phaseAttempt?: PhaseAttemptSource;
  }
): Promise<StreamReadinessResult> {
  if (!response.body || options.timeoutMs <= 0) return { ok: true, response };

  const reader = response.body.getReader();
  const chunks: Uint8Array[] = [];
  const decoder = new TextDecoder();
  const readinessState: StreamReadinessSignalState = {
    currentEvent: "",
    dataLines: [],
    pendingLine: "",
    upstreamDiagnostic: null,
    ...(options.provider && CLASSIFIED_FAILURE_PROVIDERS.has(options.provider)
      ? { cursorFailure: null }
      : {}),
    upstreamErrorFields: null,
    lifecycleBytes: 0,
  };
  const startedAt = Date.now();
  // Arrival moment of the most recent RAW upstream chunk (keepalive pings
  // included). Strictly per-call: a module-level stamp would let one stream's
  // chunks mark every concurrent stream as "bytes arrived", so a genuinely
  // silent hang could inherit a sibling request's timestamp and masquerade as
  // a transport-alive stall. Surfaced on the timeout result (`anyByteAt`) and
  // on the 504 (`X-OmniRoute-Any-Byte-At`) so operators can tell the two
  // failure shapes apart at a glance.
  let lastChunkAt: number | null = null;
  const effectiveTimeoutMs = Math.max(0, Math.floor(options.timeoutMs));
  // Hard ceiling: the deadline may extend on liveness signals (bytes arriving),
  // but never past this absolute maximum.  When maxTimeoutMs is omitted the
  // initial timeoutMs itself acts as the ceiling (no extension).
  const maxDeadline =
    options.maxTimeoutMs != null
      ? startedAt + Math.max(effectiveTimeoutMs, Math.floor(options.maxTimeoutMs))
      : startedAt + effectiveTimeoutMs;
  let deadline = startedAt + effectiveTimeoutMs;
  let handedOffReader = false;
  const contentWatcher = options.contentProbeMs
    ? createStreamContentWatcher({ contentProbe: true })
    : null;
  const planRefusal = createPlanRefusalProbe(options.provider, options.planRefusalProbeMs);
  // The opening events repeat the caller's instructions and tools, so they can pass 64 KiB.
  const probeMaxBytes = planRefusal ? PRE_SIGNAL_MAX_BYTES : 64 * 1024;
  let contentProbeDeadline = 0;
  let bufferedBytes = 0;
  let openEvent: OpenEvent = { bytes: 0, tail: "" };
  let pendingRead: Promise<ReadableStreamReadResult<Uint8Array>> | null = null;
  // Parked streams honor the parked state: the stall deadline is suspended
  // (frozen) on heartbeat comment frames instead of merely extended, so a
  // long park does not trip the stall timeout. The absolute ceiling
  // (maxDeadline) is never raised here — it stays the ultimate bound.
  const parked = isParkedResponse(response);
  if (parked) {
    options.log?.debug?.(
      "STREAM",
      `transient parked stream: stall deadline suspended during park (${options.provider || "provider"}/${options.model || "unknown"})`
    );
  }

  const buildReadyResponse = () => {
    const headers = new Headers(response.headers);
    // The parked marker is internal: honor it, never forward it.
    headers.delete(PARKED_STREAM_HEADER);
    return inheritEmptyTurnPolicy(
      response,
      new Response(prependBufferedChunks(chunks, reader, pendingRead), {
        status: response.status,
        statusText: response.statusText,
        headers,
      })
    );
  };

  const timeoutReason = () =>
    `Stream produced no non-ping SSE event within ${deadline - startedAt}ms (max=${maxDeadline - startedAt}ms)`;

  const failOnTimeout = (): Extract<StreamReadinessResult, { ok: false }> => {
    const classificationReason = timeoutReason();
    // Keep the first upstream error frame: the stall hides it otherwise.
    const upstreamDiagnostic = readinessState.upstreamDiagnostic || undefined;
    const reason = upstreamDiagnostic
      ? `${classificationReason}: ${upstreamDiagnostic}`
      : classificationReason;
    options.log?.warn?.(
      "STREAM",
      `${reason} (${options.provider || "provider"}/${options.model || "unknown"}) — ${describeSilence(lastChunkAt)}`
    );
    // The provider owns this promise and may never settle it; the deadline must still return.
    void reader.cancel(classificationReason).catch(() => {});
    return {
      ok: false,
      reason,
      classificationReason,
      ...(upstreamDiagnostic ? { upstreamDiagnostic } : {}),
      code: "STREAM_READINESS_TIMEOUT",
      type: "stream_timeout",
      anyByteAt: lastChunkAt,
      response: createErrorResponse(
        HTTP_STATUS.GATEWAY_TIMEOUT,
        classificationReason,
        "STREAM_READINESS_TIMEOUT",
        "stream_timeout",
        upstreamDiagnostic,
        buildAnyByteAtHeader(lastChunkAt)
      ),
    };
  };

  /** An upstream failure read before the hand-off, with its own status. */
  const failClassified = (
    failure: StreamFailurePayload
  ): Extract<StreamReadinessResult, { ok: false }> => {
    // cancel() throws synchronously on a terminated TransformStream that still queues a
    // chunk (Kiro queues the error frame and [DONE] before it terminates); the classified
    // failure below must not depend on it.
    try {
      void reader.cancel(failure.message).catch(() => {});
    } catch {
      /* the stream is already finished */
    }
    const code = failure.code || "upstream_error";
    const type = failure.type || "api_error";
    return {
      ok: false,
      reason: sanitizeErrorMessage(failure.message),
      classificationReason: failure.message,
      upstreamFailure: true,
      code,
      type,
      response: createErrorResponse(failure.status, failure.message, code, type),
    };
  };

  // A departed client is not an upstream stall: report 499, not a 504. Deadlines
  // (TimeoutError / BodyTimeoutError) are gateway-owned and stay on the stall path.
  const clientLeft = () =>
    options.signal?.aborted === true && !isDeadlineAbortReason(options.signal.reason);

  const failDisconnected = (): Extract<StreamReadinessResult, { ok: false }> => {
    const reason = "Client disconnected before the stream produced a non-ping SSE event";
    options.log?.debug?.(
      "STREAM",
      `${reason} (${options.provider || "provider"}/${options.model || "unknown"})`
    );
    return {
      ok: false,
      reason,
      classificationReason: reason,
      code: "client_disconnected",
      type: "client_disconnected",
      response: createErrorResponse(499, reason, "client_disconnected", "client_disconnected"),
    };
  };

  /** No other account can take the turn of a client that left, so its refusal is a 499, not a 429. */
  const failRefused = (refusal: StreamFailurePayload) =>
    clientLeft() ? failDisconnected() : failClassified(refusal);

  /**
   * Hands the probed stream over. A client that left during the plan-refusal wait gets the 499
   * instead: the stream finalizer, which logs a disconnect, is only installed after the gate.
   */
  const endProbe = (): StreamReadinessResult => {
    if (planRefusal && clientLeft()) return failDisconnected();
    handedOffReader = true;
    return { ok: true, response: buildReadyResponse() };
  };

  try {
    while (true) {
      if (contentProbeDeadline && Date.now() >= contentProbeDeadline) return endProbe();
      const remainingMs = (contentProbeDeadline || deadline) - Date.now();
      if (remainingMs <= 0) return failOnTimeout();

      let readResult: ReadableStreamReadResult<Uint8Array>;
      const deadlineBeforeRead = deadline;
      const readStart = Date.now();
      try {
        pendingRead = reader.read();
        readResult = await readWithTimeout(
          pendingRead,
          contentProbeDeadline ? Math.max(1, contentProbeDeadline - Date.now()) : remainingMs
        );
        pendingRead = null;
      } catch (error) {
        // A slow reasoning turn is ready, not failed. The replay owns this exact
        // pending read, including a rejection; starting another read would lose a chunk.
        if (contentProbeDeadline) return endProbe();
        // Without a signal, only a bare AbortError can be told apart.
        const clientAborted = options.signal
          ? clientLeft()
          : error instanceof Error && error.name === "AbortError";
        if (clientAborted) return failDisconnected();
        // A tool call the executor could not turn into an object ends a finished, unusable
        // reply, not a stall: the same content-free, request-scoped 502 as the non-streaming
        // path, with no stall code and no readiness retry (upstreamFailure).
        if (error instanceof MalformedToolCallArgumentsError) {
          return {
            ok: false,
            reason: MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
            classificationReason: MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
            code: MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
            type: MALFORMED_TOOL_CALL_ARGUMENTS_TYPE,
            upstreamFailure: true,
            response: createErrorResponse(
              HTTP_STATUS.BAD_GATEWAY,
              MALFORMED_TOOL_CALL_ARGUMENTS_MESSAGE,
              MALFORMED_TOOL_CALL_ARGUMENTS_CODE,
              MALFORMED_TOOL_CALL_ARGUMENTS_TYPE
            ),
          };
        }
        // A source stream that errors before its first non-ping event (e.g. an
        // executor watchdog giving up on a stalled upstream) must say so instead of
        // claiming a readiness timeout. The code/type/status stay on the timeout class on
        // purpose: STREAM_EARLY_EOF buys a same-connection retry (#3758), which would
        // double the wait on a stream the executor already gave up on before the combo
        // can fall back.
        if (!(error instanceof StreamReadinessReadTimeout)) {
          const classificationReason = "Stream failed before producing a non-ping SSE event";
          const rawMessage = error instanceof Error ? error.message : String(error);
          const upstreamDiagnostic = sanitizeErrorMessage(rawMessage).trim() || undefined;
          const reason = upstreamDiagnostic
            ? `${classificationReason}: ${upstreamDiagnostic}`
            : classificationReason;
          options.log?.warn?.(
            "STREAM",
            `${reason} (${options.provider || "provider"}/${options.model || "unknown"})`
          );
          return {
            ok: false,
            reason,
            classificationReason,
            ...(upstreamDiagnostic ? { upstreamDiagnostic } : {}),
            code: "STREAM_READINESS_TIMEOUT",
            type: "stream_timeout",
            response: createErrorResponse(
              HTTP_STATUS.GATEWAY_TIMEOUT,
              classificationReason,
              "STREAM_READINESS_TIMEOUT",
              "stream_timeout",
              upstreamDiagnostic
            ),
          };
        }
        return failOnTimeout();
      }

      if (!readResult.done && readResult.value && readResult.value.byteLength > 0) {
        noteReadinessFirstByte(response, options.phaseAttempt ?? null);
      }

      if (readResult.done) {
        contentWatcher?.finish();
        planRefusal?.finish();
        const refusedAtEnd = planRefusal?.refusal();
        if (refusedAtEnd) return failRefused(refusedAtEnd);
        if (
          contentProbeDeadline &&
          contentWatcher?.sawSseFrame() &&
          !contentWatcher.sawContent() &&
          !contentWatcher.sawError() &&
          !contentWatcher.sawLegitEmptyTerminal() &&
          !hasTrustedEmptyTurnWithoutBlocks(response)
        ) {
          const reason = "Provider returned empty content";
          options.log?.warn?.(
            "STREAM",
            `detector=readiness native=${JSON.stringify(getEmptyTurnDiagnostics(response))}`
          );
          return {
            ok: false,
            reason,
            classificationReason: reason,
            code: "empty_content",
            type: "stream_empty_content",
            response: createErrorResponse(
              HTTP_STATUS.BAD_GATEWAY,
              reason,
              "empty_content",
              "stream_empty_content"
            ),
          };
        }
        if (contentProbeDeadline) return endProbe();
        const tail = decoder.decode(undefined, { stream: false });
        if (tail && appendStreamReadinessSignal(readinessState, tail)) {
          handedOffReader = true;
          return { ok: true, response: buildReadyResponse() };
        }
        if (finishStreamReadinessSignal(readinessState)) {
          handedOffReader = true;
          return { ok: true, response: buildReadyResponse() };
        }

        const classificationReason = "Stream ended before producing a non-ping SSE event";
        const upstreamDiagnostic = readinessState.upstreamDiagnostic || undefined;
        // #16364: a Codex replayed-reasoning rejection rides a 200-OK SSE that
        // then closes with zero useful content — a deterministic request error,
        // not the transient hang-up STREAM_EARLY_EOF describes. Surface the
        // same stable 400 code the non-streaming path already returns
        // (reasoningReplayRejection.ts): the client sees the real cause, and
        // shouldRetryStreamEarlyEof (keyed on this code) stops buying a
        // same-connection retry of a payload that will fail identically.
        if (upstreamDiagnostic && matchesReasoningReplayRejectionMessage(upstreamDiagnostic)) {
          options.log?.warn?.(
            "STREAM",
            `${classificationReason}: ${upstreamDiagnostic} (${options.provider || "provider"}/${options.model || "unknown"})`
          );
          return {
            ok: false,
            reason: `${classificationReason}: ${upstreamDiagnostic}`,
            classificationReason,
            upstreamDiagnostic,
            code: CODEX_REASONING_REPLAY_ERROR_CODE,
            type: "invalid_request_error",
            response: createErrorResponse(
              HTTP_STATUS.BAD_REQUEST,
              upstreamDiagnostic,
              CODEX_REASONING_REPLAY_ERROR_CODE,
              "invalid_request_error",
              upstreamDiagnostic
            ),
          };
        }
        const reason = upstreamDiagnostic
          ? `${classificationReason}: ${upstreamDiagnostic}`
          : classificationReason;
        // #17049: an explicit provider safety stop is deterministic and terminal, not a
        // transient hang-up; see buildSafetyStopReadiness.
        const safety = readinessState.upstreamErrorFields
          ? classifyProviderSafetyError(readinessState.upstreamErrorFields)
          : null;
        if (safety) {
          return buildSafetyStopReadiness(
            safety,
            { reason, classificationReason, upstreamDiagnostic },
            options
          );
        }
        options.log?.warn?.(
          "STREAM",
          `${reason} (${options.provider || "provider"}/${options.model || "unknown"})`
        );
        return {
          ok: false,
          reason,
          classificationReason,
          ...(upstreamDiagnostic ? { upstreamDiagnostic } : {}),
          code: "STREAM_EARLY_EOF",
          type: "stream_early_eof",
          upstreamErrorCode: readinessState.upstreamErrorFields?.code,
          response: createErrorResponse(
            HTTP_STATUS.BAD_GATEWAY,
            classificationReason,
            "STREAM_EARLY_EOF",
            "stream_early_eof",
            upstreamDiagnostic
          ),
        };
      }

      if (!readResult.value) continue;
      chunks.push(readResult.value);
      lastChunkAt = Date.now();
      const decodedChunk = decoder.decode(readResult.value, { stream: true });
      bufferedBytes += readResult.value.byteLength;
      openEvent = advanceOpenEvent(openEvent, decodedChunk);
      contentWatcher?.note(decodedChunk);
      planRefusal?.note(decodedChunk);
      const refused = planRefusal?.refusal();
      if (refused) return failRefused(refused);
      if (contentProbeDeadline) {
        if (
          planRefusal?.released() ||
          contentWatcher?.sawContent() ||
          contentWatcher?.sawError() ||
          contentWatcher?.sawLegitEmptyTerminal() ||
          bufferedBytes >= probeMaxBytes
        ) {
          return endProbe();
        }
        continue;
      }

      // Liveness extension: only a chunk carrying a readiness signal or
      // reasoning progress extends the deadline — the same "alive" test the
      // gate below uses. Ping/keepalive-only chunks let the initial deadline
      // run, so a ping-only upstream fails at the first deadline. The hard
      // ceiling (maxDeadline) bounds the extension and is never raised here.
      // Parked streams: heartbeat comment frames suspend (freeze) the stall
      // deadline instead of extending it — the stall clock does not run
      // during the park. Data frames use the normal liveness path.
      // The absolute ceiling (maxDeadline) is never raised here.
      const now = Date.now();
      if (parked && isCommentOnlyChunk(decodedChunk)) {
        // Suspend: push the deadline forward by exactly the time spent
        // waiting, so the stall clock does not run during the park.
        deadline = Math.min(deadlineBeforeRead + (now - readStart), maxDeadline);
      } else if (
        deadline < maxDeadline &&
        (hasStreamReadinessSignal(decodedChunk) || isReasoningProgressFrame(decodedChunk))
      ) {
        deadline = Math.min(now + effectiveTimeoutMs, maxDeadline);
        if (now - startedAt > effectiveTimeoutMs) {
          options.log?.debug?.(
            "STREAM",
            `readiness deadline extended to ${deadline - startedAt}ms (liveness signal) (${options.provider || "provider"}/${options.model || "unknown"})`
          );
        }
      }

      if (appendStreamReadinessSignal(readinessState, decodedChunk)) {
        const failure = readinessState.cursorFailure;
        if (failure) return failClassified(failure);
        if (planRefusal && !planRefusal.released() && bufferedBytes < probeMaxBytes) {
          contentProbeDeadline = Date.now() + options.planRefusalProbeMs!;
          continue;
        }
        if (
          contentWatcher &&
          !contentWatcher.sawContent() &&
          !contentWatcher.sawError() &&
          !contentWatcher.sawLegitEmptyTerminal() &&
          bufferedBytes < 64 * 1024
        ) {
          contentProbeDeadline = Date.now() + Math.min(1000, Math.max(1, options.contentProbeMs!));
          continue;
        }
        options.log?.debug?.(
          "STREAM",
          `Stream readiness confirmed in ${Date.now() - startedAt}ms (${options.provider || "provider"}/${options.model || "unknown"})`
        );
        handedOffReader = true;
        return {
          ok: true,
          response: buildReadyResponse(),
        };
      }

      const reason = preSignalOverflow(
        bufferedBytes - openEvent.bytes - readinessState.lifecycleBytes,
        openEvent.bytes,
        readinessState.lifecycleBytes
      );
      if (reason) {
        options.log?.warn?.(
          "STREAM",
          `${reason} (${options.provider || "provider"}/${options.model || "unknown"})`
        );
        void reader.cancel(reason).catch(() => {});
        return {
          ok: false,
          reason,
          classificationReason: reason,
          code: "STREAM_READINESS_TIMEOUT",
          type: "stream_timeout",
          anyByteAt: lastChunkAt,
          response: createErrorResponse(
            HTTP_STATUS.GATEWAY_TIMEOUT,
            reason,
            "STREAM_READINESS_TIMEOUT",
            "stream_timeout",
            undefined,
            buildAnyByteAtHeader(lastChunkAt)
          ),
        };
      }
    }
  } finally {
    if (!handedOffReader) {
      reader.releaseLock();
    }
  }
}
