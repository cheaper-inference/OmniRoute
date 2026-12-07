// The autoland workflow runs without installed dependencies, so it cannot import the counts registry.
// tests/unit/derived-refresh-digit-docs.test.ts keeps this allowlist in sync with that registry.
export const DIGITS_ONLY_DOCS = Object.freeze([
  "README.md",
  "docs/README.md",
  "docs/architecture/ARCHITECTURE.md",
  "docs/architecture/CODEBASE_DOCUMENTATION.md",
  "docs/architecture/REPOSITORY_MAP.md",
  "docs/architecture/RESILIENCE_GUIDE.md",
  "docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md",
  "docs/frameworks/A2A-SERVER.md",
  "docs/frameworks/ACP.md",
  "docs/frameworks/AGENTBRIDGE.md",
  "docs/frameworks/AGENT_PROTOCOLS_GUIDE.md",
  "docs/frameworks/CLOUD_AGENT.md",
  "docs/frameworks/MCP-SERVER.md",
  "docs/frameworks/OPEN_SSE_ARCHITECTURE.md",
  "docs/getting-started/AUTO-COMBO-GUIDE.md",
  "docs/getting-started/FREE-TIERS-GUIDE.md",
  "docs/getting-started/SELF_HOST_GUIDE.md",
  "docs/guides/FEATURES.md",
  "docs/guides/FREE_PROVIDER_RANKINGS.md",
  "docs/guides/I18N.md",
  "docs/guides/TIERS.md",
  "docs/reference/FREE_TIERS.md",
  "docs/routing/AUTO-COMBO.md",
  "open-sse/mcp-server/README.md",
  "skills/README.md",
]);

export const DIGITS_ONLY_SVGS = Object.freeze([
  "public/images/tier-flow-dark.svg",
  "public/images/tier-flow-light.svg",
]);

// Fail closed above the same bound used by the span patterns.
export const MAX_README_LINE_LENGTH = 4096;
const FROZEN_SPAN_START = new RegExp(
  [
    /(?<![\w:-])(?<attribute>href|src|srcset)[ \t]{0,4096}=[ \t]{0,4096}(?:"(?<double>[^"]{0,4096})"|'(?<single>[^']{0,4096})'|(?<bare>[^\s"'`<>]{1,4096}))/,
    /(?<escape>\\[\\`\]])/,
    /(?<markdown>\]\([ \t]{0,4096})/,
    /(?<htmlCode><code(?:[ \t][^<>]{0,4096})?>)/,
    /(?<ticks>`{1,4096})/,
    /https?:\/\/[^\s<>"'`]{1,4096}/,
    /(?<![A-Za-z0-9])v?[0-9]{1,4096}\.[0-9]{1,4096}\.[0-9]{1,4096}(?:-[A-Za-z0-9.-]{1,4096})?/,
  ]
    .map((pattern) => pattern.source)
    .join("|"),
  "gi"
);

function markdownDestination(line, start) {
  const bracketed = line[start] === "<";
  const targetStart = start + Number(bracketed);
  let depth = 0;
  for (let end = targetStart; end < line.length; end++) {
    const character = line[end];
    if (character === "\\") {
      end++;
    } else if (bracketed) {
      if (character === ">") return { target: line.slice(targetStart, end), end: end + 1 };
    } else {
      if (depth === 0 && (character === ")" || character === " " || character === "\t")) {
        return { target: line.slice(targetStart, end), end };
      }
      if (character === "(") depth++;
      if (character === ")") depth--;
    }
  }
  // A destination can span lines. Freeze the remainder when this line has no terminator.
  return { target: null, end: line.length };
}

function htmlCodeEnd(line, start) {
  const tags = /<(\/)?code(?:[ \t][^<>]{0,4096})?>/gi;
  tags.lastIndex = start;
  let depth = 1;
  for (let tag = tags.exec(line); tag; tag = tags.exec(line)) {
    depth += tag[1] ? -1 : 1;
    if (depth === 0) return tags.lastIndex;
  }
  return line.length;
}

function inlineCodeEnd(line, start, ticks) {
  const runs = /`{1,4096}/g;
  runs.lastIndex = start;
  for (let run = runs.exec(line); run; run = runs.exec(line)) {
    if (run[0] === ticks) return runs.lastIndex;
  }
  return start;
}

export function frozenReadmeSpans(line) {
  const spans = [];
  const tokenSegments = [];
  let tokenStart = 0;
  const starts = new RegExp(FROZEN_SPAN_START);
  for (let match = starts.exec(line); match; match = starts.exec(line)) {
    const { attribute, double, single, bare, escape, markdown, htmlCode, ticks } = match.groups;
    if (escape) continue;
    let sameDocumentAnchor = false;
    if (attribute) {
      const target = double ?? single ?? bare;
      const sourceSet = attribute.toLowerCase() === "srcset" && /[\s,]/.test(target);
      sameDocumentAnchor = target.startsWith("#") && !sourceSet;
    } else if (markdown) {
      const { target, end } = markdownDestination(line, starts.lastIndex);
      starts.lastIndex = end;
      sameDocumentAnchor = target?.startsWith("#");
    } else if (htmlCode) {
      starts.lastIndex = htmlCodeEnd(line, starts.lastIndex);
    } else if (ticks) {
      const end = inlineCodeEnd(line, starts.lastIndex, ticks);
      if (end === starts.lastIndex) continue;
      starts.lastIndex = end;
    }
    if (sameDocumentAnchor) {
      tokenSegments.push(line.slice(tokenStart, match.index));
      tokenStart = starts.lastIndex;
    } else {
      spans.push(line.slice(match.index, starts.lastIndex));
    }
  }

  // Scan tokens separately so a connector cannot hide a URL or version from the span scan.
  tokenSegments.push(line.slice(tokenStart));
  const tokens = /[A-Za-z0-9][A-Za-z0-9._:/+=-]{14,4094}[A-Za-z0-9]/g;
  for (const [token] of tokenSegments.join(" ").matchAll(tokens)) {
    if (/[A-Za-z]/.test(token) && /[0-9]/.test(token)) spans.push(token);
  }
  return spans;
}

export function frozenReadmeLines(readme) {
  const lines = readme.split(/\r?\n/);
  if (lines.at(-1) === "") lines.pop();

  const frozen = new Set();
  let open = null;
  for (const [index, line] of lines.entries()) {
    const fence = /^( {0,3})(`{3}|~{3})/.exec(line);
    if (open || fence) frozen.add(index + 1);
    if (!fence) continue;

    const [, indent, run] = fence;
    const marker = run[0];
    let end = indent.length + run.length;
    while (line[end] === marker) end++;
    const length = end - indent.length;
    if (!open) {
      open = { marker, length };
    } else if (marker === open.marker && length >= open.length && !/[^ \t]/.test(line.slice(end))) {
      open = null;
    }
  }
  return frozen;
}

export function isReadmeDigitEdit(before, after) {
  if (before.length > MAX_README_LINE_LENGTH || after.length > MAX_README_LINE_LENGTH) return false;
  // Keep the literal text chunks separate so a marker in the file cannot stand in for digits.
  const digits = /[0-9]{1,4096}/;
  if (JSON.stringify(before.split(digits)) !== JSON.stringify(after.split(digits))) return false;
  const oldSpans = frozenReadmeSpans(before);
  const newSpans = frozenReadmeSpans(after);
  return (
    oldSpans.length === newSpans.length && oldSpans.every((span, index) => span === newSpans[index])
  );
}
