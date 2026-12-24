/**
 * Tells whether a point in a stream of Markdown text lies inside code: a fenced block or an
 * inline span. Tool-call markup found there is an example, not a call (#23845).
 *
 * The text arrives in chunks and cannot be read ahead, so an inline span counts as open from
 * its first backticks until the same number of backticks or the end of the paragraph.
 */

type Fence = {
  /** The marker character, a backtick or a tilde. */
  char: string;
  length: number;
  /** Depth of the block quote the fence is in; a line with a lower depth ends the fence. */
  quotes: number;
  /** The closing marker is indented at most this far; a deeper one is code. */
  maxIndent: number;
};

export type MarkdownCodeState = {
  fence: Fence | null;
  /** Start of the current line, enough to recognize a fence marker. */
  lineHead: string;
  /** What the current line holds after `lineHead`. */
  tailHasText: boolean;
  tailHasBacktick: boolean;
  /** Number of backticks that opened the current inline span, 0 outside a span. */
  spanTicks: number;
  /** Backticks at the very end of the text so far; the next character ends the run. */
  runTicks: number;
  /** The last character is a backslash that escapes the next one. */
  escaped: boolean;
};

const MAX_LINE_HEAD = 256;
/** Quote and list markers, then the fence marker, then the rest of the line. */
const FENCE_LINE = /^((?:[ \t]|>|[-*+](?=[ \t])|\d{1,9}[.)](?=[ \t]))*)(`{3,}|~{3,})(.*)$/;

export function createMarkdownCodeState(): MarkdownCodeState {
  return {
    fence: null,
    lineHead: "",
    tailHasText: false,
    tailHasBacktick: false,
    spanTicks: 0,
    runTicks: 0,
    escaped: false,
  };
}

function quoteDepth(line: string): number {
  return (line.match(/^[ \t>]*/)?.[0] ?? "").split(">").length - 1;
}

/** The fence that the current line opens, or null. */
function openedFence(state: MarkdownCodeState, line: string): Fence | null {
  const match = line.match(FENCE_LINE);
  if (!match) return null;
  const [, prefix, marker, rest] = match;
  // The text after opening backticks cannot hold a backtick; such a line is inline code.
  if (marker[0] === "`" && (rest.includes("`") || state.tailHasBacktick)) return null;
  return {
    char: marker[0],
    length: marker.length,
    quotes: quoteDepth(prefix),
    maxIndent: Math.max(3, prefix.length),
  };
}

function closesFence(state: MarkdownCodeState, fence: Fence, line: string): boolean {
  const match = line.match(FENCE_LINE);
  if (!match || state.tailHasText) return false;
  const [, prefix, marker, rest] = match;
  return (
    /^[ \t>]*$/.test(prefix) &&
    prefix.length <= fence.maxIndent &&
    marker[0] === fence.char &&
    marker.length >= fence.length &&
    !rest.trim()
  );
}

/** The span that is open once the run of backticks at the end of the text is over. */
function spanAfterRun({ spanTicks, runTicks }: MarkdownCodeState): number {
  if (runTicks === 0) return spanTicks;
  if (spanTicks === 0) return runTicks;
  return spanTicks === runTicks ? 0 : spanTicks;
}

function endRun(state: MarkdownCodeState): void {
  state.spanTicks = spanAfterRun(state);
  state.runTicks = 0;
}

function trackInlineCode(state: MarkdownCodeState, text: string): void {
  for (const char of text) {
    if (char === "`" && !state.escaped) {
      state.runTicks++;
      continue;
    }
    endRun(state);
    // A backslash escapes a backtick outside a span; inside a span it is an ordinary character.
    state.escaped = char === "\\" && !state.escaped && state.spanTicks === 0;
  }
}

function endLine(state: MarkdownCodeState): void {
  endRun(state);
  const line = state.lineHead.replace(/\r$/, "");
  if (state.fence && quoteDepth(line) < state.fence.quotes) state.fence = null;
  if (state.fence) {
    if (closesFence(state, state.fence, line)) state.fence = null;
  } else {
    state.fence = openedFence(state, line);
    const isBlank = !state.tailHasText && /^[\s>]*$/.test(line);
    if (state.fence || isBlank) state.spanTicks = 0;
  }
  state.lineHead = "";
  state.tailHasText = false;
  state.tailHasBacktick = false;
  state.escaped = false;
}

/** Advance the state over text of the stream. */
export function trackMarkdownCode(state: MarkdownCodeState, text: string): void {
  text.split("\n").forEach((line, index) => {
    if (index > 0) endLine(state);
    const room = MAX_LINE_HEAD - state.lineHead.length;
    state.lineHead += line.slice(0, room);
    const tail = line.slice(room);
    if (tail.trim()) state.tailHasText = true;
    if (tail.includes("`")) state.tailHasBacktick = true;
    if (!state.fence) trackInlineCode(state, line);
  });
}

/** Whether markup that starts at the end of the tracked text is inside code. */
export function isInsideMarkdownCode(state: MarkdownCodeState): boolean {
  return (
    state.fence !== null || spanAfterRun(state) !== 0 || openedFence(state, state.lineHead) !== null
  );
}
