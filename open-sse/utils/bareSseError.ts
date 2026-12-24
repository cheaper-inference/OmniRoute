/**
 * Detection of upstream error JSON delivered on SSE lines **without** the `data:` prefix.
 *
 * Some OpenAI-compatible gateways answer HTTP 200, stream a valid SSE body, and then
 * inject an upstream failure as pretty-printed JSON lines that carry no `data:` field
 * (#23768):
 *
 *   data: {"choices":[{"delta":{"content":"partial"}}]}
 *
 *     "error": {
 *       "code": 503,
 *       "message": "This model is currently experiencing high demand...",
 *       "status": "UNAVAILABLE"
 *     }
 *
 *   data: [DONE]
 *
 * SSE clients ignore those lines (they are not a `data:` field), so before this guard the
 * stream reached the clean-finish path and the client received a truncated 200 reply with
 * a synthetic `finish_reason: "stop"`, and the failure was never recorded. The passthrough
 * path buffers non-`data:` lines in its event-prefix buffer, so both the live loop and the
 * flush/tail buffer feed them here.
 *
 * Detection is deliberately narrow: only a complete JSON value for an `"error"` key that
 * carries an error field (or a non-empty message string) is a failure. An open value stops
 * the scan until more lines close it; a closed value that is not itself an error is parsed
 * once, searched for a nested `"error"`, and its text span is skipped. The scan position
 * only moves forward, so one pushed line costs at most one pass over the group. SSE
 * framing lines (`event:`, `id:`, `retry:`, `:` comments) and blank lines reset the group,
 * except that a blank line is ignored while an `"error"` value is still open (a pretty
 * printer that separates fields with empty lines). Anything else keeps its existing
 * passthrough behavior.
 *
 * A group that grows past the line/size bound below is dropped without detection: a bare
 * error object is small, so an oversized group is not one, and the miss is documented here
 * rather than discovered later. The raw group is not pushed into the provider payload
 * collector: the failure snapshot keeps the events that preceded it, and the projected
 * failure already carries the sanitized error body.
 *
 * A returned failure is not final by itself: the caller decides when it is confirmed. The
 * stream ignores a failure when more answer content follows in a later frame or when the
 * group shares its frame with the final payload (a complete answer whose finish chunk the
 * normalizer emitted after the loose lines); otherwise it fails the stream at the end.
 * A projected 401/402/403 (`status`, `type: "authentication_error"`, `code:
 * "invalid_api_key"`, ...) is clamped to the generic failure status for the same reason the
 * numeric `code` is not promoted: the upstream already answered 200, so its key was accepted.
 */

import {
  projectStreamFailureEvent,
  type ProjectedStreamFailureEvent,
} from "./streamErrorFormat.ts";
import { stripAnsiCodes } from "./streamHelpers.ts";

type JsonRecord = Record<string, unknown>;

/** A group of bare lines longer than this is not an upstream error object. Large enough for
 * a Google quota error with several `violations` entries pretty-printed across lines. */
const MAX_BARE_ERROR_LINES = 256;
const MAX_BARE_ERROR_CHARS = 32 * 1024;
/** Node budget for the nested-`error` walk of a closed, non-error value. */
const MAX_NESTED_ERROR_NODES = 2000;
/** SSE protocol lines that are framing, never payload text. */
const SSE_CONTROL_LINE_RE = /^(?:event:|id:|retry:|:)/i;
const ERROR_KEY = '"error"';
/** Fields that make an `"error"` value a real upstream failure instead of an empty shell. */
const ERROR_FIELDS = [
  "message",
  "code",
  "status",
  "status_code",
  "type",
  "detail",
  "errors",
] as const;

export type BareSseErrorBuffer = {
  /**
   * Feed one SSE line, already trimmed by the caller (every passthrough path trims
   * before feeding, so the hot loop does not trim the same line twice). Returns the
   * upstream failure the current group of non-`data:` lines completes, or null while
   * the group is not (yet) an error object.
   */
  push: (trimmedLine: string) => ProjectedStreamFailureEvent | null;
  /** True while an `"error"` value is still open; a blank line does not end the group then. */
  isOpen: () => boolean;
};

type BareErrorScan = {
  /** Joined text of the current group of bare lines. */
  text: string;
  /** Next index in `text` to look for an `"error"` key; only moves forward. */
  pos: number;
  /** True while `pos` sits on an `"error"` key whose JSON value is still open. */
  open: boolean;
};

type JsonValueRead =
  { kind: "not-value" } | { kind: "incomplete" } | { kind: "value"; text: string; end: number };

export function createBareSseErrorBuffer(): BareSseErrorBuffer {
  const scan: BareErrorScan = { text: "", pos: 0, open: false };
  let chars = 0;
  let lineCount = 0;
  let hasErrorKey = false;
  const reset = () => {
    scan.text = "";
    scan.pos = 0;
    scan.open = false;
    chars = 0;
    lineCount = 0;
    hasErrorKey = false;
  };
  return {
    push(line) {
      // A `data:` line behind terminal codes is a field too, as in `parseSSELine` (#2273).
      const trimmed = line.startsWith("data:") ? line : stripAnsiCodes(line);
      // A blank line ends the bare-line group unless an `"error"` value is still open.
      if (!trimmed) {
        if (!scan.open) reset();
        return null;
      }
      // A `data:` field or another SSE field always ends the bare-line group.
      if (trimmed.startsWith("data:") || SSE_CONTROL_LINE_RE.test(trimmed)) {
        reset();
        return null;
      }
      scan.text = scan.text ? `${scan.text}\n${trimmed}` : trimmed;
      chars += trimmed.length;
      lineCount++;
      if (trimmed.includes(ERROR_KEY)) hasErrorKey = true;
      if (lineCount > MAX_BARE_ERROR_LINES || chars > MAX_BARE_ERROR_CHARS) {
        reset();
        return null;
      }
      // Only a group that carries an `"error"` key can be an upstream failure: skip the
      // scan for every other bare line group.
      if (!hasErrorKey) return null;
      const errorValue = findBareErrorValue(scan);
      if (errorValue === null) return null;
      reset();
      return projectBareStreamFailure(errorValue);
    },
    isOpen: () => scan.open,
  };
}

/** The `"error"` value the buffered group carries, once its JSON is complete. */
function findBareErrorValue(scan: BareErrorScan): JsonRecord | string | null {
  const text = scan.text;
  scan.open = false;
  while (scan.pos < text.length) {
    const keyIndex = text.indexOf(ERROR_KEY, scan.pos);
    if (keyIndex < 0) {
      scan.pos = text.length;
      return null;
    }
    const afterKey = keyIndex + ERROR_KEY.length;
    const value = readJsonValueText(text, afterKey);
    if (value.kind === "incomplete") {
      // Everything after this key may live inside the open value (a nested `"error"` key
      // included), so wait for more lines instead of scanning past it.
      scan.pos = keyIndex;
      scan.open = true;
      return null;
    }
    if (value.kind === "not-value") {
      // `"error"` used as a plain value (`"type":"error"`) or a non-object value (`null`).
      scan.pos = afterKey;
      continue;
    }
    scan.pos = value.end + 1;
    let parsed: unknown;
    try {
      parsed = JSON.parse(value.text);
    } catch {
      continue;
    }
    if (isUpstreamErrorValue(parsed)) return parsed as JsonRecord | string;
    // A wrapper object that is not an error itself may carry one deeper, e.g.
    // `{"response": {"error": {"code": 503, "message": "..."}}}`; the parsed walk sees it
    // without re-scanning the closed value as text.
    const nested = findNestedErrorValue(parsed);
    if (nested !== null) return nested;
  }
  return null;
}

/**
 * The JSON value after a `:` at `from`: a complete object/array/string value with its end
 * index, "incomplete" while the text ends inside the value, or "not-value" when what
 * follows the key is not a JSON object/array/string value.
 */
function readJsonValueText(text: string, from: number): JsonValueRead {
  let index = skipWhitespace(text, from);
  if (index >= text.length) return { kind: "incomplete" };
  if (text[index] !== ":") return { kind: "not-value" };
  index = skipWhitespace(text, index + 1);
  if (index >= text.length) return { kind: "incomplete" };
  const first = text[index];
  if (first === "{" || first === "[") {
    const end = findJsonValueEnd(text, index);
    return end < 0
      ? { kind: "incomplete" }
      : { kind: "value", text: text.slice(index, end + 1), end };
  }
  if (first === '"') {
    const end = findJsonStringEnd(text, index);
    if (end >= 0) return { kind: "value", text: text.slice(index, end + 1), end };
    // A JSON string never spans lines: a newline before the closing quote means this is
    // not a JSON string value, not an unfinished one.
    return text.indexOf("\n", index) < 0 ? { kind: "incomplete" } : { kind: "not-value" };
  }
  return { kind: "not-value" };
}

function skipWhitespace(text: string, from: number): number {
  let index = from;
  while (index < text.length) {
    const char = text[index];
    if (char !== " " && char !== "\n" && char !== "\r" && char !== "\t") break;
    index++;
  }
  return index;
}

/** Index of the bracket that closes the object/array opening at `start`, or -1. */
function findJsonValueEnd(text: string, start: number): number {
  const stack: string[] = [];
  let index = start;
  while (index < text.length) {
    const char = text[index];
    if (char === '"') {
      // Skip the whole string: brackets inside it are content, not structure.
      index = findJsonStringEnd(text, index);
      if (index < 0) return -1;
    } else if (char === "{" || char === "[") {
      stack.push(char);
    } else if (char === "}" || char === "]") {
      if (!closesBracket(stack.pop(), char)) return -1;
      if (stack.length === 0) return index;
    }
    index++;
  }
  return -1;
}

/** Whether `close` closes the bracket `open` (undefined = no bracket to close). */
function closesBracket(open: string | undefined, close: string): boolean {
  return open !== undefined && (close === "}") === (open === "{");
}

/** Index of the quote closing the JSON string opening at `start`, or -1 when unterminated. */
function findJsonStringEnd(text: string, start: number): number {
  for (let index = start + 1; index < text.length; index++) {
    const char = text[index];
    if (char === "\\") index++;
    else if (char === '"') return index;
    else if (char === "\n") return -1;
  }
  return -1;
}

/**
 * The first nested `"error"` value inside a parsed value that is not itself an error
 * (depth-first, node-bounded): e.g. `{"inner": {"error": {"code": 503, "message": "..."}}}`.
 */
function findNestedErrorValue(root: unknown): JsonRecord | string | null {
  const pending: unknown[] = [root];
  let budget = MAX_NESTED_ERROR_NODES;
  while (pending.length > 0 && budget-- > 0) {
    const record = pending.pop() as JsonRecord | null | undefined;
    if (!record || typeof record !== "object") continue;
    const direct = record.error;
    if (direct !== undefined && isUpstreamErrorValue(direct)) {
      return direct as JsonRecord | string;
    }
    pending.push(...nestedObjects(record));
  }
  return null;
}

/** The object-valued children of a parsed JSON value (array items or record fields). */
function nestedObjects(value: unknown): unknown[] {
  if (Array.isArray(value)) {
    return value.filter((item) => item && typeof item === "object");
  }
  return Object.values(value as JsonRecord).filter((child) => child && typeof child === "object");
}

function isUpstreamErrorValue(value: unknown): boolean {
  if (typeof value === "string") return value.trim().length > 0;
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const record = value as JsonRecord;
  // Any error field counts, even a lone `code` (e.g. `{"error":{"code":0}}`): this lane
  // only sees a value under an `"error"` key, so over-detection is safer than a silent
  // truncation, and the projection turns it into a sanitized generic failure.
  return ERROR_FIELDS.some((field) => {
    const fieldValue = record[field];
    return fieldValue !== undefined && fieldValue !== null && fieldValue !== "";
  });
}

/**
 * Google-style error objects carry the HTTP status in a numeric `code`
 * (`{"code": 503, "status": "UNAVAILABLE"}`); promote it to `status_code` when it names a
 * rate limit or a server failure so the projection keeps that status instead of falling
 * back to a generic 502. This is a narrowed form of the Gemini translator's mapping
 * (#4177), which promotes every numeric 400-599.
 *
 * Only 429 and 5xx are promoted. The upstream already answered 200 and sent content, so
 * the key was accepted: a 401/402/403 here describes the gateway's own upstream failure,
 * and promoting it would mark the working key unavailable (`expired`) on the next
 * credential check. Those codes take the generic status, as does the same JSON on a
 * `data:` line.
 */
function withPromotedStatus(errorValue: JsonRecord | string): JsonRecord | string {
  if (typeof errorValue === "string") return errorValue;
  const numericCode = errorValue.code;
  if (
    typeof numericCode === "number" &&
    Number.isInteger(numericCode) &&
    (numericCode === 429 || (numericCode >= 500 && numericCode <= 599)) &&
    errorValue.status_code == null
  ) {
    return { ...errorValue, status_code: numericCode };
  }
  return errorValue;
}

/** A mid-stream bare 401/402/403 describes the gateway's own upstream, not the accepted key. */
const CONNECTION_AUTH_STATUSES = new Set([401, 402, 403]);

function projectBareStreamFailure(
  errorValue: JsonRecord | string
): ProjectedStreamFailureEvent | null {
  const projected = projectStreamFailureEvent({ error: withPromotedStatus(errorValue) });
  if (!projected || !CONNECTION_AUTH_STATUSES.has(projected.internalFailure.status)) {
    return projected;
  }
  // `type: "authentication_error"`, `code: "invalid_api_key"` or an explicit `status: 401`
  // classify as 401/402/403 in the shared projection, which marks the working connection
  // `expired` on the next credential check. The upstream already answered 200 and sent
  // content, so fall back to the generic status with the same (sanitized) message.
  return projectStreamFailureEvent({
    error: {
      message: projected.internalFailure.message,
      code: "upstream_error",
      status_code: 502,
    },
  });
}
