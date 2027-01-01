import { scanFunctionTagCall, type FunctionTagProgress } from "./functionTagToolCalls.ts";
import {
  createMarkdownCodeState,
  isInsideMarkdownCode,
  trackMarkdownCode,
  type MarkdownCodeState,
} from "./markdownCode.ts";

type XmlToolCall = {
  id: string;
  name: string;
  args: Record<string, unknown>;
  /** The arguments were JSON, so their values have a type; in the tag forms all are strings. */
  typedArgs?: boolean;
  /** The markup as the model wrote it, for a `<function=…>` call that ends up as text. */
  source?: string;
  /** Position in the cleaned text the call was taken from, when the caller passes tool names. */
  offset?: number;
};

type ToolCallCandidate = {
  type: "invoke" | "tool_call_tag" | "tool_call_text" | "envelope_open" | "envelope_close";
  index: number;
  match: RegExpMatchArray;
};

/** Result of consuming one complete textual tool call from the head of the buffer. */
type Consumed = {
  length: number;
  toolCall?: XmlToolCall;
  passthrough?: string;
  /** The passthrough is a `<tool_call>` block that is not a valid call. */
  isBroken?: boolean;
  /** Set when the consumed tag opens (true) or closes (false) a <function_calls> envelope. */
  envelopeOpen?: boolean;
};

type XmlInvokeState = {
  _xmlInvokeBuffer?: string;
  _xmlEnvelopeOpen?: boolean;
  _markdownCode?: MarkdownCodeState;
  /** No more text follows, so a `<function=…>` call that is still open will never be closed. */
  _textEnded?: boolean;
  /** Set while the buffer starts with an open `<tool_call>`: the last characters of the text. */
  _openCallTail?: string;
  /** How far the `<function=…>` call at the start of the buffer has been read. */
  _openCallProgress?: FunctionTagProgress;
  /** A broken `<tool_call>` block came before: where it really ends cannot be known. */
  _hasBrokenCall?: boolean;
};

/** Whether a tool name written in the text belongs to a tool the request offers. */
type AcceptToolName = (name: string) => boolean;

// XML tool-call envelopes are dialect-specific: ATEM (Muse), ANTHML (Claude) and
// MiniMax wrap the same <invoke>/<parameter> body in a <function_calls> element.
// The envelope is markup only when it wraps an <invoke> block: text that merely
// names the tag (for example while explaining the format) stays as it is.
const INVOKE_START = /^<(?:atem:|antml:|minimax:)?invoke\s+name="[^"]*"\s*>/;
const INVOKE_OPENERS = ["<invoke", "<atem:invoke", "<antml:invoke", "<minimax:invoke"];

const CANDIDATE_PATTERNS: ReadonlyArray<readonly [ToolCallCandidate["type"], RegExp]> = [
  ["invoke", /<(?:atem:|antml:|minimax:)?invoke\s+name="([^"]*)"\s*>/],
  ["tool_call_tag", /<tool_call>/],
  ["tool_call_text", /TOOL_CALL\s+([A-Za-z0-9_]+):\s*/],
  ["envelope_open", /<(?:atem:|antml:|minimax:)?function_calls>/],
];

// Tags whose first characters can end a chunk before the tag is complete.
const PARTIAL_TAG_HEADS = [
  ...["", "atem:", "antml:", "minimax:"].flatMap((p) => [
    `<${p}function_calls>`,
    `</${p}function_calls>`,
  ]),
  "<tool_call>",
  ...INVOKE_OPENERS,
];
const PARTIAL_INVOKE_START = /^<(?:atem:|antml:|minimax:)?invoke(?:\s[^<>]{0,120})?$/;

/** Length of a trailing incomplete tag that may still become tool-call markup, else 0. */
function partialTagTailLength(text: string): number {
  const start = text.lastIndexOf("<");
  if (start === -1) return 0;
  const tail = text.slice(start);
  if (tail.includes(">")) return 0;
  const couldBeTag =
    PARTIAL_TAG_HEADS.some((head) => head.startsWith(tail)) || PARTIAL_INVOKE_START.test(tail);
  return couldBeTag ? tail.length : 0;
}

/** A closing tag only counts as markup inside an envelope that wrapped an <invoke>. */
const PATTERNS_INSIDE_ENVELOPE: ReadonlyArray<readonly [ToolCallCandidate["type"], RegExp]> = [
  ...CANDIDATE_PATTERNS,
  ["envelope_close", /<\/(?:atem:|antml:|minimax:)?function_calls>/],
];

function findEarliestCandidate(text: string, insideEnvelope: boolean): ToolCallCandidate | null {
  // A held call starts the text: do not search all of it again for the other tags.
  const held = text.match(/^<tool_call>/);
  if (held) return { type: "tool_call_tag", index: 0, match: held };
  let earliest: ToolCallCandidate | null = null;
  for (const [type, pattern] of insideEnvelope ? PATTERNS_INSIDE_ENVELOPE : CANDIDATE_PATTERNS) {
    const match = text.match(pattern);
    if (match && (!earliest || match.index! < earliest.index)) {
      earliest = { type, index: match.index!, match };
    }
  }
  return earliest;
}

function parseInvokeBlock(
  rest: string,
  startMatch: RegExpMatchArray,
  callIndex: number
): Consumed | null {
  const endMatch = rest.match(/<\/(?:atem:|antml:|minimax:)?invoke>/);
  if (!endMatch) return null;
  const innerXml = rest.slice(startMatch[0].length, endMatch.index!);
  const args: Record<string, string> = {};
  const paramRegex =
    /<(?:atem:|antml:|minimax:)?parameter\s+name="([^"]*)"[^>]*>([\s\S]*?)<\/(?:atem:|antml:|minimax:)?parameter>/g;
  let pm;
  while ((pm = paramRegex.exec(innerXml)) !== null) {
    args[pm[1]] = pm[2].trim();
  }
  return {
    length: endMatch.index! + endMatch[0].length,
    toolCall: { id: `toolu_xml_${Date.now()}_${callIndex}`, name: startMatch[1], args },
  };
}

function parseToolCallTag(rest: string, callIndex: number): Consumed | null {
  const endMatch = rest.match(/<\/tool_call>/);
  if (!endMatch) return null;
  const innerJson = rest.slice("<tool_call>".length, endMatch.index!).trim();
  const length = endMatch.index! + "</tool_call>".length;
  try {
    const parsed = JSON.parse(innerJson) as Record<string, unknown>;
    const name = parsed.name || parsed.tool_name;
    // Without a usable name it is not a call, so the block stays text.
    if (!name || typeof name !== "string") return { length, passthrough: rest.slice(0, length) };
    const rawArgs = parsed.arguments || parsed.args || parsed.parameters || {};
    const args: Record<string, unknown> =
      typeof rawArgs === "string" ? JSON.parse(rawArgs) : (rawArgs as Record<string, unknown>);
    const id = `toolu_txt_${Date.now()}_${callIndex}`;
    return { length, toolCall: { id, name, args, typedArgs: true } };
  } catch {
    return { length, passthrough: rest.slice(0, length), isBroken: true };
  }
}

/**
 * A `<tool_call>` with a `<function=…>` body. It becomes a call only for a tool the request
 * offers, outside Markdown code and not after a broken block, which it may be a part of;
 * otherwise the markup stays where the model wrote it.
 * Returns undefined when the body is not a valid `<function=…>` body: parseToolCallTag then
 * passes the whole block through as text, so nothing inside a broken block is run.
 */
function parseFunctionTagCall(
  rest: string,
  callIndex: number,
  acceptToolName: AcceptToolName,
  state: XmlInvokeState
): Consumed | null | undefined {
  const scan = scanFunctionTagCall(rest, state._openCallProgress);
  state._openCallProgress = undefined;
  if (scan.kind === "incomplete" && !state._textEnded) {
    state._openCallProgress = scan.progress;
    return null;
  }
  if (scan.kind !== "call") return undefined;
  const source = rest.slice(0, scan.length);
  const isExample = state._markdownCode ? isInsideMarkdownCode(state._markdownCode) : false;
  if (isExample || state._hasBrokenCall || !acceptToolName(scan.name)) {
    return { length: scan.length, passthrough: source };
  }
  const id = `toolu_txt_${Date.now()}_${callIndex}`;
  return { length: scan.length, toolCall: { id, name: scan.name, args: scan.args, source } };
}

/** Index just past the first balanced top-level JSON object in `text`, or -1 if still open. */
function findJsonObjectEnd(text: string): number {
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (escape) {
      escape = false;
    } else if (c === "\\" && inString) {
      escape = true;
    } else if (c === '"') {
      inString = !inString;
    } else if (!inString && c === "{") {
      depth++;
    } else if (!inString && c === "}" && --depth === 0) {
      return i + 1;
    }
  }
  return -1;
}

function parseToolCallText(
  rest: string,
  startMatch: RegExpMatchArray,
  callIndex: number
): Consumed | null {
  const afterPrefix = rest.slice(startMatch[0].length);
  const jsonEnd = findJsonObjectEnd(afterPrefix);
  if (jsonEnd === -1) return null;
  const length = startMatch[0].length + jsonEnd;
  try {
    const args = JSON.parse(afterPrefix.slice(0, jsonEnd)) as Record<string, unknown>;
    return {
      length,
      toolCall: {
        id: `toolu_txt_${Date.now()}_${callIndex}`,
        name: startMatch[1],
        args,
        typedArgs: true,
      },
    };
  } catch {
    return { length, passthrough: rest.slice(0, length) };
  }
}

/**
 * Drop a <function_calls> opener only when an <invoke> block follows it. While the next
 * tag is still incomplete the opener is buffered, so a chunk boundary cannot leak it.
 */
function consumeEnvelopeOpen(rest: string, startMatch: RegExpMatchArray): Consumed | null {
  const next = rest.slice(startMatch[0].length).trimStart();
  const undecided =
    !next.includes(">") &&
    INVOKE_OPENERS.some((tag) => tag.startsWith(next) || next.startsWith(tag));
  if (undecided) return null;
  if (!INVOKE_START.test(next)) {
    return { length: startMatch[0].length, passthrough: startMatch[0] };
  }
  return { length: rest.length - next.length, envelopeOpen: true };
}

function consumeCandidate(
  candidate: ToolCallCandidate,
  rest: string,
  callIndex: number,
  state: XmlInvokeState,
  acceptToolName?: AcceptToolName
): Consumed | null {
  if (candidate.type === "invoke") return parseInvokeBlock(rest, candidate.match, callIndex);
  if (candidate.type === "tool_call_tag") {
    const functionTagCall = acceptToolName
      ? parseFunctionTagCall(rest, callIndex, acceptToolName, state)
      : undefined;
    return functionTagCall === undefined ? parseToolCallTag(rest, callIndex) : functionTagCall;
  }
  if (candidate.type === "envelope_open") return consumeEnvelopeOpen(rest, candidate.match);
  if (candidate.type === "envelope_close") {
    return { length: candidate.match[0].length, envelopeOpen: false };
  }
  return parseToolCallText(rest, candidate.match, callIndex);
}

const TOOL_CALL_CLOSE = "</tool_call>";

/**
 * Whether the held `<tool_call>` is still open after `text`. Nothing held can be decided before
 * a new `</tool_call>` arrives, so a long call is not read again for every chunk.
 */
function staysOpen(state: XmlInvokeState, text: string): boolean {
  if (!state._xmlInvokeBuffer || state._openCallTail === undefined || state._textEnded)
    return false;
  const tail = state._openCallTail + text;
  if (tail.includes(TOOL_CALL_CLOSE)) return false;
  state._openCallTail = tail.slice(1 - TOOL_CALL_CLOSE.length);
  return true;
}

/** Keep an unfinished candidate until more text arrives. */
function holdCandidate(state: XmlInvokeState, candidate: ToolCallCandidate, rest: string): void {
  state._xmlInvokeBuffer = rest;
  if (candidate.type === "tool_call_tag") {
    state._openCallTail = rest.slice(1 - TOOL_CALL_CLOSE.length);
  }
}

/** Take the text held from earlier chunks. */
function takeBuffer(state: XmlInvokeState): string {
  const held = state._xmlInvokeBuffer ?? "";
  // The progress belongs to the held call; without one there is nothing to continue.
  if (!held) state._openCallProgress = undefined;
  state._xmlInvokeBuffer = "";
  state._openCallTail = undefined;
  return held;
}

/** Text before a candidate. Whitespace between the tags of a wrapping envelope is markup. */
function takeText(text: string, state: XmlInvokeState): string {
  if (!state._xmlEnvelopeOpen) return text;
  if (!text.trim()) return "";
  // Prose inside the envelope means it ended without its closing tag.
  state._xmlEnvelopeOpen = false;
  return text;
}

/** Record where a call was taken from, for a caller that passes tool names. */
function placeCall(toolCall: XmlToolCall, offset: number, state: XmlInvokeState): XmlToolCall {
  if (!state._markdownCode) return toolCall;
  // The text on both sides of the call is not adjacent for Markdown.
  trackMarkdownCode(state._markdownCode, "<tool_call>");
  return { ...toolCall, offset };
}

/** A call that `permits` refuses is its own markup, as text. */
function permittedOrText(found: Consumed, rest: string, permits?: AcceptToolName): Consumed {
  if (!permits || !found.toolCall || permits(found.toolCall.name)) return found;
  return { ...found, toolCall: undefined, passthrough: rest.slice(0, found.length) };
}

/**
 * Parse textual tool calls while retaining incomplete bodies across chunks.
 *
 * `acceptToolName` turns on the `<tool_call><function=…>` form. A caller passes it when it
 * knows the tools of the request; without it that markup stays text.
 *
 * `permits` names the calls of every form that may run. The markup of any other call stays text,
 * where and as the model wrote it.
 */
export function extractXmlInvokeBlocks(
  text: string,
  state: XmlInvokeState,
  acceptToolName?: AcceptToolName,
  permits?: AcceptToolName
): {
  cleaned: string;
  toolCalls: XmlToolCall[];
} {
  const toolCalls: XmlToolCall[] = [];
  if (staysOpen(state, text)) {
    state._xmlInvokeBuffer += text;
    return { cleaned: "", toolCalls };
  }
  let remaining = takeBuffer(state) + text;
  let cleaned = "";
  if (acceptToolName) state._markdownCode ??= createMarkdownCodeState();
  const keepText = (kept: string): void => {
    cleaned += kept;
    if (state._markdownCode) trackMarkdownCode(state._markdownCode, kept);
  };

  while (remaining.length > 0) {
    const first = findEarliestCandidate(remaining, state._xmlEnvelopeOpen === true);
    if (!first) {
      // Hold a tag cut by the chunk boundary until the next chunk completes it.
      const textEnd = remaining.length - partialTagTailLength(remaining);
      keepText(takeText(remaining.slice(0, textEnd), state));
      state._xmlInvokeBuffer = remaining.slice(textEnd);
      break;
    }
    keepText(takeText(remaining.slice(0, first.index), state));
    const rest = remaining.slice(first.index);
    const found = consumeCandidate(first, rest, toolCalls.length, state, acceptToolName);
    if (!found) {
      holdCandidate(state, first, rest);
      break;
    }
    const consumed = permittedOrText(found, rest, permits);
    if (consumed.passthrough) keepText(consumed.passthrough);
    if (consumed.isBroken) state._hasBrokenCall = true;
    if (consumed.toolCall) toolCalls.push(placeCall(consumed.toolCall, cleaned.length, state));
    if (consumed.envelopeOpen !== undefined) state._xmlEnvelopeOpen = consumed.envelopeOpen;
    remaining = rest.slice(consumed.length);
  }

  return { cleaned, toolCalls };
}
