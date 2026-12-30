import { stripObfuscationZeroWidth } from "../../utils/zeroWidth.ts";
import { findBalancedJsonEnd } from "./balancedJson.ts";

/** How far behind a `functions.*` / `multi_tool_use.*` marker its arguments may start. */
const NAMESPACED_JSON_WINDOW = 1200;
/** Longest header looked at on either side of a bare `to=<name>`. */
const BARE_HEADER_LIMIT = 200;

// The lookbehind keeps `auto=`, `goto=` and `redirect_to=` out. Group 1 is a tool namespace.
const RECIPIENT_MARKER =
  /(?<![\w.$-])to=(?:((?:functions|multi_tool_use)\.[A-Za-z0-9_.-]+)|[A-Za-z_][A-Za-z0-9_.-]*)/g;

// What may stand between the start of the line and a bare `to=<name>`, and between it and its JSON.
// The lookahead only spares a scan for the closing brace; isJson() decides.
const HEADER_BEFORE = /^(?:[ \t]|assistant|commentary|analysis|<\|[a-z_]{1,20}\|>){0,40}$/;
const HEADER_AFTER = /^(?:\s|commentary|analysis|code|json|<\|[a-z_]{1,20}\|>){0,40}(?=\{\s*["}])/;

function isJson(text: string): boolean {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
}

/** A half-open range of the text. */
type Range = { start: number; end: number };

/** The `{…}` that starts at `start`; `end` is -1 when it never closes. */
function argumentsAt(text: string, start: number): Range {
  const last = findBalancedJsonEnd(text, start);
  return { start, end: last < 0 ? -1 : last + 1 };
}

/** Arguments of a `functions.*` / `multi_tool_use.*` marker. Junk may stand before them. */
function findNamespacedArguments(text: string, marker: Range): Range | null {
  const window = text.slice(marker.end, marker.start + NAMESPACED_JSON_WINDOW);
  const offset = window.indexOf("{");
  return offset < 0 ? null : argumentsAt(text, marker.end + offset);
}

/**
 * `to=<name>` without a tool namespace is also ordinary text (`send(to=user, …)`). It is an
 * envelope only at the start of a line or right behind another envelope, with nothing but header
 * words before its arguments.
 */
function findBareArguments(text: string, marker: Range, from: number): Range | null {
  const before = text.slice(Math.max(from, marker.start - BARE_HEADER_LIMIT), marker.start);
  if (!HEADER_BEFORE.test(before.slice(before.lastIndexOf("\n") + 1))) return null;
  const header = HEADER_AFTER.exec(text.slice(marker.end, marker.end + BARE_HEADER_LIMIT));
  return header && argumentsAt(text, marker.end + header[0].length);
}

const isBlank = (char: string | undefined) => char === " " || char === "\t";

/** The envelope from its marker to the end of its arguments, with the blanks around it. */
function envelopeRange(text: string, marker: Range, args: Range, from: number): Range {
  let { start } = marker;
  let { end } = args;
  while (start > from && isBlank(text[start - 1])) start -= 1;
  while (isBlank(text[end])) end += 1;
  return { start, end };
}

function removeEnvelopes(text: string): string {
  let kept = "";
  let cursor = 0;
  // Bare markers before this point are inside a block that turned out to be ordinary text.
  // Skipping them keeps the scan linear: no closing brace is searched for twice.
  let plainUntil = 0;

  const namespacedRange = (marker: Range): Range => {
    const args = findNamespacedArguments(text, marker);
    if (!args) return marker;
    if (args.end < 0) return { start: marker.start, end: text.length };
    return envelopeRange(text, marker, args, cursor);
  };

  const bareRange = (marker: Range): Range | null => {
    const args = marker.start < plainUntil ? null : findBareArguments(text, marker, cursor);
    if (!args) return null;
    const end = args.end < 0 ? text.length : args.end;
    if (args.end >= 0 && isJson(text.slice(args.start, end))) {
      return envelopeRange(text, marker, args, cursor);
    }
    plainUntil = end;
    return null;
  };

  for (const match of text.matchAll(RECIPIENT_MARKER)) {
    if (match.index < cursor) continue;
    const marker = { start: match.index, end: match.index + match[0].length };
    const range = match[1] ? namespacedRange(marker) : bareRange(marker);
    if (!range) continue;
    kept += text.slice(cursor, range.start);
    cursor = range.end;
  }

  return kept + text.slice(cursor);
}

/**
 * Remove tool-call envelopes that a model leaked into its visible text, such as
 * `to=functions.read json{…}`. Text that only contains `to=` is kept.
 */
export function stripInternalToolEnvelopeText(content: string): string {
  let sanitized = stripObfuscationZeroWidth(content);
  const original = sanitized;
  // An answer that is valid JSON as a whole has no envelope beside its text.
  if (sanitized.includes("to=") && !isJson(sanitized)) sanitized = removeEnvelopes(sanitized);
  const collapsed = sanitized.replace(/\n{3,}/g, "\n\n");
  // Indent and final newline are part of the reply. Trim after a removal, or when nothing is left.
  return sanitized !== original || !collapsed.trim() ? collapsed.trim() : collapsed;
}
