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
/** The tags that matter inside a value: a quoted call up to its first parameter, and its parts. */
const VALUE_TAGS =
  /<tool_call>\s*<function=[^\s<>"'=]{1,256}>\s*<parameter=[^\s<>"'=]{1,256}>|<parameter=[^\s<>"'=]{1,256}>|<\/parameter>|<\/tool_call>/g;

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
 * Follow one tag through the calls that a value quotes. Each entry of `nested` is an open call
 * and tells whether one of its parameters is open; inside a parameter other tags are content.
 *
 * @returns True when the tag closes the value itself.
 */
function closesValue(tag: string, nested: boolean[]): boolean {
  const innermost = nested.length - 1;
  const isInParameter = innermost === -1 || nested[innermost];
  if (tag.startsWith(TOOL_CALL_OPEN)) {
    nested.push(true);
  } else if (tag === PARAMETER_CLOSE) {
    // A nested call without an open parameter was never closed: the tag belongs further out.
    if (!isInParameter) nested.pop();
    if (nested.length === 0) return true;
    nested[nested.length - 1] = false;
  } else if (!isInParameter) {
    if (tag === TOOL_CALL_CLOSE) nested.pop();
    else nested[innermost] = true;
  }
  return false;
}

/**
 * Find the `</parameter>` that closes a value. A value may quote whole calls, also inside each
 * other, and the `</parameter>` inside such a call is not the end of the value.
 *
 * @returns The position of the closing tag, or -1 when it has not arrived.
 */
function findParameterClose(text: string, from: number): number {
  const nested: boolean[] = [];
  VALUE_TAGS.lastIndex = from;
  for (let tag = VALUE_TAGS.exec(text); tag; tag = VALUE_TAGS.exec(text)) {
    if (closesValue(tag[0], nested)) return tag.index;
  }
  return -1;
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
