/**
 * Serialized JSON length without materializing the JSON (#7847).
 *
 * Several hot-path call sites only need `JSON.stringify(body).length` — a readiness-timeout
 * threshold, a payload-size metric, a token estimate. On a 3.05 MiB agent request each of those
 * allocates a full 3 MiB string that is read once for its length and thrown away, and #7847
 * reports that class of transient allocation driving V8/cgroup OOM under concurrent long-context
 * traffic.
 *
 * `jsonLength()` walks the value and counts instead. Same O(n) scan, no allocation.
 *
 * It is EXACT, not an approximation: every consumer feeds a threshold, and an approximation
 * would silently shift routing and timeout decisions. `tests/unit/json-size-exactness.test.ts`
 * property-tests `jsonLength(x) === JSON.stringify(x).length` over generated structures.
 *
 * Anything outside the plain-JSON subset (Date, toJSON, class instances, Map, ...) falls back to
 * `JSON.stringify` for THAT SUBTREE only, so an exotic leaf never forces the multi-megabyte
 * message history back onto the allocating path.
 */

const DATA_IMAGE_PREFIX = "data:image/";
const BASE64_MARKER = ";base64,";

function matchesAsciiIgnoreCase(str: string, offset: number, lowerLiteral: string): boolean {
  const litLen = lowerLiteral.length;
  if (offset + litLen > str.length) return false;
  for (let k = 0; k < litLen; k++) {
    let code = str.charCodeAt(offset + k);
    if (code >= 0x41 && code <= 0x5a) code += 0x20;
    if (code !== lowerLiteral.charCodeAt(k)) return false;
  }
  return true;
}

function isMimeSubtypeChar(code: number): boolean {
  return (
    (code >= 0x61 && code <= 0x7a) || // a-z
    (code >= 0x41 && code <= 0x5a) || // A-Z
    (code >= 0x30 && code <= 0x39) || // 0-9
    code === 0x2e || // .
    code === 0x2b || // +
    code === 0x2d // -
  );
}

function isBase64DataChar(code: number): boolean {
  return (
    (code >= 0x41 && code <= 0x5a) || // A-Z
    (code >= 0x61 && code <= 0x7a) || // a-z
    (code >= 0x30 && code <= 0x39) || // 0-9
    code === 0x2b || // +
    code === 0x2f || // /
    code === 0x3d // =
  );
}

/**
 * Strip `data:image/[a-z0-9.+-]+;base64,[A-Za-z0-9+/=]+` sequences in strict O(n) time
 * without executing a full-payload RegExp (#21015). Returns `value` unchanged (zero
 * allocation) when no matching data URI is present.
 */
/**
 * Scans a `data:image/<subtype>;base64,<data>` URI that starts at `start` (where the
 * `data:image/` prefix already matched). Returns `matched: true` with the index after the
 * base64 data, or `matched: false` with the next index where a new `data:` could start.
 */
function scanBase64ImageDataUri(value: string, start: number): { matched: boolean; next: number } {
  const len = value.length;
  const subtypeStart = start + DATA_IMAGE_PREFIX.length;
  let j = subtypeStart;
  while (j < len && isMimeSubtypeChar(value.charCodeAt(j))) j++;
  if (j === subtypeStart || !matchesAsciiIgnoreCase(value, j, BASE64_MARKER)) {
    // No `:` exists inside `image/<subtype>`, so no new `data:` can start before j - 4.
    return { matched: false, next: Math.max(start + 1, j - 4) };
  }
  const dataStart = j + BASE64_MARKER.length;
  let end = dataStart;
  while (end < len && isBase64DataChar(value.charCodeAt(end))) end++;
  if (end > dataStart) return { matched: true, next: end };
  // No `:` exists inside `image/<subtype>;base64,`, so no new `data:` can start before j + 4.
  return { matched: false, next: Math.max(start + 1, j + 4) };
}

function stripBase64ImageDataUris(value: string): string {
  const len = value.length;
  if (len < DATA_IMAGE_PREFIX.length + 1 + BASE64_MARKER.length + 1) return value;

  let parts: string[] | null = null;
  let copyStart = 0;
  let i = 0;

  while (i < len) {
    const c = value.charCodeAt(i);
    if ((c !== 0x64 && c !== 0x44) || !matchesAsciiIgnoreCase(value, i, DATA_IMAGE_PREFIX)) {
      i++;
      continue;
    }
    const scan = scanBase64ImageDataUri(value, i);
    if (scan.matched) {
      if (!parts) parts = [];
      if (i > copyStart) parts.push(value.slice(copyStart, i));
      copyStart = scan.next;
    }
    i = scan.next;
  }

  if (!parts) return value;
  if (copyStart < len) parts.push(value.slice(copyStart));
  return parts.join("");
}

function startsSurrogatePair(value: string, index: number, code: number): boolean {
  if (code < 0xd800 || code > 0xdbff) return false;
  const next = value.charCodeAt(index + 1);
  return next >= 0xdc00 && next <= 0xdfff;
}

/** Length of a JSON-encoded string, including the surrounding quotes. */
export function encodedStringLength(value: string, stripBase64 = false): number {
  const target = stripBase64 ? stripBase64ImageDataUris(value) : value;
  let len = 2; // the quotes
  for (let i = 0; i < target.length; i++) {
    const code = target.charCodeAt(i);
    if (code === 0x22 || code === 0x5c) {
      len += 2; // \" and \\
    } else if (code === 0x08 || code === 0x09 || code === 0x0a || code === 0x0c || code === 0x0d) {
      len += 2; // \b \t \n \f \r
    } else if (code < 0x20) {
      len += 6; // \u00XX
    } else if (code >= 0xd800 && code <= 0xdfff) {
      // Surrogates: a well-formed pair serializes as its two code units (2 chars); a LONE
      // surrogate is escaped as \uXXXX since ES2019 well-formed JSON.stringify.
      if (startsSurrogatePair(target, i, code)) {
        len += 2;
        i++; // consume the low surrogate
      } else {
        len += 6;
      }
    } else {
      len += 1;
    }
  }
  return len;
}

/** True for values JSON.stringify drops (object values) or renders as null (array items). */
function isOmitted(value: unknown): boolean {
  return value === undefined || typeof value === "function" || typeof value === "symbol";
}

function isPlainContainer(value: object): boolean {
  if (Array.isArray(value)) return true;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Exact `JSON.stringify(value).length`, computed without building the string.
 * Returns 0 for values JSON.stringify renders as `undefined` (functions, symbols, undefined),
 * matching the `try { JSON.stringify(x).length } catch { 0 }` shape of the call sites replaced.
 * Throws on circular structures and BigInt, exactly as JSON.stringify does.
 */
export function jsonLength(value: unknown): number {
  return lengthOf(value, new Set<object>(), false);
}

/**
 * Same as `jsonLength`, but strips `data:image/*;base64,...` data URIs from strings
 * before counting, matching `countTextTokens(JSON.stringify(body))` semantics for
 * token heuristics without materializing the multi-megabyte string (#7847).
 */
export function jsonLengthStrippingBase64DataUris(value: unknown): number {
  return lengthOf(value, new Set<object>(), true);
}

/**
 * Raw length of a string with `data:image/*;base64,...` data URIs removed. Unlike
 * `jsonLengthStrippingBase64DataUris`, this returns the plain code-unit count with NO
 * JSON-encoding overhead (no surrounding quotes/escaping). Use it where a threshold was
 * previously fed by `string.length` (e.g. thinking-budget complexity) but the value may
 * embed a base64 image.
 */
export function rawLengthStrippingBase64DataUris(value: string): number {
  return stripBase64ImageDataUris(value).length;
}

function arrayLength(value: unknown[], seen: Set<object>, stripBase64: boolean): number {
  let len = 2; // []
  for (let i = 0; i < value.length; i++) {
    if (i > 0) len += 1; // comma
    const item = value[i];
    // Omitted values render as null inside arrays rather than disappearing.
    len += isOmitted(item) ? 4 : lengthOf(item, seen, stripBase64);
  }
  return len;
}

function objectLength(value: object, seen: Set<object>, stripBase64: boolean): number {
  let len = 2; // {}
  let first = true;
  for (const key of Object.keys(value)) {
    const item = (value as Record<string, unknown>)[key];
    if (isOmitted(item)) continue; // the whole entry disappears
    if (!first) len += 1; // comma
    first = false;
    len += encodedStringLength(key, false) + 1 + lengthOf(item, seen, stripBase64); // "key":value
  }
  return len;
}

function serializedLength(value: object, stripBase64: boolean): number {
  const encoded = JSON.stringify(value);
  if (encoded === undefined) return 0;
  return stripBase64 ? stripBase64ImageDataUris(encoded).length : encoded.length;
}

function lengthOf(value: unknown, seen: Set<object>, stripBase64: boolean): number {
  if (value === null) return 4; // "null"
  const type = typeof value;

  if (type === "string") return encodedStringLength(value as string, stripBase64);
  if (type === "boolean") return value ? 4 : 5;
  if (type === "number") {
    // Non-finite numbers serialize as null.
    return Number.isFinite(value as number) ? String(value).length : 4;
  }
  if (type === "bigint") {
    // Match JSON.stringify, which throws rather than guessing an encoding.
    throw new TypeError("Do not know how to serialize a BigInt");
  }
  if (isOmitted(value)) return 0;
  if (type !== "object") return 0;

  const obj = value as object;

  // Delegate anything that is not a plain object/array — Date, class instances with toJSON,
  // Map, boxed primitives. Scoped to this subtree so the big arrays stay on the fast path.
  if (!isPlainContainer(obj) || typeof (obj as { toJSON?: unknown }).toJSON === "function") {
    return serializedLength(obj, stripBase64);
  }

  if (seen.has(obj)) {
    throw new TypeError("Converting circular structure to JSON");
  }
  seen.add(obj);
  try {
    return Array.isArray(obj)
      ? arrayLength(obj, seen, stripBase64)
      : objectLength(obj, seen, stripBase64);
  } finally {
    seen.delete(obj);
  }
}
