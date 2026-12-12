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
  const rows = text.split(/\r?\n/);
  const result: string[] = [];
  let fence = "";
  let first = 0;
  for (const [i, row] of rows.entries()) {
    if (fence) {
      if (row === fence) {
        result.push(rows.slice(first, i).join("\n"));
        fence = "";
      }
    } else {
      const start = /^(\x60{3,})suggestion\s*$/.exec(row);
      if (start) {
        fence = start[1];
        first = i + 1;
      }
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

function fileName(value: string) {
  const raw = value.split("\t")[0];
  const name = raw.startsWith('"') ? JSON.parse(raw) : raw;
  ensure(typeof name === "string", "file");
  return name === "/dev/null" ? "" : name.replace(/^[ab]\//, "");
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
    const left = value("--- ") ?? value("rename from ") ?? header.split(" b/")[0];
    const right = value("+++ ") ?? value("rename to ") ?? header.split(" b/").at(-1);
    ensure(right, "file");
    const oldPath = fileName(left),
      newPath = fileName(right);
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
