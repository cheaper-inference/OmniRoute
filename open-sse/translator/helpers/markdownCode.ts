/**
 * Tells whether a point in a stream of Markdown text lies inside code: a fenced block or an
 * inline span. Tool-call markup found there is an example, not a call (#23845).
 *
 * The text arrives in chunks and cannot be read ahead, so an inline span counts as open from
 * its first backticks until the same number of backticks or the end of the paragraph.
 */
import {
  NO_BLOCKS,
  readLine,
  type BlockState,
  type LineResult,
  type LineStart,
} from "./markdownBlocks.ts";

type InlineState = {
  /** Number of backticks that opened the current span, 0 outside a span. */
  spanTicks: number;
  /** Backticks at the very end of the text so far; the next character ends the run. */
  runTicks: number;
  /** The last character is a backslash that escapes the next one. */
  escaped: boolean;
};

export type MarkdownCodeState = {
  /** The blocks that are open at the start of the current line. */
  blocks: BlockState;
  line: LineStart;
  /** The current line read as more text of the open paragraph. */
  continued: InlineState;
  /** The current line read as the start of a new block, where no span is open. */
  fresh: InlineState;
  /** The text ends with a carriage return; a line feed right after it is the same line end. */
  afterReturn: boolean;
};

const MAX_LINE_HEAD = 256;

const newLine = (): LineStart => ({
  head: "",
  repeats: 0,
  repeatsEnded: false,
  hasMoreText: false,
  hasMoreBackticks: false,
});
const newInline = (spanTicks = 0): InlineState => ({ spanTicks, runTicks: 0, escaped: false });

export function createMarkdownCodeState(): MarkdownCodeState {
  return {
    blocks: NO_BLOCKS,
    line: newLine(),
    continued: newInline(),
    fresh: newInline(),
    afterReturn: false,
  };
}

/** The span that is open once the run of backticks at the end of the text is over. */
function openSpan({ spanTicks, runTicks }: InlineState): number {
  if (runTicks === 0) return spanTicks;
  if (spanTicks === 0) return runTicks;
  return spanTicks === runTicks ? 0 : spanTicks;
}

function trackInline(state: InlineState, text: string): void {
  for (const char of text) {
    if (char === "`" && !state.escaped) {
      state.runTicks++;
      continue;
    }
    state.spanTicks = openSpan(state);
    state.runTicks = 0;
    // A backslash escapes a backtick outside a span; inside a span it is an ordinary character.
    state.escaped = char === "\\" && !state.escaped && state.spanTicks === 0;
  }
}

/** Keep the start of the line and what matters about the rest, so memory stays bounded. */
function trackLine(line: LineStart, text: string): void {
  const room = MAX_LINE_HEAD - line.head.length;
  line.head += text.slice(0, room);
  let tail = text.slice(room);
  if (!line.repeatsEnded) {
    const last = line.head[line.head.length - 1];
    let repeats = 0;
    while (repeats < tail.length && tail[repeats] === last) repeats++;
    line.repeats += repeats;
    tail = tail.slice(repeats);
  }
  if (tail) line.repeatsEnded = true;
  if (/[^ \t]/.test(tail)) line.hasMoreText = true;
  if (tail.includes("`")) line.hasMoreBackticks = true;
}

function inlineOf(state: MarkdownCodeState, result: LineResult): InlineState {
  return result.continuesParagraph ? state.continued : state.fresh;
}

function endLine(state: MarkdownCodeState): void {
  const result = readLine(state.blocks, state.line);
  state.continued = newInline(result.state.paragraph ? openSpan(inlineOf(state, result)) : 0);
  state.fresh = newInline();
  state.blocks = result.state;
  state.line = newLine();
}

/** Advance the state over text of the stream. */
export function trackMarkdownCode(state: MarkdownCodeState, text: string): void {
  if (!text) return;
  const added = state.afterReturn && text.startsWith("\n") ? text.slice(1) : text;
  state.afterReturn = text.endsWith("\r");
  added.split(/\r\n|\r|\n/).forEach((part, index) => {
    if (index > 0) endLine(state);
    trackLine(state.line, part);
    trackInline(state.continued, part);
    trackInline(state.fresh, part);
  });
}

/** Whether markup that starts at the end of the tracked text is inside code. */
export function isInsideMarkdownCode(state: MarkdownCodeState): boolean {
  const line = { ...state.line };
  trackLine(line, "<");
  const result = readLine(state.blocks, line);
  return result.state.fence !== null || openSpan(inlineOf(state, result)) !== 0;
}
