"use client";

import { useMemo, useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import Button from "@/shared/components/Button";
import Input from "@/shared/components/Input";
import type { ArchiveFile } from "@/lib/playground/localPreview";

interface Folder {
  folders: Map<string, Folder>;
  files: string[];
}
function buildTree(entries: ArchiveFile["entries"]) {
  const root: Folder = { folders: new Map(), files: [] };
  for (const { name } of entries) {
    let current = root;
    for (const part of name.split("/").slice(0, -1)) {
      if (!current.folders.has(part)) current.folders.set(part, { folders: new Map(), files: [] });
      current = current.folders.get(part)!;
    }
    current.files.push(name);
  }
  return root;
}

export function ArchiveTree({
  archive,
  open,
}: {
  archive: ArchiveFile;
  open: (name: string) => void;
}) {
  const t = useTranslations("previewFiles");
  const tree = useMemo(() => buildTree(archive.entries), [archive.entries]);
  function rows(folder: Folder): ReactNode {
    return (
      <ul className="space-y-1 ps-3">
        {[...folder.folders].map(([key, child]) => (
          <li key={"folder/" + key}>
            <details>
              <summary className="cursor-pointer break-words py-1 font-medium">
                <bdi>{key}</bdi>
              </summary>
              {rows(child)}
            </details>
          </li>
        ))}
        {folder.files.map((path) => (
          <li key={"file/" + path}>
            <Button size="sm" variant="ghost" onClick={() => open(path)} className="max-w-full">
              <bdi className="truncate">{path.split("/").pop()}</bdi>
            </Button>
          </li>
        ))}
      </ul>
    );
  }
  return (
    <nav aria-label={t("archive")}>
      {tree.files.length || tree.folders.size ? rows(tree) : t("empty")}
    </nav>
  );
}

// Fixed row height keeps the scroll position independent of parsed source length.
// Multi-line values remain selectable and scroll inside their cells.
export function CsvTable({ rows }: { rows: string[][] }) {
  const t = useTranslations("previewFiles");
  const [offset, setOffset] = useState(0);
  const height = 52;
  const start = Math.max(0, Math.min(rows.length - 1, Math.floor(offset / height) - 5));
  const end = Math.min(rows.length, start + 30);
  return (
    <div
      className="max-h-96 overflow-auto border border-border rounded"
      tabIndex={0}
      role="region"
      aria-label={t("table")}
      onScroll={(event) => setOffset(event.currentTarget.scrollTop)}
    >
      <table
        className="w-full border-separate border-spacing-0 text-sm"
        aria-label={t("table")}
        aria-rowcount={rows.length}
      >
        <tbody>
          {!!start && (
            <tr aria-hidden="true">
              <td style={{ height: start * height }} />
            </tr>
          )}
          {rows.slice(start, end).map((row, index) => (
            <tr key={start + index} aria-rowindex={start + index + 1} className="odd:bg-bg-alt">
              {row.map((cell, i) => (
                <td key={i} className="p-0 align-top">
                  <div
                    dir="auto"
                    className="min-w-28 max-w-72 overflow-auto whitespace-pre-wrap break-words px-2 py-1 border-e border-b border-border"
                    style={{ height }}
                  >
                    {cell}
                  </div>
                </td>
              ))}
            </tr>
          ))}
          {end < rows.length && (
            <tr aria-hidden="true">
              <td style={{ height: (rows.length - end) * height }} />
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function SearchableText({ text }: { text: string }) {
  const t = useTranslations("previewFiles");
  const [query, setQuery] = useState("");
  const pieces = useMemo(() => {
    if (!query) return [text];
    const source = text.toLowerCase(),
      needle = query.toLowerCase();
    const values: ReactNode[] = [];
    let pos = 0;
    while (values.length < 2000) {
      const found = source.indexOf(needle, pos);
      if (found < 0) break;
      values.push(
        text.slice(pos, found),
        <mark key={found}>{text.slice(found, found + query.length)}</mark>
      );
      pos = found + query.length;
    }
    values.push(text.slice(pos));
    return values;
  }, [query, text]);

  return (
    <div className="space-y-3">
      <Input
        type="search"
        aria-label={t("find")}
        placeholder={t("find")}
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        onKeyDown={(event) => event.stopPropagation()}
        maxLength={200}
      />
      {query && pieces.length === 1 && <p role="status">{t("noMatch")}</p>}
      <div className="select-text whitespace-pre-wrap break-words text-sm" dir="auto">
        {pieces}
      </div>
    </div>
  );
}
