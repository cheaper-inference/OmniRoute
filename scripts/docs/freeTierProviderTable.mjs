const COLUMNS = [
  ["provider", "Provider"],
  ["freeType", "Free type"],
  ["realTokensPerMonth", "Real tokens/mo"],
  ["firstMonthCredit", "First-month credit"],
  ["tos", "ToS"],
  ["models", "Models"],
];
const SECTION = "## Per-provider free-tier";

export function isFreeTierProviderRows(rows) {
  if (!Array.isArray(rows)) return false;
  for (const row of rows) {
    if (
      row === null ||
      typeof row !== "object" ||
      Array.isArray(row) ||
      !COLUMNS.every(([key]) => Object.hasOwn(row, key) && typeof row[key] === "string")
    ) {
      return false;
    }
  }
  return true;
}

/** Render the complete table block without its trailing newline. */
export function renderFreeTierProviderTable(rows) {
  const headers = COLUMNS.map(([, title]) => title);
  const cells = rows.map((row) =>
    COLUMNS.map(([key]) => (key === "provider" ? `\`${row[key]}\`` : row[key]))
  );
  const widths = headers.map((title, index) =>
    cells.reduce((width, row) => Math.max(width, row[index].length), title.length)
  );
  const line = (row) => `| ${row.map((cell, index) => cell.padEnd(widths[index])).join(" | ")} |`;
  return [line(headers), line(widths.map((width) => "-".repeat(width))), ...cells.map(line)].join(
    "\n"
  );
}

function tableCells(line) {
  if (!line.startsWith("|") || !line.trimEnd().endsWith("|")) return [];
  return line
    .trimEnd()
    .slice(1, -1)
    .split("|")
    .map((cell) => cell.trim());
}

function isDivider(line) {
  const cells = tableCells(line);
  return cells.length === COLUMNS.length && cells.every((cell) => /^:?-{1,100}:?$/.test(cell));
}

/** Return the table's span in the source, or explain why it cannot be located uniquely. */
export function locateFreeTierProviderTable(content) {
  let offset = 0;
  const lines = content.split("\n").map((raw) => {
    const start = offset;
    offset += raw.length + 1;
    const text = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
    return { text, start, end: start + text.length };
  });

  const headings = lines.filter(({ text }) => text === SECTION || text.startsWith(`${SECTION} (`));
  if (!headings.length) return { error: "Per-provider free-tier section is missing" };
  if (headings.length > 1) return { error: "Per-provider free-tier section is duplicated" };

  const sectionStart = lines.indexOf(headings[0]) + 1;
  const sectionEnd = lines.findIndex(
    ({ text }, index) => index >= sectionStart && text.startsWith("## ")
  );
  const section = lines.slice(sectionStart, sectionEnd === -1 ? lines.length : sectionEnd);
  const headers = section.filter(({ text }) => {
    const cells = tableCells(text);
    return cells.length === COLUMNS.length && COLUMNS.every(([, title], i) => cells[i] === title);
  });
  if (headers.length > 1) return { error: "Per-provider free-tier table is duplicated" };

  const header = headers[0];
  const firstRow = section.indexOf(header) + 2;
  if (!header || !isDivider(section[firstRow - 1]?.text ?? "")) {
    return { error: "Per-provider free-tier table is missing its header or divider" };
  }

  let next = firstRow;
  while (section[next]?.text.startsWith("|")) next++;
  return { start: header.start, end: section[next - 1].end };
}
