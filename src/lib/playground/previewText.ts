const MAX_TEXT = 2 * 1024 * 1024;
const LINE_BREAK = /\r\n?|\n/g;

export function editorText(source: string) {
  return source.replace(/\r\n?/g, "\n");
}

export function decodeText(bytes: Uint8Array) {
  if (bytes.length > MAX_TEXT) throw new Error("Text preview is too large");
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8";
  const bom = encoding !== "utf-8" || (bytes[0] === 239 && bytes[1] === 187 && bytes[2] === 191);
  const source = new TextDecoder(encoding, { fatal: true }).decode(bytes);
  if (source.includes("\0")) throw new Error("Unsupported binary file");
  const newline = source.match(/\r\n?|\n/)?.[0] ?? "\n";
  return { source, encoding, bom, newline };
}

function preserveOuterLines(before: string[], after: string[], endings: readonly string[]) {
  // Reserve both unchanged ends first. An inserted copy of an existing line
  // must not take the separator from the original occurrence.
  let start = 0;
  let oldEnd = endings.length;
  let newEnd = after.length - 1;
  while (start < oldEnd && start < newEnd && before[start] === after[start]) {
    after[start] += endings[start];
    start++;
  }
  while (oldEnd > start && newEnd > start && before[oldEnd - 1] === after[newEnd - 1]) {
    after[--newEnd] += endings[--oldEnd];
  }
  return { start, oldEnd, newEnd };
}

function remainingPositions(before: string[], start: number, oldEnd: number) {
  const positions = new Map<string, number[]>();
  for (let i = oldEnd - 1; i >= start; i--) {
    const indices = positions.get(before[i]);
    if (indices) indices.push(i);
    else positions.set(before[i], [i]);
  }
  return positions;
}

function nextPosition(candidates: number[] | undefined, start: number) {
  while (candidates?.length && candidates.at(-1)! < start) candidates.pop();
  return candidates?.pop();
}

// Textareas expose every line break as LF. Match surviving lines in order so
// inserting one line doesn't shift every later separator in a mixed file.
function restoreEndings({ source, newline }: ReturnType<typeof decodeText>, draft: string) {
  const endings = source.match(LINE_BREAK) ?? [];
  if (endings.every((ending) => ending === newline)) return draft.replace(LINE_BREAK, newline);

  const before = source.split(LINE_BREAK);
  const after = draft.split(LINE_BREAK);
  const { start, oldEnd, newEnd } = preserveOuterLines(before, after, endings);
  const positions = remainingPositions(before, start, oldEnd);
  let oldIndex = start;
  let nextIndex = start;
  for (let i = start; i <= newEnd; i++) {
    const match = i === newEnd ? oldEnd : nextPosition(positions.get(after[i]), oldIndex);
    if (match === undefined) continue;
    // Replacements keep their previous separators. Only added lines inherit
    // the document's preferred ending.
    while (nextIndex < i) {
      after[nextIndex++] += oldIndex < match ? endings[oldIndex++] : newline;
    }
    if (match < oldEnd) after[i] += endings[match];
    nextIndex = i + 1;
    oldIndex = match + 1;
  }
  return after.join("");
}

export function encodeText(original: ReturnType<typeof decodeText>, draft: string) {
  if (draft.length > MAX_TEXT) throw new Error("Text preview is too large");
  const source = restoreEndings(original, draft);
  const text = (original.bom ? "\ufeff" : "") + source;
  if (original.encoding === "utf-8") return new TextEncoder().encode(text);
  const bytes = new Uint8Array(text.length * 2);
  const view = new DataView(bytes.buffer);
  for (let i = 0; i < text.length; i++)
    view.setUint16(i * 2, text.charCodeAt(i), original.encoding === "utf-16le");
  return bytes;
}

function detectDelimiter(source: string) {
  const counts = new Map([
    [",", 0],
    [";", 0],
    ["\t", 0],
    ["|", 0],
  ]);
  let quoted = false;
  for (const c of source) {
    if (c === '"') quoted = !quoted;
    if (quoted) continue;
    if (c === "\n" || c === "\r") break;
    if (counts.has(c)) counts.set(c, counts.get(c)! + 1);
  }
  return [...counts].sort((a, b) => b[1] - a[1])[0][0];
}

// Keep the source verbatim. Parsing is only for display, with no spreadsheet
// conversion, formula evaluation or lossy type inference.
export function parseCsv(source: string, delimiter = detectDelimiter(source)) {
  const rows: string[][] = [];
  let row: string[] = [],
    value = "",
    quoted = false,
    closed = false,
    cells = 0;
  function addCell() {
    if (++cells > 200000 || row.length >= 256 || value.length > 131072)
      throw new Error("CSV is too large");
    row.push(value);
    value = "";
    closed = false;
  }
  function endRow() {
    addCell();
    if (rows.length >= 50000) throw new Error("Too many CSV rows");
    rows.push(row);
    row = [];
  }
  function readQuoted(i: number) {
    const c = source[i];
    if (c !== '"') value += c;
    else if (source[i + 1] === '"') {
      value += '"';
      i++;
    } else {
      quoted = false;
      closed = true;
    }
    return i;
  }
  function startCell(c: string) {
    if (c === '"' && !value && !closed) quoted = true;
    else if (closed || c === '"') throw new Error("Malformed CSV");
    else value += c;
  }
  for (let i = 0; i < source.length; i++) {
    const c = source[i];
    if (quoted) i = readQuoted(i);
    else if (c === delimiter) addCell();
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && source[i + 1] === "\n") i++;
      endRow();
    } else startCell(c);
  }
  if (quoted) throw new Error("Incomplete quoted CSV cell");
  if (value || closed || row.length) endRow();
  return { rows, delimiter };
}

export async function renderStaticText(source: string) {
  if (source.length > 1024 * 1024) throw new Error("HTML is too large");
  const { parseFragment } = await import("parse5");
  const root = parseFragment(source);
  const ignored = new Set([
    "script",
    "style",
    "iframe",
    "object",
    "embed",
    "noscript",
    "template",
    "svg",
    "canvas",
    "audio",
    "video",
  ]);
  const blocks = new Set([
    "p",
    "br",
    "div",
    "li",
    "section",
    "article",
    "main",
    "pre",
    "blockquote",
    "tr",
    "td",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
  ]);
  const chunks: string[] = [];
  let count = 0;
  function visit(node: (typeof root.childNodes)[number], depth: number) {
    if (depth > 64 || ++count > 30000) throw new Error("HTML is too complex");
    if (node.nodeName === "#text" && "value" in node) chunks.push(node.value);
    if (!("tagName" in node) || ignored.has(node.tagName)) return;
    const block = blocks.has(node.tagName);
    if (block) chunks.push("\n");
    for (const child of node.childNodes) visit(child, depth + 1);
    if (block) chunks.push("\n");
  }
  for (const child of root.childNodes) visit(child, 0);
  const text = chunks.join("").trim();
  if (!text) throw new Error("No selectable HTML text");
  return text;
}
