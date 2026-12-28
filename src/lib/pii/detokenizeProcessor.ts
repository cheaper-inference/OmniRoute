import type { FieldCategory } from "../sseTextTransform";
import { bufferField, type BufferedField, type TextBuffers } from "../sseTextBuffers";
import type { ChoiceBufferStore } from "../streamingCredentialTransform";
import {
  findTokenPrefixStart,
  type RequestTokenVault,
  type TokenReplaceMode,
} from "../../../open-sse/utils/piiTokenVault.ts";

// Kept local on purpose: importing this default from streamingCredentialTransform
// would pull the fetch stack into the PII bundle, and its ESM build cannot serve
// the dynamic require("events") that undici performs at load.
const DEFAULT_MAX_BUFFERED_CHOICES = 32;
const MAX_BUFFERED_DETAIL_LANES = 128;
const CHAT_DETAIL_LANE = /^\d{1,16}_\d{1,16}:detail:\d{0,16}:(?:summary|content)$/;

export type DetokenizeCounters = {
  /** Fields left as-is because the swap threw (the tokens stay literal). */
  failures: number;
  /** Fields of choices past the buffer limit, swapped without holding back a prefix. */
  unbufferedFields: number;
};

export function createDetokenizeCounters(): DetokenizeCounters {
  return { failures: 0, unbufferedFields: 0 };
}

function emptyBuffers(): TextBuffers {
  return { content: "", reasoning: "", reasoning_content: "", toolArgs: "", partialJson: "" };
}

function modeFor(field: BufferedField | FieldCategory): TokenReplaceMode {
  return field === "toolArgs" || field === "partialJson" ? "json" : "raw";
}

function createBufferStore(): ChoiceBufferStore {
  const buffers = new Map<string, TextBuffers>();
  return {
    buffers,
    get: (index) => {
      const key = String(index);
      let entry = buffers.get(key);
      if (!entry) {
        entry = emptyBuffers();
        buffers.set(key, entry);
      }
      return entry;
    },
    takeAll: () => Array.from(buffers.entries()),
    clearAll: () => {
      for (const entry of buffers.values()) Object.assign(entry, emptyBuffers());
    },
  };
}

function createLaneAdmission(store: ChoiceBufferStore, maxChoices: number) {
  let detailLanes = 0;
  return (key: string) => {
    if (store.buffers.has(key)) return true;
    if (!CHAT_DETAIL_LANE.test(key)) return store.buffers.size - detailLanes < maxChoices;
    // Reasoning records have bounded independent tails, not separate answer choices.
    if (detailLanes >= MAX_BUFFERED_DETAIL_LANES) return false;
    detailLanes++;
    return true;
  };
}

export function createDetokenizeProcessor(
  vault: Pick<RequestTokenVault, "replaceTokens"> & { readonly replyTextOnly?: boolean },
  options: {
    counters?: DetokenizeCounters;
    maxBufferedChoices?: number;
    pruneEmptyBuffers?: boolean;
    separateDetailLanes?: boolean;
  } = {}
) {
  const counters = options.counters ?? createDetokenizeCounters();
  const maxChoices = Math.max(1, options.maxBufferedChoices ?? DEFAULT_MAX_BUFFERED_CHOICES);
  const store = createBufferStore();
  const canBuffer = options.separateDetailLanes
    ? createLaneAdmission(store, maxChoices)
    : (key: string) => store.buffers.has(key) || store.buffers.size < maxChoices;

  const isReply = (category: FieldCategory, fieldName?: string) =>
    category === "content" && fieldName === "reply";

  const release = (
    text: string,
    category: FieldCategory,
    isStopSignal: boolean,
    index: string | number,
    fieldName?: string
  ): string => {
    const mode = modeFor(category);
    const restore = (value: string) =>
      vault.replaceTokens(value, mode, isReply(category, fieldName));
    const key = String(index);
    if (!canBuffer(key)) {
      counters.unbufferedFields++;
      return restore(text);
    }
    const field = bufferField(category, fieldName);
    const existing = store.buffers.get(key);
    const combined = (existing?.[field] ?? "") + text;
    const hold = isStopSignal ? -1 : findTokenPrefixStart(combined);
    if (hold === -1) {
      // Baseline: every lane that produced a delta keeps an entry, which is what
      // maxBufferedChoices counts for the HTTP/SSE consumer. The WS owner opts out
      // so its drain gate only sees lanes that are actually holding a tail.
      const buffers = existing ?? (options.pruneEmptyBuffers ? null : store.get(key));
      if (buffers) buffers[field] = "";
      if (
        buffers &&
        options.pruneEmptyBuffers &&
        Object.values(buffers).every((value) => value === "")
      ) {
        store.buffers.delete(key);
      }
      return restore(combined);
    }
    const buffers = existing ?? store.get(key);
    buffers[field] = combined.slice(hold);
    return restore(combined.slice(0, hold));
  };

  const processor = (
    text: string,
    category: FieldCategory,
    isStopSignal = false,
    index: string | number = "0_0",
    isSnapshot = false,
    fieldName?: string
  ): string => {
    try {
      if (vault.replyTextOnly && !isReply(category, fieldName)) return text;
      if (isSnapshot) {
        return vault.replaceTokens(text, modeFor(category), isReply(category, fieldName));
      }
      return release(text, category, isStopSignal, index, fieldName);
    } catch {
      // Fail-safe: the field goes out as received, tokens literal, never an errored stream.
      counters.failures++;
      return text;
    }
  };

  return { processor, store, modeFor };
}
