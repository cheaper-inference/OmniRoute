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
 * xmlToolCalls.ts parses the JSON body of `<tool_call>`; this module parses the tag body.
 */

const TOOL_CALL_OPEN = "<tool_call>";
const TOOL_CALL_CLOSE = "</tool_call>";
const FUNCTION_OPEN = "<function=";
const FUNCTION_CLOSE = "</function>";
const PARAMETER_OPEN = "<parameter=";
const PARAMETER_CLOSE = "</parameter>";
const MAX_NAME_LENGTH = 256;
const TAG_NAME = /^[^\s<>"'=]+$/;
const NESTED_PARAMETER =
  /^<tool_call>\s*<function=[^\s<>"'=]{1,256}>\s*<parameter=[^\s<>"'=]{1,256}>/;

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

/** Whether the text ends inside a parameter of a `<function=…>` call that it opens itself. */
function endsInsideNestedParameter(text: string): boolean {
  const opener = text.lastIndexOf(TOOL_CALL_OPEN);
  if (opener === -1 || text.includes(TOOL_CALL_CLOSE, opener)) return false;
  return NESTED_PARAMETER.test(text.slice(opener));
}

/**
 * Find the `</parameter>` that closes a value. A value may quote a whole call, and the
 * `</parameter>` inside that call is not the end of the value.
 *
 * @returns The position of the closing tag, or -1 when it has not arrived.
 */
function findParameterClose(text: string, from: number): number {
  let pos = from;
  for (;;) {
    const close = text.indexOf(PARAMETER_CLOSE, pos);
    if (close === -1 || !endsInsideNestedParameter(text.slice(pos, close))) return close;
    const nestedEnd = text.indexOf(TOOL_CALL_CLOSE, close);
    if (nestedEnd === -1) return -1;
    pos = nestedEnd + TOOL_CALL_CLOSE.length;
  }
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
  // No prototype, so a parameter named __proto__ is kept like any other.
  const args: Record<string, string> = Object.create(null);
  pos = skipWhitespace(text, fn.end);

  while (matchLiteral(text, pos, PARAMETER_OPEN) === "full") {
    const param = readTagName(text, pos + PARAMETER_OPEN.length);
    if (param.kind !== "name") return { kind: param.kind };
    const close = findParameterClose(text, param.end);
    if (close === -1) return { kind: "incomplete" };
    args[param.name] = unwrapValue(text.slice(param.end, close));
    pos = skipWhitespace(text, close + PARAMETER_CLOSE.length);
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
