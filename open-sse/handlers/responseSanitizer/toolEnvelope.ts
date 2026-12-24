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

/**
 * `to=<name>` without a tool namespace is also ordinary text (`send(to=user, …)`). It is an
 * envelope only at the start of a line, with nothing but header words before its JSON arguments.
 * Returns the end of those arguments, or -1.
 */
function findBareEnvelopeEnd(text: string, start: number, markerEnd: number): number {
  const before = text.slice(Math.max(0, start - BARE_HEADER_LIMIT), start);
  if (!HEADER_BEFORE.test(before.slice(before.lastIndexOf("\n") + 1))) return -1;
  const header = HEADER_AFTER.exec(text.slice(markerEnd, markerEnd + BARE_HEADER_LIMIT));
  if (!header) return -1;
  const jsonStart = markerEnd + header[0].length;
  const jsonEnd = findBalancedJsonEnd(text, jsonStart);
  return jsonEnd >= 0 && isJson(text.slice(jsonStart, jsonEnd + 1)) ? jsonEnd : -1;
}

function removeEnvelopes(text: string): string {
  let sanitized = text;
  const markerRegex = new RegExp(RECIPIENT_MARKER);

  for (let match = markerRegex.exec(text); match; match = markerRegex.exec(sanitized)) {
    const start = match.index;
    const markerEnd = start + match[0].length;
    let jsonEnd: number;

    if (match[1]) {
      const jsonStart = sanitized.indexOf("{", markerEnd);
      if (jsonStart < 0 || jsonStart >= start + NAMESPACED_JSON_WINDOW) {
        sanitized = sanitized.slice(0, start) + sanitized.slice(markerEnd);
        markerRegex.lastIndex = start;
        continue;
      }
      jsonEnd = findBalancedJsonEnd(sanitized, jsonStart);
      if (jsonEnd < 0) return sanitized.slice(0, start);
    } else {
      jsonEnd = findBareEnvelopeEnd(sanitized, start, markerEnd);
      if (jsonEnd < 0) continue;
    }

    const prefix = sanitized.slice(0, start).replace(/[ \t]+$/, "");
    sanitized = prefix + sanitized.slice(jsonEnd + 1).replace(/^[ \t]+/, "");
    markerRegex.lastIndex = prefix.length;
  }

  return sanitized;
}

/**
 * Remove tool-call envelopes that a model leaked into its visible text, such as
 * `to=functions.read json{…}`. Text that only contains `to=` is kept.
 */
export function stripInternalToolEnvelopeText(content: string): string {
  let sanitized = stripObfuscationZeroWidth(content);
  // An answer that is valid JSON as a whole has no envelope beside its text.
  if (sanitized.includes("to=") && !isJson(sanitized)) sanitized = removeEnvelopes(sanitized);
  return sanitized.replace(/\n{3,}/g, "\n\n").trim();
}
