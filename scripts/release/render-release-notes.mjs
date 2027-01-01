#!/usr/bin/env node
// Build the release body and complete changelog asset from one finalized tag.
// No GitHub calls or tag/branch mutations: the release captain publishes the returned files.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { marked } from "marked";
import { isMainModule } from "../lib/is-main-module.mjs";

const RELEASE_TAG = /^v\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;
const RELEASE_BODY_LIMIT = 125_000;
const STATS_HEADING = /^ {0,3}#{2,6}[ \t]+📊 Release by the numbers(?:[ \t]+#+)?[ \t]*$/;
const CONTRIBUTOR_ROWS = [
  "| 👥 People who contributed |",
  "| 🙌 Contributors credited in entries |",
];

function lineBreakCount(raw) {
  return raw.split("\n").length - 1;
}

function hideLines(visible, start, raw) {
  const endExclusive = start + lineBreakCount(raw) + (raw.endsWith("\n") ? 0 : 1);
  for (let i = start; i < endExclusive; i++) visible[i] = false;
}

/** Use the existing GFM lexer: headings and rows inside code/HTML are not Markdown statistics. */
function visibleMarkdownLines(lines) {
  const source = lines.join("\n");
  const visible = lines.map(() => true);
  let offset = 0;
  let lineIndex = 0;
  for (const token of marked.lexer(source, { gfm: true })) {
    // The lexer exposes raw blocks. Never guess at their offsets if the lexer
    // normalized the input: that could cut or replace the wrong source span.
    if (!source.startsWith(token.raw, offset)) {
      throw new Error("Markdown block offsets do not match the original source");
    }
    if (token.type === "code" || token.type === "html") {
      hideLines(visible, lineIndex, token.raw);
    } else if (token.type === "paragraph") {
      // Inline comments can span lines of an otherwise visible paragraph. The
      // inline lexer distinguishes them from literal backticks containing <!--.
      let inlineLine = lineIndex;
      for (const inline of token.tokens ?? []) {
        if (inline.type === "html" && inline.raw.startsWith("<!--")) {
          hideLines(visible, inlineLine, inline.raw);
        }
        inlineLine += lineBreakCount(inline.raw);
      }
    }
    offset += token.raw.length;
    lineIndex += lineBreakCount(token.raw);
  }
  if (offset !== source.length) throw new Error("Markdown lexer did not cover the source");
  return visible;
}

function visibleVersionSection(markdown, version) {
  const lines = markdown.split(/\r?\n/);
  const visible = visibleMarkdownLines(lines);
  const isVersionHeading = (line) => /^ {0,3}##[ \t]+\[/.test(line);
  const heading = `[${version}]`;
  const starts = lines.flatMap((line, i) =>
    visible[i] && isVersionHeading(line) && line.replace(/^ {0,3}##[ \t]+/, "").startsWith(heading)
      ? [i]
      : []
  );
  if (starts.length !== 1) return null;
  const start = starts[0];
  const next = lines.findIndex((line, i) => i > start && visible[i] && isVersionHeading(line));
  let end = next < 0 ? lines.length : next;
  // Keep all content within the version, including code/HTML comments. Only
  // remove the ordinary trailing blank lines and inter-version rule.
  while (end > start && visible[end - 1] && ["", "---"].includes(lines[end - 1].trim())) end--;
  return lines.slice(start, end).join("\n");
}

function skipBlankLines(lines, offset) {
  while (offset < lines.length && lines[offset].trim() === "") offset++;
  return offset;
}

/** The generated tables have pipe-delimited rows; do not consume surrounding prose. */
function endOfStatisticsTable(lines, visible, offset) {
  let end = offset;
  while (end < lines.length && visible[end] && /^ {0,3}\|/.test(lines[end])) end++;
  const table = marked.lexer(lines.slice(offset, end).join("\n"), { gfm: true });
  if (
    table.length !== 1 ||
    table[0].type !== "table" ||
    table[0].header.length !== 2 ||
    table[0].align.length !== 2
  ) {
    throw new Error("Missing statistics table with a valid two-column header and delimiter");
  }
  return end;
}

function normalizeRow(line) {
  return line.replace(/^ {0,3}(?=\|)/, "");
}

function findStatistics(markdown) {
  const lines = markdown.split(/\r?\n/);
  const visible = visibleMarkdownLines(lines);
  const headings = lines.flatMap((line, i) => (visible[i] && STATS_HEADING.test(line) ? [i] : []));
  if (headings.length !== 1) {
    throw new Error("Expected exactly one Release by the numbers section");
  }
  const start = headings[0];
  const tableStart = skipBlankLines(lines, start + 1);
  let end = endOfStatisticsTable(lines, visible, tableStart);
  const mainTable = lines.slice(tableStart, end).map(normalizeRow);
  for (const prefix of CONTRIBUTOR_ROWS) {
    const rows = lines.map(normalizeRow).filter((line, i) => visible[i] && line.startsWith(prefix));
    if (
      rows.length !== 1 ||
      !mainTable.includes(rows[0]) ||
      !/^\s*\*\*\d+(?:,\d{3})*\*\*\s*\|\s*$/.test(rows[0].slice(prefix.length))
    ) {
      throw new Error(
        `Expected exactly one numeric contributor row in Release by the numbers: ${prefix}`
      );
    }
  }
  // Reconciliation also emits this optional second table. Replace it only when
  // adjacent; prose, setext headings, indented headings and examples stay intact.
  const next = skipBlankLines(lines, end);
  if (visible[next] && /^ {0,3}\*\*Entries by type\*\*\s*$/.test(lines[next])) {
    end = endOfStatisticsTable(lines, visible, skipBlankLines(lines, next + 1));
  }
  return { lines, block: lines.slice(start, end), start, end };
}

/** The attached ledger is complete; the body may retain existing curated release highlights. */
export function renderReleaseFiles(tag, taggedChangelog, draft) {
  if (!RELEASE_TAG.test(tag)) throw new Error("Expected a version tag, e.g. v3.8.56");
  const version = tag.slice(1);
  const section = visibleVersionSection(taggedChangelog, version);
  if (!section) throw new Error(`Expected exactly one CHANGELOG section for ${tag}`);
  const canonical = findStatistics(section);
  const assetName = `CHANGELOG-${tag}.md`;
  let body;
  if (draft === undefined) {
    // The complete ledger can exceed GitHub's release-body limit. Its statistics
    // fit without truncating, and the separately attached ledger preserves every entry.
    body = [
      `# OmniRoute ${tag}`,
      "",
      ...canonical.block,
      "",
      `Full per-change ledger: attached \`${assetName}\`.`,
      "",
    ].join("\n");
  } else {
    const target = findStatistics(draft);
    // Copy the whole finalized statistics block rather than updating only two
    // counts from an earlier reconciliation. Preserve the draft's heading level.
    body = [
      ...target.lines.slice(0, target.start + 1),
      ...canonical.block.slice(1),
      ...target.lines.slice(target.end),
    ].join("\n");
  }
  if (body.length > RELEASE_BODY_LIMIT) {
    throw new Error("Release body exceeds 125,000 characters; shorten the curated highlights");
  }
  return { body, assetName, changelog: section + "\n" };
}

function main() {
  const [tag, outputDir, draftPath, ...rest] = process.argv.slice(2);
  if (!RELEASE_TAG.test(tag ?? "") || !outputDir || rest.length) {
    throw new Error(
      "Usage: node scripts/release/render-release-notes.mjs vX.Y.Z <output-dir> [draft-body.md]"
    );
  }
  const taggedChangelog = execFileSync("git", ["show", `refs/tags/${tag}:CHANGELOG.md`], {
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  });
  const draft = draftPath === undefined ? undefined : readFileSync(draftPath, "utf8");
  const files = renderReleaseFiles(tag, taggedChangelog, draft);
  const bodyPath = path.join(outputDir, "release-body.md");
  const assetPath = path.join(outputDir, files.assetName);
  for (const file of [bodyPath, assetPath]) {
    if (existsSync(file)) throw new Error(`Output already exists: ${file}`);
  }
  // Do not overwrite a prior draft or artifact; callers publish only on exit 0.
  writeFileSync(assetPath, files.changelog, { flag: "wx" });
  writeFileSync(bodyPath, files.body, { flag: "wx" });
  console.log(`Rendered ${bodyPath} and ${assetPath} from ${tag}`);
}

if (isMainModule(import.meta.url)) {
  try {
    main();
  } catch (error) {
    console.error(`[render-release-notes] ${error.message}`);
    process.exitCode = 1;
  }
}
