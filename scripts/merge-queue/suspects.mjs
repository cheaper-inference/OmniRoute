// scripts/merge-queue/suspects.mjs — M14. Suspected culprits of a red candidate, as a HINT.
//
// When a candidate turns red and is classified red because of its PRs (classify.classifyRed →
// "pr-red", after the re-run), the tick names, per failed job, the PR(s) the job's failure points
// at, and records them in the "checks-red" event (field `suspects`). Nothing acts on it: no label,
// no withdrawal, no change to the order of the bisection. It only saves the person who reads the
// dashboard the trip to the job log.
//
// The ladder (the first rule that accuses anyone answers; none = silence):
//   R1   a repository path the failure message cites is a file of the PR;
//   R2   the PR changes the test file that failed;
//   R3s  a path literal that the failing test names in its own source (module level plus the
//        top-level test blocks that failed), naming a file or a module of the PR (a directory
//        does not count: "strict");
//   R4   a route literal of a failing Playwright spec resolves to a route folder of src/app that
//        holds a file of the PR.
// Measured offline on the red batches of 2026-11-25..29 (docs/ops/OMNI_QUEUE.md): 7 of 8 culprit
// jobs named the culprit alone, no wrong accusation, the 4 controls silent; on GREEN batches the
// same tests accuse someone in 6.4% of the pairs, which is why this is a hint and never an action.
//
// Pure, apart from collectSuspects, which only calls the readers it is given. The check run
// annotations do not name the test ("Process completed with exit code 1"): the test and the
// messages come from the job log. Path literals are read with the grammar of
// scripts/quality/lib/pathLiteralEdges.mjs and scripts/quality/select-doc-pinned-tests.mjs,
// copied here because the queue's workflow checks out scripts/merge-queue only.

import path from "node:path";

/** The rules, in the order the ladder climbs them. */
export const SUSPECT_RULES = Object.freeze(["R1", "R2", "R3s", "R4"]);

/**
 * What one red candidate may cost: at most `jobs` failed jobs read (more = no suspects), the
 * last `tailBytes` of each job log kept out of at most `logBytes` read, at most `sources` test
 * sources read, the src/app tree read once at most (R4 only), all within `timeoutMs`.
 */
export const SUSPECT_BUDGET = Object.freeze({
  jobs: 4,
  sources: 10,
  logBytes: 64 * 1024 * 1024,
  tailBytes: 1024 * 1024,
  timeoutMs: 60_000,
});

/** Most characters of the failure excerpt kept from one job log (its end). */
export const EXCERPT_MAX_CHARS = 64 * 1024;
/** Most characters of the evidence a suspect carries. */
export const EVIDENCE_MAX_CHARS = 160;

/** A budget rule kept the suspects from being computed. */
export class SuspectBudgetError extends Error {
  constructor(message) {
    super(message);
    this.name = "SuspectBudgetError";
  }
}

// ───────────────────────────── the job log ─────────────────────────────

const TIMESTAMP_RE = /^﻿?\d{4}-\d\d-\d\dT[\d:.]{1,32}Z ?/;
const ANSI_RE = /\u001b\[[0-9;?]{0,32}[ -/]{0,8}[@-~]/g;
const WORKSPACE_RE = /(?:file:\/\/)?\/home\/runner\/work\/[\w.-]{1,100}\/[\w.-]{1,100}\//g;
const TEST_FILE_RE = /\.(?:test|spec)\.[cm]?[jt]sx?$/;
const SPEC_FILE_RE = /\.spec\.[cm]?[jt]sx?$/;
const DIGITS_RE = /^\d{1,9}$/;
const LEADING_DIGITS_RE = /^\d{1,9}/;
const PROGRESS_RE = /^\[\d{1,6}\/\d{1,6}\]/;
const PLAYWRIGHT_FAILURE_RE = /^\d{1,6}\) \[[^\]]{1,100}\] › /;
const PLAYWRIGHT_SUMMARY_RE = /^\d{1,9} (?:failed|flaky)$/;
const DURATION_RE = / \(\d{1,12}(?:\.\d{1,12})?m?s\)$/;
const RETRY_RE = /\s{0,4}\(retry #\d{1,4}\)$/;
const PASS_MARKS = new Set(["✔", "▶", "﹣", "ℹ"]);

const cleanLine = (line) => line.replace(TIMESTAMP_RE, "").replace(ANSI_RE, "");
const startsWithSpace = (line) => /^\s/.test(line);
const isFailLine = (line) => {
  const text = line.trimStart();
  return text.startsWith("✖ ") && !text.startsWith("✖ failing tests:");
};
const isPassLine = (line) => PASS_MARKS.has(line.trimStart()[0]);
const isProgressLine = (line) => PROGRESS_RE.test(line.trimStart());

/**
 * What a red job left in its log: each "✖" line of the Node test runner with the error lines
 * around it (not the tests that passed), the failure block of the Playwright reporter and the
 * lines before each "##[error]". At most EXCERPT_MAX_CHARS characters, from its end. An Azure
 * error document (a log GitHub no longer has) gives "".
 * @param {string} logText
 * @param {{before?: number, after?: number, tail?: number}} [opts]
 * @returns {string}
 */
export function extractExcerpt(logText, { before = 15, after = 60, tail = 25 } = {}) {
  const text = String(logText ?? "");
  if (/^﻿?<\?xml/.test(text)) return "";
  const lines = text.split(/\r?\n/).map(cleanLine);
  const keep = new Set();
  const keepRange = (from, to, accept) => {
    for (let j = Math.max(0, from); j < Math.min(lines.length, to); j++) {
      if (accept(lines[j])) keep.add(j);
    }
  };
  lines.forEach((line, i) => {
    if (isFailLine(line)) {
      keepRange(i - before, i, (l) => !isPassLine(l));
      keep.add(i);
      // The error detail comes indented; a line without indentation is another test's output.
      for (let j = i + 1; j < Math.min(lines.length, i + 1 + after); j++) {
        const next = lines[j];
        if ((next.trim() && !startsWithSpace(next)) || isPassLine(next) || isFailLine(next)) break;
        keep.add(j);
      }
    }
    if (line.startsWith("##[error]")) {
      keepRange(i - tail, i + 1, (l) => !isPassLine(l) && !isProgressLine(l));
    }
    if (startsWithSpace(line) && PLAYWRIGHT_FAILURE_RE.test(line.trimStart())) {
      for (let j = i; j < Math.min(lines.length, i + 45); j++) {
        if (lines[j].trim() && !startsWithSpace(lines[j])) break;
        keep.add(j);
      }
    }
    if (startsWithSpace(line) && PLAYWRIGHT_SUMMARY_RE.test(line.trim())) {
      keepRange(i, i + 6, () => true);
    }
  });
  const excerpt = [...keep]
    .sort((a, b) => a - b)
    .map((i) => lines[i])
    .join("\n");
  return excerpt.length > EXCERPT_MAX_CHARS ? excerpt.slice(-EXCERPT_MAX_CHARS) : excerpt;
}

/** "path:12:3" → {file: "path", line: 12}; null when the last two parts are not numbers. */
function splitLocation(text, { strictColumn = true } = {}) {
  const parts = String(text).split(":");
  if (parts.length < 3) return null;
  const column = parts.at(-1);
  const line = parts.at(-2);
  const columnOk = strictColumn ? DIGITS_RE.test(column) : LEADING_DIGITS_RE.test(column);
  if (!columnOk || !DIGITS_RE.test(line)) return null;
  return { file: parts.slice(0, -2).join(":"), line: Number(line) };
}

/** The title of a "✖ title (1.2ms)" line, or null. */
function failTitle(line) {
  const text = String(line ?? "").trim();
  if (!text.startsWith("✖ ")) return null;
  return text.slice(2).replace(DURATION_RE, "");
}

/** `text` without trailing characters of `chars`. */
function trimEndChars(text, chars) {
  let end = text.length;
  while (end > 0 && chars.includes(text[end - 1])) end -= 1;
  return text.slice(0, end);
}

const PATH_SEPARATOR_RE = /[^\w.@()[\]/-]+/;
const LOCATION_SEPARATOR_RE = /[^\w.@()[\]/:-]+/;
const PATH_START_RE = /[\w.@]/;
const ROOT_FILE_BODY_RE = /^[A-Za-z][\w.-]*$/;
const ROOT_FILE_EXTENSIONS = new Set([
  "md",
  "json",
  "yml",
  "yaml",
  "mjs",
  "cjs",
  "js",
  "ts",
  "tsx",
  "toml",
  "txt",
  "svg",
  "sh",
  "sql",
]);
const TRAILING_PUNCTUATION = ".,:;)'\"]";
const NOT_REPO_ROOTS = new Set(["node", "http", "https", "file"]);

/**
 * The repository-like paths of one token of path characters: from its first character that may
 * start a path (one "/" before it kept), up to an empty segment; only when a "/" follows.
 */
function pathsOfToken(token) {
  const found = [];
  token.split(/\/{2,}/).forEach((piece, index) => {
    let text = index > 0 ? `/${piece}` : piece;
    text = trimEndChars(text, "/");
    let start = 0;
    while (start < text.length && !PATH_START_RE.test(text[start])) start += 1;
    if (start >= text.length) return;
    if (start > 0 && text[start - 1] === "/") start -= 1;
    const candidate = text.slice(start);
    if (candidate.slice(1).includes("/")) found.push(candidate);
  });
  return found;
}

/** A root file a token names on its own ("AGENTS.md"), or null. */
function rootFileOfToken(token) {
  let start = 0;
  while (start < token.length && "()[]@".includes(token[start])) start += 1;
  const text = trimEndChars(token.slice(start), TRAILING_PUNCTUATION);
  if (!ROOT_FILE_BODY_RE.test(text)) return null;
  const dot = text.lastIndexOf(".");
  return dot > 0 && ROOT_FILE_EXTENSIONS.has(text.slice(dot + 1)) ? text : null;
}

/**
 * What a job's failure text says: the test files that failed (with the titles and the source
 * lines of their failures, when it names them) and the repository paths it cites.
 * @param {string} excerpt
 * @returns {{tests: {file: string, titles: string[], lines: number[]}[], cited: string[]}}
 */
export function parseFailure(excerpt) {
  // Playwright progress lines ("[14/17] … › spec › title") name tests that PASSED.
  const lines = String(excerpt ?? "")
    .replace(WORKSPACE_RE, "")
    .split("\n")
    .filter((line) => !isProgressLine(line));
  const tests = new Map();
  const ensure = (file) => {
    if (!tests.has(file)) tests.set(file, { file, titles: new Set(), lines: new Set() });
    return tests.get(file);
  };
  lines.forEach((line, i) => {
    const text = line.trim();
    if (text.startsWith("test at ")) {
      const location = splitLocation(text.slice("test at ".length));
      if (location && !/\s/.test(location.file) && TEST_FILE_RE.test(location.file)) {
        const test = ensure(location.file);
        const title = failTitle(lines[i + 1]);
        if (title && !TEST_FILE_RE.test(title)) test.titles.add(title);
        return; // the line:column of "test at" is the transpiled source's
      }
    }
    if (text.startsWith("✖ ")) {
      const end = text.indexOf(" (");
      const file = end > 2 ? text.slice(2, end) : "";
      if (!/\s/.test(file) && TEST_FILE_RE.test(file)) ensure(file);
    }
    // Playwright: "… › tests/e2e/x.spec.ts:12:3 › title (retry #1)"
    const parts = line.split("›");
    for (let k = 1; k < parts.length - 1; k++) {
      if (!startsWithSpace(parts[k]) || !/\s$/.test(parts[k])) continue;
      const location = splitLocation(parts[k].trim());
      if (!location || /\s/.test(location.file) || !TEST_FILE_RE.test(location.file)) continue;
      const test = ensure(location.file);
      test.titles.add(
        parts
          .slice(k + 1)
          .join("›")
          .trim()
          .replace(RETRY_RE, "")
          .trim()
      );
      test.lines.add(location.line);
    }
    // Any "<test file>:12:3" (a stack frame, an assertion location).
    for (const token of line.split(LOCATION_SEPARATOR_RE)) {
      const pieces = token.split(":");
      for (let j = 0; j + 2 < pieces.length; j++) {
        const at = pieces[j].search(PATH_START_RE);
        const file = at < 0 ? "" : pieces[j].slice(at);
        if (!TEST_FILE_RE.test(file) || !DIGITS_RE.test(pieces[j + 1])) continue;
        if (!LEADING_DIGITS_RE.test(pieces[j + 2])) continue;
        ensure(file).lines.add(Number(pieces[j + 1]));
      }
    }
  });
  const cited = new Set();
  for (const token of lines.join("\n").split(PATH_SEPARATOR_RE)) {
    if (!token) continue;
    for (const raw of pathsOfToken(token)) {
      const file = trimEndChars(raw, TRAILING_PUNCTUATION);
      if (!file.includes("/") || file.includes("node_modules/")) continue;
      if (NOT_REPO_ROOTS.has(file.split("/")[0])) continue;
      cited.add(file);
    }
    if (!token.includes("/")) {
      const rootFile = rootFileOfToken(token);
      if (rootFile) cited.add(rootFile);
    }
  }
  for (const file of tests.keys()) cited.delete(file);
  return {
    tests: [...tests.values()].map((t) => ({
      file: t.file,
      titles: [...t.titles],
      lines: [...t.lines].sort((a, b) => a - b),
    })),
    cited: [...cited],
  };
}

// ───────────────────────────── path literals of a source ─────────────────────────────
// pathLiteralCandidates: scripts/quality/lib/pathLiteralEdges.mjs; literalTargets and
// normalizeRepoPath: scripts/quality/select-doc-pinned-tests.mjs (PR #21581). Same grammar.

const MAX_LITERAL_LENGTH = 300;
const WORD_CHAR_RE = /[A-Za-z0-9_$]/;
const WHITESPACE_RE = /\s/;
const MODULE_FILE_RE = /\.[cm]?[jt]sx?$/;
const ALIASES = [
  ["@omniroute/open-sse/", "open-sse/"],
  ["@/", "src/"],
];
// Bounded whitespace: two adjacent unbounded \s* around the optional "(" would backtrack.
const IMPORT_SPECIFIER_RE = /\b(?:from|import|require)\s{0,16}\(?\s{0,16}(["'])([^"'\n]+)\1/g;
// The static text between a backtick and the first interpolation of a template.
const TEMPLATE_PREFIX_RE = /\x60([^\x60$\\\n]*)\$\{/g;

function quotedToken(code, start) {
  const quote = code[start];
  let end = start + 1;
  while (end < code.length && code[end] !== "\n") {
    if (code[end] === quote) {
      const value = end - start - 1 <= MAX_LITERAL_LENGTH ? code.slice(start + 1, end) : null;
      return {
        kind: "literal",
        start,
        end: end + 1,
        quote,
        value: quote === "\x60" && value?.includes("${") ? null : value,
      };
    }
    // An escape keeps its raw spelling; an oversized string is consumed in full so that a quote
    // inside it never starts a second, shorter candidate.
    end += code[end] === "\\" && code[end + 1] !== "\n" ? 2 : 1;
  }
  return { kind: "literal", start, end, quote, value: null };
}

function codeTokens(code) {
  const tokens = [];
  let cursor = 0;
  while (cursor < code.length) {
    const start = cursor;
    const char = code[cursor];
    if (WHITESPACE_RE.test(char)) {
      cursor += 1;
    } else if ("\"'\x60".includes(char)) {
      const token = quotedToken(code, cursor);
      tokens.push(token);
      cursor = token.end;
    } else if (WORD_CHAR_RE.test(char)) {
      cursor += 1;
      while (cursor < code.length && WORD_CHAR_RE.test(code[cursor])) cursor += 1;
      tokens.push({ kind: "word", value: code.slice(start, cursor), start, end: cursor });
    } else {
      cursor += 1;
      tokens.push({ kind: "punctuation", value: char, start, end: cursor });
    }
  }
  return tokens;
}

function isImportSpecifier(tokens, index) {
  const token = tokens[index];
  if (token.kind !== "literal" || token.quote === "\x60") return false;
  const previous = tokens[index - 1];
  if (previous?.kind === "word") {
    return previous.value === "from" || (previous.value === "import" && previous.end < token.start);
  }
  const callee = tokens[index - 2];
  return (
    previous?.kind === "punctuation" &&
    previous.value === "(" &&
    callee?.kind === "word" &&
    (callee.value === "require" || callee.value === "import") &&
    callee.end === previous.start
  );
}

function joinedLiteralParts(tokens, openIndex) {
  const parts = [];
  let depth = 1;
  for (let index = openIndex + 1; index < tokens.length; index += 1) {
    const token = tokens[index];
    if (token.kind === "literal") {
      if (token.value) parts.push(token.value);
      continue;
    }
    if (token.value === "(") depth += 1;
    if (token.value === ")") depth -= 1;
    if (depth === 0) return parts;
    // One nested pair at most, e.g. process.cwd().
    if (depth > 2) return [];
  }
  return [];
}

/** String literals of a source minus import specifiers, plus joined join/resolve arguments. */
function pathLiteralCandidates(code) {
  const tokens = codeTokens(code);
  tokens.forEach((token, index) => {
    if (isImportSpecifier(tokens, index)) token.value = null;
  });
  const candidates = new Set(
    tokens.filter((token) => token.kind === "literal" && token.value).map((token) => token.value)
  );
  tokens.forEach((token, index) => {
    if (token.kind !== "word" || (token.value !== "join" && token.value !== "resolve")) return;
    const opening = tokens[index + 1];
    if (opening?.kind !== "punctuation" || opening.value !== "(" || token.end !== opening.start) {
      return;
    }
    const parts = joinedLiteralParts(tokens, index + 1);
    if (parts.length > 1) candidates.add(path.posix.join(...parts));
  });
  return candidates;
}

/** Root-relative POSIX form of a path; "" when blank, absolute, the root or outside it. */
function normalizeRepoPath(raw) {
  const text = String(raw ?? "")
    .trim()
    .replace(/\\/g, "/");
  if (!text || text.startsWith("/")) return "";
  const normalized = trimEndChars(path.posix.normalize(text), "/");
  if (normalized === "." || normalized === ".." || normalized.startsWith("../")) return "";
  return normalized;
}

/**
 * Root-relative paths the literals of a module can name: path literals, import specifiers and
 * the static directory of a template with interpolation, each read module-relative and
 * root-relative.
 * @param {string} file root-relative module path
 * @param {string} code its source
 * @returns {Set<string>}
 */
export function literalTargets(file, code) {
  const targets = new Set();
  const directory = path.posix.dirname(file);
  const add = (raw) => {
    let literal = raw.replace(/\\/g, "/");
    const alias = ALIASES.find(([prefix]) => literal.startsWith(prefix) && literal !== prefix);
    if (alias) literal = alias[1] + literal.slice(alias[0].length);
    if (literal.startsWith("/")) return;
    for (const target of [
      normalizeRepoPath(`${directory}/${literal}`),
      normalizeRepoPath(literal),
    ]) {
      if (target) targets.add(target);
    }
  };
  for (const candidate of pathLiteralCandidates(code)) add(candidate);
  for (const [, , specifier] of code.matchAll(IMPORT_SPECIFIER_RE)) add(specifier);
  for (const [, prefix] of code.matchAll(TEMPLATE_PREFIX_RE)) {
    const end = prefix.lastIndexOf("/");
    if (end > 0) add(prefix.slice(0, end));
  }
  return targets;
}

// ───────────────────────────── the failing blocks of a test source ─────────────────────────────

const BLOCK_START_RE = /^(?:await\s{1,8})?(?:test|it|describe|suite)(?:\.\w{1,40}){0,4}\(/;

/**
 * Top-level blocks of a Prettier-formatted test source: from a "test(" / "describe(" / "it(" line
 * at column 0 to the first later line that closes at column 0.
 */
function topLevelBlocks(code) {
  const lines = code.split("\n");
  const blocks = [];
  let i = 0;
  while (i < lines.length) {
    if (!BLOCK_START_RE.test(lines[i])) {
      i += 1;
      continue;
    }
    let end = i;
    const head = lines[i].trimEnd();
    const closesHere = head.endsWith(")") || head.endsWith(");");
    if (!closesHere || "({[,".includes(head.at(-1))) {
      end = lines.length - 1;
      for (let j = i + 1; j < lines.length; j++) {
        if (lines[j] && ")}]".includes(lines[j][0])) {
          end = j;
          break;
        }
      }
    }
    blocks.push({ start: i + 1, end: end + 1 });
    i = end + 1;
  }
  return blocks;
}

/**
 * The source reduced to its module level plus the top-level block(s) where the test failed (by
 * source line, else by title); the source as it is when neither finds a block. Other blocks are
 * blanked, line numbers kept.
 */
export function scopedSource(code, test) {
  const blocks = topLevelBlocks(code);
  const lines = code.split("\n");
  let failing = blocks.filter((b) => test.lines.some((n) => n >= b.start && n <= b.end));
  if (!failing.length) {
    failing = blocks.filter((b) => {
      const body = lines.slice(b.start - 1, b.end).join("\n");
      return test.titles.some((title) => title && body.includes(title));
    });
  }
  if (!failing.length) return code;
  const drop = new Set();
  for (const b of blocks) {
    if (failing.includes(b)) continue;
    for (let n = b.start; n <= b.end; n++) drop.add(n);
  }
  return lines.map((line, i) => (drop.has(i + 1) ? "" : line)).join("\n");
}

// ───────────────────────────── routes of src/app ─────────────────────────────

const ROUTE_FILE_RE = /\/(?:page|route)\.[cm]?[jt]sx?$/;
const ROUTE_CHAR_RE = /[A-Za-z0-9_[\]/-]/;
const ROUTE_OPENERS = "\"'\x60}";
const ROUTE_CLOSERS = "\"'\x60?#$";

const isGroupSegment = (s) => (s.startsWith("(") && s.endsWith(")")) || s.startsWith("@");
const isDynamicSegment = (s) => s.startsWith("[") && s.endsWith("]");

/**
 * Index of the route folders of src/app (a folder with a page.* or route.*): `resolve(route)`
 * gives the folders a URL path can open (route groups and parallel slots skipped, a dynamic
 * segment matching any), `nearest(file)` the route folder that holds a file.
 * @param {string[]} appFiles paths under src/app
 */
export function buildRouteIndex(appFiles) {
  const routeDirs = new Set();
  for (const file of appFiles) {
    if (ROUTE_FILE_RE.test(file)) routeDirs.add(path.posix.dirname(file));
  }
  const entries = [...routeDirs].map((dir) => ({
    dir,
    segments: dir
      .split("/")
      .slice(2)
      .filter((s) => !isGroupSegment(s)),
  }));
  const resolve = (route) => {
    const want = route.split("/").filter(Boolean);
    return entries
      .filter(
        (e) =>
          e.segments.length === want.length &&
          e.segments.every((s, i) => s === want[i] || isDynamicSegment(s))
      )
      .map((e) => e.dir);
  };
  const nearest = (file) => {
    for (
      let dir = path.posix.dirname(file);
      dir.startsWith("src/app");
      dir = path.posix.dirname(dir)
    ) {
      if (routeDirs.has(dir)) return dir;
    }
    return null;
  };
  return { resolve, nearest, size: routeDirs.size };
}

/**
 * URL paths a source spells as literals: "/seg/seg" right after a quote, a backtick or "}",
 * up to a quote, "?", "#", "$", a "/" or the end of the line (the longest such prefix).
 */
export function routeLiterals(code) {
  const routes = [];
  for (let i = 0; i < code.length; i++) {
    if (!ROUTE_OPENERS.includes(code[i]) || code[i + 1] !== "/") continue;
    let end = i + 1;
    while (end < code.length && ROUTE_CHAR_RE.test(code[end])) end += 1;
    const run = code.slice(i + 1, end);
    const terminator = code[end];
    const segments = run.split("/").slice(1);
    let best = 0;
    let taken = 0;
    while (taken < segments.length && segments[taken] !== "") {
      taken += 1;
      // A prefix that a "/" follows is a route; the whole run only before a closer.
      const closed =
        terminator === undefined || terminator === "\n" || ROUTE_CLOSERS.includes(terminator);
      if (taken < segments.length || closed) best = taken;
    }
    if (best) routes.push(`/${segments.slice(0, best).join("/")}`);
  }
  return routes;
}

// ───────────────────────────── the rules ─────────────────────────────

const stripExtension = (file) => file.replace(MODULE_FILE_RE, "");
const clip = (text) =>
  text.length > EVIDENCE_MAX_CHARS ? `${text.slice(0, EVIDENCE_MAX_CHARS - 1)}…` : text;

/** R1: a path the failure cites is a file of the PR. */
function ruleR1(parsed, prs) {
  const hits = [];
  for (const pr of prs) {
    for (const file of pr.files) {
      const cited = parsed.cited.some(
        (c) => c === file || (c.startsWith("/") && c.endsWith(`/${file}`))
      );
      if (cited) hits.push({ pr: pr.number, evidence: `cited: ${file}` });
    }
  }
  return hits;
}

/** R2: the PR changes the test file that failed. */
function ruleR2(parsed, prs) {
  const hits = [];
  for (const pr of prs) {
    for (const test of parsed.tests) {
      if (pr.files.includes(test.file)) {
        hits.push({ pr: pr.number, evidence: `changes the test: ${test.file}` });
      }
    }
  }
  return hits;
}

/** A literal target names a PR file as the file itself or as a module (strict: no directory). */
function namesFile(target, file) {
  if (file === target) return true;
  const bare = stripExtension(file);
  return bare === target || bare === `${target}/index`;
}

/** R3s: a literal of the failing test's scoped source names a file or module of the PR. */
function ruleR3s(parsed, prs, sources) {
  const hits = [];
  for (const test of parsed.tests) {
    const full = sources.get(test.file);
    if (typeof full !== "string") continue;
    const targets = literalTargets(test.file, scopedSource(full, test));
    targets.delete(test.file);
    for (const pr of prs) {
      for (const file of pr.files) {
        if (file === test.file) continue;
        if ([...targets].some((target) => namesFile(target, file))) {
          hits.push({ pr: pr.number, evidence: `${test.file} names ${file}` });
        }
      }
    }
  }
  return hits;
}

const isSpec = (file) => SPEC_FILE_RE.test(file) || file.startsWith("tests/e2e/");

/** R4: a route literal of a failing spec opens a route folder of src/app with a PR file. */
function ruleR4(parsed, prs, sources, routes) {
  const hits = [];
  if (!routes) return hits;
  for (const test of parsed.tests) {
    const full = sources.get(test.file);
    if (!isSpec(test.file) || typeof full !== "string") continue;
    const dirs = new Map();
    for (const route of routeLiterals(scopedSource(full, test))) {
      for (const dir of routes.resolve(route)) dirs.set(dir, route);
    }
    for (const pr of prs) {
      for (const file of pr.files) {
        const dir = file.startsWith("src/app/") ? routes.nearest(file) : null;
        if (dir && dirs.has(dir)) {
          hits.push({ pr: pr.number, evidence: `${test.file} opens ${dirs.get(dir)}: ${file}` });
        }
      }
    }
  }
  return hits;
}

/** Whether R4 could use the src/app index for this failure (a failing Playwright spec). */
export function wantsRouteIndex(parsed) {
  return parsed.tests.some((test) => isSpec(test.file));
}

/** The test files whose source R3s / R4 would read for this failure. */
export function sourcesWanted(parsed) {
  return parsed.tests.map((test) => test.file);
}

/**
 * The suspects of ONE failed job: the first rule of the ladder that accuses a PR answers, with
 * every PR it accuses (in batch order) and its first piece of evidence; null = silence.
 * `only` limits the rules tried (collectSuspects tries R1 and R2 before it reads any source).
 * @param {{job: string, parsed: ReturnType<typeof parseFailure>}} failure
 * @param {{number: number, files: string[]}[]} prs   the candidate's PRs, in merge order
 * @param {{sources?: Map<string, string|null>, routes?: ReturnType<typeof buildRouteIndex>|null,
 *          only?: string[]}} [context]
 * @returns {{job: string, rule: string, prs: number[], evidence: string}|null}
 */
export function suspectsForJob(failure, prs, { sources = new Map(), routes = null, only } = {}) {
  const rules = {
    R1: () => ruleR1(failure.parsed, prs),
    R2: () => ruleR2(failure.parsed, prs),
    R3s: () => ruleR3s(failure.parsed, prs, sources),
    R4: () => ruleR4(failure.parsed, prs, sources, routes),
  };
  for (const rule of SUSPECT_RULES) {
    if (only && !only.includes(rule)) continue;
    const hits = rules[rule]();
    if (!hits.length) continue;
    const accused = prs.map((pr) => pr.number).filter((n) => hits.some((hit) => hit.pr === n));
    return { job: failure.job, rule, prs: accused, evidence: clip(hits[0].evidence) };
  }
  return null;
}

/** `promise`, or a rejection once `ms` have passed (the timer never outlives it). */
async function withDeadline(promise, ms) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new SuspectBudgetError(`no answer within ${ms} ms`)), ms);
  });
  try {
    return await Promise.race([promise, deadline]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * The suspects of a red candidate, within `budget` (SUSPECT_BUDGET). Reads, through the readers
 * it is given and nothing else: each failed job's log (`readLog(job)` → its text), the source of
 * the failing tests of the jobs R1 and R2 leave silent (`readSource(path)` → text or null), and,
 * only when a failing Playwright spec is still silent, the files of src/app (`readAppFiles()`).
 * More jobs or sources than the budget, a reader that throws, or the time limit: it throws (the
 * caller records nothing). Returns the jobs that name someone (silent jobs left out).
 * @param {{jobs: {id: number, name: string, annotations?: string}[],
 *          prs: {number: number, files: string[]}[],
 *          readLog: (job: object) => Promise<string>,
 *          readSource: (path: string) => Promise<string|null>,
 *          readAppFiles: () => Promise<string[]>, budget?: typeof SUSPECT_BUDGET}} input
 * @returns {Promise<{suspects: {job: string, rule: string, prs: number[], evidence: string}[],
 *          reads: {logs: number, sources: number, appTree: number}}>}
 */
export function collectSuspects(input) {
  const budget = { ...SUSPECT_BUDGET, ...(input.budget ?? {}) };
  return withDeadline(collect(input, budget), budget.timeoutMs);
}

async function collect({ jobs, prs, readLog, readSource, readAppFiles }, budget) {
  if (jobs.length > budget.jobs) {
    throw new SuspectBudgetError(`${jobs.length} failed jobs, more than ${budget.jobs}`);
  }
  const reads = { logs: 0, sources: 0, appTree: 0 };
  const failures = [];
  for (const job of jobs) {
    reads.logs += 1;
    const text = extractExcerpt(await readLog(job));
    const parsed = parseFailure(job.annotations ? `${text}\n${job.annotations}` : text);
    failures.push({ job: job.name, parsed });
  }
  const results = failures.map((failure) => suspectsForJob(failure, prs, { only: ["R1", "R2"] }));
  const silent = failures.filter((_, i) => !results[i]);
  const wanted = [...new Set(silent.flatMap((failure) => sourcesWanted(failure.parsed)))];
  if (wanted.length > budget.sources) {
    throw new SuspectBudgetError(`${wanted.length} test sources, more than ${budget.sources}`);
  }
  const sources = new Map();
  for (const file of wanted) {
    reads.sources += 1;
    sources.set(file, await readSource(file));
  }
  let routes = null;
  for (const [i, failure] of failures.entries()) {
    if (results[i]) continue;
    results[i] = suspectsForJob(failure, prs, { sources, only: ["R3s"] });
    if (results[i] || !wantsRouteIndex(failure.parsed)) continue;
    if (!routes) {
      reads.appTree += 1;
      routes = buildRouteIndex(await readAppFiles());
    }
    results[i] = suspectsForJob(failure, prs, { sources, routes, only: ["R4"] });
  }
  return { suspects: results.filter(Boolean), reads };
}
