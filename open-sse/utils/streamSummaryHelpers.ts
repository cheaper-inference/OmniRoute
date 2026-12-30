/**
 * Pure helpers for `createSSEStream` (stream.ts): the pending-line size cap and the
 * completion-summary pieces (native tool calls, text-tail marker). No stream state lives here.
 */

import { isIncompleteFinishReason } from "./finishReason.ts";

type JsonRecord = Record<string, unknown>;

type StreamChoice = {
  index?: unknown;
  finish_reason?: unknown;
  delta?: { tool_calls?: unknown };
};

type SettledFinishChoices = {
  choices: StreamChoice[];
  accepted: Array<{ index: number; reason: string }>;
  changed: boolean;
};

export type StreamToolCall = {
  id: string | null;
  index: number;
  type: string;
  function: { name: string; arguments: string };
};

/**
 * Longest upstream SSE line (bytes, newline excluded) the stream keeps in memory. A line past
 * it ends the stream with one error frame. Generous on purpose (same size as the non-streaming
 * response cap): one inline base64 image frame can reach tens of MiB.
 */
export const MAX_PENDING_SSE_LINE_BYTES = 64 * 1024 * 1024;

/**
 * Same window as `appendBoundedText` in streamHelpers.ts. Streamed answer text at or past it
 * has lost its head, so the summary is only a log tail and must not be cached as the answer.
 */
const SUMMARY_TEXT_WINDOW_CHARS = 64 * 1024;

function asRecord(value: unknown): JsonRecord {
  return value && typeof value === "object" && !Array.isArray(value) ? (value as JsonRecord) : {};
}

/**
 * UTF-8 bytes of the unfinished line after `chunk`, counted through every line end BEFORE it
 * is buffered or parsed. `null` when any complete line, or the unfinished tail, would pass
 * `MAX_PENDING_SSE_LINE_BYTES`.
 */
export function advancePendingLineBytes(pendingLineBytes: number, chunk: Uint8Array) {
  // Every CR, LF, or CRLF ends a line. Reject before the caller buffers the chunk when any
  // complete line, or the unfinished tail, would pass the cap.
  let pending = pendingLineBytes;
  for (let i = 0; i < chunk.length; i++) {
    const byte = chunk[i];
    if (byte !== 10 && byte !== 13) {
      pending += 1;
      if (pending > MAX_PENDING_SSE_LINE_BYTES) return null;
      continue;
    }
    if (pending > MAX_PENDING_SSE_LINE_BYTES) return null;
    pending = 0;
    if (byte === 13 && chunk[i + 1] === 10) i += 1;
  }
  return pending;
}

function choiceFinishIndex(choice: { index?: unknown } | null | undefined): number {
  return Number(choice?.index) || 0;
}

/** Index of a frame's first choice (0 when absent): the choice a converted tool call belongs to. */
export function firstChoiceIndex(frame: { choices?: unknown } | null | undefined): number {
  const choices = frame?.choices;
  return Array.isArray(choices) ? choiceFinishIndex(choices[0] as { index?: unknown }) : 0;
}

function deltaCarriesPayload(delta: unknown): boolean {
  return (
    !!delta && typeof delta === "object" && !Array.isArray(delta) && Object.keys(delta).length > 0
  );
}

/** Keep the first incomplete reason (`length`, `content_filter`). A later `stop` must not erase it. */
export function rememberFinishReason(current: string | null, next: unknown): string | null {
  if (typeof next !== "string" || next.length === 0) return current;
  if (current !== null && isIncompleteFinishReason(current)) return current;
  return next;
}

/**
 * Drop a repeated finish for one choice without dropping its siblings. A repeated choice that
 * still carries a delta keeps the delta and loses only the finish.
 */
export function settleFinishedChoices(
  choices: unknown,
  finished: ReadonlySet<number>
): SettledFinishChoices | null {
  if (!Array.isArray(choices)) return null;
  const kept: StreamChoice[] = [];
  const accepted: Array<{ index: number; reason: string }> = [];
  let changed = false;
  for (const raw of choices) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      kept.push(raw as StreamChoice);
      continue;
    }
    const choice = raw as StreamChoice;
    const reason = choice.finish_reason;
    if (typeof reason !== "string" || reason.length === 0) {
      kept.push(choice);
      continue;
    }
    const index = choiceFinishIndex(choice);
    if (!finished.has(index)) {
      accepted.push({ index, reason });
      kept.push(choice);
      continue;
    }
    changed = true;
    if (deltaCarriesPayload(choice.delta)) kept.push({ ...choice, finish_reason: null });
  }
  return { choices: kept, accepted, changed };
}

/** T18: rewrite a finish to `tool_calls` only for the choice that streamed the calls. */
export function applyPerChoiceToolFinish(
  choices: StreamChoice[],
  toolChoiceIndexes: ReadonlySet<number>
): boolean {
  let changed = false;
  for (const choice of choices) {
    const reason = choice?.finish_reason;
    if (typeof reason !== "string" || reason.length === 0) continue;
    if (reason === "tool_calls" || isIncompleteFinishReason(reason)) continue;
    const calls = choice.delta?.tool_calls;
    const ownTools =
      toolChoiceIndexes.has(choiceFinishIndex(choice)) ||
      (Array.isArray(calls) && calls.length > 0);
    if (!ownTools) continue;
    choice.finish_reason = "tool_calls";
    changed = true;
  }
  return changed;
}

export function adoptFinishChoices(
  frame: { choices?: unknown; usage?: unknown },
  seen: Set<number>,
  currentReason: string | null,
  toolChoiceIndexes: ReadonlySet<number>
): { reason: string | null; sawNewFinish: boolean; changed: boolean; dropFrame: boolean } {
  const settled = settleFinishedChoices(frame.choices, seen);
  if (!settled) {
    return { reason: currentReason, sawNewFinish: false, changed: false, dropFrame: false };
  }
  let reason = currentReason;
  for (const finish of settled.accepted) {
    seen.add(finish.index);
    reason = rememberFinishReason(reason, finish.reason);
  }
  // Call this even when a repeated finish already changed the frame. `||` would skip it.
  const changed = applyPerChoiceToolFinish(settled.choices, toolChoiceIndexes) || settled.changed;
  if (changed) frame.choices = settled.choices;
  return {
    reason,
    sawNewFinish: settled.accepted.length > 0,
    changed,
    // A frame left with no choices is dropped even when it carries usage: the stream already
    // records that usage before this point and reports it once (stream-passthrough-dup-finish).
    dropFrame: settled.accepted.length === 0 && changed && settled.choices.length === 0,
  };
}

/** Record every choice finish on a tail frame. An incomplete reason already stored stays stored. */
export function noteChoiceFinishes(
  choices: unknown,
  seen: Set<number>,
  currentReason: string | null
): { sawFinish: boolean; reason: string | null } {
  let reason = currentReason;
  let sawFinish = false;
  if (!Array.isArray(choices)) return { sawFinish, reason };
  for (const raw of choices) {
    if (!raw || typeof raw !== "object") continue;
    const finish = (raw as StreamChoice).finish_reason;
    if (typeof finish !== "string" || finish.length === 0) continue;
    sawFinish = true;
    const index = choiceFinishIndex(raw as StreamChoice);
    if (!seen.has(index)) seen.add(index);
    reason = rememberFinishReason(reason, finish);
  }
  return { sawFinish, reason };
}

/** `{ _summary_text_tail: true }` when streamed text reached the window, else `{}`. */
export function summaryTextTailMarker(...texts: Array<string | undefined>): {
  _summary_text_tail?: true;
} {
  return texts.some((text) => (text?.length ?? 0) >= SUMMARY_TEXT_WINDOW_CHARS)
    ? { _summary_text_tail: true }
    : {};
}

/**
 * Records native Claude `tool_use` blocks (start + `input_json_delta`) of a passthrough event
 * into `nativeCalls`, keyed by block index. Only the completion summary reads them; the wire
 * event is not touched.
 */
export function trackClaudeNativeToolCall(
  nativeCalls: Map<string, StreamToolCall>,
  event: JsonRecord
): void {
  const block = asRecord(event.content_block);
  const delta = asRecord(event.delta);
  if (event.type === "content_block_start" && block.type === "tool_use") {
    const input = block.input;
    nativeCalls.set(`claude:${event.index}`, {
      id: typeof block.id === "string" ? block.id : null,
      index: nativeCalls.size,
      type: "function",
      function: {
        name: String(block.name ?? ""),
        arguments:
          input && typeof input === "object" && Object.keys(input).length > 0
            ? JSON.stringify(input)
            : "",
      },
    });
  } else if (
    event.type === "content_block_delta" &&
    delta.type === "input_json_delta" &&
    typeof delta.partial_json === "string"
  ) {
    const nativeCall = nativeCalls.get(`claude:${event.index}`);
    if (nativeCall) nativeCall.function.arguments += delta.partial_json;
  }
}

/** Calls of a Claude client summary, as chat tool calls: the exact calls the client received. */
export function toolCallsFromClaudeSummary(summary: unknown): StreamToolCall[] {
  const content = asRecord(summary).content;
  const calls: StreamToolCall[] = [];
  for (const block of Array.isArray(content) ? content : []) {
    const b = asRecord(block);
    if (b.type !== "tool_use") continue;
    calls.push({
      id: typeof b.id === "string" ? b.id : null,
      index: calls.length,
      type: "function",
      function: {
        name: typeof b.name === "string" ? b.name : "",
        arguments: typeof b.input === "string" ? b.input : JSON.stringify(b.input ?? {}),
      },
    });
  }
  return calls;
}

/**
 * Chat-shaped tool calls for the completion summary: the Chat/textual calls, then native Claude
 * `tool_use` blocks and Responses `function_call` items (each once, by call id). The result is
 * a fresh list; the wire events are not touched.
 */
export function mergeNativeToolCalls(
  chatCalls: StreamToolCall[],
  claudeCalls: StreamToolCall[],
  responsesItems: Iterable<unknown>,
  responsesPending: Iterable<unknown>
): StreamToolCall[] {
  const calls = [...chatCalls].sort((a, b) => a.index - b.index);
  const seen = new Set(calls.map((call) => call.id).filter(Boolean));
  const add = (call: StreamToolCall) => {
    if (call.id && seen.has(call.id)) return;
    if (call.id) seen.add(call.id);
    calls.push({ ...call, index: calls.length });
  };
  for (const call of claudeCalls) add(call);
  for (const raw of [...responsesItems, ...responsesPending]) {
    const item = asRecord(raw);
    if (item.type !== "function_call" || typeof item.name !== "string") continue;
    add({
      id:
        typeof item.call_id === "string"
          ? item.call_id
          : typeof item.id === "string"
            ? item.id
            : null,
      index: 0,
      type: "function",
      function: {
        name: item.name,
        arguments: typeof item.arguments === "string" ? item.arguments : "",
      },
    });
  }
  return calls;
}
