/**
 * The `<function=…>` body of a textual tool call:
 *
 *   <tool_call>
 *   <function=read_file>
 *   <parameter=path>
 *   README.md
 *   </parameter>
 *   </function>
 *   </tool_call>
 *
 * xmlToolCalls.ts parses the JSON body of `<tool_call>`; this module parses the tag body and
 * tells whether the markup sits in Markdown code, where it is an example and not a call.
 */

const TOOL_CALL_OPEN = "<tool_call>";
const TOOL_CALL_CLOSE = "</tool_call>";
const FUNCTION_OPEN = "<function=";
const FUNCTION_CLOSE = "</function>";
const PARAMETER_OPEN = "<parameter=";
const PARAMETER_CLOSE = "</parameter>";
const MAX_NAME_LENGTH = 256;
const TAG_NAME = /^[^\s<>"'=]+$/;

export type FunctionTagScan =
  /** The body is not a `<function=…>` body at all. */
  | { kind: "other" }
  /** Valid so far; the rest has not arrived yet. */
  | { kind: "incomplete" }
  /** Starts like a call but breaks the format, so it can never become one. */
  | { kind: "malformed" }
  | { kind: "call"; length: number; name: string; args: Record<string, string> };

function skipWhitespace(text: string, from: number): number {
  let pos = from;
  while (pos < text.length && /\s/.test(text[pos])) pos++;
  return pos;
}

/** Whether `text` at `pos` is `literal`, could still become it, or is something else. */
function matchLiteral(text: string, pos: number, literal: string): "full" | "partial" | "none" {
  if (text.startsWith(literal, pos)) return "full";
  return literal.startsWith(text.slice(pos, pos + literal.length)) ? "partial" : "none";
}

type TagName = { kind: "incomplete" | "malformed" } | { kind: "name"; name: string; end: number };

/** Read the name in `<function=NAME>` or `<parameter=NAME>`, starting just after the `=`. */
function readTagName(text: string, from: number): TagName {
  const window = text.slice(from, from + MAX_NAME_LENGTH + 1);
  const close = window.indexOf(">");
  const name = close === -1 ? window : window.slice(0, close);
  if (name && !TAG_NAME.test(name)) return { kind: "malformed" };
  if (close !== -1) {
    return name ? { kind: "name", name, end: from + close + 1 } : { kind: "malformed" };
  }
  return { kind: window.length > MAX_NAME_LENGTH ? "malformed" : "incomplete" };
}

/** The format puts a value on its own lines: drop that one line break, keep the indentation. */
function unwrapValue(value: string): string {
  return value.replace(/^\r?\n/, "").replace(/\r?\n$/, "");
}

/**
 * Read a `<tool_call>` whose body is a `<function=…>` block.
 *
 * @param text - Text that starts with `<tool_call>`.
 * @returns What the text holds; `length` covers the closing `</tool_call>`.
 */
export function scanFunctionTagCall(text: string): FunctionTagScan {
  let pos = skipWhitespace(text, TOOL_CALL_OPEN.length);
  const opener = matchLiteral(text, pos, FUNCTION_OPEN);
  if (opener !== "full") return { kind: opener === "partial" ? "incomplete" : "other" };

  const fn = readTagName(text, pos + FUNCTION_OPEN.length);
  if (fn.kind !== "name") return { kind: fn.kind };
  const args: Record<string, string> = {};
  pos = skipWhitespace(text, fn.end);

  while (matchLiteral(text, pos, PARAMETER_OPEN) === "full") {
    const param = readTagName(text, pos + PARAMETER_OPEN.length);
    if (param.kind !== "name") return { kind: param.kind };
    const valueEnd = text.indexOf(PARAMETER_CLOSE, param.end);
    if (valueEnd === -1) return { kind: "incomplete" };
    args[param.name] = unwrapValue(text.slice(param.end, valueEnd));
    pos = skipWhitespace(text, valueEnd + PARAMETER_CLOSE.length);
  }

  const functionClose = matchLiteral(text, pos, FUNCTION_CLOSE);
  if (functionClose !== "full") {
    const mayContinue =
      functionClose === "partial" || matchLiteral(text, pos, PARAMETER_OPEN) === "partial";
    return { kind: mayContinue ? "incomplete" : "malformed" };
  }
  pos = skipWhitespace(text, pos + FUNCTION_CLOSE.length);
  const callClose = matchLiteral(text, pos, TOOL_CALL_CLOSE);
  if (callClose !== "full") return { kind: callClose === "partial" ? "incomplete" : "malformed" };
  return { kind: "call", length: pos + TOOL_CALL_CLOSE.length, name: fn.name, args };
}

/** Where the visible text of a stream stands with respect to Markdown code. */
export type MarkdownCodeState = {
  /** Marker of the open code fence (for example three backticks), or "" outside a fence. */
  fence: string;
  /** Start of the current line, enough to recognize a fence marker. */
  lineHead: string;
  /** True after an odd number of backticks in the current line: an inline span is open. */
  oddBackticks: boolean;
};

const FENCE_LINE = /^[\s>]*(`{3,}|~{3,})(.*)$/;
const MAX_LINE_HEAD = 256;

export function createMarkdownCodeState(): MarkdownCodeState {
  return { fence: "", lineHead: "", oddBackticks: false };
}

function endLine(state: MarkdownCodeState): void {
  const match = state.lineHead.match(FENCE_LINE);
  if (match) {
    const [, marker, rest] = match;
    if (!state.fence) {
      // An info string after backticks cannot hold a backtick; that line is inline code.
      if (marker[0] === "~" || !rest.includes("`")) state.fence = marker;
    } else if (
      marker[0] === state.fence[0] &&
      marker.length >= state.fence.length &&
      !rest.trim()
    ) {
      state.fence = "";
    }
  }
  state.lineHead = "";
  state.oddBackticks = false;
}

/** Advance the state over text the client will see. */
export function trackMarkdownCode(state: MarkdownCodeState, text: string): void {
  const lines = text.split("\n");
  lines.forEach((line, index) => {
    if (index > 0) endLine(state);
    state.lineHead += line.slice(0, MAX_LINE_HEAD - state.lineHead.length);
    if ((line.split("`").length - 1) % 2 === 1) state.oddBackticks = !state.oddBackticks;
  });
}

/** Whether the next character of the stream falls inside a code fence or an inline span. */
export function isInsideMarkdownCode(state: MarkdownCodeState): boolean {
  return state.fence !== "" || state.oddBackticks || FENCE_LINE.test(state.lineHead);
}
