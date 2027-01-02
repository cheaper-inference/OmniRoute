import { types } from "node:util";

import {
  CredentialProtectionFailure,
  type CredentialScanOptions,
  type CredentialScanResult,
} from "./credentialProtectionTypes.ts";
import { CredentialScanBudget, scheduleCredentialScan } from "./credentialScanScheduler.ts";
import {
  CredentialDetections,
  explicitMaskStart,
  isCredentialField,
  protectText,
  findCredentialSpans,
  applyCredentialSpans,
  mergeSpans,
  type CredentialSpan,
} from "./credentialTextScanner.ts";

type JsonString = { start: number; end: number; value: string; closed: boolean; valid: boolean };
/**
 * Keys that open a declaration subtree. What a declaration keeps is its own shape: the mask a
 * credential-looking key name would force does not apply inside it, while a credential a signature
 * recognises is still masked.
 */
const SCHEMA_CHILD_KEYS = new Set(["properties", "$defs", "definitions"]);

const ESCAPES: Readonly<Record<string, string>> = {
  '"': '"',
  "\\": "\\",
  "/": "/",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "\t",
};

function jsonEscape(
  text: string,
  offset: number
): { width: number; value: string; valid: boolean } {
  const code = text[offset];
  if (code === "u" && /^[0-9a-fA-F]{4}$/.test(text.slice(offset + 1, offset + 5))) {
    return {
      width: 5,
      value: String.fromCharCode(Number.parseInt(text.slice(offset + 1, offset + 5), 16)),
      valid: true,
    };
  }
  return { width: 1, value: ESCAPES[code] ?? "", valid: Object.hasOwn(ESCAPES, code) };
}

function* jsonString(
  text: string,
  start: number,
  budget: CredentialScanBudget,
  capture = true
): Generator<void, JsonString, void> {
  let p = start + 1;
  let segment = p;
  let valid = true;
  const pieces: string[] = [];
  let allocated = 0;
  while (p < text.length && text[p] !== '"') {
    if (budget.step()) yield;
    if (text.charCodeAt(p) < 32) valid = false;
    if (text[p] !== "\\") {
      p++;
      continue;
    }
    const length = p - segment;
    if (capture) {
      budget.allocate(length + 2);
      allocated += length + 2;
      pieces.push(text.slice(segment, p));
    }
    const escape = jsonEscape(text, ++p);
    if (capture) pieces.push(escape.value);
    valid = valid && escape.valid;
    p += escape.width;
    segment = p;
  }
  const length = p - segment;
  if (capture) {
    budget.allocate(length + 1);
    allocated += length + 1;
    pieces.push(text.slice(segment, p));
  }
  const value = pieces.join("");
  budget.release(allocated);
  return { start: start + 1, end: p, value, closed: p < text.length, valid };
}

function* rawSpans(
  text: string,
  token: JsonString,
  spans: CredentialSpan[],
  budget: CredentialScanBudget
): Generator<void, void, void> {
  let decoded = 0;
  let raw = token.start;
  for (const span of spans) {
    const start = span.start;
    const end = span.end;
    while (decoded < end) {
      if (decoded === start) span.start = raw;
      raw += encodedUnitWidth(text, raw);
      decoded++;
      if (budget.step()) yield;
    }
    span.end = raw;
  }
}

function encodedUnitWidth(text: string, offset: number): number {
  if (text[offset] !== "\\") return 1;
  return text[offset + 1] === "u" ? 6 : 2;
}

type JsonFrame = {
  kind: "object" | "array";
  state: "key" | "colon" | "value" | "comma";
  key: string;
  /** The key this frame was opened under; `key` moves on as the frame is walked. */
  openKey: string;
  opaque: boolean;
  mayEnd: boolean;
  objectType: boolean;
  /** Set when a declaration child (`properties`, `$defs`, `definitions`) was opened here. */
  declarationChild: boolean;
  /** Child containers that closed under this one, with the edits they own. */
  childSpans: Array<{ key: string; start: number; end: number; object: boolean }>;
  editsStart: number;
  mediaType: { value: string };
  mediaRegion: JsonMediaRegion | null;
};

type JsonMediaRegion = {
  start: number;
  end: number;
  key: string;
  owner: { value: string };
  child: { value: string } | null;
};

type NumberState =
  | "start"
  | "sign"
  | "zero"
  | "integer"
  | "point"
  | "fraction"
  | "exponent"
  | "exponentSign"
  | "exponentDigits";
type NumberCursor = { state: NumberState; valid: boolean };
const NUMBER_END_STATES = new Set<NumberState>(["zero", "integer", "fraction", "exponentDigits"]);
const JSON_LITERALS: Readonly<Record<string, string>> = { t: "true", f: "false", n: "null" };

function numberStart(cursor: NumberCursor, c: string, digit: boolean): void {
  if (cursor.state === "start" && c === "-") {
    cursor.state = "sign";
    return;
  }
  if (!digit) cursor.valid = false;
  cursor.state = c === "0" ? "zero" : "integer";
}

function numberInteger(cursor: NumberCursor, c: string, digit: boolean): void {
  if (c === ".") cursor.state = "point";
  else if (c === "e" || c === "E") cursor.state = "exponent";
  else if (cursor.state === "zero" || !digit) cursor.valid = false;
}

function numberFraction(cursor: NumberCursor, c: string, digit: boolean): void {
  if (c === "e" || c === "E") cursor.state = "exponent";
  else if (!digit) cursor.valid = false;
}

function numberExponent(cursor: NumberCursor, c: string, digit: boolean): void {
  if (c === "+" || c === "-") cursor.state = "exponentSign";
  else {
    if (!digit) cursor.valid = false;
    cursor.state = "exponentDigits";
  }
}

function advanceNumber(cursor: NumberCursor, c: string): void {
  const digit = c >= "0" && c <= "9";
  switch (cursor.state) {
    case "start":
    case "sign":
      numberStart(cursor, c, digit);
      break;
    case "zero":
    case "integer":
      numberInteger(cursor, c, digit);
      break;
    case "point":
      if (!digit) cursor.valid = false;
      cursor.state = "fraction";
      break;
    case "fraction":
      numberFraction(cursor, c, digit);
      break;
    case "exponent":
      numberExponent(cursor, c, digit);
      break;
    case "exponentSign":
    case "exponentDigits":
      if (!digit) cursor.valid = false;
      cursor.state = "exponentDigits";
      break;
  }
}

function* jsonPrimitive(
  text: string,
  start: number,
  budget: CredentialScanBudget
): Generator<void, { end: number; valid: boolean }, void> {
  const literal = JSON_LITERALS[text[start]];
  const cursor: NumberCursor = { state: "start", valid: true };
  let p = start;
  for (; p < text.length && !/[\s,\]}]/.test(text[p]); p++) {
    if (budget.step()) yield;
    const c = text[p];
    if (literal) {
      if (c !== literal[p - start]) cursor.valid = false;
    } else advanceNumber(cursor, c);
  }
  return {
    end: p,
    valid:
      cursor.valid &&
      (literal ? p - start === literal.length : NUMBER_END_STATES.has(cursor.state)),
  };
}

type JsonCursor = {
  p: number;
  frames: JsonFrame[];
  edits: CredentialSpan[];
  malformed: boolean;
  rootEnded: boolean;
  discoverMedia: boolean;
  media: JsonMediaRegion[];
  metadataSlots: number;
  mediaIndex: number;
};

function jsonFrameOpaque(frame: JsonFrame | undefined): boolean {
  if (!frame) return false;
  return frame.opaque || OPAQUE_KEYS.has(frame.key);
}

function openJsonFrame(
  c: string,
  cursor: JsonCursor,
  budget: CredentialScanBudget,
  region: JsonMediaRegion | null
): void {
  const frame = cursor.frames.at(-1);
  if (frame && frame.state !== "value") cursor.malformed = true;
  if (cursor.discoverMedia && (!frame || frame.kind === "array")) budget.slot();
  if (frame) {
    if (SCHEMA_CHILD_KEYS.has(frame.key)) frame.declarationChild = true;
    frame.state = "comma";
    frame.mayEnd = true;
  }
  budget.allocate(12);
  const mediaType = { value: "" };
  if (cursor.discoverMedia) {
    budget.allocate(1);
    cursor.metadataSlots++;
  }
  if (region) region.child = mediaType;
  cursor.frames.push({
    kind: c === "{" ? "object" : "array",
    state: c === "{" ? "key" : "value",
    key: "",
    openKey: frame?.key ?? "",
    opaque: jsonFrameOpaque(frame),
    mayEnd: true,
    objectType: false,
    declarationChild: false,
    childSpans: [],
    editsStart: cursor.edits.length,
    mediaType,
    mediaRegion: region,
  });
}

function* declarationRanges(
  frame: JsonFrame,
  budget: CredentialScanBudget
): Generator<void, Array<[number, number]>, void> {
  const ranges: Array<[number, number]> = [];
  for (const span of frame.childSpans) {
    if (span.object && SCHEMA_CHILD_KEYS.has(span.key) && span.end > span.start) {
      ranges.push([span.start - frame.editsStart, span.end - frame.editsStart]);
    }
    if (budget.step()) yield;
  }
  return ranges.sort((left, right) => left[0] - right[0]);
}

/**
 * Drop the generic whole-value masks a declaration must not receive — its labels, defaults and enum
 * values stay as written. An edit a signature recognised is kept: a key pasted into a declaration
 * position is still a key.
 */
function* dropDeclarationMasks(
  cursor: JsonCursor,
  frame: JsonFrame,
  budget: CredentialScanBudget
): Generator<void, void, void> {
  const ranges = yield* declarationRanges(frame, budget);
  let next = 0;
  let write = frame.editsStart;
  for (let read = frame.editsStart; read < cursor.edits.length; read++) {
    const index = read - frame.editsStart;
    while (next < ranges.length && index >= ranges[next][1]) next += 1;
    const declared = next < ranges.length && index >= ranges[next][0];
    const edit = cursor.edits[read];
    // Only the mask a key name forced is dropped; see `CredentialSpan.field` for what clears it.
    if (!declared || edit.field !== true) cursor.edits[write++] = edit;
    if (budget.step()) yield;
  }
  budget.release((cursor.edits.length - write) * 5);
  cursor.edits.length = write;
}

function* closeJsonFrame(
  c: string,
  cursor: JsonCursor,
  budget: CredentialScanBudget
): Generator<void, void, void> {
  const frame = cursor.frames.at(-1);
  if (!frame || (c === "}" ? frame.kind !== "object" : frame.kind !== "array")) {
    cursor.malformed = true;
    return;
  }
  if (!frame.mayEnd) cursor.malformed = true;
  // A schema declaration keeps its labels; the mask a credential name would force inside it does
  // not apply. Dropping every edit here also dropped a credential field sitting beside
  // `properties`, and dropping the whole span also dropped a key a signature had recognised.
  if (frame.objectType && frame.declarationChild) {
    yield* dropDeclarationMasks(cursor, frame, budget);
  }
  if (frame.mediaRegion) frame.mediaRegion.end = cursor.p + 1;
  cursor.frames.pop();
  const parent = cursor.frames.at(-1);
  if (parent)
    parent.childSpans.push({
      key: frame.openKey,
      start: frame.editsStart,
      end: cursor.edits.length,
      object: frame.kind === "object",
    });
  budget.release(12);
  if (!cursor.frames.length) cursor.rootEnded = true;
}

function jsonSeparator(c: string, cursor: JsonCursor): void {
  const frame = cursor.frames.at(-1);
  if (c === ":") {
    if (!frame || frame.state !== "colon") cursor.malformed = true;
    if (frame) frame.state = "value";
    return;
  }
  if (!frame || frame.state !== "comma") cursor.malformed = true;
  if (frame) {
    frame.state = frame.kind === "object" ? "key" : "value";
    frame.mayEnd = false;
  }
}

function rememberJsonType(frame: JsonFrame, value: string): void {
  if (frame.key !== "type") return;
  frame.mediaType.value =
    MEDIA_TYPES.has(value) ||
    value === "document" ||
    value === "base64" ||
    value === "redacted_thinking"
      ? value
      : "";
  if (value === "object") frame.objectType = true;
}

/** The spans one string value carries, with the key deciding whether the whole value is masked. */
function* valueSpans(
  value: string,
  key: string,
  explicit: boolean,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[], void> {
  const start = explicit ? explicitMaskStart(key, value) : 0;
  return yield* findCredentialSpans(value, budget, explicit && start !== null, start ?? 0);
}

function* jsonStringValue(
  text: string,
  token: JsonString,
  frame: JsonFrame,
  cursor: JsonCursor,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  if (frame.state !== "value") return false;
  if (cursor.discoverMedia && frame.kind === "array") budget.slot();
  const skip = cursor.discoverMedia || frame.opaque || OPAQUE_KEYS.has(frame.key);
  const explicit = !skip && (yield* isCredentialField(frame.key, budget));
  const invalid = !token.closed || !token.valid;
  if (explicit && invalid) {
    // With a broken value there is no reliable closing delimiter.
    budget.allocate(5);
    cursor.edits.push({ start: token.start, end: text.length, type: "secret", kind: "explicit" });
  }
  if (invalid) return false;
  rememberJsonType(frame, token.value);
  const spans = skip ? [] : yield* valueSpans(token.value, frame.key, explicit, budget);
  yield* rawSpans(text, token, spans, budget);
  for (const span of spans) {
    cursor.edits.push(span);
    if (budget.step()) yield;
  }
  frame.state = "comma";
  frame.mayEnd = true;
  return true;
}

function* jsonStringToken(
  text: string,
  cursor: JsonCursor,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  const frame = cursor.frames.at(-1);
  if (!frame) return false;
  const capture = !cursor.discoverMedia || frame.state === "key" || frame.key === "type";
  const token = yield* jsonString(text, cursor.p, budget, capture);
  if (frame.state === "key") {
    if (cursor.discoverMedia) budget.slot();
    frame.key = token.value;
    frame.state = "colon";
    frame.mayEnd = false;
  } else if (!(yield* jsonStringValue(text, token, frame, cursor, budget))) return false;
  if (!token.closed || !token.valid) return false;
  cursor.p = token.end;
  return true;
}

function* jsonPrimitiveToken(
  text: string,
  cursor: JsonCursor,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  const frame = cursor.frames.at(-1);
  if (!frame || frame.state !== "value") return false;
  if (cursor.discoverMedia && frame.kind === "array") budget.slot();
  const primitive = yield* jsonPrimitive(text, cursor.p, budget);
  if (!primitive.valid) return false;
  cursor.p = primitive.end - 1;
  frame.state = "comma";
  frame.mayEnd = true;
  return true;
}

function* jsonToken(
  text: string,
  cursor: JsonCursor,
  budget: CredentialScanBudget,
  region: JsonMediaRegion | null
): Generator<void, boolean, void> {
  const c = text[cursor.p];
  const frame = cursor.frames.at(-1);
  if (frame?.state === "value" && frame.key === "type") frame.mediaType.value = "";
  switch (c) {
    case "{":
    case "[":
      openJsonFrame(c, cursor, budget, region);
      return true;
    case "}":
    case "]":
      yield* closeJsonFrame(c, cursor, budget);
      return true;
    case ":":
    case ",":
      jsonSeparator(c, cursor);
      return true;
    case '"':
      return yield* jsonStringToken(text, cursor, budget);
    default:
      return yield* jsonPrimitiveToken(text, cursor, budget);
  }
}

function beginJsonMedia(cursor: JsonCursor, budget: CredentialScanBudget): JsonMediaRegion | null {
  const frame = cursor.frames.at(-1);
  if (!cursor.discoverMedia || frame?.state !== "value" || !MEDIA_VALUE_KEYS.has(frame.key))
    return null;
  budget.allocate(6);
  cursor.metadataSlots += 6;
  const region = { start: cursor.p, end: 0, key: frame.key, owner: frame.mediaType, child: null };
  cursor.media.push(region);
  return region;
}

function* skipJsonMedia(
  cursor: JsonCursor,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  if (cursor.discoverMedia) return false;
  while (cursor.mediaIndex < cursor.media.length) {
    const region = cursor.media[cursor.mediaIndex];
    if (region.start > cursor.p) return false;
    cursor.mediaIndex++;
    if (budget.step()) yield;
    if (
      region.start !== cursor.p ||
      !opaqueMediaValue(region.owner.value, region.key, region.child?.value)
    )
      continue;
    const frame = cursor.frames.at(-1);
    if (!frame || frame.state !== "value") return false;
    frame.state = "comma";
    frame.mayEnd = true;
    cursor.p = region.end - 1;
    return true;
  }
  return false;
}

function* walkJsonTokens(
  text: string,
  p: number,
  budget: CredentialScanBudget,
  media: JsonMediaRegion[] | null
): Generator<void, JsonCursor, void> {
  const cursor: JsonCursor = {
    p,
    frames: [],
    edits: [],
    malformed: false,
    rootEnded: false,
    discoverMedia: media === null,
    media: media ?? [],
    metadataSlots: 0,
    mediaIndex: 0,
  };
  for (; cursor.p < text.length; cursor.p++) {
    if (budget.step()) yield;
    if (/\s/.test(text[cursor.p])) continue;
    if (yield* skipJsonMedia(cursor, budget)) continue;
    const region = beginJsonMedia(cursor, budget);
    if (cursor.rootEnded || !(yield* jsonToken(text, cursor, budget, region))) {
      cursor.malformed = true;
      break;
    }
    if (region && !region.child) region.end = cursor.p + 1;
  }
  return cursor;
}

function* jsonSpans(
  text: string,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[] | null, void> {
  let p = 0;
  while (p < text.length && /\s/.test(text[p])) {
    p++;
    if (budget.step()) yield;
  }
  if (text[p] !== "{" && text[p] !== "[") return null;
  // Discover type selectors before scanning values, independent of JSON key order.
  const discovery = yield* walkJsonTokens(text, p, budget, null);
  budget.release(discovery.frames.length * 12);
  const regions = !discovery.malformed && discovery.rootEnded ? discovery.media : [];
  const { frames, edits, malformed, rootEnded } = yield* walkJsonTokens(text, p, budget, regions);
  budget.release(discovery.metadataSlots + frames.length * 12);
  if (!malformed && rootEnded) return edits;
  if (!edits.length) return null;
  const textEdits = yield* findCredentialSpans(text, budget);
  const merged = yield* mergeSpans(edits, textEdits, budget);
  budget.release((edits.length + textEdits.length) * 5);
  return merged;
}

function* textualValue(
  text: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections,
  explicit: boolean,
  explicitStart = 0
): Generator<void, string, void> {
  if (explicit) return yield* protectText(text, budget, counts, true, explicitStart);
  const spans = yield* jsonSpans(text, budget);
  if (spans) return yield* applyDetectedSpans(text, spans, budget, counts);
  return yield* fencedText(text, budget, counts);
}

function* applyDetectedSpans(
  text: string,
  spans: CredentialSpan[],
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, string, void> {
  const result = yield* applyCredentialSpans(text, spans, budget);
  for (const span of spans) {
    counts.add(span.type);
    if (budget.step()) yield;
  }
  budget.release(spans.length * 5);
  return result;
}

type Fence = { character: string; width: number; json: boolean; bare: boolean };

function* fenceWhitespace(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, number, void> {
  while (start < end && /\s/.test(text[start])) {
    start++;
    if (budget.step()) yield;
  }
  return start;
}

function* fenceMarker(
  text: string,
  start: number,
  end: number,
  budget: CredentialScanBudget
): Generator<void, Fence | null, void> {
  start = yield* fenceWhitespace(text, start, end, budget);
  while (end > start && /\s/.test(text[end - 1])) {
    end--;
    if (budget.step()) yield;
  }
  const character = text[start];
  if (character !== "`" && character !== "~") return null;
  let p = start;
  while (p < end && text[p] === character) {
    p++;
    if (budget.step()) yield;
  }
  const width = p - start;
  if (width < 3) return null;
  p = yield* fenceWhitespace(text, p, end, budget);
  const bare = p === end;
  const json = end - p === 4 && text.slice(p, end).toLowerCase() === "json";
  return { character, width, json, bare };
}

function closesFence(opening: Fence | null, marker: Fence | null): opening is Fence {
  return (
    opening !== null &&
    marker?.bare === true &&
    marker.character === opening.character &&
    marker.width >= opening.width
  );
}

function* fencedJson(
  text: string,
  opening: Fence,
  budget: CredentialScanBudget
): Generator<void, CredentialSpan[] | null, void> {
  if (!opening.json && !opening.bare) return null;
  return yield* jsonSpans(text, budget);
}

function* fencedText(
  text: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, string, void> {
  let lineStart = 0;
  let fenceStart = -1;
  let opening: Fence | null = null;
  let cursor = 0;
  const pieces: string[] = [];
  for (let p = 0; p <= text.length; p++) {
    if (budget.step()) yield;
    if (p !== text.length && text[p] !== "\n") continue;
    const marker = yield* fenceMarker(text, lineStart, p, budget);
    if (!opening && marker !== null) {
      opening = marker;
      fenceStart = p + 1;
    } else if (closesFence(opening, marker)) {
      const content = text.slice(fenceStart, lineStart);
      const fields = yield* fencedJson(content, opening, budget);
      if (fields) {
        pieces.push(yield* protectText(text.slice(cursor, fenceStart), budget, counts));
        pieces.push(yield* applyDetectedSpans(content, fields, budget, counts));
        cursor = lineStart;
      }
      fenceStart = -1;
      opening = null;
    }
    lineStart = p + 1;
  }
  if (!cursor) return yield* protectText(text, budget, counts);
  pieces.push(yield* protectText(text.slice(cursor), budget, counts));
  return pieces.join("");
}

type Mode = "request" | "response" | "message" | "content" | "call" | "function" | "data" | "skip";
const OPAQUE_KEYS = new Set([
  "signature",
  "thoughtSignature",
  "thought_signature",
  "encrypted_content",
  "reasoning_encrypted_content",
  "encrypted_index",
  "image_url",
  "input_audio",
  "inlineData",
  "inline_data",
  "fileData",
  "file_data",
]);
const REQUEST_KEYS = new Set([
  "messages",
  "input",
  "instructions",
  "system",
  "prompt",
  "contents",
  "systemInstruction",
]);
const RESPONSE_KEYS = new Set([
  "choices",
  "output",
  "content",
  "delta",
  "candidates",
  "message",
  "text",
  "error",
  "last_error",
]);
const DATA_KEYS = new Set(["arguments", "args", "input", "output", "result", "response"]);
const CONTENT_KEYS = new Set([
  "content",
  "parts",
  "text",
  "input_text",
  "output_text",
  "thinking",
  "reasoning_content",
]);
const MEDIA_TYPES = new Set([
  "image",
  "image_url",
  "input_image",
  "input_audio",
  "audio",
  "video",
  "input_video",
  "file",
  "input_file",
]);

const MEDIA_VALUE_KEYS = new Set(["source", "data", "url", "file_id", "file_data"]);

function opaqueMediaValue(type: unknown, key: string, sourceType?: unknown): boolean {
  if (type === "redacted_thinking") return key === "data";
  return (
    MEDIA_VALUE_KEYS.has(key) &&
    ((typeof type === "string" && MEDIA_TYPES.has(type)) ||
      (type === "document" && key === "source" && sourceType === "base64"))
  );
}

function childMode(mode: Mode, key: string, parent: object): Mode {
  if (OPAQUE_KEYS.has(key)) return "skip";
  if (Array.isArray(parent)) return mode;
  if (opaqueMediaField(key, parent)) return "skip";
  if (mode === "request") {
    if (key === "request") return "request";
    return REQUEST_KEYS.has(key) ? "message" : "skip";
  }
  if (mode === "response") {
    if (key === "response") return "response";
    return RESPONSE_KEYS.has(key) ? "message" : "skip";
  }
  if (mode === "data") return "data";
  return contentChildMode(mode, key);
}

function opaqueMediaField(key: string, parent: object): boolean {
  const type = Object.getOwnPropertyDescriptor(parent, "type")?.value;
  if (opaqueMediaValue(type, key)) return true;
  if (type !== "document" || key !== "source") return false;
  const source: unknown = Object.getOwnPropertyDescriptor(parent, key)?.value;
  if (source === null || typeof source !== "object") return false;
  if (types.isProxy(source)) throw new CredentialProtectionFailure();
  return opaqueMediaValue(type, key, Object.getOwnPropertyDescriptor(source, "type")?.value);
}

function contentChildMode(mode: Mode, key: string): Mode {
  if (
    key === "tool_calls" ||
    key === "function_call" ||
    key === "functionCall" ||
    key === "functionResponse"
  )
    return "call";
  if (key === "function") return "function";
  if (DATA_KEYS.has(key)) return "data";
  if (CONTENT_KEYS.has(key)) return "content";
  if (key === "message" || key === "delta" || key === "choices" || key === "candidates")
    return "message";
  if (
    mode === "content" &&
    !["role", "id", "name", "type", "tool_call_id", "call_id", "metadata", "status"].includes(key)
  )
    return "data";
  return "skip";
}

/** A declaration is an object-typed container holding at least one declaration child. */
function schemaObject(value: object): boolean {
  if (Object.getOwnPropertyDescriptor(value, "type")?.value !== "object") return false;
  for (const key of SCHEMA_CHILD_KEYS) {
    const child: unknown = Object.getOwnPropertyDescriptor(value, key)?.value;
    // An array that happens to be named `properties` holds data, not declarations.
    if (typeof child === "object" && child !== null && !Array.isArray(child)) return true;
  }
  return false;
}

type DataObject = object;
type Frame = {
  mode: Mode;
  /** True when this object holds declaration children, so its own shape is a schema. */
  declares: boolean;
  /** True when this object lives inside a declaration subtree. */
  exempt: boolean;
  source: DataObject;
  keys: Generator<string, void, void>;
  copy: DataObject | null;
  key: string | null;
};

function* ownKeys(value: object): Generator<string, void, void> {
  for (const key in value) if (Object.hasOwn(value, key)) yield key;
}

function dataProperty(value: object, key: string): unknown {
  const descriptor = Object.getOwnPropertyDescriptor(value, key);
  if (!descriptor || !Object.hasOwn(descriptor, "value")) throw new CredentialProtectionFailure();
  return descriptor.value;
}

function put(target: object, key: string, value: unknown): void {
  Object.defineProperty(target, key, {
    value,
    enumerable: true,
    writable: true,
    configurable: true,
  });
}

function* store(
  frame: Frame,
  value: unknown,
  budget: CredentialScanBudget
): Generator<void, void, void> {
  const key = frame.key;
  if (key === null) throw new CredentialProtectionFailure();
  if (!Object.is(value, dataProperty(frame.source, key)) && !frame.copy) {
    const created: object = Array.isArray(frame.source)
      ? new Array(frame.source.length)
      : Object.create(Object.getPrototypeOf(frame.source));
    frame.copy = created;
    for (const previous of ownKeys(frame.source)) {
      if (previous === key) break;
      put(created, previous, dataProperty(frame.source, previous));
      if (budget.step(4)) yield;
    }
  }
  const copy = frame.copy;
  if (copy) put(copy, key, value);
}

type Visit = { kind: "leaf"; value: unknown } | { kind: "branch"; frame: Frame };

function* enterValue(
  value: unknown,
  mode: Mode,
  explicit: boolean,
  explicitStart: number,
  declaration: boolean,
  ancestors: WeakSet<object>,
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, Visit, void> {
  if (mode === "skip") return { kind: "leaf", value };
  if (typeof value === "string") {
    budget.text(value.length);
    const next = yield* textualValue(value, budget, counts, explicit, explicitStart);
    return { kind: "leaf", value: next };
  }
  if (value === null || typeof value !== "object") return { kind: "leaf", value };
  if (types.isProxy(value) || ancestors.has(value)) throw new CredentialProtectionFailure();
  const prototype = Object.getPrototypeOf(value);
  if (!(Array.isArray(value) || prototype === null || prototype === Object.prototype))
    return { kind: "leaf", value };
  ancestors.add(value);
  budget.slot();
  budget.allocate(8);
  return {
    kind: "branch",
    frame: {
      mode,
      source: value,
      keys: ownKeys(value),
      copy: null,
      key: null,
      declares: schemaObject(value),
      exempt: declaration,
    },
  };
}

function* nextChild(
  frame: Frame,
  key: string,
  budget: CredentialScanBudget
): Generator<
  void,
  { value: unknown; mode: Mode; explicit: boolean; explicitStart: number; declaration: boolean },
  void
> {
  frame.key = key;
  budget.text(key.length);
  const value = dataProperty(frame.source, key);
  // A declaration keeps its own shape: everything under it is walked, and no key there forces a
  // mask, so a credential is caught by its signature rather than by the name of the field it
  // happens to sit in.
  const declarationChild =
    frame.declares &&
    SCHEMA_CHILD_KEYS.has(key) &&
    !Array.isArray(value) &&
    value !== null &&
    typeof value === "object";
  const insideDeclaration = frame.exempt || declarationChild;
  const mode = insideDeclaration ? "data" : childMode(frame.mode, key, frame.source);
  const explicit =
    !insideDeclaration &&
    (mode === "data" || mode === "content") &&
    typeof value === "string" &&
    (yield* isCredentialField(key, budget));
  // An authorization value keeps its scheme word, and a plain word is not rewritten at all.
  const start = explicit ? explicitMaskStart(key, String(value)) : 0;
  return {
    value,
    mode,
    explicit: explicit && start !== null,
    explicitStart: start ?? 0,
    declaration: insideDeclaration,
  };
}

type WalkCursor = {
  value: unknown;
  mode: Mode;
  explicit: boolean;
  explicitStart: number;
  declaration: boolean;
  entering: boolean;
  stack: Frame[];
  ancestors: WeakSet<object>;
};

function* enterCursor(
  cursor: WalkCursor,
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, boolean, void> {
  const visit = yield* enterValue(
    cursor.value,
    cursor.mode,
    cursor.explicit,
    cursor.explicitStart,
    cursor.declaration,
    cursor.ancestors,
    budget,
    counts
  );
  if (visit.kind === "branch") {
    cursor.stack.push(visit.frame);
    cursor.entering = false;
    return true;
  }
  cursor.value = visit.value;
  if (!cursor.stack.length) return false;
  yield* store(cursor.stack[cursor.stack.length - 1], cursor.value, budget);
  return true;
}

function* advanceCursor(
  cursor: WalkCursor,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  const frame = cursor.stack[cursor.stack.length - 1];
  const next = frame.keys.next();
  budget.slot();
  if (budget.step(4)) yield;
  if (next.done === true) {
    cursor.value = frame.copy ?? frame.source;
    cursor.ancestors.delete(frame.source);
    cursor.stack.pop();
    budget.release(8);
    if (!cursor.stack.length) return false;
    yield* store(cursor.stack[cursor.stack.length - 1], cursor.value, budget);
    cursor.entering = false;
  } else {
    const child = yield* nextChild(frame, next.value, budget);
    cursor.value = child.value;
    cursor.mode = child.mode;
    cursor.explicit = child.explicit;
    cursor.explicitStart = child.explicitStart;
    cursor.declaration = child.declaration;
    cursor.entering = true;
  }
  return true;
}

function* scan(
  value: unknown,
  options: CredentialScanOptions,
  budget: CredentialScanBudget
): Generator<void, CredentialScanResult, void> {
  const counts = new CredentialDetections();
  const cursor: WalkCursor = {
    value,
    mode:
      options.carrier === "request" || options.carrier === "response" ? options.carrier : "data",
    explicit: false,
    explicitStart: 0,
    declaration: false,
    entering: true,
    stack: [],
    ancestors: new WeakSet<object>(),
  };
  while (true) {
    if (cursor.entering && !(yield* enterCursor(cursor, budget, counts))) break;
    if (!(yield* advanceCursor(cursor, budget))) break;
  }
  budget.checkTime();
  return {
    value: cursor.value,
    modified: !Object.is(cursor.value, value),
    detections: counts.entries(),
    countsSaturated: counts.saturated,
  };
}

export function protectCredentialContent(
  value: unknown,
  options: CredentialScanOptions
): Promise<CredentialScanResult> {
  const budget = new CredentialScanBudget();
  return scheduleCredentialScan(scan(value, options, budget), options.signal, budget);
}
