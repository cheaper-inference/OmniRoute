/** Count skipped lines and preserve physical line numbers for import errors. */
export function* readImportLines(text: string, result: { skipped: number }) {
  const lines = text.split("\n");
  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i].trim();
    if (!raw || raw.startsWith("#")) {
      result.skipped++;
      continue;
    }

    yield { raw, lineNum: i + 1 };
  }
}
