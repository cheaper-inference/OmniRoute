import { translateResponse, initState } from "../translator/index.ts";
import { FORMATS } from "../translator/formats.ts";
import { STREAM_READINESS_MAX_TIMEOUT_MS } from "../config/constants.ts";
import { hasValidUsage } from "./usageTracking.ts";
import { hasUsefulStreamContent } from "./streamReadiness.ts";
import { isChatGPTSubscriptionSharingQuotaFrame } from "../services/accountFallback/chatgptSubscriptionQuota.ts";
import {
  parseSSEDataPayload,
  parseSSELine,
  hasValuableContent,
  stripAnsiCodes,
} from "./streamHelpers.ts";
import { isEmptyTurnCore } from "./streamEmptyChoices.ts";
import { sanitizeStreamingChunk } from "../handlers/responseSanitizer.ts";
import { getAnyReasoningValue, getReadableReasoningValue } from "./reasoningFields.ts";
import { stripInternalReasoningPlaceholder } from "./reasoningPlaceholder.ts";
import { hasActiveClaudeThinking } from "./thinkingBudget.ts";
import { SYSTEM_ECHO_THRESHOLD } from "./directivePreambleStripper.ts";
import {
  TRANSIENT_FINISH_RETRY_REASON,
  textHasGeminiTransientFinish,
  wantsGeminiTransientFinishRetry,
} from "./geminiTransientFinish.ts";

/** Max upstream bytes buffered for flush-empty-retry classification (flag-gated). */
export const FLUSH_EMPTY_RETRY_MAX_BYTES = 256_000;

/**
 * One-shot settle window used before committing a reasoning-only summary. It
 * drains chunks already queued in the same burst (no network wait); chunks that
 * arrive on a later network tick are NOT held, because the retry loop runs
 * before the client sees the response and early-pass commits the turn.
 */
const REASONING_COMMIT_SETTLE_MS = 1;

/** Legit empty stops (same set as `LEGIT_EMPTY_OPENAI_FINISH` in errorClassifier): a
 * turn truncated at the token limit (`length`), a tool-call turn (`tool_calls`),
 * or a filtered turn (`content_filter`) is a valid completion, not an empty-turn
 * failure — never a retry trigger. */
const LEGIT_EMPTY_TURN_FINISH = new Set(["length", "tool_calls", "content_filter"]);

/**
 * Client formats whose response projection forwards a reasoning frame to the
 * caller (reasoning_content, thinking blocks or thought parts), making that
 * frame eligible to commit the turn early (#23897). Unknown/suppressing
 * formats stay on the conservative bounded-read + retry path.
 */
const REASONING_VISIBLE_CLIENT_FORMATS = new Set<string>([
  FORMATS.OPENAI,
  FORMATS.OPENAI_RESPONSES,
  FORMATS.OPENAI_RESPONSE,
  FORMATS.CLAUDE,
  FORMATS.GEMINI,
  FORMATS.ANTIGRAVITY,
]);

/**
 * Whether this request's client projection can expose reasoning. Claude gates
 * thinking-block emission on `requestedThinking`, so an opt-out Claude request
 * must keep the conservative retry path even though the format is allowed.
 */
export function clientFormatShowsReasoning(
  format: string | null | undefined,
  clientBody?: Record<string, unknown> | null
): boolean {
  if (typeof format !== "string" || !REASONING_VISIBLE_CLIENT_FORMATS.has(format)) return false;
  if (format === FORMATS.CLAUDE) return hasActiveClaudeThinking(clientBody ?? {});
  return true;
}

/**
 * A standalone provider banner that replaces the assistant turn when the
 * upstream could not run a tool. The model channel returns it as ordinary
 * content with HTTP 200, so it must not count as an answer (#23643).
 *
 * The openings are the single source of truth for both the completed-text
 * classifier and the incremental probe's prefix hold below: the probe has to
 * keep draining a turn while its buffered text could still become one of them,
 * otherwise the banner is early-passed before the retry classifier sees it.
 */
const TOOL_REJECTION_BANNER_OPENINGS = [
  "could not execute tool:",
  "could not execute tools:",
  "could not execute tool(s):",
  "could not execute tool call:",
  "could not execute tool calls:",
  "could not execute tool call(s):",
] as const;

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const TOOL_REJECTION_BANNER_PATTERN = new RegExp(
  `^(?:\\u26A0\\uFE0F?\\s*)?(?:${TOOL_REJECTION_BANNER_OPENINGS.map(escapeRegExp).join(
    "|"
  )})[^\\r\\n]*$`,
  "i"
);

/** Text with the optional warning sign removed, for the banner prefix checks. */
function bannerCandidate(text: string): string {
  return text
    .trim()
    .replace(/^\u26A0\uFE0F?\s*/, "")
    .toLowerCase();
}

/**
 * True when the text is a standalone tool-rejection banner or still a prefix of
 * one (e.g. the first streamed delta `⚠ Could not execute tool c`). A banner
 * that is quoted or continued on another line is a normal answer and never
 * matches: the prefix check only accepts the single-line banner shape.
 */
function isToolRejectionBannerOrPrefix(text: string): boolean {
  const trimmed = text.trim();
  if (TOOL_REJECTION_BANNER_PATTERN.test(trimmed)) return true;
  const candidate = bannerCandidate(trimmed);
  // A warning sign on its own is still a prefix: the next delta may carry the
  // banner opening.
  if (!candidate) return trimmed.startsWith("\u26A0");
  if (/[\r\n]/.test(candidate)) return false;
  // A run of spaces inside the opening is not a banner variant: the openings
  // list above holds the single-space spellings the classifier accepts.
  const collapsed = candidate.replace(/\s+/g, " ");
  return TOOL_REJECTION_BANNER_OPENINGS.some(
    (opening) => opening.startsWith(collapsed) || collapsed.startsWith(opening)
  );
}

export type EmptyTurnSummary = {
  finishReason: string;
  contentText: string;
  reasoningText: string;
  forwardedValuableChunk: boolean;
  hasValidUsage: boolean;
  toolCallsPresent: boolean;
};

/**
 * Draft / system-echo blocks a model can emit instead of an answer:
 * `<summary>…</summary>`, `<analysis>…</analysis>`, `<system-reminder>…</system-reminder>`.
 *
 * OmniRoute already treats exactly these constructs as system echoes that must
 * not reach the client (see `directivePreambleStripper.ts`), so a turn whose
 * ENTIRE content is such markup carries no answer — the downstream consumer
 * strips the tags and is left with an empty turn (#17461).
 *
 * A block carrying >= `SYSTEM_ECHO_THRESHOLD` chars of content is NOT a draft
 * skeleton: `directivePreambleStripper` preserves it as the model's real response
 * (e.g. a Claude Code compaction reply `<analysis>…</analysis><summary>…</summary>`),
 * so it counts as usable here too and is never retried as an empty turn.
 *
 * Bounded, non-overlapping repetition: one pass over the text, no nested
 * quantifiers, so it cannot backtrack on untrusted content.
 */
const DRAFT_BLOCK_PATTERN = /<(summary|analysis|system-reminder)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi;
const DRAFT_TAG_NAMES = ["summary", "analysis", "system-reminder"] as const;
const DRAFT_OPEN_TAG_PATTERN = /^<(summary|analysis|system-reminder)\b[^>]*>([\s\S]*)$/i;
const DRAFT_OPEN_PREFIX_PATTERN = /^<(summary|analysis|system-reminder)\b[^>]*$/i;

function stripCompleteDraftBlocks(text: string): {
  stripped: string;
  hasSubstantialBlock: boolean;
} {
  let hasSubstantialBlock = false;
  // `String.prototype.replace` with a global regex always starts at index 0 and
  // leaves `lastIndex` reset, so no manual state handling is needed.
  const stripped = text.replace(DRAFT_BLOCK_PATTERN, (_match, _tag, inner: string) => {
    if (inner.length >= SYSTEM_ECHO_THRESHOLD) hasSubstantialBlock = true;
    return "";
  });
  return { stripped, hasSubstantialBlock };
}

function hasUndecidedDraftPrefix(stripped: string): boolean {
  const rem = stripped.trimStart();
  if (!rem.startsWith("<")) return false;
  const openMatch = DRAFT_OPEN_TAG_PATTERN.exec(rem);
  if (openMatch) return openMatch[2].length < SYSTEM_ECHO_THRESHOLD;
  if (DRAFT_OPEN_PREFIX_PATTERN.test(rem)) return true;
  const lower = rem.toLowerCase();
  return DRAFT_TAG_NAMES.some((tag) => `<${tag}`.startsWith(lower));
}

/**
 * True when the text carries something a client can use as an answer.
 *
 * Draft/system-echo markup alone does not count: the turn is then "empty" for
 * the flush-empty-retry classifier, so the recovery path can retry it on
 * another connection instead of shipping a degenerate turn. Whitespace-only
 * text does not count either (it used to, via `length > 0`), and neither does a
 * standalone provider tool-rejection banner returned as a 200 assistant turn
 * (#23643), including one left after the draft markup is stripped.
 */
export function hasUsableContentText(contentText: string | null | undefined): boolean {
  const text = typeof contentText === "string" ? contentText : "";
  if (!text.trim()) return false;
  const { stripped, hasSubstantialBlock } = stripCompleteDraftBlocks(text);
  if (hasSubstantialBlock) return true;
  const remaining = stripped.trim();
  return remaining.length > 0 && !TOOL_REJECTION_BANNER_PATTERN.test(remaining);
}

/**
 * Unified "turn with no usable content" classifier (one mechanism, two arms:
 * reasoning-only turn with stop + empty text + non-empty reasoning, and
 * zero-valuable-chunk turn via shared `isEmptyTurnCore`). Legit empty stops
 * (length/tool_calls/content_filter) and tool-call turns are never empty.
 */
export function isUselessEmptyTurn(summary: EmptyTurnSummary): boolean {
  if (LEGIT_EMPTY_TURN_FINISH.has(summary.finishReason)) return false;
  if (summary.toolCallsPresent) return false;
  if (hasUsableContentText(summary.contentText)) return false;
  // Draft-only turn (#17461): the chunks carried content, but only
  // `<summary>`/`<analysis>`/`<system-reminder>` markup, so nothing usable
  // reached the client. The forwarded-chunk / usage arms below would call
  // this a normal turn — it is not.
  if (summary.contentText.trim().length > 0) return true;
  // Reasoning-only arm: non-empty reasoning with no content. The stop gate
  // applies to chat turns (finish=stop disambiguates from mid-stream deltas);
  // Responses translators never set a probe finish reason, so Responses
  // reasoning-only turns (reasoning deltas, no completed/output) take the
  // same arm without the stop requirement.
  if (
    summary.reasoningText.length > 0 &&
    (summary.finishReason === "stop" || summary.finishReason === "")
  )
    return true;
  return isEmptyTurnCore(summary.forwardedValuableChunk, summary.hasValidUsage);
}

/**
 * Which rule judges a buffered turn.
 *
 * - `translated`: the historical classifier (`isUselessEmptyTurn`).
 * - `direct`: the upstream answer reaches the client untranslated in the
 *   chat-completions shape, which the bounded probe reads exactly: the usable
 *   output of the turn decides (`isMuteDirectTurn`).
 *
 * Every other pair (including a same-format claude or gemini pair) keeps the
 * historical classifier.
 */
export type EmptyTurnReplayPath = "translated" | "direct";

export function resolveEmptyTurnReplayPath(
  upstreamFormat: string,
  clientFormat: string
): EmptyTurnReplayPath {
  return upstreamFormat === FORMATS.OPENAI && clientFormat === FORMATS.OPENAI
    ? "direct"
    : "translated";
}

/**
 * The direct-path rule: a turn is mute when it produced neither usable text nor
 * a tool call, whatever number of tokens it spent. `isUselessEmptyTurn` lets a
 * blank turn pass when the upstream reported usage; on the direct path that
 * usage is the cost of the missing answer, so the turn is replayed instead.
 * Legit empty stops (length, tool_calls, content_filter) are never mute.
 */
export function isMuteDirectTurn(summary: EmptyTurnSummary): boolean {
  if (LEGIT_EMPTY_TURN_FINISH.has(summary.finishReason)) return false;
  if (summary.toolCallsPresent) return false;
  return !hasUsableContentText(summary.contentText);
}

/**
 * True when the request's latest turn carries submitted tool results — i.e.
 * this turn is a post-tool continuation, the case where a degenerate empty
 * upstream turn silently breaks an agentic loop (#13600). Only tool results
 * AFTER the most recent assistant turn count: an earlier, already-answered tool
 * exchange in the history must not arm the retry (and its buffering) on every
 * later follow-up. Messages appended after the tool results (a user or system
 * note) keep the turn a continuation. The client body is the reliable signal:
 * it holds the results the client submitted even when a translation step
 * mangled them upstream. Format-agnostic markers: OpenAI `role:"tool"`/
 * `"function"` messages, Claude `tool_result` content blocks, Responses
 * `function_call_output` input items, Gemini `functionResponse` parts.
 */
export function requestFollowsToolCalls(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  const messages = (body as { messages?: unknown }).messages;
  if (Array.isArray(messages)) {
    return hasToolResultAfterLatestAssistant(messages, isChatAssistantTurn, isChatToolResult);
  }
  const input = (body as { input?: unknown }).input;
  if (Array.isArray(input)) {
    return hasToolResultAfterLatestAssistant(
      input,
      isResponsesAssistantItem,
      (item) => readField(item, "type") === "function_call_output"
    );
  }
  const contents = (body as { contents?: unknown }).contents;
  if (Array.isArray(contents)) {
    return hasToolResultAfterLatestAssistant(
      contents,
      (entry) => readField(entry, "role") === "model",
      isGeminiFunctionResponse
    );
  }
  return false;
}

function readField(value: unknown, key: string): unknown {
  return value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined;
}

/** Walk back from the newest entry: a tool result before any assistant turn wins. */
function hasToolResultAfterLatestAssistant(
  entries: unknown[],
  isAssistantTurn: (entry: unknown) => boolean,
  isToolResult: (entry: unknown) => boolean
): boolean {
  for (let index = entries.length - 1; index >= 0; index--) {
    const entry = entries[index];
    if (isToolResult(entry)) return true;
    if (isAssistantTurn(entry)) return false;
  }
  return false;
}

function isChatAssistantTurn(message: unknown): boolean {
  return readField(message, "role") === "assistant";
}

function isChatToolResult(message: unknown): boolean {
  const role = readField(message, "role");
  if (role === "tool" || role === "function") return true;
  const content = readField(message, "content");
  return (
    Array.isArray(content) && content.some((part) => readField(part, "type") === "tool_result")
  );
}

function isResponsesAssistantItem(item: unknown): boolean {
  return readField(item, "role") === "assistant" || readField(item, "type") === "function_call";
}

function isGeminiFunctionResponse(entry: unknown): boolean {
  const parts = readField(entry, "parts");
  return Array.isArray(parts) && parts.some((part) => readField(part, "functionResponse") != null);
}

/** A read that outlived the idle budget, kept distinct from a real chunk. */
const IDLE_READ = Symbol("idle-read");

/**
 * One read under an idle budget. The budget covers the gap between chunks, not
 * the whole turn, so a long generation that keeps producing is never cut short.
 * `idleMs <= 0` keeps the plain unbounded read. The in-flight read is passed
 * in (not re-issued): re-issuing after an expiry would orphan the first read,
 * which still owns the next chunk.
 */
async function readWithinIdleBudget(
  inFlight: Promise<ReadableStreamReadResult<Uint8Array>>,
  idleMs: number
): Promise<ReadableStreamReadResult<Uint8Array> | typeof IDLE_READ> {
  if (idleMs <= 0) return inFlight;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const expiry = new Promise<typeof IDLE_READ>((resolve) => {
    timer = setTimeout(() => resolve(IDLE_READ), idleMs);
  });
  try {
    return await Promise.race([inFlight, expiry]);
  } finally {
    clearTimeout(timer);
  }
}

type ReasoningSettleState = { settling: boolean; until: number };

function createDrainProbe(sourceFormat: string): ProbeAccum | null {
  const state = createProbeState(sourceFormat);
  return state
    ? { state, forwardedValuableChunk: false, finishReason: "", toolCallsPresent: false }
    : null;
}

/** Replay complete buffered lines into the persistent probe; returns the new offset. */
function advanceProbeLines(
  chunks: Uint8Array[],
  total: number,
  probe: ProbeAccum,
  consumed: number,
  targetFormat: string,
  sourceFormat: string
): number {
  const text = decodeSoFar(chunks, total);
  // Whole lines only: the trailing partial segment stays out of the probe
  // until its newline arrives. Slice from \`consumed\`.
  const end = text.endsWith("\n") ? text.length : text.lastIndexOf("\n") + 1;
  if (end <= consumed) return consumed;
  for (const line of text.slice(consumed, end).split("\n")) {
    replayParseLineQuiet(line, targetFormat, sourceFormat, probe);
  }
  return end;
}

function shouldCommitUsefulSummary(
  summary: EmptyTurnSummary,
  reasoningVisible: boolean,
  settle: ReasoningSettleState
): boolean {
  if (!isUsefulSummary(summary, { reasoningVisible })) return false;
  // Content/tool-call summaries commit immediately. Only a reasoning-only
  // summary on a reasoning-visible request gets the 1 ms same-burst settle
  // drain; if nothing usable arrives in that burst the turn commits and later
  // draft/banner frames no longer trigger an empty-turn retry.
  if (!reasoningVisible || summaryContentState(summary) !== "empty") return true;
  const now = Date.now();
  if (settle.until === 0) settle.until = now + REASONING_COMMIT_SETTLE_MS;
  if (now < settle.until) {
    settle.settling = true;
    return false;
  }
  return true;
}

async function drainBoundedChunks(
  reader: ReadableStreamDefaultReader<Uint8Array>,
  maxBytes: number,
  idleMs: number,
  deadlineMs = 0,
  opts?: {
    targetFormat?: string;
    sourceFormat?: string;
    reasoningVisible?: boolean;
  }
): Promise<{
  chunks: Uint8Array[];
  total: number;
  over: boolean;
  idle: boolean;
  earlyPass: boolean;
}> {
  const chunks: Uint8Array[] = [];
  let total = 0;
  let pending: Promise<ReadableStreamReadResult<Uint8Array>> | null = null;
  // Persistent probe: ProbeAccum + consumed-char offset live
  // here, not in a pure per-push function, so the translator state advances
  // exactly like the end-of-turn replay. `consumed` counts chars of whole
  // lines already fed (no re-split of consumed prefix).
  let probe: ProbeAccum | null = null;
  let consumed = 0;
  const targetFormat = opts?.targetFormat ?? "";
  const sourceFormat = opts?.sourceFormat ?? "";
  // Probe cadence: probe every push while cheap; when the buffer is already
  // large without content, check every 16th push (worst case bounded ~2x
  // the end summary on content-free turns — measured 2.15x all-push at
  // 156 KB). Content turns stop at the first fragment, so
  // cadence only affects content-free turns (which never early-pass).
  const FIRST_USEFUL_CHUNK_CADENCE = 16;
  const FIRST_USEFUL_CHUNK_BULK_BYTES = 64_000;
  let pushes = 0;
  const reasoningVisible = opts?.reasoningVisible === true;
  const settle: ReasoningSettleState = { settling: false, until: 0 };
  for (;;) {
    // A single in-flight read spans idle expiries: an expired budget never
    // orphans the read that still owns the next chunk.
    if (!pending) pending = reader.read();
    const wasSettling = settle.settling;
    const read = await readWithinIdleBudget(
      pending,
      settle.settling ? REASONING_COMMIT_SETTLE_MS : idleMs
    );
    if (read === IDLE_READ) {
      if (wasSettling) {
        void reader.cancel().catch(() => undefined);
        return { chunks, total, over: false, idle: false, earlyPass: true };
      }
      // An open reasoning item means the model is still working, not stalled:
      // keep draining under the absolute ceiling instead of judging a mute
      // turn now. The counter below deliberately over-matches (unpaired adds
      // stay "open"): biasing toward continuing is the safe direction.
      if (deadlineMs > 0 && Date.now() < deadlineMs && hasOpenReasoning(decodeSoFar(chunks, total)))
        continue;
      return { chunks, total, over: false, idle: true, earlyPass: false };
    }
    const { done, value } = read;
    pending = null;
    if (done) {
      if (wasSettling || settle.settling) {
        return { chunks, total, over: false, idle: false, earlyPass: true };
      }
      break;
    }
    if (!value) continue;
    total += value.byteLength;
    if (total > maxBytes) return { chunks, total, over: true, idle: false, earlyPass: false };
    chunks.push(value);
    pushes += 1;
    try {
      if (!probe) {
        probe = createDrainProbe(sourceFormat);
        if (!probe) continue;
      }
      // Skip the probe on bulk content-free stretches (every push is
      // checked while the buffer is small or right after the cadence tick).
      // `done` is handled by the normal loop exit below, not here.
      const bulk = total >= FIRST_USEFUL_CHUNK_BULK_BYTES;
      if (bulk && pushes % FIRST_USEFUL_CHUNK_CADENCE !== 0) continue;
      settle.settling = false;
      consumed = advanceProbeLines(chunks, total, probe, consumed, targetFormat, sourceFormat);
      const summary = buildProbeSummary(probe);
      if (!shouldCommitUsefulSummary(summary, reasoningVisible, settle)) continue;
      // Stop WITHOUT awaiting cancel: the clone is dropped and its reader
      // released in `finally`; awaiting cancel here can hang when the
      // producer only serves pull() on demand (the pending pull never
      // resolves). Same fire-and-forget motif as the idle branch below.
      void reader.cancel().catch(() => undefined);
      return { chunks, total, over: false, idle: false, earlyPass: true };
    } catch {
      // Doubt → keep draining: the predicate never produces a retry,
      // and must never throw the bounded read into the `error` branch.
    }
  }
  return { chunks, total, over: false, idle: false, earlyPass: false };
}

/** Best-effort decode of chunks drained so far, for the open-reasoning check. */
function decodeSoFar(chunks: Uint8Array[], total: number): string {
  return concatChunks(chunks, total) ?? "";
}

function concatChunks(chunks: Uint8Array[], total: number): string | null {
  try {
    const out = new Uint8Array(total);
    let offset = 0;
    for (const chunk of chunks) {
      out.set(chunk, offset);
      offset += chunk.byteLength;
    }
    return new TextDecoder().decode(out);
  } catch {
    return null;
  }
}

/**
 * True while a reasoning item is open in the raw buffered text: a
 * `response.output_item.added` carrying a reasoning/thinking item with no
 * matching close (`output_item.done`, `response.completed`/`failed`, or
 * stream end) yet. Substring scan only — never parses, so truncated JSON is
 * fine. A global counter (not per-item pairing): unpaired adds stay "open",
 * biasing toward continuing the read, which is the safe direction.
 */
export function hasOpenReasoning(text: string): boolean {
  if (!text) return false;
  let open = 0;
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const data = trimmed.slice(5);
    if (
      data.includes("response.output_item.added") &&
      /"type"\s*:\s*"(?:reasoning|thinking)"/.test(data)
    ) {
      open += 1;
    } else if (
      data.includes("response.output_item.done") ||
      data.includes("response.completed") ||
      data.includes("response.failed") ||
      data.trim() === "[DONE]"
    ) {
      if (open > 0) open -= 1;
    }
  }
  return open > 0;
}

export type BoundedReadOutcome =
  | { kind: "text"; text: string }
  // Early useful fragment: the bounded read stopped at the first
  // content/tool fragment and cancelled the clone; the original is piped.
  | { kind: "early-pass" }
  // Over the byte cap, no body, or undecodable: not classifiable, pass it through.
  | { kind: "skipped" }
  // The body threw while being read (e.g. the upstream dropped the connection
  // after its headers): nothing usable was delivered.
  | { kind: "error" }
  // The body stopped producing without closing or erroring: buffering can never
  // end on its own. `text` is whatever had been buffered when the budget ran
  // out, so a stalled turn is judged on its content like any other.
  | { kind: "idle"; text: string };

/**
 * Bounded read of a `Response` body: streams chunks through a reader with a
 * byte counter and abandons past `maxBytes` (`skipped` = fall back to the
 * normal path). Never a full `text()` read: a large valid turn is abandoned
 * without ever being fully buffered. A body that throws while being read is
 * reported as `error`, distinct from `skipped`, so the caller can treat a
 * dropped stream like an empty turn. `idleMs` bounds the gap between chunks —
 * without it a stream that stops producing without closing buffers forever,
 * since this read owns no other deadline and runs before the client pipe (and
 * its idle watchdog) exists. The consumed clone is discarded by the caller; the
 * piped original is untouched.
 */
export async function readBoundedResponseOutcome(
  response: Response,
  maxBytes: number,
  idleMs = 0,
  opts?: {
    maxTotalMs?: number;
    targetFormat?: string;
    sourceFormat?: string;
    reasoningVisible?: boolean;
  }
): Promise<BoundedReadOutcome> {
  const clone = response.clone();
  if (!clone.body) return { kind: "skipped" };
  const reader = clone.body.getReader();
  // Absolute ceiling for the continued read while reasoning stays open.
  // Internal default (never propagated from the per-request policy, so the
  // frozen caller needs no change); 0 keeps the historical behavior.
  // Wall-clock deadline: a backward NTP step can only stretch, never cut,
  // a reasoning wait — negligible over this span.
  const options = opts ?? {};
  const maxTotalMs = options.maxTotalMs ?? STREAM_READINESS_MAX_TIMEOUT_MS;
  const deadlineMs = maxTotalMs > 0 ? Date.now() + maxTotalMs : 0;
  try {
    const { chunks, total, over, idle, earlyPass } = await drainBoundedChunks(
      reader,
      maxBytes,
      idleMs,
      deadlineMs,
      {
        targetFormat: options.targetFormat,
        sourceFormat: options.sourceFormat,
        reasoningVisible: options.reasoningVisible,
      }
    );
    if (earlyPass) {
      // Checked FIRST, before idle/over: the clone was already
      // cancel-requested at the stop point (fire-and-forget); releaseLock
      // in `finally` below. No await here (see stop point).
      return { kind: "early-pass" };
    }
    if (idle) {
      // Never awaited: this branch exists because the stream stopped answering.
      void reader.cancel().catch(() => undefined);
      return { kind: "idle", text: concatChunks(chunks, total) ?? "" };
    }
    if (over) {
      // A clone branch cancel only settles once the original is read or cancelled: never await
      // it — the original is piped to the client below.
      void reader.cancel().catch(() => undefined);
      return { kind: "skipped" };
    }
    const text = concatChunks(chunks, total);
    return text === null ? { kind: "skipped" } : { kind: "text", text };
  } catch {
    return { kind: "error" };
  } finally {
    try {
      reader.releaseLock();
    } catch {
      // best-effort
    }
  }
}

// Discriminated by a string, not a boolean literal: a boolean discriminant does not
// narrow under every tsconfig in this repo (the API-route check is one of them).
export type BufferedTurnVerdict =
  { kind: "retry"; reason: string } | { kind: "pass"; why: string; idlePass?: true };

/** Max chars of the free-text verdict reason kept in the one-line verdict log. */
export const BUFFERED_VERDICT_LOG_REASON_MAX = 180;

export type BufferedVerdictLogLevel = "info" | "warn";

/**
 * Presentation-only verdict log line (no I/O, no mutation): one bounded line
 * per verdict with correlation identifiers. `warn` only for an anomalous
 * pass on a stalled turn (`idlePass`); everything else is `info`. Never
 * receives turn content — only the short verdict reason, truncated.
 */
export function formatBufferedVerdictLog(
  verdict: BufferedTurnVerdict,
  correlationId: string | null,
  traceId: string
): { level: BufferedVerdictLogLevel; line: string } {
  const idle = verdict.kind === "pass" && verdict.idlePass === true;
  const reason = verdict.kind === "pass" ? verdict.why : verdict.reason;
  // Collapse newlines first so the line guarantee is structural, not hostage
  // to future reason literals: the verdict log is always exactly one line.
  const flattened = reason.replace(/\s*\n\s*/g, " ");
  const clipped =
    flattened.length > BUFFERED_VERDICT_LOG_REASON_MAX
      ? `${flattened.slice(0, BUFFERED_VERDICT_LOG_REASON_MAX)}…`
      : flattened;
  const cid = correlationId && correlationId.length > 0 ? correlationId : "none";
  return {
    level: idle ? "warn" : "info",
    line: `verdict=${verdict.kind} idle=${idle ? "yes" : "no"} correlationId=${cid} trace=${traceId} ${clipped}`,
  };
}

/** Retry reason of a turn ChatGPT refused because the account's plan is spent (#23854). */
export const CHATGPT_QUOTA_RETRY_REASON = "ChatGPT Subscription Sharing usage limit reached";

/**
 * True when the buffered upstream stream ended in ChatGPT's Subscription Sharing
 * refusal. The account is spent, so the turn may only go to another account (#23854).
 */
function hasChatGPTSubscriptionSharingQuotaFrame(text: string): boolean {
  return text.split(/\r?\n\r?\n/).some(isChatGPTSubscriptionSharingQuotaFrame);
}

function classifyBufferedStreamVerdict(
  text: string,
  targetFormat: string,
  clientFormat: string
): BufferedTurnVerdict | null {
  // A Gemini parser rejection ends the turn with a transient finish; the loop replays it once.
  if (
    wantsGeminiTransientFinishRetry(targetFormat, clientFormat) &&
    textHasGeminiTransientFinish(text)
  ) {
    return { kind: "retry", reason: TRANSIENT_FINISH_RETRY_REASON };
  }
  return null;
}

/**
 * Decide from a bounded read whether the buffered turn deserves a retry: an
 * empty turn, or a stream that dropped before anything reached the client
 * (unless the client itself went away). Every other outcome passes through.
 */
export function judgeBufferedTurn(
  read: BoundedReadOutcome,
  targetFormat: string,
  clientFormat: string,
  clientAborted: boolean
): BufferedTurnVerdict {
  if (read.kind === "skipped") {
    return { kind: "pass", why: "not classified (over the buffer cap or unreadable)" };
  }
  // Early useful fragment: a pass without the idle marker (the turn
  // never stalled — it was stopped because content was already there).
  if (read.kind === "early-pass") {
    return { kind: "pass", why: "turn already carries usable content" };
  }
  if (read.kind === "idle") {
    if (clientAborted) {
      return { kind: "pass", why: "stream stalled after the client went away" };
    }
    // Same classifier as the content watchdog: a stalled turn the watchdog
    // would kill must never be passed through. The translated replay below
    // cannot decide this — its catch-all keeps every Responses item, so it
    // calls even a mute turn usable. Only raw useful content passes.
    if (!hasUsefulStreamContent(read.text)) {
      return { kind: "retry", reason: "stream stalled before any usable output" };
    }
    return { kind: "pass", why: "stalled turn already carries usable content", idlePass: true };
  }
  if (read.kind === "error") {
    return clientAborted
      ? { kind: "pass", why: "stream dropped after the client went away" }
      : { kind: "retry", reason: "stream dropped before any output" };
  }
  const specialVerdict = classifyBufferedStreamVerdict(read.text, targetFormat, clientFormat);
  if (specialVerdict) return specialVerdict;
  const summary = summarizeReplayedUpstreamTurn(read.text, targetFormat, clientFormat);
  if (!summary) return { kind: "pass", why: "turn could not be summarized" };
  // The replay path picks the rule: the direct path judges the usable output,
  // every other path keeps the historical classifier.
  const mute =
    resolveEmptyTurnReplayPath(targetFormat, clientFormat) === "direct"
      ? isMuteDirectTurn(summary)
      : isUselessEmptyTurn(summary);
  if (!mute) return { kind: "pass", why: "turn has usable content" };
  const spent = hasChatGPTSubscriptionSharingQuotaFrame(read.text);
  return { kind: "retry", reason: spent ? CHATGPT_QUOTA_RETRY_REASON : "empty turn" };
}

/** Text of a bounded read, or null when the body was skipped or failed. */
export async function readBoundedResponseText(
  response: Response,
  maxBytes: number,
  idleMs = 0
): Promise<string | null> {
  const outcome = await readBoundedResponseOutcome(response, maxBytes, idleMs);
  return outcome.kind === "text" ? outcome.text : null;
}

/** The `getProviderCredentials` positional signature, as far as the retry uses it. */
type RetryCredentialSelector = (
  provider: string,
  excludeConnectionId: string | null,
  allowedConnections: string[] | null,
  requestedModel: string | null,
  options?: { excludeConnectionIds?: string[] | null }
) => Promise<unknown>;

type RetryConnectionList = ReadonlySet<string> | readonly string[] | null;

function normalizedConnectionIds(value: RetryConnectionList | undefined): string[] {
  if (!value) return [];
  return Array.from(value)
    .filter((id) => id.trim().length > 0)
    .map((id) => id.trim());
}

/** The routing constraints of the original selection that the retry has to keep. */
export type RetryRouting = {
  leased: boolean;
  forcedConnectionId: string | null;
  apiKey: { allowedConnections?: unknown; allowedQuotas?: unknown } | null;
};

function nonEmptyIds(value: unknown): string[] | null {
  if (!Array.isArray(value)) return null;
  const ids = value.filter((id): id is string => typeof id === "string" && id.trim().length > 0);
  return ids.length > 0 ? ids : null;
}

/**
 * Credentials for the next empty-turn retry, or null when no connection can take
 * it. A managed lease, a pinned connection (`x-omniroute-connection` or a combo
 * step pin) and a quota-scoped key (whose pool is not known here) replay the
 * connection that served the turn: the lease fence refuses any other connection,
 * and the others are routing constraints the retry must not escape. Otherwise
 * the connection that just returned the empty turn is excluded first, inside the
 * key's connection allowlist; connections already marked failover-only for this
 * request stay excluded from both picks. When nothing else is eligible the
 * normal selection runs again, so a single untouched slot still replays itself.
 */
export async function pickEmptyTurnRetryCredentials(
  select: RetryCredentialSelector,
  input: RetryRouting & {
    provider: string;
    model: string | null;
    current: Record<string, unknown>;
    usedConnectionIds?: RetryConnectionList;
  }
): Promise<Record<string, unknown> | null> {
  if (input.leased || input.forcedConnectionId || nonEmptyIds(input.apiKey?.allowedQuotas)) {
    return input.current;
  }
  const allowed = nonEmptyIds(input.apiKey?.allowedConnections);
  const usedIds = normalizedConnectionIds(input.usedConnectionIds);
  const used = new Set(usedIds);
  const pick = async (excludeConnectionId: string | null) => {
    const creds = asRecord(
      await select(input.provider, excludeConnectionId, allowed, input.model, {
        excludeConnectionIds: usedIds,
      }).catch(() => null)
    );
    const connectionId = typeof creds?.connectionId === "string" ? creds.connectionId : null;
    if (!connectionId || used.has(connectionId)) return null;
    return creds;
  };
  const currentId =
    typeof input.current.connectionId === "string" ? input.current.connectionId : null;
  return (await pick(currentId)) ?? (currentId ? pick(null) : null);
}

/**
 * Point `target` at `next` in place and return the undo. The retry has to run on
 * the new credentials, but every fallback keeps the original response, and
 * `target` must keep describing the connection that served it.
 */
export function swapCredentialsInPlace(
  target: Record<string, unknown>,
  next: Record<string, unknown>
): () => void {
  if (next === target) return () => undefined;
  const previous = { ...target };
  Object.assign(target, next);
  return () => {
    for (const key of Object.keys(target)) {
      if (!Object.hasOwn(previous, key)) delete target[key];
    }
    Object.assign(target, previous);
  };
}

type ProbeAccum = {
  state: Record<string, unknown>;
  forwardedValuableChunk: boolean;
  finishReason: string;
  toolCallsPresent: boolean;
};

function asRecord(value: unknown): Record<string, unknown> | null {
  return !!value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function firstChoiceOf(rec: Record<string, unknown>): Record<string, unknown> | null {
  if (!Array.isArray(rec.choices)) return null;
  return asRecord(rec.choices[0]);
}

function choiceDelta(rec: Record<string, unknown>): Record<string, unknown> | null {
  const choice = firstChoiceOf(rec);
  if (!choice) return null;
  return asRecord(choice.delta);
}

function createProbeState(sourceFormat: string): Record<string, unknown> | null {
  try {
    return {
      ...(initState(sourceFormat) as Record<string, unknown>),
      accumulatedContent: "",
      accumulatedReasoning: "",
    };
  } catch {
    return null;
  }
}

function appendText(state: Record<string, unknown>, key: string, text: string): void {
  if (state[key] === undefined || !text) return;
  state[key] = String(state[key]) + text;
}

function accumulateRawChunk(parsed: Record<string, unknown>, probe: ProbeAccum): void {
  const rawDelta = choiceDelta(parsed);
  const content = rawDelta?.content;
  if (typeof content === "string" && content) {
    appendText(probe.state, "accumulatedContent", content);
  }
  const reasoning = getReadableReasoningValue(rawDelta ?? {});
  if (reasoning) appendText(probe.state, "accumulatedReasoning", reasoning);
}

function sanitizeForVerdict(item: unknown, sourceFormat: string): Record<string, unknown> | null {
  const rec = asRecord(item);
  if (!rec) return null;
  const isResponsesEvent =
    typeof rec?.event === "string" && (rec.event as string).startsWith("response.");
  if (sourceFormat === FORMATS.OPENAI && !isResponsesEvent) {
    return sanitizeStreamingChunk(rec) as Record<string, unknown>;
  }
  return rec;
}

function accumulateHubContent(rec: Record<string, unknown>, probe: ProbeAccum): string {
  const delta = choiceDelta(rec);
  const content = delta && typeof delta.content === "string" ? delta.content : "";
  if (content) appendText(probe.state, "accumulatedContent", content);
  return content;
}

function accumulateHubReasoning(rec: Record<string, unknown>, probe: ProbeAccum): string {
  const readable = getReadableReasoningValue(rec);
  const delta = choiceDelta(rec);
  const anyReasoning = readable || getAnyReasoningValue(delta ?? {});
  if (anyReasoning) appendText(probe.state, "accumulatedReasoning", anyReasoning);
  return readable;
}

function scanSiblingReasoning(translated: unknown[], item: unknown, probe: ProbeAccum): void {
  for (const sib of translated) {
    if (!sib || typeof sib !== "object" || Array.isArray(sib) || sib === item) continue;
    const sibDelta = choiceDelta(sib as Record<string, unknown>);
    const sibReasoning = getReadableReasoningValue(sibDelta ?? {});
    if (sibReasoning) appendText(probe.state, "accumulatedReasoning", sibReasoning);
    if (sibReasoning) probe.forwardedValuableChunk = true;
  }
}

function recordValuableItem(rec: Record<string, unknown>, probe: ProbeAccum): void {
  probe.forwardedValuableChunk = true;
  const choice = firstChoiceOf(rec);
  const finish = choice?.finish_reason;
  if (typeof finish === "string" && finish) probe.finishReason = finish;
  const delta = choice ? asRecord(choice.delta) : null;
  const toolCalls = delta?.tool_calls;
  if (Array.isArray(toolCalls) && toolCalls.length > 0) probe.toolCallsPresent = true;
}

function classifyTranslatedItem(
  item: unknown,
  translated: unknown[],
  sourceFormat: string,
  probe: ProbeAccum
): void {
  const rec = sanitizeForVerdict(item, sourceFormat);
  if (!rec) return;
  accumulateHubContent(rec, probe);
  const hubReasoning = accumulateHubReasoning(rec, probe);
  if (!hubReasoning && Array.isArray(translated)) {
    scanSiblingReasoning(translated, item, probe);
  }
  if (!hasValuableContent(rec, sourceFormat)) return;
  recordValuableItem(rec, probe);
}

function replayParseLine(
  line: string,
  targetFormat: string,
  sourceFormat: string,
  probe: ProbeAccum
): void {
  const trimmed = line.trim();
  if (!trimmed) return;
  const parsedLine = parseSSELine(trimmed);
  if (!parsedLine || (parsedLine as Record<string, unknown>).done) return;
  const parsed = parsedLine as Record<string, unknown>;
  // Same-format replay returns the chunk unchanged, and the hub accumulation
  // below reads its delta; accumulating the raw delta too would double every
  // content fragment (`Could not Could not execute...`) and hide a split
  // banner from the classifier.
  if (sourceFormat !== targetFormat) accumulateRawChunk(parsed, probe);
  let translated: unknown;
  try {
    translated = translateResponse(
      targetFormat,
      sourceFormat,
      parsed as Record<string, unknown>,
      probe.state
    );
  } catch {
    return;
  }
  if (!Array.isArray(translated)) return;
  for (const item of translated) {
    classifyTranslatedItem(item, translated, sourceFormat, probe);
  }
}

function replayFlush(targetFormat: string, sourceFormat: string, probe: ProbeAccum): void {
  try {
    const flushed = translateResponse(targetFormat, sourceFormat, null, probe.state);
    if (!Array.isArray(flushed)) return;
    for (const item of flushed) {
      const rec = asRecord(item);
      if (rec && hasValuableContent(rec, sourceFormat)) {
        probe.forwardedValuableChunk = true;
      }
    }
  } catch {
    // Flush failure is conservative: keep what the chunks already told us
  }
}

function buildProbeSummary(probe: ProbeAccum): EmptyTurnSummary {
  return {
    finishReason:
      probe.finishReason ||
      (typeof probe.state.finishReason === "string" ? probe.state.finishReason : ""),
    contentText:
      typeof probe.state.accumulatedContent === "string" ? probe.state.accumulatedContent : "",
    reasoningText:
      typeof probe.state.accumulatedReasoning === "string" ? probe.state.accumulatedReasoning : "",
    forwardedValuableChunk: probe.forwardedValuableChunk,
    hasValidUsage: hasValidUsage(probe.state.usage as never),
    toolCallsPresent:
      probe.toolCallsPresent ||
      (probe.state.toolCalls instanceof Map && probe.state.toolCalls.size > 0),
  };
}

/**
 * Classification of the incremental summary's content channel.
 *
 * #17461: draft-only content (`<summary>`/`<analysis>` markup) is not usable
 * content, so it must not end the read early and hide the turn from the
 * judge. #23643: a standalone tool-rejection banner (or a buffered prefix that
 * can still become one) is likewise not usable, so the completed-turn
 * classifier has to see it to arm the empty-turn retry.
 */
type SummaryContentState = "usable" | "held" | "empty";

function summaryContentState(summary: EmptyTurnSummary): SummaryContentState {
  if (summary.toolCallsPresent) return "usable";
  const text = typeof summary.contentText === "string" ? summary.contentText : "";
  if (!text.trim()) return "empty";
  const { stripped, hasSubstantialBlock } = stripCompleteDraftBlocks(text);
  if (hasSubstantialBlock) return "usable";
  const remaining = stripped.trim();
  if (!remaining || hasUndecidedDraftPrefix(stripped)) return "held";
  if (isToolRejectionBannerOrPrefix(remaining)) return "held";
  return "usable";
}

/**
 * Pure early-stop predicate: true once an incremental summary carries usable
 * content, a tool call, or a client-visible reasoning frame (#23897).
 *
 * The empty-turn retry loop runs before anything is exposed to the client, so
 * early-passing a reasoning-only summary commits the turn before it reaches the
 * wire. For reasoning-first turns that intentionally trades empty-turn retry
 * coverage (including later draft/banner/transient-finish recovery) for
 * first-byte latency; callers opt in only for requests whose client projection
 * actually shows reasoning (#23897).
 */
export function isUsefulSummary(
  summary: EmptyTurnSummary | null,
  options: { reasoningVisible?: boolean } = {}
): boolean {
  if (!summary) return false;
  const content = summaryContentState(summary);
  if (content === "usable") return true;
  if (content === "held" || options.reasoningVisible !== true) return false;
  const reasoning = typeof summary.reasoningText === "string" ? summary.reasoningText : "";
  return stripInternalReasoningPlaceholder(reasoning).trim().length > 0;
}

/**
 * Quiet SSE line parse for the incremental probe: same shape as
 * `parseSSELine` (`trimStart` + ANSI strip + `data:` guard, so
 * terminal-redraw-prefixed frames resolve identically) but with
 * `logWarning: false`, so truncated mid-chunk lines never spam the console
 * on the hot per-push path.
 */
function parseSSELineQuiet(line: string): Record<string, unknown> | null {
  if (!line) return null;
  const trimmed = line.trimStart();
  const clean = stripAnsiCodes(trimmed);
  if (!clean.startsWith("data:")) return null;
  return parseSSEDataPayload(clean.slice(5), { logWarning: false }) as Record<
    string,
    unknown
  > | null;
}

/**
 * Incremental twin of `replayParseLine` for the persistent probe: replays
 * one already-whole line. Truncated lines never reach it (kept out of the
 * probe until their newline arrives), so no WARN and no double translate.
 */
function replayParseLineQuiet(
  line: string,
  targetFormat: string,
  sourceFormat: string,
  probe: ProbeAccum
): void {
  const trimmed = line.trim();
  if (!trimmed) return;
  const parsedLine = parseSSELineQuiet(trimmed);
  if (!parsedLine || (parsedLine as Record<string, unknown>).done) return;
  const parsed = parsedLine as Record<string, unknown>;
  if (sourceFormat !== targetFormat) accumulateRawChunk(parsed, probe);
  let translated: unknown;
  try {
    translated = translateResponse(
      targetFormat,
      sourceFormat,
      parsed as Record<string, unknown>,
      probe.state
    );
  } catch {
    return;
  }
  if (!Array.isArray(translated)) return;
  for (const item of translated) {
    classifyTranslatedItem(item, translated, sourceFormat, probe);
  }
}

/**
 * Replay buffered upstream SSE bytes through a disposable translator and
 * summarize the turn for `isUselessEmptyTurn`. Same translator entries as the
 * live transform (`translateResponse` + `initState`), no client output.
 * Returns null when the body is not classifiable (conservative: no retry).
 */
export function summarizeReplayedUpstreamTurn(
  text: string,
  targetFormat: string,
  sourceFormat: string
): EmptyTurnSummary | null {
  const state = createProbeState(sourceFormat);
  if (!state) return null;
  const probe: ProbeAccum = {
    state,
    forwardedValuableChunk: false,
    finishReason: "",
    toolCallsPresent: false,
  };
  try {
    for (const line of text.split("\n")) {
      replayParseLine(line, targetFormat, sourceFormat, probe);
    }
    replayFlush(targetFormat, sourceFormat, probe);
  } catch {
    return null;
  }
  return buildProbeSummary(probe);
}
