import { transformStreamWithCancel } from "../../open-sse/utils/cancelableTransformStream.ts";
import { resolveStreamIndices } from "./streamIndices";
import { createResponsesSseText } from "./responsesSseText";
import { withoutLogprobs } from "./responseLogprobs";
import {
  IN_PLACE_METADATA_KEYS,
  isTelemetryMetadataPath,
  shouldSkipSseMetering,
} from "./sseMetadataKeys";
import { createMetadataHold, type MetadataHold, type MetadataWindow } from "./sseMetadataHold";
import { escapePathSegment, type FieldCategory } from "./sseTextFields";
import { createToolCallOrder } from "./sseToolCallOrder";
import type { Choice } from "./sseTextBuffers";

export { escapePathSegment };
export type { FieldCategory };

// Keys that always map to a fixed category, regardless of where they appear in the chunk.
const FIXED_CATEGORY_MAP: Record<string, FieldCategory> = {
  reasoning: "reasoning",
  thinking: "reasoning",
  reasoning_content: "reasoning",
  arguments: "toolArgs",
  partial_json: "partialJson",
};

// A chunk carries the refusal of the model next to its `content`. It is text for the reader, but
// it leaves in its own field. Anywhere else (a tool argument) the name means other data.
function fixedCategory(key: string, location: EnvelopeLocation): FieldCategory | undefined {
  if (key === "refusal" && location === "reply") return "refusal";
  return FIXED_CATEGORY_MAP[key];
}

// System/protocol metadata keys that must never be routed through the PII processor or
// buffer, no matter which JSON shape they appear in. Shared by the real-time sanitizeObject
// pass (below) and streamingPiiTransform.ts's onFlush generic-fallback branch — the two
// copies of this list had drifted (see issue #13488): neither one listed `provider`,
// `native_finish_reason`, or the `reasoning_details[].format` field, so those OpenRouter
// metadata strings fell through to the default "content" category and got spliced into the
// same sliding-window buffer as the actual answer text.
export const METADATA_KEYS = new Set([
  "id",
  "model",
  "object",
  "created",
  "finish_reason",
  "finishReason",
  "native_finish_reason",
  "role",
  "type",
  "index",
  "stop_reason",
  "stop_sequence",
  "system_fingerprint",
  "service_tier",
  "usage",
  // Usage provenance (#20271) rides next to `usage`. Its string fields ("unknown",
  // "estimated", "observed_characters") are metadata, not answer text: buffering them
  // spliced them into the flushed tail of the reply.
  "usage_evidence",
  "tokens_per_second",
  "cost_in_usd_ticks",
  "prompt_tokens",
  "completion_tokens",
  "total_tokens",
  "input_tokens",
  "output_tokens",
  "logprobs",
  "refusal",
  "name",
  "event",
  "provider",
  "format",
  // OpenAI Responses API protocol identifiers / opaque blobs (#15507): never user text.
  "call_id",
  "item_id",
  "obfuscation",
  "encrypted_content",
  "response_id",
  "previous_response_id",
  "status",
  // Anthropic usage / thinking-signature metadata and non-standard OpenAI-compatible
  // request ids (#18006): opaque strings, never answer text. Treating them as content
  // spliced them into the next real text delta.
  "inference_geo",
  "speed",
  "signature",
  "request_id",
  // Mistral anti token-length side-channel padding (#19293): random alphabet/digit runs
  // attached to every streamed chunk since 2025-08-27 (Mistral changelog). Not answer
  // text; routing it to content spliced padding into the next real text delta.
  "p",
]);

/**
 * Envelope traversal context relative to the JSON SSE event root:
 * - `"root"`: top-level SSE JSON event object (or elements of a root JSON array).
 * - `"message"` | `"response"` | `"x_groq"`: direct top-level envelope containers that
 *   legitimately own a metering `usage` object (Claude `message_start.message`, Responses
 *   `response.completed.response`, Groq `x_groq`).
 * - `"choice"` | `"reply"`: a Chat Completions `choices[]` entry, and its `delta` or `message`.
 * - `"payload"`: anywhere deeper (e.g. Claude `content_block.input`,
 *   Gemini `candidates[].content.parts[].functionCall.args`, tool outputs, user data).
 */
export type EnvelopeLocation =
  "root" | "message" | "response" | "x_groq" | "choice" | "reply" | "payload";

const ENVELOPE_USAGE_CONTAINERS = new Set<EnvelopeLocation>(["message", "response", "x_groq"]);

/** Advance envelope location when stepping from `location` into property `key`. */
export function nextEnvelopeLocation(
  location: EnvelopeLocation,
  key: string,
  isArray = false
): EnvelopeLocation {
  if (isArray) return location;
  if (location === "root" && (key === "message" || key === "response" || key === "x_groq")) {
    return key;
  }
  if (location === "root" && key === "choices") return "choice";
  if (location === "choice" && (key === "delta" || key === "message")) return "reply";
  return "payload";
}

/**
 * True when an object/array property at `location` is a real envelope metering/telemetry
 * or infrastructure subtree rather than model-generated or tool-input payload (#22303, #24564).
 *
 * Scoped strictly by path from the event root so nested tool inputs or payload fields
 * (e.g. `tool_use.input.usage_evidence`, `tool_use.input.message.usage`,
 * `tool_use.input.routing`, `tool_use.input.latency_checkpoint`) stay traversed and
 * redacted while root envelope `usage` / `usageMetadata` / `timings` / `usage_evidence` /
 * `usageEvidence` / `routing` / `latency_checkpoint` subtrees (and `usage` /
 * `usage_evidence` / `usageEvidence` under `message` / `response` / `x_groq`) are never
 * buffered into `delta.content`.
 */
export function isMetadataSubtree(key: string, location: EnvelopeLocation = "payload"): boolean {
  if (location === "root") {
    return (
      key === "usage" ||
      key === "usageMetadata" ||
      key === "timings" ||
      key === "usage_evidence" ||
      key === "usageEvidence" ||
      key === "routing" ||
      key === "latency_checkpoint"
    );
  }
  if (ENVELOPE_USAGE_CONTAINERS.has(location)) {
    return key === "usage" || key === "usage_evidence" || key === "usageEvidence";
  }
  return false;
}

// Anthropic Messages SSE frames. Their streamed text lives at fixed paths (block text,
// thinking summary, tool-input JSON) and only those paths enter the rolling buffers. The
// generic walker buffered every unknown string as content and spliced it into the next
// text delta; the other strings of these frames are redacted where they sit instead.
const CLAUDE_EVENT_TYPES = new Set([
  "message_start",
  "content_block_start",
  "content_block_delta",
  "content_block_stop",
  "message_delta",
  "message_stop",
  "ping",
]);

export function isClaudeStreamEvent(json: any): boolean {
  return !!json && typeof json.type === "string" && CLAUDE_EVENT_TYPES.has(json.type);
}

type ClaudeStreamedPath = { holder: any; field: string; category: FieldCategory };

// The fields of a Claude frame that stream through the rolling buffers.
function claudeStreamedPaths(json: any): ClaudeStreamedPath[] {
  if (json.type === "content_block_start") {
    const holder = json.content_block;
    return [
      { holder, field: "text", category: "content" },
      { holder, field: "thinking", category: "reasoning" },
    ];
  }
  if (json.type !== "content_block_delta") return [];
  const holder = json.delta;
  if (holder?.type === "text_delta") return [{ holder, field: "text", category: "content" }];
  if (holder?.type === "thinking_delta") {
    return [{ holder, field: "thinking", category: "reasoning" }];
  }
  if (holder?.type === "input_json_delta") {
    return [{ holder, field: "partial_json", category: "partialJson" }];
  }
  return [];
}

// Protocol tokens of Claude frames that METADATA_KEYS does not cover: a redaction hit on
// one would corrupt it (`tool_use_id` links a result to its call, `encrypted_index` and a
// `redacted_thinking` block are opaque blobs the client sends back verbatim).
// The deferred-bytes ceiling has to fail closed even when the caller supplies a window but no
// number: an unbounded queue is the failure this cap exists to prevent.
const DEFAULT_MAX_DEFERRED_BYTES = 64 * 1024;

const CLAUDE_OPAQUE_KEYS = new Set(["tool_use_id", "encrypted_index"]);

// Redact every other string of a Claude frame in place (search results, citations, tool
// input), without touching the buffers. The coverage matches the generic walker: a metadata
// key skips a string value only, and any object or array under it is still walked, because
// tool input can use those names for its own data.
function redactClaudeFrameStrings(
  obj: any,
  streamed: ClaudeStreamedPath[],
  redact: (holder: any, key: string, path: string, metadata: boolean) => void,
  hasMetadataWindow: boolean,
  path = "",
  inMetadata = false,
  parentKey = "",
  location: EnvelopeLocation = "root"
): void {
  if (!obj || typeof obj !== "object" || obj.type === "redacted_thinking") return;
  const isArray = Array.isArray(obj);
  for (const key of Object.keys(obj)) {
    if (CLAUDE_OPAQUE_KEYS.has(key)) continue;
    if (streamed.some((entry) => entry.holder === obj && entry.field === key)) continue;
    redactClaudeFrameEntry(
      obj,
      key,
      streamed,
      redact,
      hasMetadataWindow,
      path,
      inMetadata,
      parentKey,
      location,
      isArray
    );
  }
}

function redactClaudeFrameEntry(
  obj: any,
  key: string,
  streamed: ClaudeStreamedPath[],
  redact: (holder: any, key: string, path: string, metadata: boolean) => void,
  hasMetadataWindow: boolean,
  path: string,
  inMetadata: boolean,
  parentKey: string,
  location: EnvelopeLocation,
  isArray: boolean
): void {
  const childPath = path ? `${path}/${escapePathSegment(key)}` : escapePathSegment(key);
  // Only the keys that can carry a credential take the window. Other metadata (id, signature,
  // request_id) passes through verbatim: holding it would delay a protocol field.
  const metadata = inMetadata || IN_PLACE_METADATA_KEYS.has(key);
  if (typeof obj[key] !== "string") {
    const metering = isMetadataSubtree(key, location);
    if (shouldSkipSseMetering(metering, hasMetadataWindow, metadata, key)) return;
    redactClaudeFrameStrings(
      obj[key],
      streamed,
      redact,
      hasMetadataWindow,
      childPath,
      metadata || metering,
      isArray ? parentKey : key,
      nextEnvelopeLocation(location, key, isArray)
    );
  } else if (metadata || classifyField(key, parentKey, location) !== null) {
    redact(obj, key, childPath, metadata);
  }
}

// Responses API events whose `delta` carries tool-call arguments (JSON), not answer text.
export function isResponsesToolArgsDelta(json: any): boolean {
  const t = json?.type;
  return (
    typeof t === "string" &&
    t.startsWith("response.") &&
    (t.includes("_arguments.") || t.startsWith("response.custom_tool_call_input."))
  );
}

/**
 * Classify a string field as a PII-processed category, or `null` when it is metadata that
 * must pass through untouched. `parentKey` is the key of the object that directly contains
 * `key` (empty string at the JSON root) — it disambiguates `text`, which means the answer
 * everywhere except inside a `reasoning_details[]` item, where it is reasoning text (and
 * `format` alongside it is metadata, not content, even though it is not disambiguated by
 * parent elsewhere). Any string field not explicitly recognized as metadata defaults to
 * "content" — this keeps non-standard/unrecognized stream shapes (arbitrary JSON keys that
 * match none of the known provider formats) from silently losing their text.
 */
export function classifyField(
  key: string,
  parentKey = "",
  location: EnvelopeLocation = "payload"
): FieldCategory | null {
  const fixed = fixedCategory(key, location);
  if (fixed) {
    return fixed;
  }
  if (
    parentKey === "reasoning_details" &&
    (key === "text" || key === "summary" || key === "content")
  ) {
    return "reasoning";
  }
  if (key === "data" && parentKey === "reasoning_details") {
    return null; // Opaque encrypted reasoning payload — pass through untouched.
  }
  if (
    key === "usage_provenance" &&
    (location === "root" || ENVELOPE_USAGE_CONTAINERS.has(location))
  ) {
    return null;
  }
  if (METADATA_KEYS.has(key)) {
    return null;
  }
  return "content";
}

// A top-level reasoning alias and a detail may be interleaved. Give summary fields
// independent masking windows without delaying subsequent answer frames.
function reasoningDetailLane(
  compositeKey: string,
  parent: string,
  key: string,
  index: unknown,
  root: { choices?: unknown }
): string {
  if (
    parent !== "reasoning_details" ||
    !Array.isArray(root.choices) ||
    (key !== "summary" && key !== "content")
  ) {
    return compositeKey;
  }
  const id = typeof index === "number" && Number.isSafeInteger(index) && index >= 0 ? index : "";
  return `${compositeKey}:detail:${id}:${key}`;
}

/** The complete encrypted reasoning record is protocol state, including unknown extensions. */
export function isOpaqueReasoningDetail(value: unknown, parentKey: string): boolean {
  return (
    parentKey === "reasoning_details" &&
    value !== null &&
    typeof value === "object" &&
    (value as Record<string, unknown>).type === "reasoning.encrypted"
  );
}

/**
 * A synthetic text-tail flush must not replay opaque records already forwarded in the
 * original frames. Call only on the cloned flush template, never on an incoming frame.
 */
export function omitEmittedOpaqueReasoningFromFlush(value: unknown): void {
  if (!value || typeof value !== "object") return;
  const record = value as Record<string, unknown>;
  for (const [key, child] of Object.entries(record)) {
    if (key === "reasoning_details" && Array.isArray(child)) {
      const remaining = child.filter((detail) => !isOpaqueReasoningDetail(detail, key));
      if (remaining.length) record[key] = remaining;
      else delete record[key];
    } else {
      omitEmittedOpaqueReasoningFromFlush(child);
    }
  }
}

// Back-compat helper kept for any external caller expecting a category rather than `null`
// for metadata; internal call sites use `classifyField` so they can skip metadata entirely.
export function getFieldCategory(key: string): FieldCategory {
  return classifyField(key) ?? "content";
}

const STOP_EVENT_TYPES = new Set([
  "response.done",
  "response.completed",
  "response.cancelled",
  "response.failed",
]);

export function checkIfStopSignal(json: any): boolean {
  if (!json || typeof json !== "object") return false;
  if (json.choices && Array.isArray(json.choices) && json.choices.some((c: any) => c.finish_reason))
    return true;
  if (
    json.candidates &&
    Array.isArray(json.candidates) &&
    json.candidates.some((c: any) => c.finishReason)
  )
    return true;
  if (json.type === "content_block_stop") return true;
  if (json.type === "message_stop") return true;
  if (json.type === "message_delta" && json.delta?.stop_reason) return true;
  if (STOP_EVENT_TYPES.has(json.type)) return true;
  return false;
}

// Events after which the client reads nothing more from the stream (`[DONE]` is a line, not
// JSON, and is handled where it is parsed).
const TERMINAL_EVENT_TYPES = new Set([
  "message_stop",
  "response.completed",
  "response.done",
  "response.incomplete",
  "response.failed",
  "response.cancelled",
]);

export function isTerminalEvent(json: any): boolean {
  return !!json && typeof json.type === "string" && TERMINAL_EVENT_TYPES.has(json.type);
}

/** True when a Responses event is a `*.delta` that carries a non-empty string. */
function isResponsesTextDelta(json: any): boolean {
  return (
    typeof json.type === "string" &&
    json.type.endsWith(".delta") &&
    typeof json.delta === "string" &&
    json.delta !== ""
  );
}

/**
 * True when a frame is a Chat Completions chunk carrying a `choices[].finish_reason`.
 *
 * That ends one choice, not the stream: upstreams can still send text for it (or for another
 * choice) before `[DONE]` (#23281).
 *
 * @param json - A parsed SSE data payload.
 * @returns Whether the frame is a Chat Completions finish chunk.
 */
export function isChatCompletionsFinish(json: unknown): boolean {
  if (!json || typeof json !== "object") return false;
  const frame = json as { type?: unknown; choices?: unknown };
  if (typeof frame.type === "string" || !Array.isArray(frame.choices)) return false;
  return frame.choices.some(
    (choice: unknown) => !!(choice as { finish_reason?: unknown } | null)?.finish_reason
  );
}

/** The choices that a Chat Completions finish chunk ends; null for any other frame. */
function finishedChoices(json: unknown): Set<number> | null {
  if (!isChatCompletionsFinish(json)) return null;
  const { choices } = json as { choices: Array<{ index?: number; finish_reason?: unknown }> };
  return new Set(choices.filter((choice) => choice?.finish_reason).map(({ index }) => index ?? 0));
}

/**
 * Stop-signal check for `createSseTextTransform`, honouring `deferChatFinishDrain`.
 *
 * @param json - A parsed SSE data payload.
 * @param deferChatFinish - When true, a Chat Completions `finish_reason` is not a stop, so
 *   held tails keep their holdback and drain at `[DONE]` or the end of the stream instead.
 * @returns Whether the frame should be processed and drained as a stop signal.
 */
function isStreamStopSignal(json: unknown, deferChatFinish: boolean): boolean {
  if (deferChatFinish && isChatCompletionsFinish(json)) return false;
  return checkIfStopSignal(json);
}

export function checkIfSnapshot(json: any): boolean {
  if (!json || typeof json !== "object") return false;
  if (typeof json.type === "string") {
    const t = json.type;
    if (t.endsWith(".done") || t.endsWith(".completed") || STOP_EVENT_TYPES.has(t)) return true;
  }
  return false;
}

const fallbackDecoder = new TextDecoder();

/** Shared inputs for the payload walk; built once per frame so the branches stay small. */
type SanitizeDeps = {
  root: any;
  processor: (
    text: string,
    field: FieldCategory,
    isStopSignal?: boolean,
    index?: string | number,
    isSnapshot?: boolean,
    fieldName?: string
  ) => string;
  isStopSignal: boolean;
  isSnapshot: boolean;
  processToolArgs: boolean;
  redact: (
    holder: any,
    key: string,
    childPath: string,
    parentKey: string,
    compositeKey: string,
    location: EnvelopeLocation
  ) => void;
  hasMetadataWindow: boolean;
};

type SanitizeDescend = (
  obj: any,
  currentChoiceIdx: number,
  currentToolIdx: number,
  parentKey: string,
  inMetadata: boolean,
  path: string,
  location: EnvelopeLocation
) => void;

/** Metadata subtree: strings take the path-keyed window, objects keep descending. */
function sanitizeMetadataChild(
  deps: SanitizeDeps,
  obj: any,
  key: string,
  childPath: string,
  parentKey: string,
  compositeKey: string,
  choiceIdx: number,
  toolIdx: number,
  isArray: boolean,
  location: EnvelopeLocation,
  descend: SanitizeDescend
): void {
  const value = obj[key];
  if (typeof value === "string")
    deps.redact(obj, key, childPath, parentKey, compositeKey, location);
  else if (typeof value === "object") {
    descend(
      value,
      choiceIdx,
      toolIdx,
      isArray ? parentKey : key,
      true,
      childPath,
      nextEnvelopeLocation(location, key, isArray)
    );
  }
}

/**
 * Wire alias for a streamed string field. Chat and generic text envelopes keep their own
 * names; native Responses/Gemini retain format-specific buffer/flush routing.
 */
function answerFieldAlias(root: any, key: string): string | undefined {
  const chatAlias = Array.isArray(root.choices);
  const reasoningAlias =
    key === "reasoning_content" &&
    !Array.isArray(root.candidates) &&
    !String(root.type ?? "").startsWith("response.");
  return chatAlias || reasoningAlias ? key : undefined;
}

/** One string field of the answer payload; returns whether it went through the processor. */
function sanitizeAnswerString(
  deps: SanitizeDeps,
  obj: any,
  key: string,
  parentKey: string,
  childPath: string,
  compositeKey: string,
  location: EnvelopeLocation
): boolean {
  const value = obj[key];
  const field =
    key === "delta" && obj === deps.root && isResponsesToolArgsDelta(deps.root)
      ? "toolArgs"
      : classifyField(key, parentKey, location);
  if (field === null) {
    // A metadata key normally passes through untouched, but the usage provenance and cost
    // keys can carry a credential. They take their own window, keyed by path, so a value
    // split across frames still redacts without joining the reply.
    if (IN_PLACE_METADATA_KEYS.has(key))
      deps.redact(obj, key, childPath, parentKey, compositeKey, location);
    return false;
  }
  const fieldName = answerFieldAlias(deps.root, key);
  if (field === "toolArgs" || field === "partialJson") {
    obj[key] = deps.processToolArgs
      ? deps.processor(value, field, deps.isStopSignal, compositeKey, deps.isSnapshot, fieldName)
      : value;
    return true;
  }
  const lane = reasoningDetailLane(compositeKey, parentKey, key, obj.index, deps.root);
  obj[key] = deps.processor(value, field, deps.isStopSignal, lane, deps.isSnapshot, fieldName);
  return true;
}

/**
 * An object field: metadata subtrees (usage, usage_evidence, provider bookkeeping) get their
 * own window instead of borrowing the answer buffers. reasoning_details[].data is an opaque
 * encrypted payload the client echoes back, so it is left alone.
 */
function descendAnswerChild(
  obj: any,
  key: string,
  parentKey: string,
  childPath: string,
  choiceIdx: number,
  toolIdx: number,
  isArray: boolean,
  location: EnvelopeLocation,
  hasMetadataWindow: boolean,
  descend: SanitizeDescend
): void {
  const metadata = IN_PLACE_METADATA_KEYS.has(key);
  const metering = isMetadataSubtree(key, location);
  // Metering must never enter the answer lane. Root telemetry subtrees stay out of
  // answer buffers too, while still being masked in place by both transforms.
  if (shouldSkipSseMetering(metering, hasMetadataWindow, metadata, key)) return;
  descend(
    obj[key],
    choiceIdx,
    toolIdx,
    isArray ? parentKey : key,
    metadata || metering,
    childPath,
    nextEnvelopeLocation(location, key, isArray)
  );
}

/**
 * Parse fragmented SSE and process provider payload fields without changing event framing.
 * Snapshots are processed independently; buffered tails drain before stop events or EOF.
 * Responses lanes use schema-aware routing and may release processor state after draining.
 */
/**
 * A string at the root of a Chat Completions or generic chunk is carried: its frame goes out
 * at once and the value leaves later, whole, in a chunk of its own. A stop frame and a snapshot
 * bring a complete value and keep it, and a Claude event keeps its own fields.
 */
function carriesRootMetadata(
  json: unknown,
  path: string,
  mode: { stop: boolean; snapshot: boolean }
): boolean {
  return !path.includes("/") && !mode.stop && !mode.snapshot && !isClaudeStreamEvent(json);
}

const hasText = (value: unknown): boolean => typeof value === "string" && value !== "";

function startsToolCall(call: unknown): boolean {
  const { id, function: fn } = (call ?? {}) as { id?: unknown; function?: unknown };
  const { name, arguments: args } = (fn ?? {}) as { name?: unknown; arguments?: unknown };
  return [id, name, args].some(hasText);
}

function carriesReasoning(detail: unknown): boolean {
  const { text, summary, content } = (detail ?? {}) as Record<string, unknown>;
  return [text, summary, content].some(hasText);
}

function channelOf(key: string, value: unknown): FieldCategory | null {
  if (typeof value === "string") return value ? classifyField(key, "delta", "reply") : null;
  if (key === "function_call") return startsToolCall({ function: value }) ? "toolArgs" : null;
  if (!Array.isArray(value)) return null;
  if (key === "tool_calls") return value.some(startsToolCall) ? "toolArgs" : null;
  if (key === "reasoning_details") return value.some(carriesReasoning) ? "reasoning" : null;
  return null;
}

/**
 * The first active channel of a delta, plus all non-empty channels present in it. Upstreams also
 * send the other channels in the same delta with an empty value, which does not start them. Both
 * names of the reasoning are one channel.
 */
function activeChannels(delta: unknown): {
  first: FieldCategory | null;
  all: ReadonlySet<FieldCategory>;
} {
  const all = new Set<FieldCategory>();
  let first: FieldCategory | null = null;
  if (!delta || typeof delta !== "object") return { first, all };
  for (const [key, value] of Object.entries(delta)) {
    const channel = channelOf(key, value);
    if (!channel) continue;
    if (!first) first = channel;
    all.add(channel);
  }
  return { first, all };
}

const CARRIER_IDENTITY_KEYS = ["id", "object", "created", "model"];

/**
 * The chunk that takes carried metadata to the client: the identity of the frame the value
 * arrived on and, for a Chat Completions chunk, an empty `choices`. That is the shape of the
 * usage chunk, which clients already merge into the reply.
 */
function carrierChunk(source: Record<string, unknown>, carried: Record<string, string>): object {
  const chunk: Record<string, unknown> = {};
  for (const key of CARRIER_IDENTITY_KEYS) {
    const value = source[key];
    if (typeof value === "string" || typeof value === "number") chunk[key] = value;
  }
  if (Array.isArray(source.choices)) chunk.choices = [];
  return Object.assign(chunk, carried);
}

export function createSseTextTransform(
  processor: (
    text: string,
    field: FieldCategory,
    isStopSignal?: boolean,
    index?: string | number,
    isSnapshot?: boolean,
    fieldName?: string
  ) => string,
  onFlush?: (
    lastJson: any,
    isJsonStream?: boolean,
    lastContentJson?: any,
    finished?: Set<number> | null
  ) => any,
  onCancel?: () => void,
  opts?: {
    processToolArgs?: boolean;
    releaseResponsesLane?: (index: string) => void;
    // Metadata strings carry their own sliding window, keyed by path, so a credential split
    // across frames still redacts without ever entering the answer buffers. A frame whose
    // value is partly held waits, in order, until the tail resolves; a frame that writes answer
    // text and terminal events fold the tail back into that frame (sseMetadataHold), so it
    // never leaves its envelope. A string at the root of a chat chunk is the exception: its
    // frame never waits, and the value leaves whole in a chunk of its own before the stream ends.
    metadataWindow?: MetadataWindow;
    maxDeferredBytes?: number;
    /**
     * Do not treat a Chat Completions `finish_reason` as a stop: no `isStopSignal` for the
     * processor and no drain on that frame. Tails still drain at `[DONE]` and end of stream.
     */
    deferChatFinishDrain?: boolean;
    /**
     * Let a Chat Completions `finish_reason` stop its own choice only: no `isStopSignal` for
     * the text of the others, and `onFlush` gets the finished choices, to drain only those.
     */
    finishPerChoice?: boolean;
    /**
     * Keep Chat Completions tool calls contiguous (#19247): drain a completed call when the
     * choice moves to the next index and drop empty argument deltas. Needs processToolArgs.
     */
    contiguousToolCalls?: boolean;
    /**
     * Take what a choice still holds in every channel but the one that starts now, so it goes
     * out before that channel's first text instead of at the end of the stream (#21545).
     */
    drainInactiveChannels?: (
      choiceIndex: number,
      active: FieldCategory,
      presentChannels: ReadonlySet<FieldCategory>
    ) => Choice | null;
    /** Send the logprobs of the reply empty: its tokens are not the text that goes out. */
    omitLogprobs?: boolean;
  }
): TransformStream {
  const deferChatFinish = opts?.deferChatFinishDrain === true;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder("utf-8");
  let lineBuffer = "";
  let lastPrefix = "data: ";
  let lastJson: any = null;
  let lastContentJson: any = null;
  let isJsonStream = false;
  let flushed = false;
  let errored = false;
  let currentEventLine = "";
  let lastEventLine = "";
  let pendingEventLine = "";
  const hold: MetadataHold | null = opts?.metadataWindow
    ? createMetadataHold(opts.metadataWindow, opts.maxDeferredBytes ?? DEFAULT_MAX_DEFERRED_BYTES)
    : null;
  // The frame being transformed: the hold records it as the owner of any tail it leaves.
  let frame = {
    json: null as object | null,
    stop: false,
    snapshot: false,
    responsesUsageSnapshot: false,
  };
  const responses = createResponsesSseText(processor, {
    processToolArgs: opts?.processToolArgs,
    release: opts?.releaseResponsesLane,
    classify: classifyField,
    isMetadataSubtree,
    nextEnvelopeLocation,
    metadata: hold
      ? (holder, key, path) => {
          // Usage on a Responses lifecycle snapshot is a full value, not a delta.
          // Root telemetry subtrees are standalone values per frame too.
          // Leave every other metadata path eligible for same-path continuation.
          const snapshotUsage = frame.responsesUsageSnapshot && path.startsWith("response/usage/");
          const snapshotTelemetry = isTelemetryMetadataPath(path);
          hold.redact(holder, key, path, frame.json!, {
            ...frame,
            snapshot: frame.snapshot || snapshotUsage || snapshotTelemetry,
          });
        }
      : undefined,
  });
  // Every write goes through the hold, so nothing overtakes a frame that is still waiting.
  const write = (controller: TransformStreamDefaultController, text: string) => {
    if (hold) hold.write(text, (out) => controller.enqueue(encoder.encode(out)));
    else controller.enqueue(encoder.encode(text));
  };
  const writeFrame = (controller: TransformStreamDefaultController, json: object, text: string) => {
    const render = () => text + JSON.stringify(json) + "\n";
    if (hold) hold.writeFrame(json, render, (out) => controller.enqueue(encoder.encode(out)));
    else controller.enqueue(encoder.encode(render()));
  };
  // The last frame that left a root value in the window: the chunk that carries the value out
  // takes its identity.
  let carrierSource: Record<string, unknown> = {};
  // Before a terminal event goes out, every held tail returns to its own frame, and what the
  // window carried leaves in one chunk behind the frames that still wait.
  const releaseHeld = (controller: TransformStreamDefaultController) => {
    if (!hold) return;
    const carried = hold.takeCarried();
    if (carried) {
      const chunk = carrierChunk(carrierSource, carried);
      write(controller, lastPrefix + JSON.stringify(chunk) + "\n\n");
    }
    hold.releaseAll((out) => controller.enqueue(encoder.encode(out)));
  };
  let responsesStream = false;
  const toolCallOrder =
    opts?.contiguousToolCalls === true && opts?.processToolArgs === true
      ? createToolCallOrder()
      : null;
  const emitResponses = (
    events: Record<string, unknown>[],
    controller: TransformStreamDefaultController
  ) => {
    for (const event of events) {
      write(controller, `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`);
    }
  };
  let sawEventLine = false;

  // Claude flushes are synthetic content_block_delta frames: clients that dispatch on the
  // SSE event name (the Anthropic SDKs) must see the matching event line, not the last one.
  const claudeFlushEventLine = () => (sawEventLine ? "event: content_block_delta" : "");

  // Only Claude flushes return batches (one frame per content block / delta type).
  // Other formats can return a JSON array as a single payload; preserve that envelope.
  const emitFlushed = (
    flushedValue: unknown,
    controller: TransformStreamDefaultController,
    eventLine: string,
    isClaudeFlush: boolean
  ) => {
    const values = isClaudeFlush && Array.isArray(flushedValue) ? flushedValue : [flushedValue];
    for (const value of values) {
      if (!value) continue;
      const prefix = lastPrefix || "data: ";
      const payload = typeof value === "string" ? value : JSON.stringify(value);
      if (eventLine) write(controller, eventLine + "\n");
      write(controller, prefix + payload + "\n\n");
    }
  };

  // The drained text goes out in a chunk with the stream's identity and that choice only, under
  // the event name of the frame it came in: the frame being read keeps its own event line.
  const drainInactiveChannels = (
    json: Record<string, unknown>,
    controller: TransformStreamDefaultController,
    finished: Set<number> | null = null
  ): boolean => {
    let drained = false;
    for (const choice of Array.isArray(json.choices) ? json.choices : []) {
      const index = typeof choice?.index === "number" ? choice.index : 0;
      if (finished?.has(index)) continue;
      const { first, all } = activeChannels(choice?.delta);
      const tails = first && opts?.drainInactiveChannels?.(index, first, all);
      if (!tails) continue;
      const chunk = { ...carrierChunk(json, {}), choices: [tails] };
      emitFlushed(chunk, controller, lastEventLine, false);
      drained = true;
    }
    return drained;
  };

  const handleLine = (line: string, controller: TransformStreamDefaultController) => {
    const trimmed = line.trim();
    if (trimmed === "" || line.startsWith(":")) {
      // Pass comments and empty lines through unchanged
      if (trimmed === "") {
        currentEventLine = "";
      }
      if (pendingEventLine) {
        write(controller, pendingEventLine + "\n");
        pendingEventLine = "";
      }
      write(controller, line + "\n");
      return;
    }

    if (line.startsWith("data:")) {
      const prefix = line.startsWith("data: ") ? "data: " : "data:";
      lastPrefix = prefix;
      const segment = line.startsWith("data: ") ? line.slice(6) : line.slice(5);
      if (segment === "[DONE]") {
        if (responsesStream) emitResponses(responses.drain(), controller);
        if (!responsesStream && onFlush && !flushed) {
          emitFlushed(
            onFlush(lastJson, isJsonStream, lastContentJson),
            controller,
            isClaudeStreamEvent(lastJson) ? claudeFlushEventLine() : lastEventLine,
            isClaudeStreamEvent(lastJson)
          );
          flushed = true;
        }
        releaseHeld(controller);
        if (pendingEventLine) {
          write(controller, pendingEventLine + "\n");
          pendingEventLine = "";
        }
        write(controller, line + "\n");
        return;
      }

      const trimmedSegment = segment.trim();
      if (trimmedSegment.startsWith("{") || trimmedSegment.startsWith("[")) {
        try {
          const parsed = JSON.parse(trimmedSegment);
          const json = opts?.omitLogprobs ? withoutLogprobs(parsed) : parsed;
          isJsonStream = true;

          let matched = false;
          let metadataTouched = false;
          // Set when the frame, as written, carries non-empty answer text (content, reasoning,
          // tool input). Text the answer window still holds is not on the wire and does not count.
          let answerText = false;

          const isStopSignal = isStreamStopSignal(json, deferChatFinish);
          const finished = opts?.finishPerChoice ? finishedChoices(json) : null;
          const isSnapshot = checkIfSnapshot(json);
          frame = {
            json,
            stop: isStopSignal,
            snapshot: isSnapshot,
            responsesUsageSnapshot:
              json.type === "response.created" || json.type === "response.in_progress",
          };

          // Recursively sanitize string properties, skipping recognized system metadata
          // (`classifyField` returns null for METADATA_KEYS — `provider`,
          // `native_finish_reason`, `reasoning_details[].format`, etc.). `parentKey` is the
          // key of the enclosing object (unchanged across array-index recursion) so
          // `classifyField` can tell `reasoning_details[].text` apart from ordinary content
          // text. See issue #13488.
          // Mask credential-shaped strings inside a metadata subtree through their own window,
          // keyed by path. Sharing the answer buffers is what spliced usage provenance into
          // replies; snapshotting them in place is what let a credential split across frames
          // through. The window keeps the split covered, and the path keeps the tail out of
          // the reply. Without a window (the PII transform), the value is masked in place, and
          // a label `classifyField` excludes (provider, model, id) passes through untouched,
          // as it did before the window existed.
          const redactMetadataString = (
            holder: any,
            key: string,
            childPath: string,
            parentKey: string,
            compositeKey: string,
            location: EnvelopeLocation
          ): void => {
            metadataTouched = true;
            if (hold && carriesRootMetadata(json, childPath, frame)) {
              hold.carry(holder, key, childPath);
              carrierSource = json;
            } else if (hold) {
              // Claude owns message.usage on message_start. Its later metering updates
              // use the top-level usage path, so nothing can continue these values.
              // Root telemetry subtrees are standalone per frame as well.
              const initialClaudeUsage =
                json.type === "message_start" && childPath.startsWith("message/usage/");
              const snapshotTelemetry = isTelemetryMetadataPath(childPath);
              hold.redact(holder, key, childPath, json, {
                ...frame,
                snapshot: frame.snapshot || initialClaudeUsage || snapshotTelemetry,
              });
            } else if (
              IN_PLACE_METADATA_KEYS.has(key) ||
              classifyField(key, parentKey, location) !== null
            )
              holder[key] = processor(holder[key], "content", false, compositeKey, true);
          };

          const sanitizeObject = (
            obj: any,
            currentChoiceIdx = 0,
            currentToolIdx = 0,
            parentKey = "",
            inMetadata = false,
            path = "",
            location: EnvelopeLocation = "root"
          ) => {
            if (!obj || typeof obj !== "object") return;
            if (isOpaqueReasoningDetail(obj, parentKey)) return;

            const { choiceIdx, toolIdx } = resolveStreamIndices(
              obj,
              currentChoiceIdx,
              currentToolIdx,
              parentKey
            );

            const compositeKey = `${choiceIdx}_${toolIdx}`;
            const isArray = Array.isArray(obj);
            const deps: SanitizeDeps = {
              root: json,
              processor,
              isStopSignal: finished ? finished.has(choiceIdx) : isStopSignal,
              isSnapshot,
              processToolArgs: opts?.processToolArgs === true,
              redact: redactMetadataString,
              hasMetadataWindow: Boolean(hold),
            };

            for (const key of Object.keys(obj)) {
              // Every ancestor joins the path, so `usage_evidence.x` and
              // `usage.usage_evidence.x` never share one window.
              const childPath = path ? `${path}/${escapePathSegment(key)}` : escapePathSegment(key);
              if (inMetadata) {
                sanitizeMetadataChild(
                  deps,
                  obj,
                  key,
                  childPath,
                  parentKey,
                  compositeKey,
                  choiceIdx,
                  toolIdx,
                  isArray,
                  location,
                  sanitizeObject
                );
                continue;
              }
              if (typeof obj[key] === "string") {
                if (
                  sanitizeAnswerString(deps, obj, key, parentKey, childPath, compositeKey, location)
                ) {
                  matched = true;
                  if (obj[key] !== "") answerText = true;
                }
              } else if (typeof obj[key] === "object") {
                descendAnswerChild(
                  obj,
                  key,
                  parentKey,
                  childPath,
                  choiceIdx,
                  toolIdx,
                  isArray,
                  location,
                  deps.hasMetadataWindow,
                  sanitizeObject
                );
              }
            }
          };

          // Anthropic Messages frames: only the block text, thinking summary and tool-input
          // JSON stream through the buffers. Each block buffers under its own index, so a
          // thinking block can never strand the text block that follows it. Every other
          // string is redacted in place as a standalone value (the snapshot path), which
          // emits no tail and so does not count as content for the flush below.
          const sanitizeClaudeEvent = (): boolean => {
            const index = typeof json.index === "number" ? json.index : 0;
            const compositeKey = `${index}_0`;
            const streamed = claudeStreamedPaths(json);
            let touched = false;
            for (const { holder, field, category } of streamed) {
              if (!holder || typeof holder[field] !== "string") continue;
              touched = true;
              if (category === "partialJson" && opts?.processToolArgs !== true) continue;
              holder[field] = processor(
                holder[field],
                category,
                isStopSignal,
                compositeKey,
                isSnapshot
              );
            }
            // Answer text the frame still carries once the buffers took their share.
            const writesText = ({ holder, field }: ClaudeStreamedPath) =>
              typeof holder?.[field] === "string" && holder[field] !== "";
            if (streamed.some(writesText)) answerText = true;
            // The block index scopes a metadata window, so two blocks never share one.
            redactClaudeFrameStrings(
              json,
              streamed,
              (holder, key, childPath, metadata) => {
                if (metadata)
                  redactMetadataString(holder, key, childPath, "", compositeKey, "payload");
                else holder[key] = processor(holder[key], "content", false, compositeKey, true);
              },
              Boolean(hold),
              typeof json.index === "number" ? `block/${json.index}` : ""
            );
            return touched;
          };

          const claudeEvent = isClaudeStreamEvent(json);
          const isResponses = typeof json.type === "string" && json.type.startsWith("response.");
          if (isResponses) {
            responsesStream = true;
            emitResponses(responses.transform(json), controller);
            answerText = isResponsesTextDelta(json);
            matched = true;
          } else if (claudeEvent) {
            matched = sanitizeClaudeEvent();
          } else {
            // A stop frame already drains every channel before it goes out, except choices
            // that keep streaming when finishPerChoice is enabled.
            if (!isStopSignal || finished) {
              answerText = drainInactiveChannels(json, controller, finished);
            }
            const drainPoints = toolCallOrder?.plan(json) ?? [];
            sanitizeObject(json, 0, 0);
            toolCallOrder?.apply(json, drainPoints, (lane) =>
              processor("", "toolArgs", true, lane, false, "arguments")
            );
          }

          if (!matched) {
            // Normal state for control-only chunks (closing frame, usage-only frame): not a
            // sanitizer fault, so keep it out of the warn level (#18047). A metadata-only frame
            // is not content either: it must never become the envelope the flush writes into.
            if (!metadataTouched)
              console.debug(
                "[SSE-TRANSFORM] No string fields sanitized in SSE JSON chunk. Keys:",
                Object.keys(json).slice(0, 5).join(", ")
              );
          } else {
            lastContentJson = json;
            // New content after an earlier stop-signal flush (e.g. a thinking block closed
            // before the text block starts): re-arm so the next stop signal drains it.
            flushed = false;
          }

          if (!isResponses && isStopSignal && onFlush && !flushed) {
            // A Claude stop signal passes its own frame: the flush helper drains every block
            // that still holds a tail, and the last frame may be a `ping`, which would send
            // the flush down the generic path. Other stop signals keep the last frame as the
            // envelope template, as before.
            const flushBase = claudeEvent ? json : lastJson || json;
            emitFlushed(
              onFlush(flushBase, isJsonStream, lastContentJson || lastJson || json, finished),
              controller,
              claudeEvent ? claudeFlushEventLine() : lastEventLine,
              claudeEvent
            );
            // A per-block drain must not latch: a block that never sent its own
            // content_block_stop still gets drained by message_delta / message_stop.
            // Neither must a per-choice one: the other choices still hold their text.
            flushed = json.type !== "content_block_stop" && !finished;
          }

          if (!isStopSignal && !isSnapshot) {
            lastEventLine = currentEventLine;
          }

          lastJson = json;
          // `message_stop` / `response.completed` end the stream for the client: what is still
          // held goes back into its own frame first (this one included), never after them.
          if (isTerminalEvent(json)) releaseHeld(controller);
          // The reply must not wait on metadata: a frame that writes answer text frees the tails
          // held on the paths it does not continue, and the frames behind them go out with it.
          if (answerText) hold?.releaseUntouched(json);
          if (pendingEventLine) {
            write(controller, pendingEventLine + "\n");
            pendingEventLine = "";
          }
          writeFrame(controller, json, prefix);
        } catch (err: any) {
          if (err?.message?.startsWith("[PII]")) {
            throw err;
          }
          if (err instanceof SyntaxError) {
            // JSON parsing failed. Check if it looks like JSON that failed to parse.
            if (trimmedSegment.startsWith("{") || trimmedSegment.startsWith("[")) {
              console.warn(
                "[SSE-TRANSFORM] Dropping malformed JSON chunk to prevent syntax injection:",
                trimmedSegment.slice(0, 100)
              );
              pendingEventLine = "";
            } else {
              if (pendingEventLine) {
                write(controller, pendingEventLine + "\n");
                pendingEventLine = "";
              }
              // Treat segment as raw text delta (fail-open)
              const processed = processor(segment, "content");
              write(controller, prefix + processed + "\n");
            }
          } else {
            throw err;
          }
        }
      } else {
        // Starts with data: but not JSON, process as raw text
        lastEventLine = currentEventLine;
        const processed = processor(segment, "content");
        if (pendingEventLine) {
          write(controller, pendingEventLine + "\n");
          pendingEventLine = "";
        }
        write(controller, prefix + processed + "\n");
      }
    } else {
      // Non-data line, pass through (e.g. event: content_block_delta)
      if (line.startsWith("event:")) {
        if (pendingEventLine) write(controller, pendingEventLine + "\n");
        sawEventLine = true;
        currentEventLine = line;
        pendingEventLine = line;
      } else {
        if (pendingEventLine) {
          write(controller, pendingEventLine + "\n");
          pendingEventLine = "";
        }
        write(controller, line + "\n");
      }
    }
  };

  return transformStreamWithCancel<Uint8Array, Uint8Array>({
    transform(chunk, controller) {
      try {
        const chunkStr = decoder.decode(chunk, { stream: true });
        lineBuffer += chunkStr;
        const lines = lineBuffer.split(/\r?\n/);
        lineBuffer = lines.pop() || "";

        for (const line of lines) {
          handleLine(line, controller);
        }
      } catch (err: any) {
        // chunk is typed Uint8Array, so the [unavailable] fallback only fires if a
        // caller violates that contract at runtime. Keep the guard so a bad caller
        // logs a label instead of throwing inside the error path.
        const errorIsPii = !!err?.message?.startsWith("[PII]");
        let context = errorIsPii ? "[REDACTED_DUE_TO_PII]" : "[unavailable]";
        if (!errorIsPii && chunk instanceof Uint8Array) {
          context = fallbackDecoder.decode(chunk.slice(0, 200));
        }
        console.error("[SSE-TRANSFORM] Error in transform:", err, "chunk:", context);
        lineBuffer = "";
        errored = true;
        hold?.clear();
        controller.error(err);
      }
    },
    flush(controller) {
      if (errored) return;
      try {
        const remaining = decoder.decode() + lineBuffer;
        if (remaining) {
          handleLine(remaining, controller);
        }
        if (pendingEventLine) {
          write(controller, pendingEventLine + "\n");
          pendingEventLine = "";
        }
        if (responsesStream) emitResponses(responses.drain(), controller);
        if (!responsesStream && onFlush && !flushed) {
          emitFlushed(
            onFlush(lastJson, isJsonStream, lastContentJson),
            controller,
            isClaudeStreamEvent(lastJson) ? claudeFlushEventLine() : lastEventLine,
            isClaudeStreamEvent(lastJson)
          );
        }
        // End of stream without a terminal event: still hand every held tail back in place.
        releaseHeld(controller);
      } catch (err) {
        console.error("[SSE-TRANSFORM] Error in flush:", err);
        hold?.clear();
        controller.error(err);
      }
    },
    cancel(_reason: any) {
      hold?.clear();
      if (onCancel) {
        onCancel();
      }
    },
  });
}
