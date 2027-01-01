import { getRegistryEntry } from "../config/providerRegistry.ts";
import { inheritDroppedRequestFields } from "./droppedRequestFields.ts";
import { inheritTruncatedStreamPolicy } from "./truncatedStreamPolicy.ts";

type NativeProtocol = "openai" | "claude" | "openai-responses";
type OutputItemCounts = { messages: number; reasoning: number; tools: number; other: number };
type EmptyTurnExecution = {
  protocol: NativeProtocol;
  normalStop: boolean;
  messageStop: boolean;
  /** Any content block was opened, thinking blocks included. */
  openedBlock: boolean;
  /** A content block that is not a thinking block was opened. */
  openedNonThinkingBlock: boolean;
  failed: boolean;
  eventCount: number;
  terminalType: string | null;
  terminalStatus: string | null;
  incompleteReason: string | null;
  outputItems: OutputItemCounts;
  streamedOutput: {
    items: OutputItemCounts;
    textDeltaEvents: number;
    refusalDeltaEvents: number;
    toolArgumentDeltaEvents: number;
  };
  nativeStreamComplete: boolean;
  unparsedFrames: number;
  oversizedFrames: number;
  outputTokens: number | null;
  reasoningTokens: number | null;
};

// Internal response identities only: no header can grant this policy. The
// execution boundary establishes origin; native bytes establish termination.
const executions = new WeakMap<Response, EmptyTurnExecution>();
// Locally synthesized complete replies (CLI bypass) never passed through a provider
// execution, but OmniRoute itself produced the whole turn. Keep their trust keyed by
// response identity so wrappers can carry it the same way as execution records.
const syntheticTurnTrust = new WeakSet<Response>();
const MAX_FRAME_CHARS = 1_048_576;

// Azure resource endpoints documented by the official Foundry API.
function azureProtocol(actual: URL): NativeProtocol | null {
  if (
    !/^[a-z0-9-]{1,63}\.(?:openai\.azure\.com|services\.ai\.azure\.com)$/.test(actual.hostname) ||
    actual.port
  )
    return null;
  if (actual.pathname === "/openai/v1/responses") return "openai-responses";
  if (
    actual.hostname.endsWith(".services.ai.azure.com") &&
    actual.pathname === "/anthropic/v1/messages"
  )
    return "claude";
  return null;
}

function executionProtocol(response: Response, requestUrl: string): NativeProtocol | null {
  try {
    const actual = new URL(response.url || requestUrl);
    // #19009: Codex's Responses-over-WebSocket transport reports the wss twin
    // of its https endpoint (same host, path and native events). Only Codex
    // has that transport, so only its entry accepts the wss form.
    const websocket = actual.protocol === "wss:";
    if (websocket) actual.protocol = "https:";
    if (actual.protocol !== "https:" || actual.username || actual.password) return null;
    const azure = websocket ? null : azureProtocol(actual);
    if (azure) return azure;
    // These are protocol-native endpoints already used by the executors. A
    // compatible node or overridden base URL does not inherit their policy.
    for (const id of websocket
      ? ["codex"]
      : ["openai", "anthropic", "codex", "openrouter", "mistral"]) {
      const entry = getRegistryEntry(id);
      if (!entry?.baseUrl) continue;
      const expected = new URL(entry.baseUrl);
      if (actual.origin === expected.origin && actual.pathname === expected.pathname) {
        return entry.format as NativeProtocol;
      }
    }
  } catch {
    // Unknown origins keep the existing empty-content guard.
  }
  return null;
}

// Anthropic reasons for "the turn ended on purpose", as opposed to "the turn was
// cut off". `refusal` belongs here: the model declined to answer and closed the
// stream itself, so the absence of output is intended rather than truncated. It is
// not a successful completion, and nothing here hides that -- the response
// translator turns the reason into `finish_reason: "content_filter"`, which is the
// signal a caller acts on. Counting it as a failed attempt instead turned a
// deliberate refusal into a 502, and a caller that retries a 502 retries a refusal
// forever.
//
// `max_tokens` and `model_context_window_exceeded` are deliberately absent. Those
// mean output was cut short, so the caller is owed a retry or a narrower request;
// treating them as a normal end would silently hand back a truncated answer.
const NORMAL_CLAUDE_STOP_REASONS = new Set(["end_turn", "stop_sequence", "refusal"]);

function isThinkingClaudeBlock(block: unknown): boolean {
  if (!block || typeof block !== "object") return false;
  const type = (block as Record<string, unknown>).type;
  return type === "thinking" || type === "redacted_thinking";
}

function isThinkingClaudeDelta(data: Record<string, unknown>): boolean {
  const delta = data.delta as Record<string, unknown> | undefined;
  const type = delta?.type;
  return type === "thinking_delta" || type === "signature_delta";
}

/** Record which kinds of content block a Claude payload opened. */
function observeClaudeBlocks(state: EmptyTurnExecution, data: Record<string, unknown>) {
  const openedStreamBlock = data.type === "content_block_start";
  const openedNonThinkingStreamBlock =
    openedStreamBlock && !isThinkingClaudeBlock(data.content_block);
  // A non-thinking delta proves a non-thinking block is streaming even when its
  // payload is empty (e.g. an empty text_delta after a thinking block start),
  // matching validateQuality.ts's content_block_delta tracking.
  const openedNonThinkingDelta =
    data.type === "content_block_delta" && !isThinkingClaudeDelta(data);
  const openedMessageBlock = Array.isArray(data.content) && data.content.length > 0;
  const openedNonThinkingMessageBlock =
    Array.isArray(data.content) && data.content.some((block) => !isThinkingClaudeBlock(block));
  if (openedStreamBlock || openedNonThinkingDelta || openedMessageBlock) {
    state.openedBlock = true;
  }
  if (openedNonThinkingStreamBlock || openedNonThinkingDelta || openedNonThinkingMessageBlock) {
    state.openedNonThinkingBlock = true;
  }
}

function observeClaudePayload(state: EmptyTurnExecution, data: Record<string, unknown>) {
  observeClaudeBlocks(state, data);
  const delta = data.delta as Record<string, unknown> | undefined;
  const reason = data.stop_reason ?? delta?.stop_reason;
  if (NORMAL_CLAUDE_STOP_REASONS.has(reason as string)) state.normalStop = true;
  if (typeof reason === "string") state.terminalStatus = safeStopReason(reason);
  if (data.type === "message_stop" || data.type === "message") {
    state.messageStop = true;
    state.terminalType = "message_stop";
  }
}

function isCompletedResponsesPayload(
  data: Record<string, unknown>,
  response: Record<string, unknown> | undefined
): boolean {
  return (
    (data.type === "response.completed" && response?.status === "completed") ||
    (data.object === "response" && data.status === "completed")
  );
}

function countOutputItem(counts: OutputItemCounts, output: unknown) {
  if (!output || typeof output !== "object") return;
  const type = (output as Record<string, unknown>).type;
  if (type === "message") counts.messages++;
  else if (type === "reasoning") counts.reasoning++;
  else if (type === "function_call" || type === "custom_tool_call") counts.tools++;
  else counts.other++;
}

function nonemptyText(delta: unknown): boolean {
  return typeof delta === "string" && delta.trim().length > 0;
}

function observeStreamedOutput(state: EmptyTurnExecution, payload: Record<string, unknown>) {
  if (payload.type === "response.output_item.done") {
    countOutputItem(state.streamedOutput.items, payload.item);
  } else if (payload.type === "response.output_text.delta" && nonemptyText(payload.delta)) {
    state.streamedOutput.textDeltaEvents++;
  } else if (payload.type === "response.refusal.delta" && nonemptyText(payload.delta)) {
    state.streamedOutput.refusalDeltaEvents++;
  } else if (
    (payload.type === "response.function_call_arguments.delta" ||
      payload.type === "response.custom_tool_call_input.delta") &&
    nonemptyText(payload.delta)
  ) {
    state.streamedOutput.toolArgumentDeltaEvents++;
  }
}

const RESPONSES_TERMINAL_EVENTS = [
  "response.completed",
  "response.done",
  "response.failed",
  "response.incomplete",
] as const;
const RESPONSES_TERMINAL_STATUSES = [
  "completed",
  "failed",
  "cancelled",
  "incomplete",
  "in_progress",
] as const;
const INCOMPLETE_REASONS = ["max_output_tokens", "content_filter"] as const;
const SAFE_STOP_REASONS = [
  "stop",
  "end_turn",
  "stop_sequence",
  "length",
  "max_tokens",
  "tool_calls",
  "tool_use",
  "content_filter",
  "refusal",
  "pause_turn",
] as const;

function allowedString(value: unknown, allowed: readonly string[]): string | null {
  return typeof value === "string" && allowed.includes(value) ? value : null;
}

function countOutputItems(output: unknown): OutputItemCounts {
  const counts: OutputItemCounts = { messages: 0, reasoning: 0, tools: 0, other: 0 };
  if (Array.isArray(output)) {
    for (const item of output) countOutputItem(counts, item);
  }
  return counts;
}

function observeTerminalUsage(state: EmptyTurnExecution, usageValue: unknown) {
  const usage = usageValue as Record<string, unknown> | undefined;
  const details = usage?.output_tokens_details as Record<string, unknown> | undefined;
  state.outputTokens = finiteTokenCount(usage?.output_tokens);
  state.reasoningTokens = finiteTokenCount(details?.reasoning_tokens);
}

function observeResponsesTerminal(state: EmptyTurnExecution, payload: Record<string, unknown>) {
  const eventType = allowedString(payload.type, RESPONSES_TERMINAL_EVENTS);
  if (!eventType && payload.object !== "response") return;
  state.terminalType = eventType ?? "response";
  const terminal = (payload.response as Record<string, unknown> | undefined) ?? payload;
  state.terminalStatus = allowedString(terminal.status, RESPONSES_TERMINAL_STATUSES);
  const incomplete = terminal.incomplete_details as Record<string, unknown> | undefined;
  state.incompleteReason = allowedString(incomplete?.reason, INCOMPLETE_REASONS);
  state.outputItems = countOutputItems(terminal.output);
  observeTerminalUsage(state, terminal.usage);
}

function safeStopReason(reason: unknown): string | null {
  return allowedString(reason, SAFE_STOP_REASONS);
}

function finiteTokenCount(tokens: unknown): number | null {
  return typeof tokens === "number" && Number.isSafeInteger(tokens) && tokens >= 0 ? tokens : null;
}

function isFailedPayload(
  protocol: NativeProtocol,
  data: Record<string, unknown>,
  response: Record<string, unknown> | undefined
): boolean {
  if (data.error || response?.error) return true;
  if (data.type === "error" || data.type === "response.failed") return true;
  if (data.type === "response.incomplete" || data.status === "failed") return true;
  return (
    protocol === "openai-responses" &&
    allowedString(response?.status, ["failed", "cancelled", "incomplete"]) !== null
  );
}

function observeOpenAiPayload(state: EmptyTurnExecution, data: Record<string, unknown>) {
  const choices = data.choices as { finish_reason?: unknown }[] | undefined;
  if (!Array.isArray(choices)) return;
  if (choices.length > 0 && choices.every((choice) => choice.finish_reason === "stop")) {
    state.normalStop = true;
  }
  const terminalChoice = choices.find((choice) => choice.finish_reason != null);
  if (terminalChoice) {
    state.terminalType = "chat.completion";
    state.terminalStatus = safeStopReason(terminalChoice.finish_reason);
  }
}

function observePayload(state: EmptyTurnExecution, value: unknown) {
  if (!value || typeof value !== "object") return;
  const data = value as Record<string, unknown>;
  const response = data.response as Record<string, unknown> | undefined;
  state.eventCount++;
  if (state.protocol === "openai-responses") {
    observeStreamedOutput(state, data);
    observeResponsesTerminal(state, data);
  }
  if (isFailedPayload(state.protocol, data, response)) {
    state.failed = true;
    return;
  }
  if (state.protocol === "openai") {
    observeOpenAiPayload(state, data);
  } else if (state.protocol === "claude") {
    observeClaudePayload(state, data);
  } else if (isCompletedResponsesPayload(data, response)) {
    state.normalStop = true;
  }
}

function observePart(state: EmptyTurnExecution, part: string, isSse: boolean) {
  const json = isSse ? (part.startsWith("data:") ? part.slice(5).trim() : "") : part;
  if (!json || json === "[DONE]") return;
  try {
    observePayload(state, JSON.parse(json));
  } catch {
    state.unparsedFrames++;
    // An incomplete/unrecognized frame cannot establish a normal stop.
  }
}

export function markEmptyTurnExecution(
  response: Response,
  requestUrl: string,
  credentials: Record<string, unknown>
): Response {
  if (
    !response.ok ||
    !response.body ||
    !credentials?.connectionId ||
    !(credentials.apiKey || credentials.accessToken)
  )
    return response;
  const protocol = executionProtocol(response, requestUrl);
  if (!protocol) return response;
  const state: EmptyTurnExecution = {
    protocol,
    normalStop: false,
    messageStop: false,
    openedBlock: false,
    openedNonThinkingBlock: false,
    failed: false,
    eventCount: 0,
    terminalType: null,
    terminalStatus: null,
    incompleteReason: null,
    outputItems: { messages: 0, reasoning: 0, tools: 0, other: 0 },
    streamedOutput: {
      items: { messages: 0, reasoning: 0, tools: 0, other: 0 },
      textDeltaEvents: 0,
      refusalDeltaEvents: 0,
      toolArgumentDeltaEvents: 0,
    },
    nativeStreamComplete: false,
    unparsedFrames: 0,
    oversizedFrames: 0,
    outputTokens: null,
    reasoningTokens: null,
  };
  const decoder = new TextDecoder();
  const isSse = (response.headers.get("content-type") || "").includes("text/event-stream");
  let pending = "";
  function consume(text: string, done = false) {
    // A failed turn stays untrusted, but its later terminal still explains why.
    // Only an observer size-limit failure disables further bounded parsing.
    if (state.oversizedFrames > 0) return;
    pending += text;
    if (pending.length > MAX_FRAME_CHARS) {
      state.failed = true;
      state.oversizedFrames++;
      pending = "";
      return;
    }
    if (!isSse && !done) return;
    const parts = isSse ? pending.split(/\r?\n/) : [pending];
    pending = isSse && !done ? parts.pop() || "" : "";
    for (const part of parts) {
      observePart(state, part, isSse);
    }
  }
  const body = response.body.pipeThrough(
    new TransformStream<Uint8Array, Uint8Array>({
      transform(chunk, controller) {
        consume(decoder.decode(chunk, { stream: true }));
        controller.enqueue(chunk);
      },
      flush() {
        consume(decoder.decode(), true);
        state.nativeStreamComplete = true;
      },
    })
  );
  const observed = new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers,
  });
  executions.set(observed, state);
  return inheritDroppedRequestFields(response, observed);
}

/** Mark a locally synthesized, intentionally empty reply as a trusted turn. */
export function markSyntheticEmptyTurnTrusted(response: Response): Response {
  syntheticTurnTrust.add(response);
  return response;
}

/** True only after an executed native protocol supplied its ordinary terminal. */
export function hasTrustedEmptyTurn(response: Response): boolean {
  if (syntheticTurnTrust.has(response)) return true;
  const state = executions.get(response);
  return (
    !!state &&
    !state.failed &&
    state.normalStop &&
    (state.protocol !== "claude" || (state.messageStop && !state.openedNonThinkingBlock))
  );
}

/**
 * Stricter than {@link hasTrustedEmptyTurn}: a native Claude turn may not have
 * opened any content block, thinking blocks included. The stream readiness
 * content probe uses this check so an opaque, text-less thinking block stays
 * an empty_content failure (#16438) even while combo validation accepts an
 * omitted thinking block that ends the turn normally (#24257).
 */
export function hasTrustedEmptyTurnWithoutBlocks(response: Response): boolean {
  const state = executions.get(response);
  return (
    !!state &&
    !state.failed &&
    state.normalStop &&
    (state.protocol !== "claude" || (state.messageStop && !state.openedBlock))
  );
}

export function getEmptyTurnDiagnostics(response: Response) {
  const state = executions.get(response);
  if (!state) return { nativeExecutionObserved: false };
  return {
    nativeExecutionObserved: true,
    protocol: state.protocol,
    eventCount: state.eventCount,
    normalStop: state.normalStop,
    failed: state.failed,
    terminalType: state.terminalType,
    terminalStatus: state.terminalStatus,
    incompleteReason: state.incompleteReason,
    outputItems: { ...state.outputItems },
    streamedOutput: { ...state.streamedOutput, items: { ...state.streamedOutput.items } },
    nativeStreamComplete: state.nativeStreamComplete,
    unparsedFrames: state.unparsedFrames,
    oversizedFrames: state.oversizedFrames,
    outputTokens: state.outputTokens,
    reasoningTokens: state.reasoningTokens,
  };
}

/**
 * Copy the per-Response turn verdicts onto a wrapper: the trusted empty-turn record and
 * the cut-stream marker (#18460 follow-up, `truncatedStreamPolicy.ts`). Every chatCore /
 * chat.ts wrapper already routes through here, so both travel the same path to the combo.
 */
export function inheritEmptyTurnPolicy(source: Response, target: Response): Response {
  if (syntheticTurnTrust.has(source)) syntheticTurnTrust.add(target);
  const execution = executions.get(source);
  if (execution) executions.set(target, execution);
  // The fields the executor dropped before a retry ride the same path to the response headers.
  return inheritDroppedRequestFields(source, inheritTruncatedStreamPolicy(source, target));
}
