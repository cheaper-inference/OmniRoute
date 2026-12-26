/**
 * The block structure of Markdown, one line at a time, as far as code detection needs it:
 * which quotes and list items a line is in, whether a code fence is open, and whether the line
 * goes on with the paragraph before it. The rules are those of CommonMark ("Appendix: A parsing
 * strategy"); HTML blocks, link definitions and tables are read as paragraphs.
 */

/** A block quote, or a list item with the width its content is indented by. */
type Container = "quote" | number;

type Fence = { char: string; length: number };

export type BlockState = {
  containers: readonly Container[];
  fence: Fence | null;
  /** The last line was paragraph text, which the next line can continue. */
  paragraph: boolean;
  /** The last line opened a list item and held nothing more; a blank line now ends the item. */
  emptyItem: boolean;
};

export type LineStart = {
  /** Start of the line, without its line end. */
  head: string;
  /** How many times the last character of `head` is repeated right after it. */
  repeats: number;
  /** Another character followed those repeats. */
  repeatsEnded: boolean;
  /** Whether the line holds anything but spaces after `head` and those repeats. */
  hasMoreText: boolean;
  hasMoreBackticks: boolean;
};

export type LineResult = {
  state: BlockState;
  /** The line is text of the paragraph that was open before it. */
  continuesParagraph: boolean;
};

export const NO_BLOCKS: BlockState = {
  containers: [],
  fence: null,
  paragraph: false,
  emptyItem: false,
};

const FENCE_MARKER = /^ {0,3}(`{3,}|~{3,})(.*)$/s;
const LIST_MARKER = /^([-*+]|(\d{1,9})[.)])( +|$)/;
const THEMATIC_BREAK = /^ {0,3}(?:(?:\* *){3,}|(?:- *){3,}|(?:_ *){3,})$/;
const HEADING = /^ {0,3}#{1,6}(?: |$)/;
const SETEXT_UNDERLINE = /^ {0,3}(?:=+|-+) *$/;

// Only spaces and tabs count, and expandTabs has replaced the tabs: any other white space, such as
// a non-breaking space, is text. trim() would remove that too.
function indentOf(text: string): number {
  return text.length - text.replace(/^ +/, "").length;
}

function isBlank(text: string): boolean {
  return indentOf(text) === text.length;
}

function expandTabs(text: string): string {
  if (!text.includes("\t")) return text;
  let out = "";
  for (const char of text) out += char === "\t" ? " ".repeat(4 - (out.length % 4)) : char;
  return out;
}

function afterQuoteMarker(text: string): string {
  return text.slice(indentOf(text) + 1).replace(/^ /, "");
}

function startsQuote(text: string): boolean {
  const indent = indentOf(text);
  return indent <= 3 && text[indent] === ">";
}

/** Walk the open containers as long as the line is inside them. */
function matchContainers({ containers, emptyItem }: BlockState, line: string) {
  let rest = line;
  let matched = 0;
  for (const container of containers) {
    if (container === "quote") {
      if (!startsQuote(rest)) break;
      rest = afterQuoteMarker(rest);
    } else if (isBlank(rest)) {
      rest = "";
      if (emptyItem && matched === containers.length - 1) break;
    } else if (indentOf(rest) >= container) {
      rest = rest.slice(container);
    } else {
      break;
    }
    matched++;
  }
  return { rest, matched };
}

/** The list item that `text` opens, or null. Only some items may interrupt a paragraph. */
function openListItem(text: string, inParagraph: boolean): { width: number; rest: string } | null {
  const indent = indentOf(text);
  const body = text.slice(indent);
  const match = body.match(LIST_MARKER);
  if (!match || THEMATIC_BREAK.test(body)) return null;
  const [whole, marker, number, spaces] = match;
  const isEmpty = whole.length === body.length;
  if (inParagraph && (isEmpty || (number !== undefined && Number(number) !== 1))) return null;
  // Five spaces or more: one belongs to the marker, the others indent code inside the item.
  const markerWidth = isEmpty || spaces.length > 4 ? marker.length + 1 : whole.length;
  return { width: indent + markerWidth, rest: body.slice(markerWidth) };
}

/** Open the quotes and list items that start on this line. */
function openContainers(text: string, inParagraph: boolean) {
  const opened: Container[] = [];
  let rest = text;
  while (indentOf(rest) <= 3) {
    if (startsQuote(rest)) {
      opened.push("quote");
      rest = afterQuoteMarker(rest);
      continue;
    }
    const item = openListItem(rest, inParagraph && opened.length === 0);
    if (!item) break;
    opened.push(item.width);
    rest = item.rest;
  }
  return { opened, rest };
}

/** The marker at the start of `text`; its length counts repeats past the known line start. */
function fenceMarker(text: string, line: LineStart) {
  const match = text.match(FENCE_MARKER);
  if (!match) return null;
  const [, marker, rest] = match;
  return { char: marker[0], length: marker.length + (rest ? 0 : line.repeats), rest };
}

function openedFence(text: string, line: LineStart): Fence | null {
  const marker = fenceMarker(text, line);
  if (!marker) return null;
  // The text after opening backticks cannot hold a backtick; such a line is inline code.
  const isInlineCode = marker.char === "`" && (marker.rest.includes("`") || line.hasMoreBackticks);
  return isInlineCode ? null : { char: marker.char, length: marker.length };
}

function closesFence(fence: Fence, text: string, line: LineStart): boolean {
  const marker = fenceMarker(text, line);
  return (
    marker !== null &&
    marker.char === fence.char &&
    marker.length >= fence.length &&
    isBlank(marker.rest) &&
    !line.hasMoreText
  );
}

/** Whether `text`, which opens no container, fence or underline, is paragraph text. */
function isParagraphText(text: string, line: LineStart, inParagraph: boolean): boolean {
  if (isBlank(text) && !line.hasMoreText) return false;
  if (inParagraph && indentOf(text) > 3) return true;
  if (indentOf(text) > 3 || HEADING.test(text)) return false;
  if (line.hasMoreText) return true;
  return !THEMATIC_BREAK.test(text);
}

/** The state after a line. */
export function readLine(before: BlockState, line: LineStart): LineResult {
  const { rest: inner, matched } = matchContainers(before, expandTabs(line.head));
  const insideAll = matched === before.containers.length;
  if (before.fence && insideAll) {
    const fence = closesFence(before.fence, inner, line) ? null : before.fence;
    return { state: { ...before, fence }, continuesParagraph: false };
  }

  const { opened, rest } = openContainers(inner, before.paragraph && insideAll);
  const containers = [...before.containers.slice(0, matched), ...opened];
  const inParagraph = before.paragraph && opened.length === 0;
  const fence = openedFence(rest, line);
  // An underline turns the paragraph into a heading, but only inside the same containers.
  const isUnderline = inParagraph && insideAll && !line.hasMoreText && SETEXT_UNDERLINE.test(rest);
  const paragraph = !fence && !isUnderline && isParagraphText(rest, line, inParagraph);
  const continuesParagraph = paragraph && inParagraph;
  return {
    state: {
      // Paragraph text may leave out the markers of its quotes and list items.
      containers: continuesParagraph ? before.containers : containers,
      fence,
      paragraph,
      emptyItem: typeof opened[opened.length - 1] === "number" && isBlank(rest),
    },
    continuesParagraph,
  };
}
