import { ensure, hash, textFile, type FileChange } from "./schema.ts";

export type Location = { path?: string; line?: number; start?: number; side?: "LEFT" | "RIGHT" };

function hunkRows(hunk: string, side: "LEFT" | "RIGHT") {
  const [header, ...rows] = hunk.split("\n");
  const match = /^-(\d+)(?:,(\d+))? \+(\d+)(?:,(\d+))? @@/.exec(header);
  ensure(match, "anchor");
  const texts: string[] = [];
  let left = 0,
    right = 0;
  for (const row of rows) {
    if (row === "\\ No newline at end of file" || row === "") continue;
    const sign = row[0];
    ensure(["+", "-", " "].includes(sign), "anchor");
    if (sign !== "+") left++;
    if (sign !== "-") right++;
    if (sign !== (side === "LEFT" ? "+" : "-")) texts.push(row.slice(1));
  }
  ensure(left === Number(match[2] ?? 1) && right === Number(match[4] ?? 1), "anchor");
  return { first: Number(match[side === "LEFT" ? 1 : 3]), texts };
}
function selectedLines(patch: string, start: number, line: number, side: "LEFT" | "RIGHT") {
  ensure(
    Number.isInteger(line) &&
      Number.isInteger(start) &&
      start > 0 &&
      start <= line &&
      line - start < 1000,
    "anchor"
  );
  const matches = patch
    .split(/^@@ /m)
    .slice(1)
    .map((hunk) => hunkRows(hunk, side))
    .filter(({ first, texts }) => start >= first && line < first + texts.length);
  ensure(matches.length === 1, "anchor");
  const { first, texts } = matches[0];
  return texts.slice(start - first, line - first + 1);
}
export function anchor(files: FileChange[], location: Location, suggestion: boolean) {
  const { path, line, start = line, side = "RIGHT" } = location;
  if (path === undefined) {
    ensure(
      !suggestion && line === undefined && start === undefined && location.side === undefined,
      "anchor"
    );
    return { original: [] as string[], anchor: hash(files) };
  }
  const file = files.find((f) => f.filename === path);
  ensure(file?.patch && line && start && (!suggestion || side === "RIGHT"), "anchor");
  const original = selectedLines(file.patch, start, line, side);
  return {
    path,
    line,
    start,
    side,
    original,
    anchor: hash([file, path, line, start, side, original]),
  };
}

export function suggestions(text: string) {
  let offset = 0;
  const result: string[] = [];
  let open: { marker: string; first: number; suggestion: boolean } | undefined;
  for (const raw of text.split("\n")) {
    const start = offset;
    offset += raw.length + 1;
    const row = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    const match = /^ {0,3}(\x60{3,}|~{3,})(.*)$/.exec(row);
    if (!match) continue;
    const [, marker, info] = match;
    if (!open) {
      // Track ordinary fences too. A suggestion shown inside an example is not actionable.
      if (marker[0] === "\x60" && info.includes("\x60")) continue;
      open = {
        marker,
        first: offset,
        suggestion: marker[0] === "\x60" && info.trim() === "suggestion",
      };
    } else if (marker.startsWith(open.marker) && !info.trim()) {
      // Remove only the separator before the closing fence. The remaining
      // text, including mixed line endings, belongs to the replacement.
      if (open.suggestion) result.push(text.slice(open.first, start).replace(/\r?\n$/, ""));
      open = undefined;
    }
  }
  return result;
}

export function fenced(text: string) {
  let width = 3;
  for (const run of text.matchAll(/\x60+/g)) width = Math.max(width, run[0].length + 1);
  const fence = "\x60".repeat(width);
  const body = fence + "suggestion\n" + text + (!text || text.endsWith("\n") ? "" : "\n") + fence;
  ensure(body.length <= 60000, "file");
  return body;
}

// Git's quote.c encodes non-ASCII bytes as octal sequences before surrounding a name with quotes.
const escapes = new Map(
  Object.entries({
    a: 7,
    b: 8,
    t: 9,
    n: 10,
    v: 11,
    f: 12,
    r: 13,
    '"': 34,
    "\\": 92,
  })
);
function unquote(raw: string) {
  if (!raw.startsWith('"')) return raw;
  ensure(raw.length >= 2 && raw.endsWith('"'), "file");
  const bytes = Buffer.from(raw.slice(1, -1), "utf8");
  let count = 0;
  for (let i = 0; i < bytes.length; i++) {
    if (bytes[i] !== 92) {
      ensure(bytes[i] !== 34, "file");
      bytes[count++] = bytes[i];
      continue;
    }
    const escape = escapes.get(String.fromCharCode(bytes[++i]));
    if (escape !== undefined) bytes[count++] = escape;
    else {
      const octal = bytes.toString("latin1", i, i + 3);
      ensure(/^[0-3][0-7]{2}$/.test(octal) && octal !== "000", "file");
      bytes[count++] = Number.parseInt(octal, 8);
      i += 2;
    }
  }
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
    bytes.subarray(0, count)
  );
}

function headerNames(header: string) {
  // A mode-only or binary change can lack both hunk headers. Equal paths may contain " b/".
  const mid = Math.floor(header.length / 2);
  if (header[mid] === " " && header.slice(2, mid) === header.slice(mid + 3))
    return [header.slice(0, mid), header.slice(mid + 1)];
  const quoted = header.indexOf(' "b/');
  const split = quoted >= 0 ? quoted : header.indexOf(" b/");
  return split < 0 ? [header, header] : [header.slice(0, split), header.slice(split + 1)];
}

function fileName(header: string, rename: string | undefined, prefix: "a/" | "b/") {
  if (rename !== undefined) return unquote(rename);
  const name = unquote(header.split("\t")[0]);
  if (name === "/dev/null") return "";
  return name.startsWith(prefix) ? name.slice(2) : name;
}

// Parse an explicitly selected patch as data. No working tree, editor or network is involved.
export function readPatch(path: string) {
  const text = textFile(path, 8 * 1024 * 1024).replaceAll("\r\n", "\n");
  const blocks = text.split(/^diff --git /m);
  ensure(blocks.length > 1 && blocks.length <= 3001, "file");
  const files = blocks.slice(1).map((block): FileChange => {
    const [header, ...body] = block.split("\n");
    const start = body.findIndex((row) => row.startsWith("@@ "));
    const attrs = start < 0 ? body : body.slice(0, start);
    const value = (key: string) => attrs.find((row) => row.startsWith(key))?.slice(key.length);
    const [left, right] = headerNames(header);
    const oldPath = fileName(value("--- ") ?? left, value("rename from "), "a/");
    const newPath = fileName(value("+++ ") ?? right, value("rename to "), "b/");
    const filename = newPath || oldPath;
    ensure(filename, "file");
    const lines = start < 0 ? [] : body.slice(start);
    const status =
      value("deleted file mode ") || !newPath
        ? "removed"
        : value("new file mode ") || !oldPath
          ? "added"
          : oldPath !== newPath
            ? "renamed"
            : "modified";
    return {
      filename,
      status,
      previous_filename: status === "renamed" ? oldPath : undefined,
      additions: lines.filter((row) => row.startsWith("+")).length,
      deletions: lines.filter((row) => row.startsWith("-")).length,
      patch: lines.length ? lines.join("\n") : undefined,
    };
  });
  return { files, digest: hash(text) };
}
