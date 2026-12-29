#!/usr/bin/env node
/**
 * OmniRoute — Docs translation pipeline (hash-based, incremental).
 *
 * Source of truth: `config/i18n.json` (locale list) and the original English
 * markdown files at the repo root (`CLAUDE.md`, `GEMINI.md`, `README.md`, …)
 * plus `docs/*.md`.
 *
 * Targets land in `docs/i18n/<locale>/...` mirroring the source layout, with a
 * header (top H1 + language bar) and an `---` separator before the translated
 * body. This is the same shape the existing `check-docs-sync.mjs` already
 * understands.
 *
 * State: `.i18n-state.json` stores a SHA-256 hash for every source file and
 * for every produced target. Re-runs only retranslate files whose source hash
 * changed or whose target file is missing.
 *
 * Usage (driven by npm scripts in package.json):
 *   npm run i18n:run
 *   npm run i18n:run -- --locale=pt-BR
 *   npm run i18n:run -- --files=CLAUDE.md,docs/ARCHITECTURE.md
 *   npm run i18n:run -- --force
 *   npm run i18n:run:dry
 *   npm run i18n:run -- --adopt   (rebuild .i18n-state.json from disk, no API calls)
 *   npm run i18n:run -- --adopt --targets-only
 *                                 (re-hash only the mirrors on disk, keeping every
 *                                  source_hash — mechanical mirror rewrites stop
 *                                  showing up as `target changed` while genuine
 *                                  source drift is still reported)
 *   npm run i18n:run -- --failures-json=<path>
 *                                 (also write the run summary and the failed
 *                                  (source, locale) units as JSON)
 *
 * Exit codes of a translation run: 0 every work unit translated; 3 (EXIT_PARTIAL) at
 * least one unit translated and at least one failed: the successful mirrors and their
 * state records are written, a failed unit keeps its mirror and its state record exactly
 * as they were; 1 nothing could be translated, or any other error.
 *
 * Backend (configured via env, never committed):
 *   OMNIROUTE_TRANSLATION_API_URL     e.g. https://cloud.omniroute.dev/v1
 *   OMNIROUTE_TRANSLATION_API_KEY     bearer token (kept out of logs)
 *   OMNIROUTE_TRANSLATION_MODEL       e.g. cx/gpt-5.6-sol
 *   OMNIROUTE_TRANSLATION_FALLBACK_MODELS  optional, comma-separated chain tried in order when
 *                                     the model above fails (quota/auth/5xx/timeout), e.g.
 *                                     cmd/deepseek/deepseek-v4.1-flash
 *   OMNIROUTE_TRANSLATION_TIMEOUT_MS  optional, default 60000
 *   OMNIROUTE_TRANSLATION_CONCURRENCY optional, default 4
 *
 * Google engine (scripts/i18n/lib/google-translate.mjs — structure-safe: only text is sent,
 * fences / table rows / code spans are rebuilt from the source):
 *   OMNIROUTE_TRANSLATION_ENGINE      llm (default) | google — `google` needs no LLM env at all
 *   OMNIROUTE_TRANSLATION_GOOGLE_FALLBACK  default on; `0` disables. With the llm engine, a
 *                                     chunk no model could produce (every model and the
 *                                     re-split rejected, or a model error) is translated by
 *                                     Google instead of failing the locale.
 *   OMNIROUTE_TRANSLATION_GOOGLE_API_KEY   optional; official Cloud Translation v2 instead of
 *                                     the keyless web endpoint
 *   OMNIROUTE_TRANSLATION_GOOGLE_CONCURRENCY  parallel Google requests (default 6)
 */

import { promises as fs, existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import crypto from "node:crypto";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { normalizeLocaleText } from "./glossary-normalize.mjs";
import { buildMirrorBar } from "./lib/language-bar.mjs";
import {
  fragmentsToPin,
  pinSourceAnchors,
  readInboundFragments,
  stripPinnedAnchors,
  unresolvedFragments,
} from "./lib/mirror-anchors.mjs";
import { rebaseMirrorPaths, rebasesMirrorOf } from "./lib/mirror-paths.mjs";
import {
  isFallbackWorthy,
  llmCircuit,
  noteLlmFailure,
  noteLlmSuccess,
  resolveModelChain,
  translationEngine as sharedTranslationEngine,
  googleFallbackEnabled as sharedGoogleFallbackEnabled,
} from "./lib/translate-backend.mjs";
import { translateMarkdownWithGoogle } from "./lib/google-translate.mjs";
import { adoptState, mergeAdoptedState, refreshTargetHashes } from "./lib/translation-state.mjs";
import { applyNumericSectionDelta } from "./lib/numeric-section-delta.mjs";
import { realpathSync } from "node:fs";

// ----- .env loader --------------------------------------------------------
// Loads variables from a local `.env` (gitignored) into process.env without
// pulling dotenv as a dependency. Already-set env vars take precedence so the
// shell / CI environment can still override.
(function loadDotEnv() {
  const envPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", ".env");
  if (!existsSync(envPath)) return;
  try {
    const raw = readFileSync(envPath, "utf8");
    for (const rawLine of raw.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eq = line.indexOf("=");
      if (eq <= 0) continue;
      const key = line.slice(0, eq).trim();
      if (!key || process.env[key] !== undefined) continue;
      let value = line.slice(eq + 1);
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  } catch {
    /* ignore — script will fall back to the requireEnv error path */
  }
})();

// Prettier is loaded lazily on first use so the script still runs (with a
// warning) in environments where node_modules has not been installed. The
// formatter is applied to every translated file before its hash is recorded,
// so a subsequent lint-staged Prettier pass cannot mutate the file content
// out from under `.i18n-state.json`. That only holds with the options the
// `prettier --write` CLI resolves for the same path (prettier.config.mjs +
// .editorconfig); Prettier's defaults wrap at 80 columns instead of 100.
let prettierMod = null;
async function getPrettier() {
  if (prettierMod !== null) return prettierMod;
  try {
    prettierMod = await import("prettier");
  } catch {
    prettierMod = false;
  }
  return prettierMod;
}

export async function formatMarkdown(content, fileName) {
  const p = await getPrettier();
  if (!p) return content;
  try {
    const config = (await p.resolveConfig(fileName, { editorconfig: true })) ?? {};
    return await p.format(content, { ...config, parser: "markdown", filepath: fileName });
  } catch (err) {
    logWarn(`prettier could not format ${fileName}: ${err.message}`);
    return content;
  }
}

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..", "..");
const CONFIG_PATH = path.join(ROOT, "config", "i18n.json");
const STATE_PATH = path.join(ROOT, ".i18n-state.json");
const DOCS_I18N_DIR = path.join(ROOT, "docs", "i18n");
const DOCS_DIR = path.join(ROOT, "docs");

// ----- Source set ----------------------------------------------------------
//
// Root-level markdown files that should be translated as `docs/i18n/<loc>/<name>`.
// Strict-mirror files (`llm.txt`, `CHANGELOG.md`) are intentionally NOT in this
// list — they are handled by `scripts/check-docs-sync.mjs` rules and are kept
// in sync by other tooling. Adding them here would conflict with that script.
const ROOT_DOC_SOURCES = [
  "CLAUDE.md",
  "GEMINI.md",
  "AGENTS.md",
  "CONTRIBUTING.md",
  "SECURITY.md",
  "CODE_OF_CONDUCT.md",
  "README.md",
];

// File names inside `docs/` that should NOT be translated. Anything else with
// a `.md` extension at the top of `docs/` is treated as a source.
const DOCS_EXCLUDED_NAMES = new Set([
  "I18N.md", // Translator tooling docs — kept English-only for operators.
  "README.md", // Section index files — auto-generated, not prose translation targets.
]);

// Sub-trees we never recurse into when collecting sources.
const DOCS_EXCLUDED_SUBDIRS = new Set([
  "i18n",
  "screenshots",
  "superpowers",
  "diagrams",
  "reports",
]);

// ----- Helpers -------------------------------------------------------------

function logInfo(...parts) {
  console.log("[i18n-run]", ...parts);
}

function logWarn(...parts) {
  console.warn("[i18n-run] WARN", ...parts);
}

function logError(...parts) {
  console.error("[i18n-run] ERROR", ...parts);
}

function sha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

const USAGE = [
  "Usage: node scripts/i18n/run-translation.mjs [options]",
  "",
  "  --locale=<csv>       Target locales (default: all except `en`)",
  "  --files=<csv>        Relative paths to translate (default: all sources)",
  "  --force              Retranslate even when hashes match",
  "  --dry-run            Report what would happen but never call the API",
  "  --adopt              Rebuild .i18n-state.json from the files on disk (no API calls)",
  "  --targets-only       With --adopt: re-hash only the mirrors, keeping every source_hash",
  "  --concurrency=<n>    Parallel API requests (default: env CONCURRENCY or 4)",
  "  --failures-json=<p>  Write the run summary and the failed units to <p> as JSON",
  "",
  "Exit: 0 all translated, 3 partial (failed units left untouched), 1 none translated or error, 2 usage error",
].join("\n");

function parseArgs(argv) {
  const opts = {
    locales: null,
    files: null,
    force: false,
    dryRun: false,
    adopt: false,
    targetsOnly: false,
    concurrency: null,
    failuresJson: null,
  };
  for (const arg of argv.slice(2)) {
    if (arg === "--force") opts.force = true;
    else if (arg === "--dry-run" || arg === "--dryrun") opts.dryRun = true;
    else if (arg === "--adopt") opts.adopt = true;
    else if (arg === "--targets-only") opts.targetsOnly = true;
    else if (arg.startsWith("--locale="))
      opts.locales = arg
        .slice(9)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    else if (arg.startsWith("--locales="))
      opts.locales = arg
        .slice(10)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    else if (arg.startsWith("--files="))
      opts.files = arg
        .slice(8)
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    else if (arg.startsWith("--concurrency=")) opts.concurrency = Number(arg.slice(14));
    else if (arg.startsWith("--failures-json=")) opts.failuresJson = arg.slice(16);
    else if (arg === "--help" || arg === "-h") {
      console.log(USAGE);
      process.exit(0);
    } else {
      logError(`unknown option: ${arg}`);
      console.error(USAGE);
      process.exit(EXIT_USAGE);
    }
  }
  return opts;
}

async function loadConfig() {
  const raw = await fs.readFile(CONFIG_PATH, "utf8");
  const cfg = JSON.parse(raw);
  if (!cfg.default || !Array.isArray(cfg.locales)) {
    throw new Error("config/i18n.json: invalid shape (need `default` and `locales[]`)");
  }
  return cfg;
}

// An unreadable state is an error, never "start fresh": a runner that read the file while
// another one was rewriting it saw "" or a JSON prefix, started from { sources: {} } and wrote
// back only its own entries — the state went from 153 sources to 1 (2026-09-24).
export function parseStateText(raw) {
  let parsed;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    throw new Error(`translation state is not valid JSON (${err.message})`);
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) || !parsed.sources) {
    throw new Error("translation state has no `sources` object");
  }
  return parsed;
}

async function loadState() {
  if (!existsSync(STATE_PATH)) return { sources: {} };
  return parseStateText(await fs.readFile(STATE_PATH, "utf8"));
}

// Write to a temp file and rename it over the state, so a concurrent reader (or a runner
// killed mid-write) never sees a truncated file.
export async function writeStateAtomic(filePath, state) {
  const tmp = `${filePath}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(state, null, 2) + "\n", "utf8");
  await fs.rename(tmp, filePath);
}

async function saveState(state) {
  await writeStateAtomic(STATE_PATH, state);
}

async function collectDocsSources() {
  const found = [];
  for (const entry of await fs.readdir(DOCS_DIR, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith(".md") && !DOCS_EXCLUDED_NAMES.has(entry.name)) {
      found.push(`docs/${entry.name}`);
    } else if (entry.isDirectory() && !DOCS_EXCLUDED_SUBDIRS.has(entry.name)) {
      // Recurse one level for organized doc groups (e.g. docs/features/*.md).
      const sub = path.join(DOCS_DIR, entry.name);
      for (const child of await fs.readdir(sub, { withFileTypes: true })) {
        if (
          child.isFile() &&
          child.name.endsWith(".md") &&
          !DOCS_EXCLUDED_NAMES.has(child.name) &&
          child.name.toLowerCase() !== "readme.md"
        ) {
          found.push(`docs/${entry.name}/${child.name}`);
        }
      }
    }
  }
  return found;
}

async function collectAllSources() {
  const rootSources = [];
  for (const name of ROOT_DOC_SOURCES) {
    const abs = path.join(ROOT, name);
    if (existsSync(abs)) rootSources.push(name);
  }
  const docsSources = await collectDocsSources();
  return [...rootSources, ...docsSources].sort();
}

function targetPathFor(relSource, locale) {
  // Root MDs (`CLAUDE.md`, …) → `docs/i18n/<loc>/CLAUDE.md`
  if (!relSource.includes("/")) {
    return path.join(DOCS_I18N_DIR, locale, relSource);
  }
  // `docs/X.md` → `docs/i18n/<loc>/docs/X.md`
  // `docs/features/Y.md` → `docs/i18n/<loc>/docs/features/Y.md`
  return path.join(DOCS_I18N_DIR, locale, relSource);
}

// Most docs sources open with a YAML front-matter block (`---` … `---`). The
// H1 sits behind it, so the heading helpers look past the block: otherwise the
// mirror gets the file name as its title and the front matter (plus a second
// heading) is translated into its body.
const FRONT_MATTER = /^---\r?\n[\s\S]*?\r?\n---\r?\n+/;

function stripFrontMatter(markdown) {
  return markdown.replace(FRONT_MATTER, "");
}

export function extractTopHeading(markdown) {
  const m = stripFrontMatter(markdown).match(/^# (.+)\r?\n/);
  return m ? m[1].trim() : null;
}

export function stripTopHeading(markdown) {
  return stripFrontMatter(markdown).replace(/^# .+\r?\n+/, "");
}

// ----- Translator backend --------------------------------------------------

function requireEnv(name) {
  const v = process.env[name];
  if (!v || !v.trim()) {
    throw new Error(
      `Missing required env var: ${name}. Set it in .env (see docs/guides/I18N.md → "Translation pipeline").`
    );
  }
  return v.trim();
}

function backendConfig() {
  const apiUrl = requireEnv("OMNIROUTE_TRANSLATION_API_URL").replace(/\/$/, "");
  const apiKey = requireEnv("OMNIROUTE_TRANSLATION_API_KEY");
  const model = requireEnv("OMNIROUTE_TRANSLATION_MODEL");
  const { fallbackModels } = resolveModelChain();
  const timeoutMs = Number(process.env.OMNIROUTE_TRANSLATION_TIMEOUT_MS || 60000);
  return { apiUrl, apiKey, model, fallbackModels, timeoutMs };
}

// Model chain (2026-10-20): the configured model first, then each entry of
// OMNIROUTE_TRANSLATION_FALLBACK_MODELS whenever the previous one failed for a reason the next
// model could fix (quota 429, 402/401, 5xx, timeout, network — not a malformed request). A wave
// used to stop dead on the single route's weekly quota; the per-chunk validator below still
// rejects answers that drop lines or leak reasoning, whichever model produced them.
export async function callChat(messages, backend, retry = 0) {
  const chain = [backend.model, ...(backend.fallbackModels ?? [])].filter(Boolean);
  let lastErr;
  for (let i = 0; i < chain.length; i++) {
    try {
      const content = await callChatOnce(messages, { ...backend, model: chain[i] }, retry);
      if (i > 0) console.warn(`[i18n-fallback] success index=${i}`);
      return content;
    } catch (err) {
      lastErr = err;
      if (i < chain.length - 1 && isFallbackWorthy(err)) {
        console.warn(`[i18n-fallback] attempt index=${i + 1}`);
        continue;
      }
      throw err;
    }
  }
  throw lastErr ?? new Error("no translation model configured");
}

async function callChatOnce(messages, { apiUrl, apiKey, model, timeoutMs }, retry = 0) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(`${apiUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.15,
        stream: false,
      }),
      signal: ctrl.signal,
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      const transient = res.status === 408 || res.status === 429 || res.status >= 500;
      if (transient && retry < 1) {
        const wait = 1500 + retry * 1500;
        logWarn(`upstream ${res.status} — retrying after ${wait}ms`);
        await new Promise((r) => setTimeout(r, wait));
        return callChatOnce(messages, { apiUrl, apiKey, model, timeoutMs }, retry + 1);
      }
      throw new Error(`upstream ${res.status}: ${text.slice(0, 200)}`);
    }
    const json = await res.json();
    const content = json?.choices?.[0]?.message?.content;
    if (typeof content !== "string" || !content) {
      throw new Error("upstream returned empty content");
    }
    return content;
  } catch (err) {
    if (err?.name === "AbortError") {
      if (retry < 1) {
        logWarn(`timeout after ${timeoutMs}ms — retrying`);
        return callChatOnce(messages, { apiUrl, apiKey, model, timeoutMs }, retry + 1);
      }
      throw new Error(`timeout after ${timeoutMs}ms`);
    }
    if (
      retry < 1 &&
      err instanceof TypeError &&
      /fetch failed|ECONN|ENOTFOUND|network/i.test(String(err.cause ?? err.message))
    ) {
      logWarn(`network error: ${err.message} — retrying`);
      await new Promise((r) => setTimeout(r, 1500));
      return callChatOnce(messages, { apiUrl, apiKey, model, timeoutMs }, retry + 1);
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

const SYSTEM_PROMPT = (englishName, native) =>
  [
    `You are a professional translator for technical software documentation.`,
    `Translate the user's markdown content into ${englishName} (native: ${native}).`,
    `Preserve all markdown syntax EXACTLY: headings, lists, code blocks (\`\`\`), inline code (\`...\`), links, images, tables, blockquotes, HTML tags.`,
    `Do NOT translate: source code, URLs, file paths, command names (npm/git/curl/node/etc), environment variable names (UPPER_SNAKE_CASE),`,
    `version numbers, package names, shell flags, function/class identifiers, JSON keys.`,
    `Never change the text between backticks (inline code), even when it reads like prose: it is a literal the reader searches for (an error message, a label, a value).`,
    `Translate ALL prose, including comments inside code blocks IF they are clearly prose comments (lines starting with # or //).`,
    `Return ONLY the translated markdown — no preamble, no explanation, no surrounding fences.`,
  ].join(" ");

// ----- Output guard ---------------------------------------------------------
// The hash-based drift check cannot tell a good mirror from a broken one, and
// fallback models broke mirrors in two ways that shipped (refresh-5/6,
// 2026-09-23): reasoning models leaked their `<think>` block and English
// meta-prose ("I'll keep the table header…") into the translation, and long
// tables came back with rows missing. Each chunk is therefore cleaned and
// checked against its source before it is accepted; a chunk that still fails is
// retried, and a doc whose chunk never validates fails instead of being written.

const THINK_BLOCK = /<think>[\s\S]*?<\/think>\s*/g;
const LEADING_THINK_BLOCKS = /^\s*(?:<think>[\s\S]*?<\/think>\s*)+/;
const WRAPPING_FENCE = /^```(?:markdown|md)?[ \t]*\n([\s\S]*?)\n```[ \t]*$/;
const META_PROSE = [
  /\bI'll /g,
  /\bI will /g,
  /\bI need to /g,
  /\bLet me /g,
  /\bMy plan\b/g,
  /\bOkay, /g,
  /\bThe user /g,
];
const countMatches = (re, text) => (text.match(re) || []).length;
const countLines = (re, text) => text.split("\n").filter((l) => re.test(l)).length;

// Protect only exact, source-owned code examples. Counts matter: seeing one
// example in the source must not authorize extra copies or arbitrary reasoning.
const THINK_LITERAL = /<think>[\s\S]*?<\/think>|<\/?think>/g;
const BACKTICK_CODE =
  /^ {0,3}(?<fence>`{3,})(?!`)[^`\n]*\n[\s\S]*?^ {0,3}\k<fence>`*[ \t]*(?=\n|$)/;
const TILDE_CODE = /^ {0,3}(?<tilde>~{3,})(?!~)[^\n]*\n[\s\S]*?^ {0,3}\k<tilde>~*[ \t]*(?=\n|$)/;
const INLINE_CODE =
  /(?<![\\`])(?:\\\\)*(?<span>`+)(?!`)(?:(?!\r?\n[ \t]*\r?\n)[\s\S])*?(?<!`)\k<span>(?!`)/;
const CODE_LITERAL = new RegExp(
  [BACKTICK_CODE.source, TILDE_CODE.source, INLINE_CODE.source].join("|"),
  "gm"
);
// Markdown indented code blocks (four spaces or a tab) are code as well. A block starts at
// the beginning of the text or after a blank line; indented list continuations follow a list
// item and stay in the prose. Inside an item, CommonMark needs four columns past the item's
// content indent, so a loose list's four-space continuation is prose, not code.
const LIST_MARKER = /^([ \t]*)([-*+]|\d{1,9}[.)])([ \t]+)(?=\S)/;
const indentWidth = (line) => {
  let width = 0;
  for (const char of line) {
    if (char === " ") width += 1;
    else if (char === "\t") width += 4 - (width % 4);
    else break;
  }
  return width;
};

function stripIndentedCode(text) {
  const items = [];
  const kept = [];
  let blank = true;
  let code = false;
  for (const line of text.split("\n")) {
    const indent = indentWidth(line);
    if (!line.trim()) {
      kept.push(line);
      blank = true;
      code = false;
      continue;
    }
    const codeIndent = (items.length ? items[items.length - 1].contentIndent : 0) + 4;
    const marker = indent < codeIndent ? line.match(LIST_MARKER) : null;
    if (marker) {
      while (items.length && items[items.length - 1].markerIndent >= indent) items.pop();
      const gap = Math.min(marker[3].replace(/\t/g, "    ").length, 4);
      items.push({ markerIndent: indent, contentIndent: indent + marker[2].length + gap });
      kept.push(line);
      blank = false;
      code = false;
      continue;
    }
    if ((blank || code) && indent >= codeIndent) {
      code = true;
      blank = false;
      continue;
    }
    if (blank) while (items.length && indent < items[items.length - 1].contentIndent) items.pop();
    kept.push(line);
    blank = false;
    code = false;
  }
  return kept.join("\n");
}

const mapThinkCode = (text, visit) =>
  text.replace(CODE_LITERAL, (code) => code.replace(THINK_LITERAL, visit));

function protectThinkCode(source, output) {
  const remaining = new Map();
  mapThinkCode(source, (literal) => {
    remaining.set(literal, (remaining.get(literal) || 0) + 1);
    return literal;
  });
  let prefix = "\0omniroute-think-literal:";
  while (source.includes(prefix) || output.includes(prefix)) prefix += ":";
  const replacements = new Map();
  const problems = [];
  const text = mapThinkCode(output, (literal) => {
    const available = remaining.get(literal) || 0;
    if (available === 0) {
      problems.push("unexpected <think> code literal");
      return literal;
    }
    remaining.set(literal, available - 1);
    const token = `${prefix}${replacements.size}\0`;
    replacements.set(token, literal);
    return token;
  });
  if ([...remaining.values()].some((count) => count > 0)) {
    problems.push("missing source <think> code literal");
  }
  return {
    text,
    problems,
    restore(value) {
      for (const [token, literal] of replacements) value = value.replaceAll(token, () => literal);
      return value;
    },
  };
}

// Drop blank edge lines and trailing whitespace, but keep the indentation of the first content
// line: an accepted indented code block must round-trip byte-for-byte, and `.trim()` turned its
// first line into a paragraph.
const stripBlankEdges = (text) => text.replace(/^(?:[ \t]*\r?\n)+/, "").replace(/[ \t\r\n]+$/, "");

function unwrapTranslationFence(source, text) {
  const unwrapped = !/^\s*```/.test(source) && text.trimStart().match(WRAPPING_FENCE);
  return unwrapped ? stripBlankEdges(unwrapped[1]) : text;
}

export function validateTranslatedChunk(source, output) {
  const candidate = unwrapTranslationFence(
    source,
    stripBlankEdges(output.replace(LEADING_THINK_BLOCKS, ""))
  );
  const protectedOutput = protectThinkCode(source, candidate);
  let text = stripBlankEdges(protectedOutput.text.replace(THINK_BLOCK, ""));
  text = unwrapTranslationFence(source, text);
  text = protectedOutput.restore(text);
  // Recheck after stripping/unwrapping: an outer leaked block can consume a
  // protected example, and a wrapping fence must not turn a bare tag into code.
  const checked = protectThinkCode(source, text);
  const problems = [...new Set([...protectedOutput.problems, ...checked.problems])];
  if (/<\/?think>/.test(checked.text)) problems.push("leaked <think> tag");
  const fences = [countLines(/^\s*```/, source), countLines(/^\s*```/, text)];
  if (fences[0] !== fences[1]) problems.push(`code fences ${fences[1]}/${fences[0]}`);
  const rows = [countLines(/^\s*\|/, source), countLines(/^\s*\|/, text)];
  if (rows[0] !== rows[1]) problems.push(`table rows ${rows[1]}/${rows[0]}`);
  else problems.push(...tableCellProblems(source, text));
  const refs = issueRefProblem(source, text);
  if (refs) problems.push(refs);
  const meta = META_PROSE.filter((re) => countMatches(re, text) > countMatches(re, source));
  if (meta.length) problems.push(`meta-prose ${meta.map((re) => re.source).join(", ")}`);
  const lost = lostInlineCode(source, text);
  if (lost.length) {
    const shown = lost.slice(0, 3).map((span) => `\`${span}\``);
    problems.push(
      `inline code changed: ${shown.join(", ")}${lost.length > 3 ? ` (+${lost.length - 3})` : ""}`
    );
  }
  problems.push(...htmlStructureProblems(source, text));
  const leaked = countMatches(LEAKED_PLACEHOLDER, text) - countMatches(LEAKED_PLACEHOLDER, source);
  if (leaked > 0) problems.push(`leaked translator placeholder x${leaked}`);
  // Code examples are byte-identical in every language, so compare prose only. Fenced and
  // inline code is removed by CODE_LITERAL, indented blocks by stripIndentedCode, so preserved
  // code cannot make a translated section look like an echo. NUL-delimited sentinel tokens
  // are internal markers, never prose. One substantive prose line is then enough for the
  // byte-equal path of looksUntranslated; its >= 80% path still needs three lines.
  const proseOnly = (value) =>
    stripIndentedCode(value.replace(CODE_LITERAL, "")).replace(/\x00[^\x00]*\x00/g, "");
  const sourceProse = proseOnly(source);
  const outputProse = proseOnly(text);
  if (proseLines(sourceProse).length >= 1 && looksUntranslated(outputProse, sourceProse)) {
    problems.push("untranslated output");
  }
  return { text, problems };
}

// GitHub issue / PR references are literals a mirror test may pin (`#15281` in QUALITY_GATES.md's
// check:cycles row): the Google engine wrote `# 15281` in six locales on #18795. The output must
// carry the same multiset as the source; order may change with the sentence.
const ISSUE_REF = /(?<![\w&])#\d+(?!\d)/g;

function issueRefProblem(source, translated) {
  const tally = (text) => {
    const counts = new Map();
    for (const [ref] of text.matchAll(ISSUE_REF)) counts.set(ref, (counts.get(ref) ?? 0) + 1);
    return counts;
  };
  const before = tally(source);
  const after = tally(translated);
  const changed = [...new Set([...before.keys(), ...after.keys()])]
    .filter((ref) => (before.get(ref) ?? 0) !== (after.get(ref) ?? 0))
    .map((ref) => `${ref} ${after.get(ref) ?? 0}/${before.get(ref) ?? 0}`);
  if (!changed.length) return null;
  return `issue refs ${changed.slice(0, 4).join(", ")}${changed.length > 4 ? ` (+${changed.length - 4})` : ""}`;
}

// Cell separators of one table row: unescaped pipes outside code spans, and escaped pipes apart.
// The row-count check alone let a row through that gained a cell, and the Google engine escapes
// a pipe the translator writes (`or` answered the danda as `|`, shipped as `\|` on #18795), so
// the cell count holds there and only the escaped count moves.
function tableRowShape(row) {
  let cells = 0;
  let escaped = 0;
  let tick = false;
  for (let i = 0; i < row.length; i++) {
    if (row[i] === "\\" && row[i + 1] === "|") {
      escaped++;
      i++;
    } else if (row[i] === "`") tick = !tick;
    else if (row[i] === "|" && !tick) cells++;
  }
  return { cells, escaped };
}

function tableCellProblems(source, translated) {
  const rowsOf = (text) => text.split("\n").filter((l) => /^\s*\|/.test(l));
  const src = rowsOf(source);
  const out = rowsOf(translated);
  const bad = [];
  for (let i = 0; i < src.length; i++) {
    const a = tableRowShape(src[i]);
    const b = tableRowShape(out[i] ?? "");
    if (a.cells !== b.cells || a.escaped !== b.escaped) bad.push(i + 1);
  }
  if (!bad.length) return [];
  const shown = bad.slice(0, 4).join(", ");
  return [`table cells changed in row ${shown}${bad.length > 4 ? ` (+${bad.length - 4})` : ""}`];
}

// The Google engine's masking tokens (`<span translate="no">zqa</span>`, bare `zqi`, private-use
// placeholders): none may survive into a mirror (ja, 2026-10-28, shipped `zqi` / `zqo`).
const LEAKED_PLACEHOLDER = /<span translate=|(?<!\p{L})zq[a-z]+(?!\p{L})|[\ue000-\uf8ff]/gu;
const HTML_TAG = /<(\/?)([A-Za-z][\w-]*)(?=[\s/>])[^>]*?(\/?)>/g;
const HTML_CODE = /<(code|kbd|samp)\b[^>]*>([\s\S]*?)<\/\1\s*>/gi;
const VOID_TAGS = new Set(["br", "hr", "img", "input", "meta", "link", "wbr", "source", "col"]);

// Prose an HTML tag can live in: outside fences and outside backtick code spans (a tag inside
// backticks is a literal, compared by lostInlineCode). <think> is checked on its own above.
function htmlProse(markdown) {
  return proseOutsideFences(markdown).replace(/(`+)[^\n]*?\1/g, "");
}

function htmlTags(prose) {
  const tags = [];
  for (const m of prose.matchAll(HTML_TAG)) {
    const name = m[2].toLowerCase();
    if (name === "think") continue;
    tags.push({ name, close: m[1] === "/", single: m[3] === "/" || VOID_TAGS.has(name) });
  }
  return tags;
}

function nestsWell(tags) {
  const stack = [];
  for (const t of tags) {
    if (t.single) continue;
    if (!t.close) stack.push(t.name);
    else if (stack.pop() !== t.name) return false;
  }
  return stack.length === 0;
}

// README's tech-stack table is HTML inside markdown: a translated `<tr>` row must keep every tag
// (by name, opening and closing counted apart), the source's nesting, and the exact text of its
// `<code>` / `<kbd>` / `<samp>` spans, the same contract lostInlineCode applies to backticks.
export function htmlStructureProblems(source, translated) {
  const problems = [];
  const src = htmlProse(source);
  const out = htmlProse(translated);
  const srcTags = htmlTags(src);
  const outTags = htmlTags(out);
  const tally = (tags) => {
    const counts = new Map();
    for (const t of tags) {
      const key = `<${t.close ? "/" : ""}${t.name}>`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    return counts;
  };
  const before = tally(srcTags);
  const after = tally(outTags);
  const changed = [...new Set([...before.keys(), ...after.keys()])]
    .filter((key) => (before.get(key) ?? 0) !== (after.get(key) ?? 0))
    .map((key) => `${key} ${after.get(key) ?? 0}/${before.get(key) ?? 0}`);
  if (changed.length) problems.push(`html tags ${changed.slice(0, 4).join(", ")}`);
  if (nestsWell(srcTags) && !nestsWell(outTags)) problems.push("html nesting broken");
  const codes = (prose) => {
    const spans = new Map();
    for (const m of prose.matchAll(HTML_CODE)) spans.set(m[2], (spans.get(m[2]) ?? 0) + 1);
    return spans;
  };
  const srcCode = codes(src);
  const outCode = codes(out);
  const lost = [...srcCode].filter(([span, n]) => (outCode.get(span) ?? 0) < n).map(([s]) => s);
  if (lost.length) {
    const shown = lost.slice(0, 3).map((span) => `<code>${span}</code>`);
    problems.push(
      `html code changed: ${shown.join(", ")}${lost.length > 3 ? ` (+${lost.length - 3})` : ""}`
    );
  }
  return problems;
}

// Inline code spans outside fenced blocks, counted by content. Soft-wrapped lines of a paragraph
// are joined first, because a CommonMark code span may cross a line break.
function proseOutsideFences(markdown) {
  const prose = [];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (FENCE_LINE.test(line)) {
      inFence = !inFence;
      prose.push("");
    } else prose.push(inFence ? "" : line);
  }
  return prose.join("\n").replace(/([^\n])\n(?=[^\n])/g, "$1 ");
}

function inlineCodeSpans(markdown) {
  const joined = proseOutsideFences(markdown);
  const spans = new Map();
  for (const match of joined.matchAll(/(?<!`)`([^`\n]+)`(?!`)/g)) {
    const span = match[1].replace(/\s+/g, " ").trim();
    if (span) spans.set(span, (spans.get(span) ?? 0) + 1);
  }
  return spans;
}

// Inline code is a literal: an error message, a flag, a marker the reader greps for. Every span of
// the source must survive the translation at least as often — a translated span, or a dropped
// backtick that re-pairs the rest of the line, shows up as a lost span. Spans the translator
// adds (backticks around a product name) are not a loss.
export function lostInlineCode(source, translated) {
  const before = inlineCodeSpans(source);
  const after = inlineCodeSpans(translated);
  return [...before]
    .filter(([span, count]) => (after.get(span) ?? 0) < count)
    .map(([span]) => span);
}

const CHUNK_ATTEMPTS = 3;

// Splits a markdown body into chunks of <= maxChars. Top-level `## ` headings
// are the preferred cut; a section that is still longer than maxChars is then
// split again on `### ` headings and paragraph boundaries, never inside a
// fenced code block. Before the second pass a single long section (README.md
// has a 16 KB one, USER_GUIDE.md a 20 KB one) became one oversized request
// that the slow fallback model could not answer inside the backend's
// 10-minute fetch timeout, and the biggest docs failed on every retry.
export function chunkMarkdown(markdown, maxChars = 6000) {
  if (markdown.length <= maxChars) return [markdown];
  const lines = markdown.split("\n");
  const sections = [];
  let buf = [];
  let size = 0;
  for (const line of lines) {
    if (line.startsWith("## ") && size > maxChars * 0.5) {
      sections.push(buf.join("\n"));
      buf = [line];
      size = line.length;
    } else {
      buf.push(line);
      size += line.length + 1;
    }
  }
  if (buf.length) sections.push(buf.join("\n"));
  return sections.flatMap((section) =>
    section.length <= maxChars ? [section] : splitOversizedSection(section, maxChars)
  );
}

const FENCE_LINE = /^\s*(```|~~~)/;

// Groups a section into blocks — a whole fenced code block, a heading-led run,
// or a paragraph ending at a blank line — and packs them greedily. A block that
// is itself larger than maxChars stays whole: cutting mid-paragraph or inside a
// fence would hand the model a fragment it cannot translate faithfully.
function splitOversizedSection(section, maxChars) {
  const blocks = [];
  let block = [];
  let inFence = false;
  for (const line of section.split("\n")) {
    const isFence = FENCE_LINE.test(line);
    if (inFence) {
      block.push(line);
      if (isFence) {
        inFence = false;
        blocks.push(block);
        block = [];
      }
      continue;
    }
    if (isFence) {
      if (block.length) blocks.push(block);
      block = [line];
      inFence = true;
      continue;
    }
    if (/^##+ /.test(line) && block.length) {
      blocks.push(block);
      block = [];
    }
    block.push(line);
    if (line.trim() === "") {
      blocks.push(block);
      block = [];
    }
  }
  if (block.length) blocks.push(block);

  const chunks = [];
  let current = [];
  let size = 0;
  for (const lines of blocks.flatMap((b) => splitOversizedRun(b, maxChars))) {
    const length = lines.join("\n").length + 1;
    if (size > 0 && size + length > maxChars) {
      chunks.push(current.join("\n"));
      current = [];
      size = 0;
    }
    current.push(...lines);
    size += length;
  }
  if (current.length) chunks.push(current.join("\n"));
  return chunks;
}

// A markdown table or a long bullet list has no blank line inside it, so the
// paragraph splitter kept PROVIDER_REFERENCE.md's 244-row table (40 KB) and
// FREE_TIERS.md's 71-item list (16 KB) as one block each, and the request for
// a verbose script outlived the upstream socket ("fetch failed" for Greek and
// Amharic on every attempt). An oversized block made only of table rows or
// list items (plus their indented continuation lines) is cut before an item
// line; the table header rows travel with the first group only.
const ITEM_LINE = /^\s*(\||[-*+]\s|\d+[.)]\s)/;
const CONTINUATION_LINE = /^\s+\S/;
function splitOversizedRun(lines, maxChars) {
  if (lines.join("\n").length <= maxChars) return [lines];
  const content = lines.filter((l) => l.trim() !== "");
  if (!content.every((l) => ITEM_LINE.test(l) || CONTINUATION_LINE.test(l))) return [lines];
  if (!ITEM_LINE.test(content[0])) return [lines];
  const groups = [];
  let group = [];
  let size = 0;
  for (const line of lines) {
    if (group.length && ITEM_LINE.test(line) && size + line.length + 1 > maxChars) {
      groups.push(group);
      group = [];
      size = 0;
    }
    group.push(line);
    size += line.length + 1;
  }
  if (group.length) groups.push(group);
  return groups;
}

// Chunks are rejoined with a blank line (they were cut on headings and
// paragraphs) — except at a seam between two table rows or two list items,
// where a blank line would break one table (or one tight list) into two.
// True when the text ends with a table row or a list item (its indented
// continuation lines included), i.e. a following item line belongs to the
// same run.
function endsInsideItemRun(text) {
  const lines = text.trimEnd().split("\n");
  let i = lines.length - 1;
  while (i > 0 && CONTINUATION_LINE.test(lines[i])) i--;
  return ITEM_LINE.test(lines[i] ?? "");
}

export function joinTranslatedChunks(parts) {
  let out = "";
  for (let i = 0; i < parts.length; i++) {
    if (i === 0) {
      out = parts[i];
      continue;
    }
    const nextFirst = parts[i].trimStart().split("\n")[0] ?? "";
    const seam = endsInsideItemRun(out) && ITEM_LINE.test(nextFirst) ? "\n" : "\n\n";
    out = out.trimEnd() + seam + parts[i].trimStart();
  }
  return out;
}

// ----- Section cache --------------------------------------------------------
// A mirror is retranslated section by section: the state remembers a short
// hash of every `## ` section of the source at the time of translation, and a
// later run only sends the sections whose hash changed, splicing the untouched
// translated sections of the mirror back in. While the source keeps its section
// count, sections are matched by index (a rewritten section keeps its slot).
// When a section is inserted or removed the two lists are lined up by hash, so
// only the sections that are really new go to the model.

// Section 0 is the preamble (text before the first `## `); every other section
// starts with its `## ` heading line. Joining with "\n\n" reproduces the body
// modulo trailing whitespace. A `## ` inside a fenced code block never splits.
export function splitSections(markdown) {
  const sections = [[]];
  let inFence = false;
  for (const line of markdown.split("\n")) {
    if (FENCE_LINE.test(line)) inFence = !inFence;
    if (!inFence && /^## /.test(line) && sections.at(-1).length) sections.push([]);
    sections.at(-1).push(line);
  }
  return sections.map((s) => s.join("\n").replace(/\s+$/, ""));
}

export function sectionHashes(sections) {
  return sections.map((s) => sha256(Buffer.from(s.trim(), "utf8")).slice(0, 12));
}

// `null` means "no reuse possible — translate the whole body": no recorded
// hashes, or the mirror on disk does not have the section count the hashes
// were recorded for (a hand edit, or a mirror written by an older pipeline).
export function planSectionReuse({
  previousHashes,
  previousSections = null,
  sections,
  mirrorSections,
}) {
  if (!Array.isArray(previousHashes) || previousHashes.length !== mirrorSections.length) {
    return null;
  }
  const now = sectionHashes(sections);
  // `match[i]` is the recorded section (and so the mirror section) that source section `i`
  // lines up with, or -1 when it has no counterpart.
  const match =
    previousHashes.length === now.length
      ? now.map((_, i) => i)
      : alignSectionHashes(previousHashes, now);
  // Count-only edits need the exact previous source of every recorded section.
  const verifiedPrevious =
    Array.isArray(previousSections) && previousSections.length === previousHashes.length
      ? sectionHashes(previousSections)
      : [];
  const reuse = new Map();
  const translate = [];
  now.forEach((h, i) => {
    const j = match[i];
    if (j < 0) {
      translate.push(i);
      return;
    }
    // A mirror section byte-equal to its source section is an untranslated copy (322 mirrors
    // of the 36 pre-expansion locales were adopted as English, 2026-09-16 audit) — never reuse it.
    // Section 0 of a mirror that starts with a YAML block is the old extractor's leaked
    // frontmatter (24 newer locales, 2026-09-16) — always rebuild it.
    // A changed section is reused only as a proven count-only edit of the same section.
    const numericUpdate =
      h !== previousHashes[j] &&
      typeof verifiedPrevious[j] === "string" &&
      verifiedPrevious[j] === previousHashes[j]
        ? applyNumericSectionDelta(previousSections[j], sections[i], mirrorSections[j])
        : null;
    const candidate = numericUpdate ?? mirrorSections[j];
    const leakedFrontmatter = j === 0 && /^---\s*\n/.test(candidate);
    const untranslated = looksUntranslated(candidate, sections[i]);
    // A matching source hash only describes what was requested. Older adopted
    // mirrors may still omit rows or code literals; validate reused bytes too.
    const checked = validateTranslatedChunk(sections[i], candidate);
    if (
      (h === previousHashes[j] || numericUpdate !== null) &&
      !untranslated &&
      !leakedFrontmatter &&
      checked.problems.length === 0
    )
      reuse.set(i, checked.text);
    else translate.push(i);
  });
  return { reuse, translate };
}

// Longest common subsequence of the recorded hashes and the current ones: for every current
// section, the index of the recorded section it lines up with, or -1. Used only when the section
// count changed. Order is preserved, so a section that merely moved is translated again; equal
// hashes (two identical sections) pair up left to right.
function alignSectionHashes(previous, now) {
  const rows = previous.length + 1;
  const cols = now.length + 1;
  const lcs = Array.from({ length: rows }, () => new Uint32Array(cols));
  for (let i = previous.length - 1; i >= 0; i--) {
    for (let j = now.length - 1; j >= 0; j--) {
      lcs[i][j] =
        previous[i] === now[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
    }
  }
  const match = new Array(now.length).fill(-1);
  let i = 0;
  let j = 0;
  while (i < previous.length && j < now.length) {
    if (previous[i] === now[j]) {
      match[j] = i;
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) i++;
    else j++;
  }
  return match;
}

// The mirror without the prefix this script writes in front of the translated
// body: `# Title (native)`, the `🌐 **Languages:**` bar (older mirrors carry a
// translated label, so only the globe is pinned) and the `---` separator.
/**
 * A mirror whose source did not change can still need a rebuild: the pre-2026-09 extractor
 * leaked the source's YAML frontmatter into the body, and 322 mirrors of the pre-expansion
 * locales were plain English copies adopted as translated. Both are invisible to the hash
 * comparison, so the task loop asks this before skipping an up-to-date pair.
 */
/** Long prose lines (> 20 chars, not table/code/list scaffolding) of a markdown fragment. */
function proseLines(text) {
  return text
    .split("\n")
    .map((l) => l.trim())
    .filter((l) => l.length > 20 && !/^[`|#\-*\d\s]+$/.test(l));
}

/**
 * True when a mirror fragment is still (mostly) the English source: byte-equal, or ≥ 80 % of
 * its prose lines appear verbatim in the source. Fragments with < 3 prose lines fall back to
 * byte equality (code-only sections are legitimately identical).
 */
export function looksUntranslated(mirrorFragment, sourceFragment) {
  if (mirrorFragment.trim() === sourceFragment.trim()) return /[A-Za-z]{3,}/.test(sourceFragment);
  const mir = proseLines(mirrorFragment);
  if (mir.length < 3) return false;
  const src = new Set(proseLines(sourceFragment));
  return mir.filter((l) => src.has(l)).length / mir.length >= 0.8;
}

export function mirrorNeedsRebuild(mirrorText, sourceText) {
  // Pinned heading anchors (#23743) are `<a>` tags the source lacks; compare without them.
  const body = stripPinnedAnchors(extractMirrorBody(mirrorText), sourceText);
  if (/^---\s*\n[\s\S]{0,600}?\n---\s*\n/.test(body)) return true; // leaked frontmatter
  const sourceBody = stripTopHeading(sourceText.replace(/^---\n[\s\S]*?\n---\n+/, ""));
  const checked = validateTranslatedChunk(sourceBody, body);
  return (
    looksUntranslated(body, sourceBody) ||
    checked.problems.length > 0 ||
    checked.text !== body.trim()
  );
}

/**
 * True when the mirror on disk no longer matches the target_hash its record holds (a hand
 * edit such as #18659, or a scripted rewrite of the mirrors). `i18n:check` reports it as a
 * drifted target, so the refresh has to queue it: with the source unchanged every section is
 * reused from the mirror itself (no translation call, the edit survives) and the new hash is
 * recorded. Skipping it left the drift in place and failed every scheduled refresh
 * (runs 41748740681, 41786406551).
 */
export function mirrorEdited(record, mirrorBuf) {
  return !!record?.target_hash && sha256(mirrorBuf) !== record.target_hash;
}

export function extractMirrorBody(mirrorText) {
  return mirrorText
    .replace(/^# .+\r?\n+/, "")
    .replace(/^🌐 .*\r?\n+/, "")
    .replace(/^---\r?\n+/, "");
}

// Bootstrap for targets translated before section hashes existed: walks the
// file's git history (newest first, at most 200 commits) and returns the text
// whose sha256 equals `sha` — the source that produced the mirror on disk — or
// `null` when it is not in reach (shallow clone, rewritten history).
export async function findSourceTextByHash(rel, sha, { cwd = ROOT } = {}) {
  let commits;
  try {
    commits = execFileSync("git", ["log", "--format=%H", "-n", "200", "--", rel], {
      cwd,
      encoding: "utf8",
    })
      .trim()
      .split("\n")
      .filter(Boolean);
  } catch {
    return null;
  }
  for (const commit of commits) {
    let text;
    try {
      text = execFileSync("git", ["show", `${commit}:${rel}`], {
        cwd,
        encoding: "utf8",
        maxBuffer: 1 << 28,
      });
    } catch {
      continue;
    }
    if (sha256(Buffer.from(text, "utf8")) === sha) return text;
  }
  return null;
}

// Decides which sections of a task can be spliced in from the mirror on disk.
// Targets recorded without `section_hashes` are bootstrapped from git history
// by the `source_hash` the state remembers for them.
/**
 * Bootstrap fallback: the recorded source_hash often belongs to a working-tree state that was
 * never committed as such (add-locale rewrites README/bars before translating), so an exact
 * hash lookup fails. The source as of the last commit before the translation's `updated_at`
 * is the closest committed ancestor — sections unchanged since then are safe to reuse.
 */
export function findSourceTextBefore(rel, isoDate, { cwd = ROOT } = {}) {
  try {
    const commit = execFileSync(
      "git",
      ["log", "-1", "--format=%H", `--before=${isoDate}`, "--", rel],
      {
        cwd,
        encoding: "utf8",
      }
    ).trim();
    if (!commit) return null;
    return execFileSync("git", ["show", `${commit}:${rel}`], {
      cwd,
      encoding: "utf8",
      maxBuffer: 1 << 28,
    });
  } catch {
    return null;
  }
}

export function mirrorLastCommitDate(mirrorRel, { cwd = ROOT } = {}) {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", mirrorRel], {
      cwd,
      encoding: "utf8",
    }).trim();
    return out || null;
  } catch {
    return null;
  }
}

const exactSourceSnapshots = new Map();

async function resolveSectionPlan({ task, state, opts, sections }) {
  if (task.missingTarget || opts.force) return null;
  const recorded = state.sources[task.rel]?.locales?.[task.locale];
  let previousHashes = recorded?.section_hashes;
  let exactOldText = null;
  if (recorded?.source_hash) {
    const key = `${task.rel}:${recorded.source_hash}`;
    if (!exactSourceSnapshots.has(key)) {
      exactSourceSnapshots.set(key, findSourceTextByHash(task.rel, recorded.source_hash));
    }
    exactOldText = await exactSourceSnapshots.get(key);
  }
  if (!previousHashes && recorded?.source_hash) {
    let oldText = exactOldText;
    if (!oldText) {
      // `updated_at` is bumped by `--adopt`, so prefer the date of the last commit that
      // actually wrote the mirror (mirrors are only written by translation runs).
      const translatedAt =
        mirrorLastCommitDate(path.relative(ROOT, task.targetAbs)) || recorded.updated_at;
      if (translatedAt) oldText = findSourceTextBefore(task.rel, translatedAt);
    }
    if (oldText) previousHashes = sectionHashes(splitSections(stripTopHeading(oldText)));
  }
  if (!previousHashes) return null;
  const mirrorText = await fs.readFile(task.targetAbs, "utf8");
  // Reused sections are compared with the source tag for tag; the write path pins the anchors
  // again after assembly (#23743).
  const mirrorSections = splitSections(
    stripPinnedAnchors(extractMirrorBody(mirrorText), sections.join("\n"))
  );
  // A timestamp fallback is not proof of the previous source. Numeric edits
  // require both the exact source snapshot and the recorded mirror bytes.
  const previousSections =
    exactOldText && recorded?.target_hash === sha256(Buffer.from(mirrorText, "utf8"))
      ? splitSections(stripTopHeading(exactOldText))
      : undefined;
  return planSectionReuse({ previousHashes, previousSections, sections, mirrorSections });
}

// A chunk the validator keeps rejecting used to be retried CHUNK_ATTEMPTS times on the same
// model and then fail the whole doc: the model chain only engaged on HTTP errors. On
// 2026-10-27 the fallback model cut large tables right after the header row under load
// ("table rows 1/9") and one USER_GUIDE run spent 6.6 h on retries. A rejected chunk now
// falls through the chain (each level keeps the rest of the chain for HTTP fallback), and
// when every model rejects a large chunk it is re-split on the same safe seams as
// chunkMarkdown (headings, paragraphs, table rows) and translated piece by piece.
const SPLIT_DEPTH = 2;
const SPLIT_MIN_CHARS = 1500;

export async function translateChunk(
  chunk,
  system,
  backend,
  { call = callChat, label = "chunk", depth = 0 } = {}
) {
  const chain = [backend.model, ...(backend.fallbackModels ?? [])].filter(Boolean);
  let checked;
  for (let level = 0; level < chain.length; level++) {
    const levelBackend = {
      ...backend,
      model: chain[level],
      fallbackModels: chain.slice(level + 1),
    };
    // Each model starts from the source alone; its own rejected answers come back with the
    // validator's findings so a retry can correct them instead of repeating the same output.
    const messages = [
      { role: "system", content: system },
      { role: "user", content: chunk },
    ];
    for (let attempt = 1; attempt <= CHUNK_ATTEMPTS; attempt++) {
      checked = validateTranslatedChunk(chunk, await call(messages, levelBackend));
      if (checked.problems.length === 0) return checked.text;
      logWarn(
        `  ${label} rejected (${chain[level]}, attempt ${attempt}/${CHUNK_ATTEMPTS}): ${checked.problems.join("; ")}`
      );
      if (attempt < CHUNK_ATTEMPTS) {
        messages.push(
          { role: "assistant", content: checked.text },
          {
            role: "user",
            content:
              `The previous translation failed validation: ${checked.problems.join("; ")}. ` +
              "Return a complete corrected translation of the original source. " +
              "Preserve every inline code literal exactly and return only the translated markdown.",
          }
        );
      }
    }
  }
  if (depth < SPLIT_DEPTH && chunk.length > SPLIT_MIN_CHARS) {
    const pieces = chunkMarkdown(chunk, Math.ceil(chunk.length / 2));
    if (pieces.length > 1) {
      logWarn(
        `  ${label} split into ${pieces.length} smaller pieces after every model rejected it`
      );
      const parts = [];
      for (let p = 0; p < pieces.length; p++) {
        parts.push(
          await translateChunk(pieces[p], system, backend, {
            call,
            label: `${label}.${p + 1}`,
            depth: depth + 1,
          })
        );
      }
      return joinTranslatedChunks(parts);
    }
  }
  throw new Error(`${label} failed validation: ${checked.problems.join("; ")}`);
}

export const translationEngine = sharedTranslationEngine;
export const googleFallbackEnabled = sharedGoogleFallbackEnabled;

let protectedTermsCache = null;
function protectedTerms() {
  if (protectedTermsCache) return protectedTermsCache;
  try {
    const file = path.join(SCRIPT_DIR, "glossary", "protected-terms.json");
    protectedTermsCache = JSON.parse(readFileSync(file, "utf8")).terms ?? [];
  } catch {
    protectedTermsCache = [];
  }
  return protectedTermsCache;
}

// One chunk through Google, checked by the same output guard as a model answer. The web
// endpoint's answers vary between calls (2026-10-28: hy failed once, passed on rerun), so a
// rejected answer is retried like a model answer.
async function translateChunkWithGoogle(chunk, localeEntry, backend, label) {
  let problems = [];
  for (let attempt = 1; attempt <= CHUNK_ATTEMPTS; attempt++) {
    const text = await (backend.googleTranslate ?? translateMarkdownWithGoogle)(
      chunk,
      localeEntry.code,
      { protectedTerms: protectedTerms() }
    );
    const checked = validateTranslatedChunk(chunk, text);
    if (checked.problems.length === 0) return checked.text;
    problems = checked.problems;
    logWarn(
      `  ${label} rejected (google, attempt ${attempt}/${CHUNK_ATTEMPTS}): ${problems.join("; ")}`
    );
  }
  throw new Error(`${label} failed validation (google): ${problems.join("; ")}`);
}

export async function translateBody(body, localeEntry, backend) {
  const englishName = localeEntry.english ?? localeEntry.name;
  const native = localeEntry.native ?? localeEntry.name;
  const system = SYSTEM_PROMPT(englishName, native);
  const chunks = chunkMarkdown(body);
  const translated = [];
  const engine = backend.engine ?? "llm";
  const fallback = backend.googleFallback ?? googleFallbackEnabled();
  for (let i = 0; i < chunks.length; i++) {
    const label = `chunk ${i + 1}/${chunks.length}`;
    let text;
    if (engine === "google" || (fallback && llmCircuit.open)) {
      text = await translateChunkWithGoogle(chunks[i], localeEntry, backend, label);
    } else {
      try {
        text = await translateChunk(chunks[i], system, backend, {
          call: backend.callChat ?? callChat,
          label,
        });
        noteLlmSuccess();
      } catch (err) {
        if (!fallback) throw err;
        // quota / credits / auth, or LLM_FAILURE_LIMIT failures in a row: stop asking the LLM
        if (noteLlmFailure(err)) {
          logWarn(
            `  LLM backend unavailable (${llmCircuit.reason}) — the rest of this run uses Google`
          );
        }
        // Every model and the re-split rejected the chunk (or the chain errored out): Google
        // rebuilds the structure from the source, so a truncated table cannot come back.
        logWarn(
          `  [i18n-google] ${label} via Google (${String(err?.message ?? err).slice(0, 160)})`
        );
        text = await translateChunkWithGoogle(chunks[i], localeEntry, backend, label);
      }
    }
    translated.push(text);
    if (chunks.length > 1) {
      logInfo(
        `  chunk ${i + 1}/${chunks.length} translated (${chunks[i].length} → ${text.length} chars)`
      );
    }
  }
  // Re-join with a blank line between chunks (we split on `## ` headings).
  // Then normalize terminology to the locale's canonical glossary — the model
  // reliably converts characters but not vocabulary habits, so zh-TW output
  // otherwise keeps mainland renderings (默認 for 預設, 緩存 for 快取) and
  // wrong-homophone conversions (上遊 for 上游, 儀錶板 for 儀表板).
  return normalizeLocaleText(joinTranslatedChunks(translated), localeEntry.code);
}

// Simple promise-based semaphore (avoid runtime deps).
function createLimiter(max) {
  let active = 0;
  const queue = [];
  const next = () => {
    if (!queue.length || active >= max) return;
    active++;
    const { fn, resolve, reject } = queue.shift();
    fn()
      .then((v) => {
        active--;
        resolve(v);
        next();
      })
      .catch((err) => {
        active--;
        reject(err);
        next();
      });
  };
  return (fn) =>
    new Promise((resolve, reject) => {
      queue.push({ fn, resolve, reject });
      next();
    });
}

// ----- Main ----------------------------------------------------------------

// An invalid command line is refused before any work is done.
const EXIT_USAGE = 2;

// A run where some units translated and some failed. The workflow commits the good mirrors
// and lists the failed units; a failed unit is never written and never gets a state record.
export const EXIT_PARTIAL = 3;

export function translationExitCode({ translated, failed }) {
  if (!failed) return 0;
  return translated > 0 ? EXIT_PARTIAL : 1;
}

/**
 * The drift a partial run is allowed to leave behind: a source none of whose locales
 * translated keeps its recorded `source_hash`, and a failed (source, locale) keeps its
 * mirror (missing or hand-edited). Everything else in the drift report still blocks.
 */
export function blockingDrift(report, failures, translated = []) {
  // A report without the drift lists (e.g. `missing-state`) can never be excused.
  const lists = ["driftedSources", "missingTargets", "driftedTargets"];
  if (!lists.every((k) => Array.isArray(report?.[k]))) {
    return [{ kind: "report", rel: String(report?.reason ?? "unreadable drift report") }];
  }
  const translatedRels = new Set(translated.map((t) => t.rel));
  const failedRels = new Set(failures.map((f) => f.rel).filter((rel) => !translatedRels.has(rel)));
  const failedUnits = new Set(failures.map((f) => `${f.rel}\u0000${f.locale}`));
  const blocking = [];
  for (const x of report.driftedSources) {
    if (!failedRels.has(x.rel)) blocking.push({ kind: "driftedSources", ...x });
  }
  for (const kind of ["missingTargets", "driftedTargets"]) {
    for (const x of report[kind]) {
      if (!failedUnits.has(`${x.rel}\u0000${x.locale}`)) blocking.push({ kind, ...x });
    }
  }
  return blocking;
}

/**
 * Merge one run's (source, locale) records into a freshly re-read state. Source-level
 * `source_hash` follows the record; untouched entries stay as the other runners left them.
 * `fallback` is this run's in-memory state, used only when the file could not be read.
 */
export function mergeStateUpdates(fresh, touched, fallback) {
  const base = fresh && fresh.sources ? fresh : fallback || { sources: {} };
  for (const { rel, locale, sourceHash, record } of touched) {
    const entry =
      base.sources[rel] || (base.sources[rel] = { source_hash: sourceHash, locales: {} });
    entry.source_hash = sourceHash;
    entry.locales[locale] = record;
  }
  return base;
}

/**
 * Move a source-level `source_hash` to the current source hash when EVERY docs locale already
 * records that hash — the mirrors were brought up to date outside this runner (a hand re-sync
 * that updated only the locale records, #18824). With no unit left to translate, nothing else
 * would ever move the source-level hash and the drift check would report `source-changed`
 * forever (refresh run 41636350056). A locale that lags, failed or has no record blocks the
 * heal, so a source whose locales did not all translate is never marked as done.
 * `currentHashes` maps rel → sha256 of the source; `locales` is the full docs locale list.
 * Mutates `state`; returns the healed rels.
 */
export function healSourceHashes(state, currentHashes, locales) {
  const healed = [];
  if (!locales.length) return healed;
  for (const [rel, hash] of currentHashes) {
    const entry = state?.sources?.[rel];
    if (!entry || entry.source_hash === hash) continue;
    if (locales.every((locale) => entry.locales?.[locale]?.source_hash === hash)) {
      entry.source_hash = hash;
      healed.push(rel);
    }
  }
  return healed;
}

async function main() {
  const opts = parseArgs(process.argv);
  const config = await loadConfig();
  const allSources = await collectAllSources();
  const state = await loadState();

  const sources = opts.files ? allSources.filter((s) => opts.files.includes(s)) : allSources;
  if (opts.files) {
    const missing = opts.files.filter((f) => !allSources.includes(f));
    if (missing.length) {
      logWarn(`--files contains paths not in the source set: ${missing.join(", ")}`);
    }
  }

  const docsExcluded = new Set(config.docsExcluded ?? ["en"]);
  const docsLocales = config.locales.map((l) => l.code).filter((code) => !docsExcluded.has(code));
  let targetLocales = docsLocales;
  if (opts.locales) {
    targetLocales = targetLocales.filter((code) => opts.locales.includes(code));
    const missing = opts.locales.filter((c) => !config.locales.some((l) => l.code === c));
    if (missing.length) {
      logWarn(`--locale contains codes not in config/i18n.json: ${missing.join(", ")}`);
    }
  }

  logInfo(`sources: ${sources.length}`);
  logInfo(`locales: ${targetLocales.length} (${targetLocales.join(", ")})`);
  logInfo(`dry-run: ${opts.dryRun ? "yes" : "no"}, force: ${opts.force ? "yes" : "no"}`);

  if (opts.targetsOnly && !opts.adopt) {
    logError("--targets-only only applies to --adopt; re-run as `--adopt --targets-only`");
    process.exit(EXIT_USAGE);
  }

  if (opts.adopt && opts.targetsOnly) {
    // Covers the WHOLE recorded state (--files / --locale do not narrow it): the
    // point is to absorb a mechanical rewrite of the mirrors without touching a
    // single source_hash, so `i18n:check` keeps reporting the real source drift.
    const now = new Date().toISOString();
    const refreshed = await refreshTargetHashes({
      state,
      root: ROOT,
      targetPathFor: (rel, locale) => targetPathFor(rel, locale),
      now,
    });
    let recorded = 0;
    let rehashed = 0;
    let changed = 0;
    for (const [rel, entry] of Object.entries(refreshed.sources ?? {})) {
      for (const [locale, info] of Object.entries(entry.locales ?? {})) {
        recorded += 1;
        if (info.updated_at !== now) continue; // target missing on disk — left as recorded
        rehashed += 1;
        if (info.target_hash !== state.sources?.[rel]?.locales?.[locale]?.target_hash) changed += 1;
      }
    }
    const scope = `${rehashed}/${recorded} recorded targets re-hashed (${changed} changed), every source_hash kept`;
    const stateRel = path.relative(ROOT, STATE_PATH);
    if (opts.dryRun) {
      logInfo(
        `adopt --targets-only (dry-run): would refresh ${scope} in ${stateRel} — nothing written`
      );
      return;
    }
    await saveState(refreshed);
    logInfo(`adopt --targets-only: refreshed ${scope} in ${stateRel}`);
    return;
  }

  if (opts.adopt) {
    const adopted = await adoptState({
      root: ROOT,
      sources,
      locales: targetLocales,
      targetPathFor: (rel, locale) => targetPathFor(rel, locale),
    });
    const adoptedTargets = Object.values(adopted.sources).reduce(
      (n, entry) => n + Object.keys(entry.locales).length,
      0
    );
    const scope = `${sources.length} sources × ${targetLocales.length} locales (${adoptedTargets} existing targets)`;
    const stateRel = path.relative(ROOT, STATE_PATH);
    if (opts.dryRun) {
      logInfo(`adopt (dry-run): would adopt ${scope} into ${stateRel} — nothing written`);
      return;
    }
    // Merge, never overwrite: a filtered run (--files / --locale) must keep every
    // entry it did not re-hash, or the next i18n:run retranslates all of them.
    await saveState(mergeAdoptedState(state, adopted));
    logInfo(`adopted ${scope} into ${stateRel}`);
    return;
  }

  // Read backend env up front so dry-run can still print masked summary.
  let backend = null;
  if (!opts.dryRun && translationEngine() === "google") {
    backend = {
      engine: "google",
      concurrency: opts.concurrency || Number(process.env.OMNIROUTE_TRANSLATION_CONCURRENCY || 8),
    };
    logInfo(`backend: Google Translate (concurrency=${backend.concurrency})`);
  } else if (!opts.dryRun) {
    backend = backendConfig();
    if (opts.concurrency) backend.concurrency = opts.concurrency;
    else backend.concurrency = Number(process.env.OMNIROUTE_TRANSLATION_CONCURRENCY || 4);
    logInfo(
      `backend: ${backend.apiUrl} (model=${backend.model}, concurrency=${backend.concurrency}, timeout=${backend.timeoutMs}ms)`
    );
  } else {
    const apiUrl = (process.env.OMNIROUTE_TRANSLATION_API_URL || "").replace(/\/$/, "");
    logInfo(`backend (dry-run): ${apiUrl || "<unset>"}`);
  }

  const limit = createLimiter(opts.dryRun ? 1 : backend.concurrency);

  let stats = { translated: 0, skipped: 0, failed: 0, considered: 0 };
  const failures = [];

  // Precompute source hashes once per source.
  const sourceHashes = new Map();
  for (const rel of sources) {
    const abs = path.join(ROOT, rel);
    const buf = await fs.readFile(abs);
    sourceHashes.set(rel, { hash: sha256(buf), text: buf.toString("utf8") });
  }

  // The anchors root-level pages link to in other pages, whether or not they are in this run.
  const inbound = readInboundFragments(ROOT);

  // Build a flat queue of (source, locale) work units.
  const tasks = [];
  const touched = [];
  for (const rel of sources) {
    const { hash: sourceHash } = sourceHashes.get(rel);
    // The source-level hash moves only with a translated unit (mergeStateUpdates); setting it
    // here would also reach the save-time fallback below and mark a source whose every locale
    // failed as translated.
    const entry = state.sources[rel] || (state.sources[rel] = { source_hash: null, locales: {} });

    for (const locale of targetLocales) {
      stats.considered++;
      const targetAbs = targetPathFor(rel, locale);
      const previous = entry.locales[locale];
      const sourceChanged = previous?.source_hash !== sourceHash;
      const missingTarget = !existsSync(targetAbs);
      const mirrorBuf =
        !opts.force && !sourceChanged && !missingTarget ? await fs.readFile(targetAbs) : null;
      const needsRebuild =
        !!mirrorBuf && mirrorNeedsRebuild(mirrorBuf.toString("utf8"), sourceHashes.get(rel).text);
      const edited = !!mirrorBuf && !needsRebuild && mirrorEdited(previous, mirrorBuf);
      if (!opts.force && !sourceChanged && !missingTarget && !needsRebuild && !edited) {
        stats.skipped++;
        continue;
      }
      if (needsRebuild)
        logInfo(`${rel} → ${locale}: mirror needs a rebuild (English copy or leaked frontmatter)`);
      if (edited)
        logInfo(`${rel} → ${locale}: mirror edited since its last record — re-recording it`);
      tasks.push({ rel, locale, targetAbs, sourceChanged, missingTarget });
    }
  }

  logInfo(
    `work units: ${tasks.length} (skipped up-to-date: ${stats.skipped} of ${stats.considered})`
  );

  if (opts.dryRun) {
    for (const t of tasks) {
      console.log(`  [DRY] ${t.rel} → ${path.relative(ROOT, t.targetAbs)}`);
    }
    logInfo(`dry-run complete — would translate ${tasks.length} files`);
    return;
  }

  const startMs = Date.now();

  await Promise.all(
    tasks.map((task) =>
      limit(async () => {
        const localeEntry = config.locales.find((l) => l.code === task.locale);
        const sourceText = sourceHashes.get(task.rel).text;
        const sourceHash = sourceHashes.get(task.rel).hash;
        const topHeading = extractTopHeading(sourceText);
        const body = stripTopHeading(sourceText);

        const sections = splitSections(body);
        let translatedBody;
        try {
          const plan = await resolveSectionPlan({ task, state, opts, sections });
          if (plan && plan.translate.length < sections.length) {
            const out = [...sections];
            for (const [i, text] of plan.reuse) out[i] = text;
            for (const i of plan.translate) {
              // An empty preamble (body opening with `## `) has nothing to send.
              out[i] = sections[i].trim()
                ? await translateBody(sections[i], localeEntry, backend)
                : "";
            }
            translatedBody = out.join("\n\n");
            logInfo(
              `${task.rel} → ${task.locale}: ${plan.translate.length}/${sections.length} sections retranslated`
            );
          } else {
            translatedBody = await translateBody(body, localeEntry, backend);
          }
          // Check the assembled document before writing content or advancing
          // provenance, including sections that came from the reuse cache.
          const checked = validateTranslatedChunk(body, translatedBody);
          if (checked.problems.length) {
            throw new Error(`assembled document failed validation: ${checked.problems.join("; ")}`);
          }
          translatedBody = checked.text;
        } catch (err) {
          stats.failed++;
          failures.push({ rel: task.rel, locale: task.locale, error: err.message });
          logError(`${task.rel} [${task.locale}] failed: ${err.message}`);
          return;
        }

        // The translation keeps the source's relative links and images, which point where the
        // source lives; rebase them to the mirror's directory (see lib/mirror-paths.mjs).
        const mirrorRel = path.relative(ROOT, task.targetAbs).split(path.sep).join("/");
        if (rebasesMirrorOf(task.rel)) {
          translatedBody = rebaseMirrorPaths(translatedBody, {
            sourceRel: task.rel,
            mirrorRel,
            exists: (rel) => existsSync(path.join(ROOT, ...rel.split("/"))),
          });
        }
        // Translated headings get new GitHub anchors; pin the source's where the mirror or a
        // root-level source links to them (see lib/mirror-anchors.mjs, #23743). A fresh
        // translation has the source's structure, so position is enough evidence. A reused
        // section may not have it: say which links lost their anchor.
        const fragments = fragmentsToPin(translatedBody, task.rel, inbound);
        translatedBody = pinSourceAnchors(translatedBody, body, {
          mirrorDir: path.posix.dirname(mirrorRel),
          sourceDir: path.posix.dirname(task.rel),
          fragments,
        });
        const lost = unresolvedFragments(translatedBody, body, fragments).map((f) => `#${f}`);
        if (lost.length > 0) {
          logWarn(`  ${task.rel} [${task.locale}]: no heading matched for ${lost.join(", ")}`);
        }

        const heading = topHeading
          ? `# ${topHeading} (${localeEntry.native})`
          : `# ${path.basename(task.rel, ".md")} (${localeEntry.native})`;
        const langBar = buildMirrorBar(task.rel, task.locale, config);
        const rawContent = `${heading}\n\n${langBar}\n\n---\n\n${translatedBody.trim()}\n`;
        // Pre-format with Prettier (markdown parser) so the on-disk content
        // matches what `lint-staged` would produce. This keeps `target_hash`
        // stable across commit hooks.
        const finalContent = await formatMarkdown(rawContent, task.targetAbs);

        await fs.mkdir(path.dirname(task.targetAbs), { recursive: true });
        await fs.writeFile(task.targetAbs, finalContent, "utf8");

        const targetHash = sha256(Buffer.from(finalContent, "utf8"));
        const record = {
          source_hash: sourceHash,
          target_hash: targetHash,
          section_hashes: sectionHashes(sections),
          updated_at: new Date().toISOString(),
        };
        state.sources[task.rel].locales[task.locale] = record;
        touched.push({ rel: task.rel, locale: task.locale, sourceHash, record });

        stats.translated++;
        logInfo(`✓ ${task.rel} → ${task.locale} (${translatedBody.length} chars)`);
      })
    )
  );

  // Save state even on partial failure so future runs only retry what failed. Several
  // `--locale=<code>` runs execute in parallel during a batch, so re-read the file and merge
  // only this run's entries instead of overwriting the whole state (last writer used to win
  // and the other runners' work vanished from the state — 2026-09-16).
  let fresh = null;
  try {
    fresh = await loadState();
  } catch (err) {
    logWarn(`${err.message} at save time — merging into this run's snapshot instead`);
  }
  const merged = mergeStateUpdates(fresh, touched, state);
  const currentHashes = new Map([...sourceHashes].map(([rel, { hash }]) => [rel, hash]));
  for (const rel of healSourceHashes(merged, currentHashes, docsLocales)) {
    logInfo(`${rel}: every locale already records the current source — source hash updated`);
  }
  await saveState(merged);

  const elapsedSec = ((Date.now() - startMs) / 1000).toFixed(1);
  logInfo(
    `summary: translated=${stats.translated}, skipped=${stats.skipped}, failed=${stats.failed}, total considered=${stats.considered}, elapsed=${elapsedSec}s`
  );

  if (opts.failuresJson) {
    const translatedUnits = touched.map(({ rel, locale }) => ({ rel, locale }));
    const summary = { ...stats, failures, translatedUnits };
    await fs.writeFile(
      path.resolve(opts.failuresJson),
      `${JSON.stringify(summary, null, 2)}\n`,
      "utf8"
    );
  }

  if (failures.length) {
    logWarn(`${failures.length} failures:`);
    for (const f of failures) console.warn(`  - ${f.rel} [${f.locale}]: ${f.error}`);
    const code = translationExitCode(stats);
    if (code === EXIT_PARTIAL) {
      logWarn(
        `partial run: ${stats.translated} translated and recorded, ${failures.length} left as they were`
      );
    }
    process.exit(code);
  }
}

// argv[1] is unset under `node -e` (the refresh workflow imports blockingDrift that way).
const isDirectRun = process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename;
if (isDirectRun) {
  main().catch((err) => {
    logError(err?.stack || err?.message || String(err));
    process.exit(1);
  });
}
