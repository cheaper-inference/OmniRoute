import { resolveStreamIndices } from "./streamIndices";
import {
  createSseTextTransform,
  FieldCategory,
  classifyField,
  isMetadataSubtree,
  nextEnvelopeLocation,
  omitEmittedOpaqueReasoningFromFlush,
  type EnvelopeLocation,
} from "./sseTextTransform";
import {
  sanitizePII,
  sanitizePiiStreamText,
  drainPiiStreamText,
  getPiiResponseMode,
  nextPiiScanAt,
  rewritesPiiResponses,
  type PiiStreamState,
} from "./piiSanitizer";
import {
  bufferField,
  ensureResponsesTextDeltaIds,
  flushOpenAiTextBuffers,
  responsesTextTailDelta,
  takeChoiceTails,
  type BufferedField,
  type Choice,
  type TextBuffers,
} from "./sseTextBuffers";
import { getPiiRuleConfig } from "@/lib/pii/piiRuleConfig";
import { piiStreamWindow } from "@/shared/utils/piiCustomPatterns";

const RECORD_STATS = { recordStats: true } as const;

// Skip recognized system metadata (same `classifyField`/METADATA_KEYS and envelope
// `isMetadataSubtree` guard as sanitizeObject in sseTextTransform.ts) so fields like
// `provider`, `native_finish_reason`, or envelope `usage.usage_evidence` are never
// cleared to "" or refilled with buffered answer text during generic flush (#13488, #22303).
function clearGenericDeltas(obj: any, parentKey = "", location: EnvelopeLocation = "root"): void {
  if (!obj || typeof obj !== "object") return;
  const isArray = Array.isArray(obj);
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (typeof val === "string") {
      if (classifyField(key, parentKey, location) !== null) obj[key] = "";
    } else if (val && typeof val === "object" && !isMetadataSubtree(key, location)) {
      clearGenericDeltas(
        val,
        isArray ? parentKey : key,
        nextEnvelopeLocation(location, key, isArray)
      );
    }
  }
}

function populateGenericBufferField(
  getBuffers: (index: string | number) => TextBuffers,
  obj: Record<string, any>,
  key: string,
  compositeKey: string,
  parentKey: string,
  location: EnvelopeLocation
): void {
  const field = classifyField(key, parentKey, location);
  if (field === null) return;
  const choiceBuf = getBuffers(compositeKey);
  const bucket = bufferField(field, key);
  if (!choiceBuf[bucket]) return;
  obj[key] = (obj[key] || "") + choiceBuf[bucket];
  choiceBuf[bucket] = "";
}

function populateGenericRemaining(
  getBuffers: (index: string | number) => TextBuffers,
  obj: any,
  currentChoiceIdx = 0,
  currentToolIdx = 0,
  parentKey = "",
  location: EnvelopeLocation = "root"
): void {
  if (!obj || typeof obj !== "object") return;
  const { choiceIdx, toolIdx } = resolveStreamIndices(
    obj,
    currentChoiceIdx,
    currentToolIdx,
    parentKey
  );
  const compositeKey = `${choiceIdx}_${toolIdx}`;
  const isArray = Array.isArray(obj);
  for (const key of Object.keys(obj)) {
    const val = obj[key];
    if (typeof val === "string") {
      populateGenericBufferField(getBuffers, obj, key, compositeKey, parentKey, location);
    } else if (val && typeof val === "object" && !isMetadataSubtree(key, location)) {
      populateGenericRemaining(
        getBuffers,
        val,
        choiceIdx,
        toolIdx,
        isArray ? parentKey : key,
        nextEnvelopeLocation(location, key, isArray)
      );
    }
  }
}

export interface PiiTransformOptions {
  windowSize?: number;
  maxBufferedDetailLanes?: number;
}

const MAX_PII_DETAIL_LANES = 128;
const MAX_PII_DETAIL_CHARS = 256 * 1024;
const isDetailLane = (key: string) => key.includes(":detail:");
const channelOf = (field: BufferedField): FieldCategory =>
  field === "reasoning_content" ? "reasoning" : field;

function emptyTextBuffers(): TextBuffers {
  return {
    content: "",
    reasoning: "",
    reasoning_content: "",
    refusal: "",
    toolArgs: "",
    partialJson: "",
  };
}

interface DetailBudget {
  add(): void;
  account(previous: number, next: number): void;
}

function createDetailBudget(limit: number): DetailBudget {
  let lanes = 0;
  let chars = 0;
  return {
    add() {
      if (lanes >= limit) throw new Error("[PII] Stream detail lane limit exceeded");
      lanes++;
    },
    account(previous: number, next: number) {
      chars += next - previous;
      if (chars > MAX_PII_DETAIL_CHARS) throw new Error("[PII] Stream detail text limit exceeded");
    },
  };
}

interface ChannelDrainContext {
  choiceBuffers: Map<string, TextBuffers>;
  budget: DetailBudget;
  drainField: (index: string, field: BufferedField) => string;
}

function getOrCreateTail(tails: Map<string, TextBuffers>, index: string | number): TextBuffers {
  const key = String(index);
  let buf = tails.get(key);
  if (!buf) {
    buf = emptyTextBuffers();
    tails.set(key, buf);
  }
  return buf;
}

function drainLaneFields(
  ctx: ChannelDrainContext,
  key: string,
  buffers: TextBuffers,
  active: FieldCategory,
  presentChannels: ReadonlySet<FieldCategory>,
  held: Set<BufferedField>,
  tails: Map<string, TextBuffers>
): void {
  for (const field of Object.keys(buffers) as BufferedField[]) {
    const previousLength = buffers[field].length;
    const channel = channelOf(field);
    if (!previousLength || held.has(field) || channel === active || presentChannels.has(channel)) {
      continue;
    }
    const text = ctx.drainField(key, field);
    if (buffers[field].length > 0) held.add(field);
    if (isDetailLane(key)) ctx.budget.account(previousLength, buffers[field].length);
    if (text) getOrCreateTail(tails, key)[field] = text;
  }
}

function drainInactiveChoiceChannels(
  ctx: ChannelDrainContext,
  choiceIndex: number,
  active: FieldCategory,
  presentChannels: ReadonlySet<FieldCategory>
): Choice | null {
  const tails = new Map<string, TextBuffers>();
  const prefix = `${choiceIndex}_`;
  // Numbered records leave in their order: one that holds a pending prefix holds later ones.
  const held = new Set<BufferedField>();
  for (const [key, buffers] of ctx.choiceBuffers) {
    if (!key.startsWith(prefix)) continue;
    drainLaneFields(ctx, key, buffers, active, presentChannels, held, tails);
  }
  if (tails.size === 0) return null;
  return takeChoiceTails(
    {
      get: (index) => getOrCreateTail(tails, index),
      takeAll: () => Array.from(tails.entries()),
    },
    choiceIndex
  );
}

/** Sanitize streamed PII while preserving independent tails for each block or choice. */
export function createPiiSseTransform(options?: PiiTransformOptions): TransformStream {
  const choiceBuffers = new Map<string, TextBuffers>();
  const budget = createDetailBudget(options?.maxBufferedDetailLanes ?? MAX_PII_DETAIL_LANES);

  const getBuffers = (index: string | number): TextBuffers => {
    const key = String(index);
    let buf = choiceBuffers.get(key);
    if (!buf) {
      if (isDetailLane(key)) budget.add();
      buf = emptyTextBuffers();
      choiceBuffers.set(key, buf);
    }
    return buf;
  };

  let windowSize = piiStreamWindow(getPiiRuleConfig().streamWindow, options?.windowSize);
  if (options?.windowSize !== undefined && process.env.PII_TEST_BYPASS_MIN_WINDOW === "true") {
    windowSize = options.windowSize;
  }
  const W = windowSize;
  // Per lane: what its last scan remembers, and how much held text calls for the next one.
  const lanes = new Map<string, { state: PiiStreamState; scanAt: number }>();

  /** Take the text that is ready out of a lane, masked. The last `keep` characters stay. */
  const release = (index: string | number, field: BufferedField, keep: number): string => {
    const buffers = getBuffers(index);
    const lane = `${index}:${field}`;
    const state = lanes.get(lane)?.state ?? { sent: "", read: new Map() };
    const next = sanitizePiiStreamText(state, buffers[field], keep, RECORD_STATS);
    buffers[field] = next.rest;
    lanes.set(lane, { state: next.state, scanAt: nextPiiScanAt(next.rest.length) });
    return next.text;
  };

  const processor = (
    text: string,
    category: FieldCategory,
    isStopSignal = false,
    index: string | number = "0_0",
    isSnapshot = false,
    fieldName?: string
  ): string => {
    const field = bufferField(category, fieldName);
    if (field === "toolArgs" || field === "partialJson") {
      return text;
    }
    // warn/off never mutate the payload: detect-only, emit the original bytes immediately
    // (no sliding-window buffering/re-chunking) so the stream stays byte-identical (#15507).
    const mode = getPiiResponseMode();
    if (mode === "warn" || mode === "off") {
      if (mode === "warn") sanitizePII(text);
      return text;
    }
    if (isSnapshot) {
      return sanitizePII(text, RECORD_STATS).text;
    }
    const buffers = getBuffers(index);
    const previousLength = buffers[field].length;
    buffers[field] += text;
    const scanAt = lanes.get(`${index}:${field}`)?.scanAt ?? 0;
    const waits = !isStopSignal && buffers[field].length < scanAt;
    const toEmit = waits ? "" : release(index, field, isStopSignal ? 0 : W);
    if (isDetailLane(String(index))) budget.account(previousLength, buffers[field].length);
    return toEmit;
  };

  /** Finalize only the closing Claude block or the finished choices: others may extend a match. */
  const onFlush = (
    lastJson: any,
    isJsonStream = false,
    lastContentJson: any = null,
    finished: Set<number> | null = null
  ): any => {
    const closingKey = `${typeof lastJson?.index === "number" ? lastJson.index : 0}_0`;
    const isFinished = (choice: number) => !finished || finished.has(choice);
    const closing = Array.from(choiceBuffers).filter(([key]) =>
      lastJson?.type === "content_block_stop"
        ? key === closingKey
        : isFinished(Number(key.split("_")[0]))
    );
    let hasRemaining = false;
    for (const [index, buffers] of closing) {
      for (const field of Object.keys(buffers) as BufferedField[]) {
        if (!buffers[field]) continue;
        if (isDetailLane(index)) budget.account(buffers[field].length, 0);
        buffers[field] = release(index, field, 0);
        hasRemaining = true;
      }
    }
    if (!hasRemaining) {
      return null;
    }
    // Finished choices drain into a chunk of theirs, also when the last frame was of another shape.
    if (finished && !Array.isArray(lastJson?.choices)) lastJson = lastContentJson;

    if (!lastJson) {
      const buffers = getBuffers("0_0");
      if (buffers.content) {
        const remaining = buffers.content;
        buffers.content = "";

        if (isJsonStream) {
          // Wrap in a safe default OpenAI format to prevent client-side SDK crashes
          return {
            choices: [
              {
                delta: {
                  content: remaining,
                },
              },
            ],
          };
        } else {
          return remaining;
        }
      }
      return null;
    }

    // 1. Claude format: one correctly typed delta per held-back field, per content block.
    // A block stop drains that block only; message termination and EOF drain all tails.
    // A trailing `ping` is still a Claude stream.
    if (
      typeof lastJson.type === "string" &&
      (lastJson.type.startsWith("message") ||
        lastJson.type.startsWith("content_block") ||
        lastJson.type === "ping")
    ) {
      const frames: any[] = [];
      const drainBlock = (index: number, buffers: TextBuffers) => {
        if (buffers.content) {
          frames.push({
            type: "content_block_delta",
            index,
            delta: { type: "text_delta", text: buffers.content },
          });
          buffers.content = "";
        }
        const thinking = buffers.reasoning + buffers.reasoning_content;
        if (thinking) {
          frames.push({
            type: "content_block_delta",
            index,
            delta: { type: "thinking_delta", thinking },
          });
          buffers.reasoning = "";
          buffers.reasoning_content = "";
        }
        if (buffers.partialJson) {
          frames.push({
            type: "content_block_delta",
            index,
            delta: { type: "input_json_delta", partial_json: buffers.partialJson },
          });
          buffers.partialJson = "";
        }
      };
      const entries = closing
        .map(([key, buffers]) => [parseInt(key.split("_")[0] || "0", 10), buffers] as const)
        .sort((a, b) => a[0] - b[0]);
      for (const [index, buffers] of entries) drainBlock(index, buffers);
      if (!frames.length) return null;
      return frames.length === 1 ? frames[0] : frames;
    }

    // 2. OpenAI Chat Completions
    if (lastJson.choices && Array.isArray(lastJson.choices)) {
      const choices = lastJson.choices.filter((choice: any) => isFinished(choice?.index ?? 0));
      return flushOpenAiTextBuffers(
        { get: getBuffers, takeAll: () => closing },
        { ...lastJson, choices }
      );
    }

    // 3. Responses API
    if (typeof lastJson.type === "string" && lastJson.type.startsWith("response.")) {
      const idx = typeof lastJson.output_index === "number" ? lastJson.output_index : 0;
      const buffers = getBuffers(`${idx}_0`);
      // Never clone a terminal event (output_item.done etc.) — that replays it with the same
      // sequence_number (#15507). Emit the buffered text as a fresh text delta instead.
      if (!lastJson.type.endsWith(".delta")) {
        if (!buffers.content) return null;
        const delta = buffers.content;
        buffers.content = "";
        return responsesTextTailDelta(lastJson, idx, delta);
      }
      const finalJson = JSON.parse(JSON.stringify(lastJson));
      if (buffers.content) {
        finalJson.delta = buffers.content;
        buffers.content = "";
      }
      if (buffers.toolArgs) {
        finalJson.item = {
          arguments: buffers.toolArgs,
        };
        buffers.toolArgs = "";
      }
      ensureResponsesTextDeltaIds(finalJson, idx);
      return finalJson;
    }

    // 4. Gemini format
    if (Array.isArray(lastJson.candidates)) {
      const finalJson = JSON.parse(JSON.stringify(lastJson));
      for (const cand of finalJson.candidates) {
        const idx = typeof cand.index === "number" ? cand.index : 0;
        const buffers = getBuffers(`${idx}_0`);
        if (!cand.content) cand.content = {};
        cand.content.parts = [];

        if (buffers.content) {
          cand.content.parts.push({ text: buffers.content });
          buffers.content = "";
        }
      }
      return finalJson;
    }

    // 5. Generic fallback
    const templateJson = lastContentJson || lastJson;
    const finalJson = JSON.parse(JSON.stringify(templateJson));
    omitEmittedOpaqueReasoningFromFlush(finalJson);
    clearGenericDeltas(finalJson);
    populateGenericRemaining(getBuffers, finalJson, 0, 0);

    // Clear all buffers
    for (const buffers of choiceBuffers.values()) {
      buffers.content = "";
      buffers.reasoning = "";
      buffers.reasoning_content = "";
      buffers.refusal = "";
      buffers.toolArgs = "";
      buffers.partialJson = "";
    }

    return finalJson;
  };

  const drainField = (index: string, field: BufferedField): string => {
    const buffers = getBuffers(index);
    const lane = `${index}:${field}`;
    const state = lanes.get(lane)?.state ?? { sent: "", read: new Map() };
    const next = drainPiiStreamText(state, buffers[field], W, RECORD_STATS);
    buffers[field] = next.rest;
    lanes.set(lane, { state: next.state, scanAt: nextPiiScanAt(next.rest.length) });
    return next.text;
  };

  const drainCtx: ChannelDrainContext = { choiceBuffers, budget, drainField };

  return createSseTextTransform(processor, onFlush, undefined, {
    finishPerChoice: true,
    omitLogprobs: rewritesPiiResponses(),
    drainInactiveChannels: (choiceIndex, active, presentChannels) =>
      drainInactiveChoiceChannels(drainCtx, choiceIndex, active, presentChannels),
  });
}

/**
 * Per-request gate for the streaming PII transform. Same truth as the
 * non-streaming post-call guardrail: `pii-masker` in the disabled list
 * skips the transform so bytes pass through untouched.
 */
export interface PiiGate {
  piiDisabledGuardrails: string[];
}

/**
 * Decide whether the PII transform joins the chain. Pure: the list comes
 * from the resolver, already normalized (`pii_masker` reads as
 * `pii-masker`).
 */
export function isPiiTransformEnabled(gate: PiiGate): boolean {
  return !gate.piiDisabledGuardrails.includes("pii-masker");
}

/**
 * Resolve the per-request gate from injected readers.
 * `resolveDisabledGuardrails` defaults to the production reader; tests
 * inject fakes. Fail-open to the historical behavior on reader errors.
 */
export async function resolvePiiGate(args: {
  resolveDisabledGuardrails?: (input: {
    apiKeyInfo?: unknown;
    body?: unknown;
    headers?: unknown;
  }) => string[];
  apiKeyInfo?: unknown;
  body?: unknown;
  headers?: unknown;
}): Promise<PiiGate> {
  let disabled: string[] = [];
  try {
    if (args.resolveDisabledGuardrails) {
      disabled =
        args.resolveDisabledGuardrails({
          apiKeyInfo: args.apiKeyInfo,
          body: args.body,
          headers: args.headers,
        }) ?? [];
    } else {
      const { resolveDisabledGuardrails } = await import("./guardrails");
      disabled =
        resolveDisabledGuardrails({
          apiKeyInfo: args.apiKeyInfo as Record<string, unknown> | null | undefined,
          body: args.body,
          headers: args.headers as Headers | Record<string, unknown> | null | undefined,
        }) ?? [];
    }
  } catch {
    disabled = [];
  }
  return { piiDisabledGuardrails: disabled };
}
