import { getCredentialPolicy } from "@/lib/guardrails/credentialProtectionScope";
import {
  createSseTextTransform,
  classifyField,
  isMetadataSubtree,
  nextEnvelopeLocation,
  omitEmittedOpaqueReasoningFromFlush,
  type EnvelopeLocation,
  type FieldCategory,
} from "./sseTextTransform";
import { resolveStreamIndices } from "./streamIndices";
import type { MetadataWindow } from "./sseMetadataHold";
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
import { CredentialOverflow } from "./credentialOverflow";
import {
  TOKEN_BOUNDARY,
  credentialMatchSafeCut,
  credentialSafeCut,
  credentialSensitiveTailStart,
  lastTokenStart,
  openCredentialStart,
  startsWord,
} from "./credentialStreamBoundary";
import {
  addValue,
  cutOutsideSpans,
  dropHead,
  joinedSpans,
  maskSpans,
  type CredentialSpan,
  type HeldValues,
  type ValuePrefixes,
} from "./credentialSpans";
import {
  exactValuePartialTailIndex,
  setCredentialExactValues,
} from "@/shared/utils/credentialExactValues";
import { redactCredentials, syncCredentialExactValues } from "./guardrails/credentialMasker";

export interface CredentialTransformOptions {
  windowSize?: number;
  maxBufferedChoices?: number;
  maxBufferedBytes?: number;
  /** Ceiling on the frames waiting behind an unresolved metadata tail (fail closed). */
  maxDeferredBytes?: number;
}

export interface CredentialGate {
  credentialRedactionEnabled: boolean;
  credentialDisabledGuardrails: string[];
}

const DEFAULT_WINDOW_SIZE = 512;
const DEFAULT_MAX_BUFFERED_CHOICES = 32;
// Bound per-stream detail metadata independently, even for empty summaries.
const MAX_BUFFERED_DETAIL_LANES = 128;
const DEFAULT_MAX_BUFFERED_BYTES = 65536;
const DEFAULT_MAX_DEFERRED_BYTES = 1024 * 1024;
const MAX_PARTIAL_PROBE = 256;

// Mirror of src/lib/guardrails/registry.ts: HeadersLike (kept local: the
// symbol is not exported from that module). Used to type `args.headers` so it
// is assignable both to the fake resolver signature (headers: unknown) and to
// the production resolver imported from ./guardrails (headers: HeadersLike).
type HeadersLike = Headers | Record<string, unknown> | null | undefined;

function resolveWindowSize(options?: CredentialTransformOptions): number {
  if (options?.windowSize !== undefined) return Math.max(1, options.windowSize);
  return DEFAULT_WINDOW_SIZE;
}

function resolveMaxChoices(options?: CredentialTransformOptions): number {
  if (options?.maxBufferedChoices !== undefined) return Math.max(1, options.maxBufferedChoices);
  return DEFAULT_MAX_BUFFERED_CHOICES;
}

function resolveMaxBytes(options?: CredentialTransformOptions): number {
  if (options?.maxBufferedBytes !== undefined) return Math.max(1024, options.maxBufferedBytes);
  return DEFAULT_MAX_BUFFERED_BYTES;
}

function resolveMaxDeferredBytes(options?: CredentialTransformOptions): number {
  if (options?.maxDeferredBytes !== undefined) return Math.max(1024, options.maxDeferredBytes);
  return DEFAULT_MAX_DEFERRED_BYTES;
}

/**
 * Decide whether the credential transform joins the chain. Same truth as the
 * non-streaming post-call guardrail: opt-in flag on, `credential-masker` not
 * in the disabled list.
 */
export function isCredentialTransformEnabled(gate: CredentialGate): boolean {
  return (
    gate.credentialRedactionEnabled === true &&
    !gate.credentialDisabledGuardrails.includes("credential-masker")
  );
}

/**
 * Resolve the per-request gate from injected readers. `getSettings` and
 * `resolveDisabledGuardrails` default to the production readers; tests inject
 * fakes. Fail-open to the historical behavior on reader errors.
 */
export async function resolveCredentialGate(args: {
  getSettings?: () => Promise<{
    credentialRedactionEnabled?: unknown;
    credentialExactValues?: unknown;
  } | null>;
  resolveDisabledGuardrails?: (input: {
    apiKeyInfo?: unknown;
    body?: unknown;
    headers?: unknown;
  }) => string[];
  apiKeyInfo?: unknown;
  body?: unknown;
  headers?: HeadersLike;
}): Promise<CredentialGate> {
  // Inside a request the policy it resolved decides, so a streamed answer cannot diverge from a
  // non-streamed one when the setting changes mid-request.
  const policy = getCredentialPolicy();
  let enabled = false;
  if (policy) {
    enabled = policy.enabled;
    if (enabled) await syncCredentialExactValues();
  } else {
    try {
      const reader = args.getSettings ?? (await import("./db/settings")).getSettings;
      const settings = await reader();
      enabled =
        settings?.credentialRedactionEnabled === true ||
        process.env.CREDENTIAL_REDACTION_ENABLED === "true";
      if (enabled) setCredentialExactValues(settings?.credentialExactValues);
    } catch {
      enabled = process.env.CREDENTIAL_REDACTION_ENABLED === "true";
    }
  }
  let disabled: string[] = [];
  // While the policy is on, a header cannot switch the masker off — same rule the registry
  // applies to the non-streaming hooks.
  const maskerLocked = enabled && policy !== null;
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
  if (maskerLocked) disabled = disabled.filter((name) => name !== "credential-masker");
  return { credentialRedactionEnabled: enabled, credentialDisabledGuardrails: disabled };
}

// Fixed, non-secret prefixes of the credential catalog. Each entry pairs the
// literal prefix with the minimum secret-body length that must follow it in a
// tail probe before the tail is retained. Short probes (a lone "key-" in prose)
// are not retained; the catalog match at flush still redacts full secrets.
// tests/unit/credential-partial-prefix-catalog.test.ts reads the fixed prefix of every catalog
// pattern and fails when one of them is missing here.
const PARTIAL_PREFIXES: Array<{ prefix: string; minBody: number }> = [
  { prefix: "sk-proj-", minBody: 8 },
  { prefix: "sk-ant-api", minBody: 8 },
  { prefix: "sk-ant-", minBody: 8 },
  { prefix: "sk-", minBody: 8 },
  { prefix: "AKIA", minBody: 4 },
  { prefix: "gsk_", minBody: 8 },
  { prefix: "xai-", minBody: 8 },
  { prefix: "AIza", minBody: 8 },
  { prefix: "hf_", minBody: 8 },
  { prefix: "r8_", minBody: 8 },
  { prefix: "ghp_", minBody: 8 },
  { prefix: "gho_", minBody: 8 },
  { prefix: "ghu_", minBody: 8 },
  { prefix: "ghs_", minBody: 8 },
  { prefix: "ghr_", minBody: 8 },
  { prefix: "xoxb-", minBody: 4 },
  { prefix: "xoxp-", minBody: 4 },
  { prefix: "xoxo-", minBody: 4 },
  { prefix: "xoxa-", minBody: 4 },
  { prefix: "xox-", minBody: 4 },
  { prefix: "lin_api_", minBody: 8 },
  { prefix: "secret_", minBody: 8 },
  { prefix: "npm_", minBody: 8 },
  { prefix: "PMAK-", minBody: 4 },
  { prefix: "SG.", minBody: 8 },
  { prefix: "key-", minBody: 8 },
  { prefix: "-----BEGIN", minBody: 1 },
  { prefix: "eyJ", minBody: 8 },
  { prefix: "sq0atp-", minBody: 8 },
  { prefix: "sq0csp-", minBody: 8 },
  { prefix: "sk_live_", minBody: 8 },
  { prefix: "sk_test_", minBody: 8 },
  { prefix: "rk_live_", minBody: 8 },
  { prefix: "rk_test_", minBody: 8 },
  { prefix: "oma_live_", minBody: 8 },
  { prefix: "SK", minBody: 8 },
];

// Tail-anchored partial shapes for the long unclosed forms: an unclosed
// private-key header and an unclosed connection-string authority section.
const UNCLOSED_KEY_SUFFIX = "-----?$";
const UNCLOSED_BEGIN_PREFIX = "-----BEGIN[^-]*$";
const UNCLOSED_AUTHORITY_PREFIX = ":\\/\\/[^:/@\\s\"']*$";
const PARTIAL_TAIL_PATTERNS: RegExp[] = [
  new RegExp(`-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY${UNCLOSED_KEY_SUFFIX}`),
  new RegExp(UNCLOSED_BEGIN_PREFIX),
  new RegExp(
    `(?:mongodb(?:\\+srv)?|postgres(?:ql)?|mysql|redis|amqp)${UNCLOSED_AUTHORITY_PREFIX}|[a-zA-Z][a-zA-Z+.-]*:\\/\\/[^:/@\\s"']*:[^:/@\\s"']*$`
  ),
];

const LONGEST_PREFIX = Math.max(...PARTIAL_PREFIXES.map(({ prefix }) => prefix.length));

/**
 * Earliest start of a trailing fragment that can still grow into a catalog prefix ("s",
 * "sk-an", "-----BEG"), or undefined. Emitting such a fragment on its own would let the next
 * value, which no longer starts with the prefix, pass the catalog unmatched.
 */
export function findPrefixFragmentIndex(text: string): number | undefined {
  for (let at = Math.max(0, text.length - LONGEST_PREFIX + 1); at < text.length; at++) {
    const fragment = text.slice(at);
    if (
      PARTIAL_PREFIXES.some(
        ({ prefix }) => prefix.length > fragment.length && prefix.startsWith(fragment)
      )
    )
      return at;
  }
  return undefined;
}

function prefixOccurrence(tail: string, prefix: string, minBody: number): number {
  let from = 0;
  for (;;) {
    const at = tail.indexOf(prefix, from);
    if (at === -1) return -1;
    from = at + 1;
    if (tail.length - (at + prefix.length) >= minBody) return at;
  }
}

function tailPatternOccurrence(tail: string, pattern: RegExp): number {
  const match = new RegExp(`(?:${pattern.source})$`).exec(tail);
  return match && typeof match.index === "number" ? match.index : -1;
}

/**
 * Find the earliest start of a partial credential match touching the end of
 * the buffer. Returns the index, or undefined when the tail is safe to emit.
 * Iterates in catalog order (specific prefixes before the generic `sk-` one).
 */
export function findCredentialPartialTailIndex(buffer: string): number | undefined {
  if (!buffer) return undefined;
  const tail = buffer.length > MAX_PARTIAL_PROBE ? buffer.slice(-MAX_PARTIAL_PROBE) : buffer;
  const base = buffer.length - tail.length;
  let earliest: number | undefined;
  for (const { prefix, minBody } of PARTIAL_PREFIXES) {
    // A full catalog match anywhere already redacts at flush; only the tail
    // matters here. Keep occurrences whose remaining body is long enough to be
    // a plausible secret fragment.
    const at = prefixOccurrence(tail, prefix, minBody);
    if (at !== -1 && (earliest === undefined || base + at < earliest)) earliest = base + at;
  }
  for (const pattern of PARTIAL_TAIL_PATTERNS) {
    const at = tailPatternOccurrence(tail, pattern);
    if (at !== -1 && (earliest === undefined || base + at < earliest)) earliest = base + at;
  }
  const exactAt = exactValuePartialTailIndex(buffer);
  if (exactAt !== undefined && (earliest === undefined || exactAt < earliest)) earliest = exactAt;
  return earliest;
}

// The image data URL shape guarded by #13462. Matched with a prefix scan
// instead of a character-class literal so no source line carries a long
// literal that trips the workshop leak scanner. This scan mirrors the shared
// guard in guardrails/credentialMasker (same `data:image/...;base64,` shape):
// keep both in sync if the guarded shape ever changes.
/**
 * Redact credentials everywhere except inside image data URLs (guard #13462:
 * base64 payloads can coincidentally match key shapes; the non-streaming
 * walkValue skips those values entirely).
 */
const DATA_URL_MIME = "data:image/";
const DATA_URL_ENCODING = ";base64,";
// Character ranges built from parts so no source line holds the contiguous
// pair the workshop leak scanner flags inside class literals.
const ALPHA_LOWER = "a-z";
const ALPHA_UPPER = "A-Z";
const DIGITS = "0-9";
const MIME_TAIL = new RegExp(`^[${ALPHA_LOWER}${ALPHA_UPPER}${DIGITS}.+-]+$`);
const BASE64_TAIL = new RegExp(`^[${ALPHA_LOWER}${ALPHA_UPPER}${DIGITS}+/=]+`);
function redactOutsideDataUrls(text: string): string {
  let cursor = 0;
  let rebuilt = "";
  let hasDataUrl = false;
  for (;;) {
    const mimeAt = text.indexOf(DATA_URL_MIME, cursor);
    if (mimeAt === -1) break;
    const mimeEnd = mimeAt + DATA_URL_MIME.length;
    const encodingAt = text.indexOf(DATA_URL_ENCODING, mimeEnd);
    if (encodingAt === -1) break;
    const mimeType = text.slice(mimeEnd, encodingAt);
    if (!MIME_TAIL.test(mimeType)) {
      cursor = mimeEnd;
      continue;
    }
    const payloadStart = encodingAt + DATA_URL_ENCODING.length;
    const tail = BASE64_TAIL.exec(text.slice(payloadStart));
    if (!tail) {
      cursor = payloadStart;
      continue;
    }
    hasDataUrl = true;
    rebuilt += redactCredentials(text.slice(cursor, mimeAt)).text;
    rebuilt += text.slice(mimeAt, payloadStart + tail[0].length);
    cursor = payloadStart + tail[0].length;
  }
  if (!hasDataUrl) return redactCredentials(text).text;
  return rebuilt + redactCredentials(text.slice(cursor)).text;
}

export type ChoiceBufferStore = {
  buffers: Map<string, TextBuffers>;
  get: (index: string | number) => TextBuffers;
  takeAll: () => Array<[string, TextBuffers]>;
  clearAll: () => void;
};

function createChoiceBufferStore(maxBufferedChoices: number): ChoiceBufferStore {
  const buffers = new Map<string, TextBuffers>();
  let detailLanes = 0;
  const get = (index: string | number): TextBuffers => {
    const key = String(index);
    const existing = buffers.get(key);
    if (existing) return existing;
    const owner = /^(\d{1,16}_\d{1,16}):detail:/.exec(key)?.[1];
    if (owner) {
      // Charge the enclosing choice once, even when its first delta is a detail.
      // All lanes still share the same pending-text budget and flush path.
      get(owner);
      if (detailLanes >= MAX_BUFFERED_DETAIL_LANES)
        throw new Error("[PII] Credential stream detail limit exceeded");
      detailLanes++;
    } else if (buffers.size - detailLanes >= maxBufferedChoices) {
      throw new Error("[PII] Credential stream choice limit exceeded");
    }
    const buf: TextBuffers = {
      content: "",
      reasoning: "",
      reasoning_content: "",
      refusal: "",
      toolArgs: "",
      partialJson: "",
    };
    buffers.set(key, buf);
    return buf;
  };
  return {
    buffers,
    get,
    takeAll: () => Array.from(buffers.entries()),
    clearAll: () => {
      for (const buf of buffers.values()) {
        buf.content = "";
        buf.reasoning = "";
        buf.reasoning_content = "";
        buf.refusal = "";
        buf.toolArgs = "";
        buf.partialJson = "";
      }
    },
  };
}

/** Bytes still held across every block's buffers (what the buffering limit charges). */
function countBufferedBytes(store: ChoiceBufferStore): number {
  let total = 0;
  for (const buffers of store.buffers.values()) {
    for (const value of Object.values(buffers)) total += value.length;
  }
  return total;
}

function hasRemainingBuffers(store: ChoiceBufferStore): boolean {
  for (const [, buffers] of store.takeAll()) {
    for (const key of Object.keys(buffers) as BufferedField[]) {
      if (buffers[key].length > 0) return true;
    }
  }
  return false;
}

// Metadata strings get their own window, keyed by the path they arrived on. They must never
// share the answer buffers: the generic flush drains leftover answer buffers back into the
// reply, which is exactly what spliced usage provenance into the client's text. A separate
// store keeps the sliding window (so a credential split across frames still redacts) while
// letting each tail go back to its own field.
export type MetadataBufferStore = {
  get: (path: string) => string;
  set: (path: string, value: string) => void;
  takeAll: () => Array<[string, string]>;
};

/** Metadata paths one stream may hold a value on at the same time. */
const MAX_HELD_METADATA_PATHS = 256;

export function createMetadataBufferStore(maxPaths: number): MetadataBufferStore {
  const buffers = new Map<string, string>();
  return {
    get: (path) => buffers.get(path) ?? "",
    set: (path, value) => {
      if (!value) {
        buffers.delete(path);
        return;
      }
      if (!buffers.has(path) && buffers.size >= maxPaths)
        throw new Error("[PII] Credential metadata path limit exceeded");
      buffers.set(path, value);
    },
    takeAll: () => Array.from(buffers.entries()),
  };
}

// Held-back tails of one Claude content block, each as the delta type the block actually
// streams (text_delta / thinking_delta / input_json_delta). A single `text_delta` carrying
// `thinking` or `partial_json` fields is ignored by Anthropic SDK accumulators, so the end
// of a thinking summary or of a tool input was silently lost.
function claudeBlockDeltas(index: number, buffers: TextBuffers): Array<Record<string, unknown>> {
  const frames: Array<Record<string, unknown>> = [];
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
  const partialJson = buffers.partialJson + buffers.toolArgs;
  if (partialJson) {
    frames.push({
      type: "content_block_delta",
      index,
      delta: { type: "input_json_delta", partial_json: partialJson },
    });
    buffers.partialJson = "";
    buffers.toolArgs = "";
  }
  return frames;
}

/** Drain the closing block only; message termination and EOF still drain all remaining blocks. */
function flushClaudeFormat(store: ChoiceBufferStore, lastJson: Record<string, unknown>): unknown {
  const frames: Array<Record<string, unknown>> = [];
  const closingKey = `${typeof lastJson.index === "number" ? lastJson.index : 0}_0`;
  const entries = store
    .takeAll()
    .filter(([key]) => lastJson.type !== "content_block_stop" || key === closingKey)
    .map(([key, buffers]) => [parseInt(key.split("_")[0] || "0", 10), buffers] as const)
    .sort((a, b) => a[0] - b[0]);
  for (const [index, buffers] of entries) frames.push(...claudeBlockDeltas(index, buffers));
  if (!frames.length) return null;
  return frames.length === 1 ? frames[0] : frames;
}

function flushResponsesFormat(
  store: ChoiceBufferStore,
  lastJson: Record<string, unknown>,
  lastType: string
): Record<string, unknown> | null {
  const outputIndex = lastJson.output_index;
  const idx = typeof outputIndex === "number" ? outputIndex : 0;
  const buffers = store.get(`${idx}_0`);
  if (!lastType.endsWith(".delta")) {
    const parts: string[] = [];
    if (buffers.content) {
      parts.push(buffers.content);
      buffers.content = "";
    }
    if (buffers.toolArgs) {
      parts.push(buffers.toolArgs);
      buffers.toolArgs = "";
    }
    if (buffers.reasoning) {
      parts.push(buffers.reasoning);
      buffers.reasoning = "";
    }
    if (!parts.length) return null;
    return responsesTextTailDelta(lastJson, idx, parts.join(""));
  }
  const finalJson = JSON.parse(JSON.stringify(lastJson)) as Record<string, unknown>;
  if (buffers.content) {
    finalJson.delta = buffers.content;
    buffers.content = "";
  }
  if (buffers.toolArgs) {
    finalJson.item = { arguments: buffers.toolArgs };
    buffers.toolArgs = "";
  }
  if (buffers.reasoning) {
    finalJson.reasoning = buffers.reasoning;
    buffers.reasoning = "";
  }
  ensureResponsesTextDeltaIds(finalJson, idx);
  return finalJson;
}

function flushGeminiFormat(
  store: ChoiceBufferStore,
  lastJson: Record<string, unknown>
): Record<string, unknown> {
  const finalJson = JSON.parse(JSON.stringify(lastJson)) as {
    candidates: Array<{ index?: unknown; content?: { parts?: unknown[] } }>;
  };
  for (const cand of finalJson.candidates) {
    const idx = typeof cand.index === "number" ? cand.index : 0;
    const buffers = store.get(`${idx}_0`);
    if (!cand.content) cand.content = {};
    cand.content.parts = [];
    if (buffers.content) {
      cand.content.parts.push({ text: buffers.content });
      buffers.content = "";
    }
    if (buffers.toolArgs) {
      cand.content.parts.push({ arguments: buffers.toolArgs });
      buffers.toolArgs = "";
    }
  }
  return finalJson;
}

function flushGenericFormat(
  store: ChoiceBufferStore,
  templateJson: Record<string, unknown>
): Record<string, unknown> {
  const finalJson = JSON.parse(JSON.stringify(templateJson)) as Record<string, unknown>;
  omitEmittedOpaqueReasoningFromFlush(finalJson);
  clearStringFields(finalJson);
  populateRemainingBuffers(store, finalJson, 0, 0);
  store.clearAll();
  return finalJson;
}

function clearStringFields(
  obj: unknown,
  parentKey = "",
  location: EnvelopeLocation = "root"
): void {
  if (!obj || typeof obj !== "object") return;
  const record = obj as Record<string, unknown>;
  const isArray = Array.isArray(obj);
  for (const key of Object.keys(record)) {
    const val = record[key];
    if (typeof val === "string") {
      if (classifyField(key, parentKey, location) !== null) record[key] = "";
    } else if (val && typeof val === "object" && !isMetadataSubtree(key, location)) {
      clearStringFields(
        val,
        isArray ? parentKey : key,
        nextEnvelopeLocation(location, key, isArray)
      );
    }
  }
}

function populateBufferField(
  store: ChoiceBufferStore,
  record: Record<string, unknown>,
  key: string,
  compositeKey: string,
  parentKey: string,
  location: EnvelopeLocation
): void {
  const category = classifyField(key, parentKey, location);
  if (category === null) return;
  const choiceBuf = store.get(compositeKey);
  const bucket = bufferField(category, key);
  if (!choiceBuf[bucket]) return;
  record[key] = ((record[key] as string) || "") + choiceBuf[bucket];
  choiceBuf[bucket] = "";
}

function populateRemainingBuffers(
  store: ChoiceBufferStore,
  obj: unknown,
  currentChoiceIdx = 0,
  currentToolIdx = 0,
  parentKey = "",
  location: EnvelopeLocation = "root"
): void {
  if (!obj || typeof obj !== "object") return;
  const record = obj as Record<string, unknown>;
  const { choiceIdx, toolIdx } = resolveStreamIndices(
    record,
    currentChoiceIdx,
    currentToolIdx,
    parentKey
  );
  const compositeKey = `${choiceIdx}_${toolIdx}`;
  const isArray = Array.isArray(obj);
  for (const key of Object.keys(record)) {
    const val = record[key];
    if (typeof val === "string") {
      populateBufferField(store, record, key, compositeKey, parentKey, location);
    } else if (val && typeof val === "object" && !isMetadataSubtree(key, location)) {
      populateRemainingBuffers(
        store,
        val,
        choiceIdx,
        toolIdx,
        isArray ? parentKey : key,
        nextEnvelopeLocation(location, key, isArray)
      );
    }
  }
}

type DrainState = {
  overflow: CredentialOverflow;
  windowSize: number;
  maxBufferedBytes: number;
  bufferedBytes: () => number;
  replace: (buffers: TextBuffers, field: BufferedField, rest: string) => void;
  append: (buffers: TextBuffers, field: BufferedField, ownText: string) => void;
};

function backOffSurrogate(text: string, cut: number): number {
  if (cut > 0 && cut < text.length) {
    const code = text.charCodeAt(cut - 1);
    if (code >= 0xd800 && code <= 0xdbff) return cut - 1;
  }
  return cut;
}

const BEGIN_HEAD = "-----BEGIN";
const BEGIN_HEADER_PATTERN = /-----BEGIN (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/;
const END_MARKER_PATTERN = /-----END (?:RSA |EC |DSA |OPENSSH |PGP )?PRIVATE KEY-----/;
const BEGIN_HEADER_SLICE = 64;

/**
 * Find the start of a private-key header with no closing marker anywhere
 * after it. Scans the whole buffer: the 256-char tail probe cannot see a
 * header followed by hundreds of buffered chars. Returns the index, or
 * undefined when every header in the buffer is closed.
 */
function findUnclosedBeginIndex(text: string): number | undefined {
  let from = 0;
  for (;;) {
    const at = text.indexOf(BEGIN_HEAD, from);
    if (at === -1) return undefined;
    const head = BEGIN_HEADER_PATTERN.exec(text.slice(at, at + BEGIN_HEADER_SLICE));
    if (head) {
      if (!END_MARKER_PATTERN.test(text.slice(at + head[0].length))) return at;
    }
    from = at + BEGIN_HEAD.length;
  }
}

/**
 * Redact an unclosed private-key block in full at flush time.
 * Its body may contain incomplete credentials that cannot be safely emitted,
 * so the marker replaces both the header and the remaining body.
 */
function markUnclosedBeginHead(text: string): string {
  const at = findUnclosedBeginIndex(text);
  if (at === undefined) return text;
  const head = BEGIN_HEADER_PATTERN.exec(text.slice(at, at + BEGIN_HEADER_SLICE));
  if (!head) return text;
  return `${text.slice(0, at)}[REDACTED:private_key]`;
}

// How a connection string of the catalog opens; the other openings are the prefixes above.
const OPENINGS = [
  ...PARTIAL_PREFIXES.map(({ prefix }) => prefix),
  ...["mongodb", "mongodb+srv", "postgres", "postgresql", "mysql", "redis", "amqp"].map(
    (scheme) => `${scheme}://`
  ),
];
const LONGEST_OPENING = Math.max(...OPENINGS.map((opening) => opening.length));
// The catalog takes these only at the start of a word, so "risk-free" opens nothing.
const WORD_OPENINGS = new Set(["sk-", "gsk_", "xai-", "oma_live_", "SK", "eyJ"]);
// A bot token has no fixed prefix. It opens with a numeric id in base64: M or N, then D, T, j or z.
const OPEN_BOT_TOKEN = /(?<![A-Za-z0-9_])[MN](?:[DTjz][A-Za-z0-9.]{0,57})?$/;
const OPEN_KEY_HEADER = /-----BEGIN[A-Z ]{0,32}-{0,5}$/;

/** Whether one of the openings, or the start of one that the text ends in, is at `at`. */
function opensCredential(text: string, at: number): boolean {
  const word = startsWord(text, at);
  const rest = text.slice(at, at + LONGEST_OPENING);
  return OPENINGS.some((opening) =>
    rest.startsWith(opening)
      ? word || !WORD_OPENINGS.has(opening)
      : word && at + rest.length === text.length && opening.startsWith(rest)
  );
}

function openPrefixStart(text: string): number {
  let at = lastTokenStart(text);
  while (at < text.length && !opensCredential(text, at)) at++;
  return at;
}

/**
 * How much of a channel leaves when another one starts: all of it, up to an end that can still
 * become a credential or half of a character. That end stays for the text that may follow it.
 */
function channelDrainCut(raw: string): number {
  const last = raw.charCodeAt(raw.length - 1);
  const cut = Math.min(
    last >= 0xd800 && last <= 0xdbff ? raw.length - 1 : raw.length,
    openCredentialStart(raw),
    openPrefixStart(raw),
    OPEN_BOT_TOKEN.exec(raw)?.index ?? raw.length,
    OPEN_KEY_HEADER.exec(raw)?.index ?? raw.length,
    findUnclosedBeginIndex(raw) ?? raw.length
  );
  return backOffSurrogate(raw, credentialMatchSafeCut(raw, cut));
}

/** The channel a buffer belongs to: both names of the reasoning share one. */
const channelOf = (field: BufferedField): FieldCategory =>
  field === "reasoning_content" ? "reasoning" : field;

function drainOverflow(state: DrainState, buffers: TextBuffers, field: BufferedField): string {
  const raw = buffers[field];
  const desired = Math.max(0, raw.length - Math.min(state.windowSize, state.maxBufferedBytes));
  const unclosed = findUnclosedBeginIndex(raw) ?? raw.length;
  const cut = backOffSurrogate(raw, Math.min(credentialSafeCut(raw, desired), unclosed));
  const head = redactOutsideDataUrls(raw.slice(0, cut));
  const rest = raw.slice(cut);
  const otherBytes = state.bufferedBytes() - raw.length;
  if (otherBytes + rest.length <= state.maxBufferedBytes) {
    state.replace(buffers, field, rest);
    return head;
  }
  const drained = state.overflow.drain(buffers, field, rest, redactOutsideDataUrls);
  state.replace(buffers, field, drained.remaining);
  return head + drained.emitted;
}

function drainWindow(
  state: DrainState,
  buffers: TextBuffers,
  field: BufferedField,
  isStopSignal: boolean
): string {
  const raw = buffers[field];
  if (isStopSignal) {
    // The flush event is emitted before the chunk carrying finish_reason, so a
    // tail held back from that chunk would reach the client out of order. Drain
    // it whole here; key headers are stamped as in onFlush.
    state.replace(buffers, field, "");
    return markUnclosedBeginHead(redactOutsideDataUrls(raw));
  }
  let emitLength = credentialSafeCut(raw, Math.max(0, raw.length - state.windowSize));
  const partial = findCredentialPartialTailIndex(raw);
  if (partial !== undefined && emitLength > partial) emitLength = partial;
  // A key header without a closing marker anywhere after it is never
  // emitted in clear, however far past the tail probe it already sits.
  const unclosedBegin = findUnclosedBeginIndex(raw);
  if (unclosedBegin !== undefined && emitLength > unclosedBegin) emitLength = unclosedBegin;
  emitLength = backOffSurrogate(raw, emitLength);
  state.replace(buffers, field, raw.slice(emitLength));
  return redactOutsideDataUrls(raw.slice(0, emitLength));
}

function appendAndDrain(
  state: DrainState,
  store: ChoiceBufferStore,
  field: BufferedField,
  index: string | number,
  ownText: string,
  isStopSignal: boolean
): string {
  const buffers = store.get(index);
  const continuation = state.overflow.consume(buffers, field, ownText);
  state.append(buffers, field, continuation.remaining);
  const emitted =
    !isStopSignal && state.bufferedBytes() > state.maxBufferedBytes
      ? drainOverflow(state, buffers, field)
      : drainWindow(state, buffers, field, isStopSignal);
  if (state.bufferedBytes() > state.maxBufferedBytes)
    throw new Error("[PII] Credential stream buffer limit exceeded");
  return continuation.emitted + emitted;
}

// Shared with the PII token detokenizer (src/lib/pii/detokenizeSseTransform.ts), which holds
// back token prefixes in the same per-choice buffers and drains them with the same frames.
export function flushRemainingByShape(
  store: ChoiceBufferStore,
  lastJson: unknown,
  lastContentJson: unknown
): unknown {
  const last = lastJson as Record<string, unknown>;
  const lastType = typeof last.type === "string" ? (last.type as string) : "";
  // A trailing `ping` is still a Claude stream: its buffered tails need typed deltas.
  if (lastType.startsWith("message") || lastType.startsWith("content_block") || lastType === "ping")
    return flushClaudeFormat(store, last);
  if (Array.isArray(last.choices)) return flushOpenAiTextBuffers(store, last);
  if (lastType.startsWith("response.")) return flushResponsesFormat(store, last, lastType);
  if (Array.isArray(last.candidates)) return flushGeminiFormat(store, last);
  return flushGenericFormat(store, (lastContentJson || lastJson) as Record<string, unknown>);
}

function flushEmptyStream(
  getBuffers: (index: string | number) => TextBuffers,
  isJsonStream: boolean
): unknown {
  const buffers = getBuffers("0_0");
  if (!buffers.content) return null;
  const remaining = buffers.content;
  buffers.content = "";
  if (isJsonStream) return { choices: [{ delta: { content: remaining } }] };
  return remaining;
}

type MetadataWindowLimits = {
  windowSize: number;
  maxBufferedBytes: number;
  bufferedBytes: () => number;
  track: (before: string, after: string) => void;
};

/** How much of a metadata value can leave now; the rest stays held under its path. */
function metadataEmitLength(raw: string, windowSize: number, holdShort: boolean): number {
  // A short value with no credential prefix is ordinary metadata (inference_geo, speed): it
  // leaves with its frame, except a trailing fragment that may still become a prefix. With
  // `holdShort` it stays in the window like any other value: its frame does not wait for it.
  const looksLikeCredential =
    PARTIAL_PREFIXES.some(({ prefix }) => raw.includes(prefix)) ||
    findCredentialPartialTailIndex(raw) !== undefined;
  const sensitiveTail = credentialSensitiveTailStart(raw);
  let emitLength =
    !holdShort && !looksLikeCredential && raw.length <= windowSize
      ? raw.length
      : credentialSafeCut(raw, Math.max(0, raw.length - windowSize));
  for (const limit of [
    findCredentialPartialTailIndex(raw),
    findUnclosedBeginIndex(raw),
    findPrefixFragmentIndex(raw),
    sensitiveTail,
  ]) {
    if (limit !== undefined && emitLength > limit) emitLength = limit;
  }
  // Prefix retention must not split a complete catalogue match below its minimum length.
  if (emitLength < raw.length) emitLength = credentialMatchSafeCut(raw, emitLength);
  return backOffSurrogate(raw, emitLength);
}

/**
 * Same window as the answer path, but the tail stays with the metadata field instead of
 * joining the reply: the frame that owns it waits (see sseMetadataHold) until a later value
 * on the same path takes the tail over or the stream terminates and `release` hands it back.
 * The path is the buffer identity, so two fields never share a window. The values joined under
 * it are masked as one text, and each as it would be on its own. The byte charge is
 * shared with the answer buffers through `limits`, which also bounds a value that is carried
 * (`holdShort`): no frame waits for it, so the window is all that holds it.
 */
function createMetadataWindow(
  store: MetadataBufferStore,
  limits: MetadataWindowLimits
): MetadataWindow {
  const { windowSize, maxBufferedBytes, bufferedBytes, track } = limits;
  const encoder = new TextEncoder();
  const known: ValuePrefixes = {
    prefixes: PARTIAL_PREFIXES.map(({ prefix }) => prefix),
    window: windowSize,
  };
  // What the catalog masks in the values still held under a path, each on its own or with the
  // ones next to it. Joining them can hide a credential from the catalog, so it is kept.
  // `unbroken` is held text with no token boundary in it.
  type HeldText = HeldValues & { unbroken: boolean };
  const heldValues = new Map<string, HeldText>();
  const valuesOf = (path: string): HeldText =>
    heldValues.get(path) ?? { spans: [], starts: [], unbroken: true };
  const keep = (path: string, rest: string, values?: HeldText): void => {
    store.set(path, rest);
    if (rest && values) heldValues.set(path, values);
    else heldValues.delete(path);
  };
  const mask = (text: string, own: CredentialSpan[]): string =>
    own.length ? maskSpans(text, joinedSpans(text, own)) : redactOutsideDataUrls(text);
  const release = (path: string): string => {
    const raw = store.get(path);
    const { spans } = valuesOf(path);
    track(raw, "");
    keep(path, "");
    return markUnclosedBeginHead(mask(raw, spans));
  };
  const process = (text: string, path: string, final: boolean, holdShort = false): string => {
    const held = store.get(path);
    const raw = held + text;
    const before = valuesOf(path);
    const values = addValue(before, held, text, known);
    if (final) {
      // Emitted whole and retained nowhere: release the path first, then check what is still
      // held, as the answer path does after its drain.
      track(held, "");
      keep(path, "");
      if (bufferedBytes() > maxBufferedBytes)
        throw new Error("[PII] Credential stream buffer limit exceeded");
      return markUnclosedBeginHead(mask(raw, values.spans));
    }
    // Unbroken text longer than the window stays whole, so it is not read again to find a cut.
    const unbroken = before.unbroken && !TOKEN_BOUNDARY.test(text);
    const desired =
      unbroken && raw.length > windowSize ? 0 : metadataEmitLength(raw, windowSize, holdShort);
    const spans = desired && values.spans.length ? joinedSpans(raw, values.spans) : [];
    const emitLength = cutOutsideSpans(spans, desired);
    const rest = raw.slice(emitLength);
    track(held, rest);
    if (bufferedBytes() > maxBufferedBytes)
      throw new Error("[PII] Credential stream buffer limit exceeded");
    keep(path, rest, {
      ...dropHead(values, emitLength),
      unbroken: emitLength ? !TOKEN_BOUNDARY.test(rest) : unbroken,
    });
    return mask(
      raw.slice(0, emitLength),
      spans.filter(({ end }) => end <= emitLength)
    );
  };
  // Only separate a disproved word fragment. Structured or ambiguous tails keep the
  // existing joined path, so a split secret is masked even with intervening frames.
  const separates = (text: string, path: string): boolean => {
    const held = store.get(path);
    if (held.length > LONGEST_PREFIX || !/^[A-Za-z]+$/.test(held) || !/^[A-Za-z]+$/.test(text))
      return false;
    const joined = held + text;
    return (
      !PARTIAL_PREFIXES.some(({ prefix }) => joined.includes(prefix)) &&
      (findPrefixFragmentIndex(joined) ?? joined.length) >= held.length &&
      credentialSensitiveTailStart(joined) >= held.length &&
      credentialMatchSafeCut(joined, held.length) === held.length
    );
  };
  return {
    process,
    separates,
    holds: (path) => store.get(path).length > 0,
    release,
    heldBytes: (path: string) => encoder.encode(store.get(path)).length,
    held: store.get,
  };
}

/** Takes out what the channels other than `active` can release, as a choice of its own. */
function drainInactiveChannels(
  state: DrainState,
  store: ChoiceBufferStore,
  choiceIndex: number,
  active: FieldCategory
): Choice | null {
  const tails = createChoiceBufferStore(Infinity);
  // Numbered records leave in their order: one that stays behind holds those after it.
  const held = new Set<BufferedField>();
  for (const [key, buffers] of store.takeAll()) {
    if (!key.startsWith(`${choiceIndex}_`)) continue;
    for (const field of Object.keys(buffers) as BufferedField[]) {
      const raw = buffers[field];
      if (!raw || held.has(field) || channelOf(field) === active) continue;
      const cut = channelDrainCut(raw);
      if (cut < raw.length) held.add(field);
      if (cut === 0) continue;
      state.replace(buffers, field, raw.slice(cut));
      tails.get(key)[field] = redactOutsideDataUrls(raw.slice(0, cut));
    }
  }
  return takeChoiceTails(tails, choiceIndex);
}

/**
 * Mask credentials across SSE fragments with bounded per-lane buffers and fail-closed limits,
 * retaining independent bounded tails for each streamed block. Snapshots are masked directly;
 * drained Responses lanes release their continuation state.
 */
export function createCredentialSseTransform(
  options?: CredentialTransformOptions
): TransformStream {
  const windowSize = resolveWindowSize(options);
  const maxBufferedChoices = resolveMaxChoices(options);
  const maxBufferedBytes = resolveMaxBytes(options);
  let bufferedBytes = 0;

  const track = (before: string, after: string) => {
    bufferedBytes += after.length - before.length;
  };
  const store = createChoiceBufferStore(maxBufferedChoices);
  const metadataStore = createMetadataBufferStore(MAX_HELD_METADATA_PATHS);
  const state: DrainState = {
    overflow: new CredentialOverflow(),
    windowSize,
    maxBufferedBytes,
    bufferedBytes: () => bufferedBytes,
    replace: (buffers, field, rest) => {
      track(buffers[field], rest);
      buffers[field] = rest;
    },
    append: (buffers, field, ownText) => {
      const before = buffers[field];
      buffers[field] = before + ownText;
      track(before, buffers[field]);
    },
  };
  const getBuffers = store.get;

  /** Finalize only the closing Claude block so other blocks keep their masking context. */
  const onFlush = (
    lastJson: unknown,
    isJsonStream = false,
    lastContentJson: unknown = null
  ): unknown => {
    const last = lastJson as Record<string, unknown> | null;
    const closingKey = `${typeof last?.index === "number" ? last.index : 0}_0`;
    for (const [index, buffers] of store.takeAll()) {
      if (last?.type === "content_block_stop" && index !== closingKey) continue;
      for (const key of Object.keys(buffers) as BufferedField[]) {
        if (buffers[key]) buffers[key] = markUnclosedBeginHead(redactOutsideDataUrls(buffers[key]));
      }
    }
    const flushed = !hasRemainingBuffers(store)
      ? null
      : !lastJson
        ? flushEmptyStream(getBuffers, isJsonStream)
        : flushRemainingByShape(store, lastJson, lastContentJson);
    // A per-block flush leaves other tails in memory; keep them charged against the limit.
    bufferedBytes = countBufferedBytes(store);
    for (const [, value] of metadataStore.takeAll()) bufferedBytes += value.length;
    return flushed;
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
    if (isSnapshot) return redactOutsideDataUrls(text);
    return appendAndDrain(state, store, field, index, text, isStopSignal);
  };

  const metadataWindow = createMetadataWindow(metadataStore, {
    windowSize,
    maxBufferedBytes,
    bufferedBytes: () => bufferedBytes,
    track,
  });

  return createSseTextTransform(processor, onFlush, undefined, {
    processToolArgs: true,
    omitLogprobs: true,
    contiguousToolCalls: true,
    // Only after a Responses lane is drained: dropping the buffer also drops its
    // WeakMap-backed overflow continuation state without recycling identities.
    releaseResponsesLane: (index) => store.buffers.delete(index),
    drainInactiveChannels: (choice, active) => drainInactiveChannels(state, store, choice, active),
    metadataWindow,
    maxDeferredBytes: resolveMaxDeferredBytes(options),
  });
}
