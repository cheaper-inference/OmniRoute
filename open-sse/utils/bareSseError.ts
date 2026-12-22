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
 * a synthetic `finish_reason: "stop"`, and combo fallback never ran. The passthrough path
 * buffers non-`data:` lines in its event-prefix buffer, so both the live loop and the
 * flush/tail buffer feed them here.
 *
 * Detection is deliberately narrow: only a complete JSON value for an `"error"` key that
 * carries an error field (or a non-empty message string) is a failure. SSE framing lines
 * (`event:`, `id:`, `retry:`, `:` comments) and blank lines reset the group, and anything
 * else keeps its existing passthrough behavior.
 *
 * A group that grows past the line/size bound below is dropped without detection: a bare
 * error object is small, so an oversized group is not one, and the miss is documented here
 * rather than discovered later. The raw group is not pushed into the provider payload
 * collector: the failure snapshot keeps the events that preceded it, and the projected
 * failure already carries the sanitized error body.
 */

import {
  projectStreamFailureEvent,
  type ProjectedStreamFailureEvent,
} from "./streamErrorFormat.ts";

type JsonRecord = Record<string, unknown>;

/** A group of bare lines longer than this is not an upstream error object. */
const MAX_BARE_ERROR_LINES = 64;
const MAX_BARE_ERROR_CHARS = 16 * 1024;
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
};

export function createBareSseErrorBuffer(): BareSseErrorBuffer {
  let lines: string[] = [];
  let chars = 0;
  let hasErrorKey = false;
  const reset = () => {
    lines = [];
    chars = 0;
    hasErrorKey = false;
  };
  return {
    push(trimmed) {
      // A `data:` field, a blank line or another SSE field ends the bare-line group.
      if (!trimmed || trimmed.startsWith("data:") || SSE_CONTROL_LINE_RE.test(trimmed)) {
        reset();
        return null;
      }
      lines.push(trimmed);
      chars += trimmed.length;
      if (trimmed.includes(ERROR_KEY)) hasErrorKey = true;
      if (lines.length > MAX_BARE_ERROR_LINES || chars > MAX_BARE_ERROR_CHARS) {
        reset();
        return null;
      }
      // Only a group that carries an `"error"` key can be an upstream failure: skip the
      // join + JSON scan for every other bare line group.
      if (!hasErrorKey) return null;
      const errorValue = readBareErrorValue(lines);
      if (errorValue === null) return null;
      reset();
      return projectBareStreamFailure(errorValue);
    },
  };
}

/** The `"error"` value the buffered lines carry, once its JSON is complete. */
function readBareErrorValue(lines: readonly string[]): JsonRecord | string | null {
  const text = lines.join("\n");
  if (!text.includes(ERROR_KEY)) return null;
  let searchFrom = 0;
  for (;;) {
    const keyIndex = text.indexOf(ERROR_KEY, searchFrom);
    if (keyIndex < 0) return null;
    searchFrom = keyIndex + ERROR_KEY.length;
    const valueText = readJsonValueText(text, searchFrom);
    if (valueText === null) continue;
    let value: unknown;
    try {
      value = JSON.parse(valueText);
    } catch {
      continue;
    }
    if (isUpstreamErrorValue(value)) return value as JsonRecord | string;
  }
}

/** The raw JSON text of the value following a `:` at `from`, or null while incomplete. */
function readJsonValueText(text: string, from: number): string | null {
  let index = skipWhitespace(text, from);
  if (text[index] !== ":") return null;
  index = skipWhitespace(text, index + 1);
  const first = text[index];
  if (first === "{" || first === "[") {
    const end = findJsonValueEnd(text, index);
    return end < 0 ? null : text.slice(index, end + 1);
  }
  if (first === '"') {
    const end = findJsonStringEnd(text, index);
    return end < 0 ? null : text.slice(index, end + 1);
  }
  return null;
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
 * (`{"code": 503, "status": "UNAVAILABLE"}`); promote it to `status_code` so the
 * failure keeps the upstream status (and its resilience scope) instead of a generic
 * 502 — the same mapping the Gemini translator applies (#4177).
 */
function withPromotedStatus(errorValue: JsonRecord | string): JsonRecord | string {
  if (typeof errorValue === "string") return errorValue;
  const numericCode = errorValue.code;
  if (
    typeof numericCode === "number" &&
    Number.isInteger(numericCode) &&
    numericCode >= 400 &&
    numericCode <= 599 &&
    errorValue.status_code == null
  ) {
    return { ...errorValue, status_code: numericCode };
  }
  return errorValue;
}

function projectBareStreamFailure(
  errorValue: JsonRecord | string
): ProjectedStreamFailureEvent | null {
  return projectStreamFailureEvent({ error: withPromotedStatus(errorValue) });
}
