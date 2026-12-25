import { types } from "node:util";

import {
  CredentialProtectionFailure,
  type CredentialScanOptions,
  type CredentialScanResult,
} from "./credentialProtectionTypes.ts";
import { CredentialScanBudget, scheduleCredentialScan } from "./credentialScanScheduler.ts";
import {
  CredentialDetections,
  isCredentialField,
  isOpaqueBlobAsync,
  protectText,
  findCredentialSpans,
  credentialSpansInDecodedEscapes,
  unionCredentialSpans,
  MAX_SPANS,
  applyCredentialSpans,
  type CredentialSpan,
} from "./credentialTextScanner.ts";

type JsonString = {
  start: number;
  end: number;
  value: string;
  closed: boolean;
  valid: boolean;
};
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
  // Flush small batches instead of retaining one SlicedString per escape for the whole string:
  // millions of live slices dominate the heap before the final join.
  let batch: string[] = [];
  let totalPieces = 0;
  let allocated = 0;
  const flushBatch = () => {
    if (batch.length) {
      pieces.push(batch.join(""));
      batch = [];
    }
  };
  while (p < text.length && text[p] !== '"') {
    if (budget.step()) yield;
    if (text.charCodeAt(p) < 32) valid = false;
    if (text[p] !== "\\") {
      p++;
      continue;
    }
    const length = p - segment;
    if (capture && length > 0) {
      budget.allocate(length + 2);
      allocated += length + 2;
      totalPieces += 2;
      batch.push(text.slice(segment, p));
    }
    const escape = jsonEscape(text, ++p);
    if (capture) {
      // Keep the fragment count bounded: an escape-dense string is rejected, not buffered.
      totalPieces += 1;
      if (totalPieces > MAX_STRING_PIECES) throw new CredentialProtectionFailure();
      batch.push(escape.value);
      if (batch.length >= 512) flushBatch();
    }
    valid = valid && escape.valid;
    p += escape.width;
    segment = p;
  }
  const length = p - segment;
  if (capture && length > 0) {
    budget.allocate(length + 1);
    allocated += length + 1;
    totalPieces += 1;
    batch.push(text.slice(segment, p));
  }
  flushBatch();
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
  parentKey: string | null;
  opaque: boolean;
  emitted: Set<string>;
  rewritten: Set<string>;
  mayEnd: boolean;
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
  if (cursor.frames.length >= MAX_CONTAINER_DEPTH) throw new CredentialProtectionFailure();
  const frame = cursor.frames.at(-1);
  if (frame && frame.state !== "value") cursor.malformed = true;
  if (cursor.discoverMedia && (!frame || frame.kind === "array")) budget.slot();
  if (frame) {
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
    parentKey: frame?.key ?? null,
    opaque: jsonFrameOpaque(frame),
    emitted: new Set<string>(),
    rewritten: new Set<string>(),
    mayEnd: true,
    mediaType,
    mediaRegion: region,
  });
}

function closeJsonFrame(c: string, cursor: JsonCursor, budget: CredentialScanBudget): void {
  const frame = cursor.frames.at(-1);
  if (!frame || (c === "}" ? frame.kind !== "object" : frame.kind !== "array")) {
    cursor.malformed = true;
    return;
  }
  if (!frame.mayEnd) cursor.malformed = true;
  if (frame.mediaRegion) frame.mediaRegion.end = cursor.p + 1;
  cursor.frames.pop();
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
    MEDIA_TYPES.has(value) || value === "document" || value === "base64" ? value : "";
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
  // A schema member named `secret` keeps its declared value out of the explicit-field rule, but
  // signature lanes still run: a credential pasted into any object of this shape is not exempt.
  const schemaSecret = frame.parentKey === "properties" && frame.key === "secret";
  const explicit = !skip && !schemaSecret && (yield* isCredentialField(frame.key, budget));
  const invalid = !token.closed || !token.valid;
  if (explicit && invalid) throw new CredentialProtectionFailure();
  if (invalid) return false;
  rememberJsonType(frame, token.value);
  const spans = skip
    ? []
    : yield* findCredentialSpans(
        token.value,
        budget,
        explicit,
        yield* isOpaqueBlobAsync(token.value, budget)
      );
  yield* rawSpans(text, token, spans, budget);
  for (const span of spans) {
    if (cursor.edits.length >= MAX_SPANS) throw new CredentialProtectionFailure();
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
    const keySpans =
      !cursor.discoverMedia && !frame.opaque && token.closed && token.valid
        ? yield* findCredentialSpans(token.value, budget)
        : [];
    const outputKey = keySpans.length
      ? yield* applyCredentialSpans(token.value, keySpans, budget)
      : token.value;
    // A rewritten name must not collide with an earlier member, and an ordinary duplicate key
    // must not overwrite a rewritten one: either way a record would be lost.
    if (keySpans.length) {
      if (frame.emitted.has(outputKey)) throw new CredentialProtectionFailure();
      frame.rewritten.add(outputKey);
    } else if (frame.rewritten.has(outputKey)) {
      throw new CredentialProtectionFailure();
    }
    frame.emitted.add(outputKey);
    if (keySpans.length) {
      // Map decoded offsets to raw bytes in place; the raw end already covers a whole escape.
      yield* rawSpans(text, token, keySpans, budget);
      for (const span of keySpans) {
        if (span.start < 0 || span.end <= span.start || span.end > text.length) {
          throw new CredentialProtectionFailure();
        }
        if (cursor.edits.length >= MAX_SPANS) throw new CredentialProtectionFailure();
        cursor.edits.push({
          start: span.start,
          end: span.end,
          type: span.type,
          kind: "signature",
        });
      }
    }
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
      closeJsonFrame(c, cursor, budget);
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
  const walked = yield* walkJsonTokens(text, p, budget, regions);
  const { frames, edits, malformed, rootEnded } = walked;
  budget.release(discovery.metadataSlots + frames.length * 12);
  // Content past a complete root value is still user text; do not treat the document as fully
  // parsed, or a credential pasted after valid JSON would skip every lane.
  const trailing = rootEnded && text.slice(walked.p).trim().length > 0;
  if (!malformed && rootEnded && !trailing) return edits;
  // A malformed or truncated document loses escape decoding, so the edit set, the plain text
  // lane and the decoded-escape lane all run; none may suppress the others. mergeSpans expects
  // ordered input, so union the spans directly instead.
  const plain = yield* findCredentialSpans(text, budget);
  const decoded = yield* credentialSpansInDecodedEscapes(text, budget);
  const union = unionCredentialSpans([...edits, ...plain, ...decoded]);
  budget.release(decoded.length * 5);
  return union.length ? union : null;
}

function* isAllImageValue(
  text: string,
  budget: CredentialScanBudget
): Generator<void, boolean, void> {
  const prefix = "data:image/";
  let start = 0;
  while (start < text.length && text.charCodeAt(start) <= 32) {
    start++;
    if ((start & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  if (!text.startsWith(prefix, start)) return false;
  const mimeStart = start + prefix.length;
  const marker = ";base64,";
  let cursor = mimeStart;
  while (cursor < text.length && text[cursor] !== ";") {
    const code = text.charCodeAt(cursor);
    const mime =
      (code >= 48 && code <= 57) ||
      (code >= 65 && code <= 90) ||
      (code >= 97 && code <= 122) ||
      code === 46 ||
      code === 43 ||
      code === 45;
    if (!mime) return false;
    cursor++;
    if ((cursor & 0x3fff) === 0 && budget.step(16384)) yield;
  }
  if (!text.startsWith(marker, cursor)) return false;
  cursor += marker.length;
  if (cursor >= text.length) return false;
  let sawPayload = false;
  for (; cursor < text.length; cursor++) {
    const code = text.charCodeAt(cursor);
    const payload =
      (code >= 48 && code <= 57) ||
      (code >= 65 && code <= 90) ||
      (code >= 97 && code <= 122) ||
      code === 43 ||
      code === 47 ||
      code === 61 ||
      code === 95 ||
      code === 45;
    if (payload) {
      sawPayload = true;
      if ((cursor & 0x3fff) === 0 && budget.step(16384)) yield;
      continue;
    }
    if (code > 32) return false;
    for (let rest = cursor; rest < text.length; rest++) {
      if (text.charCodeAt(rest) > 32) return false;
      if ((rest & 0x3fff) === 0 && budget.step(16384)) yield;
    }
    return sawPayload;
  }
  return sawPayload;
}

function* textualValue(
  text: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections,
  explicit: boolean
): Generator<void, string, void> {
  // A value that is entirely an inline image is transport data; there is nothing to scan.
  // An explicit credential field still wins: the helper contract redacts it completely.
  if (!explicit && (yield* isAllImageValue(text, budget))) return text;
  const opaque = yield* isOpaqueBlobAsync(text, budget);
  if (explicit) return yield* protectText(text, budget, counts, true, opaque);
  const spans = yield* jsonSpans(text, budget);
  if (spans) return yield* applyDetectedSpans(text, spans, budget, counts);
  return yield* fencedText(text, budget, counts, opaque);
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
  counts: CredentialDetections,
  opaque = false
): Generator<void, string, void> {
  // No fence marker can match without a backtick or tilde; skip the whole line walk.
  if (!text.includes("`") && !text.includes("~"))
    return yield* protectText(text, budget, counts, false, opaque);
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
        pieces.push(
          yield* protectText(text.slice(cursor, fenceStart), budget, counts, false, opaque)
        );
        pieces.push(yield* applyDetectedSpans(content, fields, budget, counts));
        cursor = lineStart;
      }
      fenceStart = -1;
      opening = null;
    }
    lineStart = p + 1;
  }
  if (!cursor) return yield* protectText(text, budget, counts, false, opaque);
  pieces.push(yield* protectText(text.slice(cursor), budget, counts, false, opaque));
  return pieces.join("");
}

// A single string with more escaped fragments than this is rejected rather than retained.
const MAX_STRING_PIECES = 1500000;

type Mode = "request" | "message" | "content" | "call" | "function" | "data" | "skip";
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
const CONTENT_KEYS = new Set(["content", "parts", "text", "input_text", "output_text", "thinking"]);
const STRUCTURAL_KEYS = new Set([...REQUEST_KEYS, ...RESPONSE_KEYS, ...DATA_KEYS, ...CONTENT_KEYS]);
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
  return (
    MEDIA_VALUE_KEYS.has(key) &&
    ((typeof type === "string" && MEDIA_TYPES.has(type)) ||
      (type === "document" && key === "source" && sourceType === "base64"))
  );
}

function childMode(mode: Mode, key: string, parent: object): Mode {
  if (mode === "skip" || OPAQUE_KEYS.has(key)) return "skip";
  if (Array.isArray(parent)) return mode;
  if (opaqueMediaField(key, parent)) return "skip";
  if (mode === "request") {
    if (key === "request") return "request";
    if (key === "metadata") return "data";
    return REQUEST_KEYS.has(key) ? "message" : "skip";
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
  if (STRUCTURAL_KEYS.has(key)) {
    if (DATA_KEYS.has(key)) return "data";
    if (CONTENT_KEYS.has(key)) return "content";
    if (key === "message" || key === "delta" || key === "choices" || key === "candidates")
      return "message";
  }
  if (
    mode === "content" &&
    !["role", "id", "name", "type", "tool_call_id", "call_id", "status"].includes(key)
  )
    return "data";
  return "skip";
}

type DataObject = object;
type Frame = {
  name: string;
  mode: Mode;
  source: DataObject;
  keys: Generator<string, void, void>;
  copy: DataObject | null;
  key: string | null;
  outputKey: string | null;
  seen: Set<string>;
  rewritten: Set<string>;
};

// A plain object wider than this is rejected rather than enumerated: key collection happens
// before the first yield, so an unbounded width would stall the shared scan pump.
const MAX_OBJECT_KEYS = 65536;
// Frames cost hundreds of bytes each and the depth shows up only as heap. A legal chat body is
// nowhere near this; a synthetic nest is rejected instead of exhausting the heap.
const MAX_CONTAINER_DEPTH = 4096;

function* ownKeys(value: object, budget: CredentialScanBudget): Generator<string, void, void> {
  if (Array.isArray(value)) {
    for (let index = 0; index < value.length; index++) {
      if (!Object.hasOwn(value, index)) continue;
      budget.step();
      yield String(index);
    }
    return;
  }
  const keys = Object.keys(value);
  if (keys.length > MAX_OBJECT_KEYS) throw new CredentialProtectionFailure();
  for (const key of keys) {
    budget.step();
    yield key;
  }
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
  const outputKey = frame.outputKey;
  if (outputKey === null) throw new CredentialProtectionFailure();
  if ((!Object.is(value, dataProperty(frame.source, key)) || outputKey !== key) && !frame.copy) {
    frame.copy = Array.isArray(frame.source)
      ? new Array(frame.source.length)
      : Object.create(Object.getPrototypeOf(frame.source));
    const copy = frame.copy;
    if (!copy) throw new CredentialProtectionFailure();
    for (const previous of ownKeys(frame.source, budget)) {
      if (previous === key) break;
      put(copy, previous, dataProperty(frame.source, previous));
      if (budget.step(4)) yield;
    }
  }
  if (frame.copy) put(frame.copy, outputKey, value);
}

type Visit = { kind: "leaf"; value: unknown } | { kind: "branch"; frame: Frame };

function* enterValue(
  value: unknown,
  mode: Mode,
  explicit: boolean,
  name: string,
  ancestors: WeakSet<object>,
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, Visit, void> {
  if (mode === "skip" && !explicit) return { kind: "leaf", value };
  if (typeof value === "string") {
    budget.text(value.length);
    const next = yield* textualValue(value, budget, counts, explicit);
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
      name,
      mode,
      source: value,
      keys: ownKeys(value, budget),
      copy: null,
      key: null,
      outputKey: null,
      seen: new Set<string>(),
      rewritten: new Set<string>(),
    },
  };
}

function* nextChild(
  frame: Frame,
  key: string,
  budget: CredentialScanBudget,
  counts: CredentialDetections
): Generator<void, { value: unknown; mode: Mode; explicit: boolean; key: string }, void> {
  frame.key = key;
  budget.text(key.length);
  const value = dataProperty(frame.source, key);
  const keySpans = yield* findCredentialSpans(key, budget);
  const outputKey = keySpans.length ? yield* applyCredentialSpans(key, keySpans, budget) : key;
  // Two distinct members must never collapse onto one output name: the later value would
  // silently replace the earlier record. Original object keys are unique, so only a rewrite
  // can collide - in either direction.
  if (keySpans.length) {
    if (frame.seen.has(outputKey)) throw new CredentialProtectionFailure();
    frame.rewritten.add(outputKey);
  } else if (frame.rewritten.has(outputKey)) {
    throw new CredentialProtectionFailure();
  }
  frame.seen.add(outputKey);
  frame.outputKey = outputKey;
  for (const span of keySpans) counts.add(span.type);
  const mode = childMode(frame.mode, key, frame.source);
  // The serialized path preserves a schema's `properties.secret` member value; the object
  // walker must read the same payload the same way.
  const schemaSecret = frame.name === "properties" && key === "secret";
  // A credential-named field is redacted wherever it appears; envelope modes only decide how
  // deeply a container is descended, not whether a scalar's key names it.
  const explicit =
    typeof value === "string" && !schemaSecret && (yield* isCredentialField(key, budget));
  return { value, mode, explicit, key };
}

type WalkCursor = {
  value: unknown;
  mode: Mode;
  explicit: boolean;
  name: string;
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
    cursor.name,
    cursor.ancestors,
    budget,
    counts
  );
  if (visit.kind === "branch") {
    cursor.stack.push(visit.frame);
    if (cursor.stack.length > MAX_CONTAINER_DEPTH) throw new CredentialProtectionFailure();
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
  budget: CredentialScanBudget,
  counts: CredentialDetections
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
    const child = yield* nextChild(frame, next.value, budget, counts);
    cursor.value = child.value;
    cursor.mode = child.mode;
    cursor.explicit = child.explicit;
    cursor.name = child.key;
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
    mode: options.carrier === "request" ? "request" : "data",
    explicit: false,
    name: "",
    entering: true,
    stack: [],
    ancestors: new WeakSet<object>(),
  };
  while (true) {
    if (cursor.entering && !(yield* enterCursor(cursor, budget, counts))) break;
    if (!(yield* advanceCursor(cursor, budget, counts))) break;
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
