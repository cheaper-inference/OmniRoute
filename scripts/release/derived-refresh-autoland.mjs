#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { parseArgs } from "node:util";

import { categoryOf, loadFamilies } from "../check/check-pr-derived-paths.mjs";
import { isMainModule } from "../lib/is-main-module.mjs";
import { isManagedBase, loadConfig } from "../merge-queue/config.mjs";
import { isProtectedPath, isSha } from "../merge-queue/contracts.mjs";
import { DIGITS_ONLY_DOCS, DIGITS_ONLY_SVGS } from "./derived-refresh-digit-docs.mjs";

const REPOSITORY = "cheaper-inference/OmniRoute";
const HEAD_BRANCH = "chore/derived-refresh";
export const BOT_EMAIL = "41898282+github-actions[bot]@users.noreply.github.com";
const RELEASE_BRANCH = /^release\/v\d+\.\d+\.\d+$/;
const QUEUE_LABEL = "omni-queue";
const DIGITS_ONLY_PATHS = [...DIGITS_ONLY_DOCS, ...DIGITS_ONLY_SVGS];
const GATES = [
  ["Gate / CI", "ci.yml"],
  ["Gate / Quality", "quality.yml"],
];

class AutolandError extends Error {}

function documentReason(filename, readmeReason) {
  return filename === "README.md"
    ? readmeReason
    : `${readmeReason.replace("readme", "doc")}:${filename}`;
}

function unavailableComparisonReason(files) {
  if (files.includes("README.md")) return "readme-diff-base-unavailable";
  return files.some((file) => DIGITS_ONLY_PATHS.includes(file))
    ? "doc-diff-base-unavailable"
    : "commit-shape-unavailable";
}

function isApprover(config, login) {
  return config.approvers.some((approver) => approver.toLowerCase() === login?.toLowerCase());
}

// Fail closed above the same bound used by the span patterns.
const MAX_README_LINE_LENGTH = 4096;
const MAX_DOC_BYTES = 2 * 1024 * 1024;
const SVG_BLOCKED_MARKERS = ["&#", "<script", "<style", "<![cdata[", "<!--", "-->"];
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

function isSvgAriaLabel(line, tagStart, quoteStart) {
  const isSpace = (character) => character === " " || character === "\t";
  let equals = quoteStart - 1;
  while (isSpace(line[equals])) equals--;
  if (line[equals] !== "=") return false;

  let nameEnd = equals;
  while (isSpace(line[nameEnd - 1])) nameEnd--;
  const name = "aria-label";
  const nameStart = nameEnd - name.length;
  return (
    nameStart > tagStart + 1 &&
    isSpace(line[nameStart - 1]) &&
    line.slice(nameStart, nameEnd) === name
  );
}

function maskSvgDigits(line) {
  let masked = "";
  let cursor = 0;
  const isDigit = (character) => character >= "0" && character <= "9";
  const mask = (start, end) => {
    let index = start;
    while (index < end) {
      if (!isDigit(line[index])) {
        index++;
        continue;
      }
      masked += line.slice(cursor, index) + "\0";
      do {
        index++;
      } while (index < end && isDigit(line[index]));
      cursor = index;
    }
  };

  let tagStart = line.indexOf("<");
  while (tagStart !== -1) {
    const marker = line[tagStart + 1];
    if (marker === "!") break;

    const labels = [];
    let tagEnd = tagStart + 1;
    if (marker === "?") {
      const terminator = line.indexOf("?>", tagEnd);
      if (terminator === -1) break;
      tagEnd = terminator + 1;
    } else {
      while (tagEnd < line.length && line[tagEnd] !== ">") {
        const quote = line[tagEnd];
        if (quote === "<") return line;
        if (quote === '"' || quote === "'") {
          const quoteEnd = line.indexOf(quote, tagEnd + 1);
          if (quoteEnd === -1) return masked + line.slice(cursor);
          if (marker !== "/" && isSvgAriaLabel(line, tagStart, tagEnd)) {
            labels.push([tagEnd + 1, quoteEnd]);
          }
          tagEnd = quoteEnd;
        }
        tagEnd++;
      }
    }
    if (tagEnd === line.length) break;

    // Only complete tags can provide editable attribute values.
    for (const [start, end] of labels) mask(start, end);
    const nextTag = line.indexOf("<", tagEnd + 1);
    if (nextTag === -1) break;
    mask(tagEnd + 1, nextTag);
    tagStart = nextTag;
  }

  return masked + line.slice(cursor);
}

export function isSvgDigitEdit(before, after) {
  if (before.length > MAX_README_LINE_LENGTH || after.length > MAX_README_LINE_LENGTH) return false;
  for (const line of [before, after]) {
    const lower = line.toLowerCase();
    if (
      line.includes("\n") ||
      line.slice(0, -1).includes("\r") ||
      SVG_BLOCKED_MARKERS.some((marker) => lower.includes(marker))
    ) {
      return false;
    }
  }
  return isReadmeDigitEdit(before, after) && maskSvgDigits(before) === maskSvgDigits(after);
}

const SVG_FROZEN_BLOCKS = [
  ["<!--", "-->"],
  ["<![cdata[", "]]>"],
  ["<script", "</script"],
  ["<style", "</style"],
];

/**
 * Lines the line check cannot judge on their own: everything inside a comment, a CDATA section,
 * a script or a style block. Read from the base file. The PR cannot move those blocks, because a
 * line that opens or closes one is never editable and no line can be added or removed.
 */
export function frozenSvgLines(svg) {
  const text = svg.toLowerCase();
  const frozen = new Set();
  let line = 1;
  let counted = 0;
  // Only called with ascending indexes.
  const lineOf = (index) => {
    let at = text.indexOf("\n", counted);
    while (at !== -1 && at < index) {
      line++;
      counted = at + 1;
      at = text.indexOf("\n", counted);
    }
    return line;
  };

  // One cached search per opener keeps the scan linear in the file size.
  const next = SVG_FROZEN_BLOCKS.map(([open]) => text.indexOf(open));
  let cursor = 0;
  for (;;) {
    let pick = -1;
    for (const [index, [open]] of SVG_FROZEN_BLOCKS.entries()) {
      if (next[index] !== -1 && next[index] < cursor) next[index] = text.indexOf(open, cursor);
      if (next[index] !== -1 && (pick === -1 || next[index] < next[pick])) pick = index;
    }
    if (pick === -1) return frozen;

    const [open, close] = SVG_FROZEN_BLOCKS[pick];
    const start = next[pick];
    const closed = text.indexOf(close, start + open.length);
    const stop = closed === -1 ? text.length : closed + close.length;
    const first = lineOf(start);
    const last = lineOf(stop - 1);
    for (let number = first; number <= last; number++) frozen.add(number);
    cursor = stop;
  }
}

/** @param {Set<number>} [frozenLines] */
export function isDigitsOnlyPatch(patch, evidence, frozenLines, isDigitEdit = isReadmeDigitEdit) {
  const { status, additions, deletions } = evidence ?? {};
  if (!(frozenLines instanceof Set)) return false;
  if (status !== "modified" || additions !== deletions || !Number.isSafeInteger(additions)) {
    return false;
  }
  if (additions < 1 || typeof patch !== "string" || !patch) return false;

  let oldRemaining = 0;
  let newRemaining = 0;
  let oldLine = 0;
  let addedLines = 0;
  let inHunk = false;
  let changed = false;
  let removed = [];
  let matched = 0;
  const lines = patch.split("\n");
  if (lines.at(-1) === "") lines.pop();

  for (const line of lines) {
    if (line === "\\ No newline at end of file") return false;

    const kind = line[0];
    if (kind !== "+" && (kind !== "-" || matched > 0)) {
      if (removed.length !== matched) return false;
      removed = [];
      matched = 0;
    }

    if (kind === "@") {
      if (oldRemaining !== 0 || newRemaining !== 0) return false;
      const hunk =
        /^@@ -([0-9]{1,16})(?:,([0-9]{1,16}))? \+([0-9]{1,16})(?:,([0-9]{1,16}))? @@(?: |$)/.exec(
          line
        );
      if (!hunk) return false;
      oldLine = Number(hunk[1]);
      if (!Number.isSafeInteger(oldLine) || oldLine < 1 || oldLine !== Number(hunk[3]))
        return false;
      oldRemaining = Number(hunk[2] ?? 1);
      newRemaining = Number(hunk[4] ?? 1);
      inHunk = true;
    } else if (!inHunk) {
      return false;
    } else if (kind === "+") {
      const before = removed[matched];
      if (before === undefined || !isDigitEdit(before, line.slice(1))) return false;
      changed ||= before !== line.slice(1);
      matched++;
      addedLines++;
      newRemaining--;
    } else if (kind === "-") {
      if (frozenLines.has(oldLine)) return false;
      removed.push(line.slice(1));
      oldLine++;
      oldRemaining--;
    } else if (kind === " ") {
      oldLine++;
      oldRemaining--;
      newRemaining--;
    } else {
      return false;
    }
    if (oldRemaining < 0 || newRemaining < 0 || addedLines > additions) return false;
  }

  return (
    changed &&
    addedLines === additions &&
    removed.length === matched &&
    oldRemaining === 0 &&
    newRemaining === 0
  );
}

export function decideAutoland({
  state,
  isDraft,
  headBranch,
  headRepository,
  repository,
  baseBranch,
  latestRelease,
  author,
  labels,
  files,
  digitsOnlyFiles = [],
  headSha,
  prCommitCount,
  comparison,
  checksHeadSha,
  checks,
  releaseFreezeOpen,
  baseRedOpen,
  config,
  families,
}) {
  const reasons = [];
  if (state !== "OPEN") reasons.push("pr-not-open");
  if (isDraft !== false) reasons.push("draft");
  if (headBranch !== HEAD_BRANCH) reasons.push("wrong-head-branch");
  if (!repository || headRepository?.toLowerCase() !== repository.toLowerCase()) {
    reasons.push("wrong-head-repository");
  }
  if (!isApprover(config, author)) reasons.push("wrong-author");
  if (
    !RELEASE_BRANCH.test(baseBranch) ||
    baseBranch !== latestRelease ||
    !isManagedBase(config, baseBranch)
  ) {
    reasons.push("wrong-base");
  }

  const commits = comparison?.commits;
  const commit = Array.isArray(commits) && commits.length === 1 ? commits[0] : undefined;
  const mergeBaseSha = comparison?.merge_base_commit?.sha;
  if (!commit || comparison.ahead_by !== 1 || commit.sha !== headSha || prCommitCount !== 1) {
    reasons.push("not-single-commit");
  } else if (
    typeof mergeBaseSha !== "string" ||
    !isSha(mergeBaseSha) ||
    !Array.isArray(commit.parents) ||
    commit.parents.length !== 1 ||
    commit.parents[0]?.sha !== mergeBaseSha
  ) {
    reasons.push("commit-not-on-base");
  } else if (
    commit.commit?.author?.email !== BOT_EMAIL ||
    commit.commit?.committer?.email !== BOT_EMAIL
  ) {
    reasons.push("non-robot-commit");
  }

  if (!files.length) reasons.push("empty-diff");
  for (const filename of DIGITS_ONLY_PATHS) {
    if (files.includes(filename) && !digitsOnlyFiles.includes(filename)) {
      reasons.push(documentReason(filename, "readme-not-digits-only"));
    }
  }
  if (
    files.some(
      (file) =>
        !DIGITS_ONLY_PATHS.includes(file) &&
        !families.some((family) => categoryOf(file, family) !== null)
    )
  ) {
    reasons.push("non-derived-file");
  }
  if (files.some((file) => isProtectedPath(file, config.protectedPaths))) {
    reasons.push("protected-file");
  }
  if (releaseFreezeOpen !== false) reasons.push("release-freeze");
  if (baseRedOpen !== false) reasons.push("base-red");

  if (!isSha(headSha) || checksHeadSha !== headSha) reasons.push("checks-head-mismatch");
  for (const [gate] of GATES) {
    if (checks[gate] !== "success") reasons.push(`${gate} has no successful current check`);
  }

  const labelNames = new Set(labels.map((label) => label.toLowerCase()));
  if (labelNames.has(QUEUE_LABEL)) reasons.push("already-labeled");
  if (config.blockLabels.some((label) => labelNames.has(label.toLowerCase()))) {
    reasons.push("blocking-label");
  }
  return { apply: reasons.length === 0, reasons };
}

function gh(operation, args, env, encoding = "utf8") {
  try {
    return execFileSync("gh", args, {
      env,
      encoding,
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 32 * 1024 * 1024,
    });
  } catch {
    throw new AutolandError(`GitHub CLI failed to ${operation}.`);
  }
}

function readDocumentAt(read, raw, filename, sha) {
  const endpoint = `contents/${filename.split("/").map(encodeURIComponent).join("/")}?ref=${sha}`;
  let contents;
  try {
    contents = read(
      "read the base document",
      endpoint,
      "--header",
      "Accept: application/vnd.github.object+json"
    );
  } catch {
    return { reason: "unavailable" };
  }
  if (contents?.type !== "file" || !Number.isSafeInteger(contents.size) || contents.size < 0) {
    return { reason: "unavailable" };
  }
  if (contents.size > MAX_DOC_BYTES) return { reason: "too-large" };
  if (contents.truncated) return { reason: "incomplete" };
  if (contents.size === 0) return { reason: "empty" };

  let bytes;
  if (contents.encoding === "base64" && typeof contents.content === "string") {
    const encoded = contents.content.replace(/[\r\n]/g, "");
    bytes = Buffer.from(encoded, "base64");
    if (bytes.toString("base64") !== encoded) return { reason: "incomplete" };
  } else if (contents.encoding === "none") {
    // The Contents API provides metadata without base64 for larger files.
    try {
      bytes = raw("read the raw base document", endpoint);
    } catch {
      return { reason: "unavailable" };
    }
  }
  if (bytes?.length !== contents.size) return { reason: "incomplete" };
  try {
    const text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    return text.trim() ? { text } : { reason: "empty" };
  } catch {
    return { reason: "incomplete" };
  }
}

function pullFields(pr) {
  return {
    state: pr.state?.toUpperCase(),
    isDraft: pr.draft,
    headBranch: pr.head?.ref,
    headRepository: pr.head?.repo?.full_name,
    baseBranch: pr.base?.ref,
    author: pr.user?.login,
    labels: pr.labels.map(({ name }) => name),
    headSha: pr.head?.sha,
    prCommitCount: pr.commits,
  };
}

function report(number, decision, outcome = "") {
  const target = number ? `PR #${number}` : HEAD_BRANCH;
  console.log(`${target} apply=${decision.apply} ${decision.reasons.join(", ") || "eligible"}`);
  if (outcome) console.log(outcome);
  return 0;
}

function main() {
  const { values } = parseArgs({
    options: { "dry-run": { type: "boolean" }, pr: { type: "string" } },
  });
  if (values.pr !== undefined && !/^[1-9]\d*$/.test(values.pr)) {
    throw new AutolandError("The --pr argument must be a positive pull request number.");
  }

  const repo = `repos/${REPOSITORY}`;
  // Workflow reads use the read-only token. The approver token is scoped to the label write.
  const readEnv = process.env.DERIVED_REFRESH_READ_TOKEN
    ? { ...process.env, GH_TOKEN: process.env.DERIVED_REFRESH_READ_TOKEN }
    : process.env;
  const api = (operation, endpoint, ...args) =>
    gh(operation, ["api", `${repo}/${endpoint}`, ...args], readEnv);
  const read = (operation, endpoint, ...args) => JSON.parse(api(operation, endpoint, ...args));
  const raw = (operation, endpoint) =>
    gh(
      operation,
      ["api", `${repo}/${endpoint}`, "--header", "Accept: application/vnd.github.raw+json"],
      readEnv,
      "buffer"
    );
  const pages = (operation, endpoint) =>
    JSON.parse(api(operation, endpoint, "--paginate", "--slurp"));

  const config = loadConfig();
  if (config.label !== QUEUE_LABEL) throw new AutolandError("The queue label has changed.");
  const number =
    values.pr ??
    pages("list robot pull requests", `pulls?state=open&head=cheaper-inference%3A${HEAD_BRANCH}`)
      .flat()
      .find((pr) => pr.head?.repo?.full_name?.toLowerCase() === REPOSITORY.toLowerCase())?.number;
  if (!number) return report(null, { apply: false, reasons: ["no-open-robot-pr"] });

  const pr = read("read the pull request", `pulls/${number}`);
  const entries = pages("list the pull request files", `pulls/${number}/files?per_page=100`).flat();
  if (entries.length !== pr.changed_files) {
    return report(number, { apply: false, reasons: ["incomplete-file-list"] });
  }
  const files = entries.flatMap(({ filename, previous_filename }) =>
    previous_filename ? [filename, previous_filename] : [filename]
  );
  const modifiedDigitsOnlyFiles = entries.filter(
    (entry) =>
      DIGITS_ONLY_PATHS.includes(entry.filename) &&
      !entry.previous_filename &&
      entry.status === "modified"
  );
  const baseSha = pr.base?.sha;
  const headSha = pr.head?.sha;
  const hasBaseSha = typeof baseSha === "string" && isSha(baseSha);
  if (modifiedDigitsOnlyFiles.length && !hasBaseSha) {
    const entry =
      modifiedDigitsOnlyFiles.find(({ filename }) => filename === "README.md") ??
      modifiedDigitsOnlyFiles[0];
    return report(number, {
      apply: false,
      reasons: [documentReason(entry.filename, "base-readme-unavailable")],
    });
  }
  let comparison;
  if (hasBaseSha && typeof headSha === "string" && isSha(headSha)) {
    try {
      // Two entries are enough to detect a non-singleton list, even on a paginated response.
      comparison = read(
        "compare the base and head commits",
        `compare/${baseSha}...${headSha}?per_page=2`
      );
    } catch {
      // The comparison provides both the commit shape and the merge base for digits-only hunks.
    }
  }
  if (!comparison || typeof comparison !== "object" || Array.isArray(comparison)) {
    return report(number, { apply: false, reasons: [unavailableComparisonReason(files)] });
  }

  const digitsOnlyFiles = [];
  const mergeBaseSha = comparison.merge_base_commit?.sha;
  for (const entry of modifiedDigitsOnlyFiles) {
    const { filename, patch } = entry;
    const base = readDocumentAt(read, raw, filename, baseSha);
    if (base.reason) {
      return report(number, {
        apply: false,
        reasons: [documentReason(filename, `base-readme-${base.reason}`)],
      });
    }
    const isSvg = DIGITS_ONLY_SVGS.includes(filename);
    const frozenLines = isSvg ? frozenSvgLines(base.text) : frozenReadmeLines(base.text);
    const isDigitEdit = isSvg ? isSvgDigitEdit : isReadmeDigitEdit;
    if (!isDigitsOnlyPatch(patch, entry, frozenLines, isDigitEdit)) continue;

    // PR hunks are relative to the merge base. Verify the document is identical on both bases.
    if (typeof mergeBaseSha !== "string" || !isSha(mergeBaseSha)) {
      return report(number, { apply: false, reasons: [unavailableComparisonReason(files)] });
    }
    if (mergeBaseSha !== baseSha) {
      const ancestor = readDocumentAt(read, raw, filename, mergeBaseSha);
      if (ancestor.reason || ancestor.text !== base.text) {
        return report(number, {
          apply: false,
          reasons: [documentReason(filename, "readme-diff-base-mismatch")],
        });
      }
    }
    digitsOnlyFiles.push(filename);
  }

  const branches = api(
    "list release branches",
    "branches?per_page=100",
    "--paginate",
    "--jq",
    ".[].name"
  );
  const latestRelease = branches
    .split("\n")
    .filter((branch) => RELEASE_BRANCH.test(branch))
    .sort(new Intl.Collator("en", { numeric: true }).compare)
    .at(-1);

  const issues = api(
    "list open issues",
    "issues?state=open&per_page=100",
    "--paginate",
    "--jq",
    '.[] | select(has("pull_request") | not) | {title, labels: [.labels[].name]} | @json'
  )
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));

  const fields = pullFields(pr);
  const checks = {};
  if (isSha(fields.headSha) && fields.headBranch === HEAD_BRANCH) {
    const query = new URLSearchParams({
      branch: HEAD_BRANCH,
      event: "pull_request",
      head_sha: fields.headSha,
      per_page: "100",
    });
    for (const [gate, workflow] of GATES) {
      const newest = pages("list gate workflow runs", `actions/workflows/${workflow}/runs?${query}`)
        .flatMap((page) => page.workflow_runs)
        .filter((run) => run.head_sha === fields.headSha)
        .sort((a, b) => b.id - a.id)[0];
      if (!newest) continue;
      const jobs = pages(
        "list gate jobs",
        `actions/runs/${newest.id}/attempts/${newest.run_attempt}/jobs?per_page=100`
      ).flatMap((page) => page.jobs);
      const matching = jobs.filter((job) => job.name === gate);
      if (matching.length === 1 && matching[0].status === "completed") {
        checks[gate] = matching[0].conclusion;
      }
    }
  }

  const input = {
    ...fields,
    repository: REPOSITORY,
    latestRelease,
    files,
    digitsOnlyFiles,
    comparison,
    checksHeadSha: fields.headSha,
    checks,
    releaseFreezeOpen: issues.some((issue) => issue.labels.includes("release-freeze")),
    baseRedOpen: issues.some(
      (issue) => issue.title === `🔴 Release branch not green: ${fields.baseBranch}`
    ),
    config,
    families: loadFamilies(),
  };
  const decision = decideAutoland(input);
  if (!decision.apply) return report(number, decision);
  if (values["dry-run"] || process.env.DERIVED_REFRESH_AUTOLAND !== "true") {
    return report(number, decision, "Dry run. No label applied.");
  }

  const actor = JSON.parse(gh("verify the label token identity", ["api", "user"], process.env));
  if (!isApprover(config, actor.login)) {
    return report(number, { apply: false, reasons: ["label-token-is-not-an-approver"] });
  }
  const current = read("verify the current pull request head", `pulls/${number}`);
  if (current.head?.sha !== fields.headSha) {
    return report(number, { apply: false, reasons: ["head-changed"] });
  }
  if (current.base?.sha !== pr.base?.sha || current.changed_files !== pr.changed_files) {
    return report(number, { apply: false, reasons: ["diff-changed"] });
  }
  const final = decideAutoland({ ...input, ...pullFields(current) });
  if (!final.apply) return report(number, final);

  gh(
    "apply the queue label",
    ["pr", "edit", String(number), "--repo", REPOSITORY, "--add-label", QUEUE_LABEL],
    process.env
  );
  // The label approves whatever head the pull request has now. Withdraw it unless that head is the
  // examined one, including when the pull request cannot be read back.
  const removeLabel = () => {
    try {
      gh(
        "remove the queue label",
        ["pr", "edit", String(number), "--repo", REPOSITORY, "--remove-label", QUEUE_LABEL],
        process.env
      );
    } catch {
      throw new AutolandError(
        `The omni-queue label may remain on an unexamined head for PR #${number}.`
      );
    }
  };
  let labeled;
  try {
    labeled = read("verify the pull request after labeling", `pulls/${number}`);
  } catch {
    // Handled below as an unreadable pull request.
  }
  if (
    typeof labeled?.head?.sha !== "string" ||
    !isSha(labeled.head.sha) ||
    !["open", "closed"].includes(labeled.state) ||
    typeof labeled.base?.ref !== "string" ||
    !labeled.base.ref
  ) {
    removeLabel();
    throw new AutolandError(
      `Could not verify PR #${number} after labeling. Removed the omni-queue label.`
    );
  }
  if (
    labeled.head.sha !== fields.headSha ||
    labeled.state !== "open" ||
    labeled.base.ref !== fields.baseBranch
  ) {
    removeLabel();
    return report(
      number,
      { apply: false, reasons: ["head-changed-after-label"] },
      `::warning::Removed the omni-queue label from PR #${number}. ` +
        "The head or base branch changed, or the PR closed after labeling."
    );
  }
  return report(number, final, "Applied the omni-queue label.");
}

if (isMainModule(import.meta.url)) {
  try {
    process.exitCode = main();
  } catch (error) {
    const message =
      error instanceof AutolandError
        ? error.message
        : "Could not read the configuration, arguments or GitHub response.";
    console.error(`Derived refresh autoland failed. ${message}`);
    process.exitCode = 2;
  }
}
