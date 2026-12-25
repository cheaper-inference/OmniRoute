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
/** The tags that decide where a value ends, see followTag. */
const VALUE_TAGS = /<\/?tool_call>|<parameter=[^\s<>"'=]{1,256}>|<\/parameter>/g;

export type FunctionTagScan =
  /** The body is not a `<function=…>` body at all. */
  | { kind: "other" }
  /** Valid so far; the rest has not arrived yet. Pass `progress` to the next scan. */
  | { kind: "incomplete"; progress?: FunctionTagProgress }
  /** Starts like a call but breaks the format, so it can never become one. */
  | { kind: "malformed" }
  | { kind: "call"; length: number; name: string; args: Record<string, string> };

/**
 * How far a call has been read, so that a longer text is not read from the start again.
 * Parameters are kept as positions: a piece of the text would keep all of that text in memory,
 * and a long call is held as a new, longer text for every scan.
 */
export type FunctionTagProgress = {
  name: string;
  params: ParameterSpan[];
  /** Where the next tag of the function starts. */
  pos: number;
  /** The parameter whose value is still open. */
  value?: OpenValue;
};

type ParameterSpan = { nameStart: number; start: number; end: number };

type OpenValue = {
  nameStart: number;
  start: number;
  /** Where to look for the next tag. */
  pos: number;
  /** The blocks quoted in the value that are open, see followTag. */
  quoted: boolean[];
};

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
 * Follow one tag of a value. A value may quote whole `<tool_call>` blocks, also inside each
 * other. Each entry of `quoted` is an open block and tells whether a parameter is open in it.
 *
 * A `</tool_call>` while a parameter is open, in the value itself or in a quoted block, means
 * that a call ended without closing its parameter. Reading on would run the outer call with the
 * text that follows as its value, as soon as that text mentions the closing tags.
 */
function followTag(tag: string, quoted: boolean[]): "content" | "close" | "malformed" {
  const innermost = quoted.length - 1;
  if (tag === TOOL_CALL_OPEN) {
    quoted.push(false);
  } else if (tag === TOOL_CALL_CLOSE) {
    // Also when nothing is quoted: then the open parameter is the one of the value.
    if (quoted.pop() !== false) return "malformed";
  } else if (innermost === -1) {
    if (tag === PARAMETER_CLOSE) return "close";
  } else {
    quoted[innermost] = tag !== PARAMETER_CLOSE;
  }
  return "content";
}

/**
 * Find the `</parameter>` that closes a value.
 *
 * @param value - The open value; remembers where the search stopped.
 * @returns The position of the closing tag, or why there is none.
 */
function findParameterClose(text: string, value: OpenValue): number | "incomplete" | "malformed" {
  VALUE_TAGS.lastIndex = value.pos;
  for (let tag = VALUE_TAGS.exec(text); tag; tag = VALUE_TAGS.exec(text)) {
    value.pos = VALUE_TAGS.lastIndex;
    const role = followTag(tag[0], value.quoted);
    if (role === "close") return tag.index;
    if (role === "malformed") return role;
  }
  return "incomplete";
}

/** Read the parameters from `call.pos` on. "done" means that another tag has to follow. */
function readParameters(
  text: string,
  call: FunctionTagProgress
): "done" | "incomplete" | "malformed" {
  for (;;) {
    if (!call.value) {
      call.pos = skipWhitespace(text, call.pos);
      if (matchLiteral(text, call.pos, PARAMETER_OPEN) !== "full") return "done";
      const nameStart = call.pos + PARAMETER_OPEN.length;
      const param = readTagName(text, nameStart);
      if (param.kind !== "name") return param.kind;
      call.value = { nameStart, start: param.end, pos: param.end, quoted: [] };
    }
    const close = findParameterClose(text, call.value);
    if (typeof close !== "number") return close;
    call.params.push({ nameStart: call.value.nameStart, start: call.value.start, end: close });
    call.pos = close + PARAMETER_CLOSE.length;
    call.value = undefined;
  }
}

/** Cut the arguments of a complete call out of its text. */
function takeArguments(text: string, params: ParameterSpan[]): Record<string, string> {
  // No prototype, so a parameter named __proto__ is kept like any other.
  const args: Record<string, string> = Object.create(null);
  for (const { nameStart, start, end } of params) {
    args[text.slice(nameStart, start - 1)] = unwrapValue(text.slice(start, end));
  }
  return args;
}

/** Read `<tool_call><function=NAME>`. */
function readFunctionOpen(
  text: string
): FunctionTagScan | { kind: "open"; end: number; name: string } {
  const pos = skipWhitespace(text, TOOL_CALL_OPEN.length);
  const opener = matchLiteral(text, pos, FUNCTION_OPEN);
  if (opener !== "full") return { kind: opener === "partial" ? "incomplete" : "other" };
  const fn = readTagName(text, pos + FUNCTION_OPEN.length);
  return fn.kind === "name" ? { kind: "open", end: fn.end, name: fn.name } : { kind: fn.kind };
}

/**
 * Read a `<tool_call>` whose body is a `<function=…>` block.
 *
 * @param text - Text that starts with `<tool_call>`.
 * @param progress - What the last scan returned, when `text` only grew at its end since then.
 * @returns What the text holds; `length` covers the closing `</tool_call>`.
 */
export function scanFunctionTagCall(text: string, progress?: FunctionTagProgress): FunctionTagScan {
  let call = progress;
  if (!call) {
    const fn = readFunctionOpen(text);
    if (fn.kind !== "open") return fn;
    call = { name: fn.name, params: [], pos: fn.end };
  }
  const parameters = readParameters(text, call);
  if (parameters === "malformed") return { kind: "malformed" };
  if (parameters === "incomplete") return { kind: "incomplete", progress: call };

  const functionClose = matchLiteral(text, call.pos, FUNCTION_CLOSE);
  if (functionClose !== "full") {
    const mayContinue =
      functionClose === "partial" || matchLiteral(text, call.pos, PARAMETER_OPEN) === "partial";
    return mayContinue ? { kind: "incomplete", progress: call } : { kind: "malformed" };
  }
  const end = skipWhitespace(text, call.pos + FUNCTION_CLOSE.length);
  const callClose = matchLiteral(text, end, TOOL_CALL_CLOSE);
  if (callClose === "none") return { kind: "malformed" };
  if (callClose === "partial") return { kind: "incomplete", progress: call };
  const args = takeArguments(text, call.params);
  return { kind: "call", length: end + TOOL_CALL_CLOSE.length, name: call.name, args };
}
