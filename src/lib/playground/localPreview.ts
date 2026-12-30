import { listArchive, MAX_FILE } from "./previewArchive";
import { decodeText, editorText, encodeText, parseCsv, renderStaticText } from "./previewText";
import { readPdfText } from "./previewPdf";

export { editorText, parseCsv, renderStaticText, MAX_FILE };
export const MAX_MARKDOWN = 256 * 1024;
export const ALLOWED_PREVIEWS = ".zip,.csv,.tsv,.md,.markdown,.txt,.pdf,.html,.htm";
export type MarkdownFile = { name: string; kind: "markdown" } & ReturnType<typeof decodeText>;
export type ArchiveFile = {
  name: string;
  kind: "zip";
  entries: { name: string; size: number }[];
  open: (member: string) => Promise<LocalDocument>;
};
export type LocalDocument =
  | ArchiveFile
  | MarkdownFile
  | ({ name: string; kind: "csv" } & ReturnType<typeof decodeText> & ReturnType<typeof parseCsv>)
  | { name: string; kind: "pdf" | "html" | "text"; source: string };

export function previewLog(
  level: "INFO" | "WARNING" | "ERROR" | "DEBUG",
  message: "opened" | "unavailable" | "saved" | "save-failed" | "discarded"
) {
  const method = ({ INFO: "info", WARNING: "warn", ERROR: "error", DEBUG: "debug" } as const)[
    level
  ];
  console[method](new Date().toISOString(), level, "[Local preview]", message);
}

function archive(name: string, bytes: Uint8Array, depth: number): ArchiveFile {
  const entries = listArchive(bytes);
  return {
    name,
    kind: "zip",
    entries: entries.map(({ name, size }) => ({ name, size })),
    async open(member) {
      const chosen = entries.find((e) => e.name === member);
      if (!chosen || depth === 2) throw new Error("Inaccessible ZIP member");
      return inspectLocalFile(member, await chosen.read(), depth + 1);
    },
  };
}

function readMarkdown(name: string, bytes: Uint8Array): MarkdownFile {
  const text = decodeText(bytes);
  if (text.source.length > MAX_MARKDOWN) throw new Error("Markdown is too long");
  return { name, kind: "markdown", ...text };
}

export async function inspectLocalFile(
  name: string,
  bytes: Uint8Array,
  depth = 0
): Promise<LocalDocument> {
  if (bytes.length > MAX_FILE || depth > 2) throw new Error("Preview limit exceeded");
  const extension = name.slice(name.lastIndexOf(".") + 1).toLowerCase();
  if (extension === "zip") {
    return archive(name, bytes, depth);
  }
  if (extension === "pdf") return { name, kind: "pdf", source: await readPdfText(bytes) };
  if (extension === "md" || extension === "markdown") return readMarkdown(name, bytes);
  const text = decodeText(bytes);
  if (extension === "csv" || extension === "tsv")
    return {
      name,
      kind: "csv",
      ...text,
      ...parseCsv(text.source, extension === "tsv" ? "\t" : undefined),
    };
  if (["html", "htm"].includes(extension))
    return { name, kind: "html", source: await renderStaticText(text.source) };
  if (extension === "txt") return { name, kind: "text", source: text.source };
  throw new Error("Unsupported local preview");
}

export function safeCopyName(name: string) {
  if (name.length > 4096) throw new Error("Invalid filename");
  const base = (name.split(/[\\/]/).pop() || "")
    .replace(/[<>:"|?*\p{Cc}]/gu, "_")
    .replace(/[. ]+$/u, "");
  if (!base || base.length > 240) throw new Error("Invalid filename");
  return /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(base) ? "_" + base : base;
}

// This contract accepts only a selected-file read capability from the host.
// It never opens a path or fetches a URL on behalf of the renderer.
export interface ApprovedCopy {
  name: string;
  type: string;
  read: () => Promise<Blob>;
}

export function downloadBlob(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  try {
    const link = document.createElement("a");
    link.href = url;
    link.download = safeCopyName(name);
    link.click();
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 30000);
  }
}

type WriteCopy = (name: string, content: Blob) => void | Promise<void>;
export async function downloadApprovedCopy(file: ApprovedCopy, write: WriteCopy = downloadBlob) {
  const content = await file.read();
  if (content.size > MAX_FILE) throw new Error("Copy is too large");
  await write(safeCopyName(file.name), content.slice(0, content.size, file.type || content.type));
}

export async function saveMarkdown(file: MarkdownFile, draft: string, write: WriteCopy) {
  if (draft.length > MAX_MARKDOWN) throw new Error("Markdown is too long");
  const bytes = encodeText(file, draft);
  // Reopen the exact bytes before asking for a destination. The encoder may
  // expand newlines or replace an unpaired surrogate.
  const copy = readMarkdown(file.name, bytes);
  if (file.bom !== copy.bom || editorText(copy.source) !== editorText(draft))
    throw new Error("Markdown cannot be saved without changing the text");
  await write(
    safeCopyName(file.name),
    new Blob([bytes], { type: "text/markdown;charset=" + file.encoding })
  );
  return copy;
}

type SaveWindow = Window & {
  showSaveFilePicker?: (options: { suggestedName: string }) => Promise<FileSystemFileHandle>;
};
export async function writeSelectedCopy(
  name: string,
  content: Blob
): Promise<"saved" | "download"> {
  const host = window as SaveWindow;
  if (!host.showSaveFilePicker) {
    downloadBlob(name, content);
    return "download";
  }
  const handle = await host.showSaveFilePicker({ suggestedName: name });
  if (!/\.(md|markdown)$/i.test(handle.name)) throw new Error("Markdown extension required");
  const output = await handle.createWritable();
  try {
    await output.write(content);
    await output.close();
    return "saved";
  } catch (error) {
    await output.abort().catch(() => undefined);
    throw error;
  }
}
