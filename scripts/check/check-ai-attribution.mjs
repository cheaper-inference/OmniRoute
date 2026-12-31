#!/usr/bin/env node
// scripts/check/check-ai-attribution.mjs
// Gate: Hard Rule #16 — never credit or advertise an AI assistant, LLM, or automation account in
// commit / PR metadata. Two forbidden forms:
//   (a) `Co-Authored-By` trailers naming an AI/bot (names containing Claude / GPT / Copilot / Codex /
//       Gemini / Bot…, or e-mails at anthropic.com / openai.com / bot-owned noreply.github.com);
//   (b) AI-generation footers anywhere in a commit message or PR title/body
//       (`🤖 Generated with [Claude Code]`, "Generated with Claude Code", "Made with <AI tool>",
//       `Claude-Session:` trailers, …).
// Human collaborators MAY be credited with standard `Co-authored-by: Name <email>` trailers — the
// upstream-port workflows depend on it — so only the AI/bot signatures below are rejected.
//
// Incident record: 8 contributor commits reached release/v3.8.51 with such trailers through squash
// merges that copied the PR commit bodies (#14436). This gate runs:
//   • in CI on every PR commit of the range base..head plus the PR title/body — in the
//     quality.yml merge-integrity job for non-draft PRs (including docs-only diffs) and as a
//     lint step in ci.yml;
//   • locally as the husky `commit-msg` hook on the message being committed.
//
// Usage:
//   node scripts/check/check-ai-attribution.mjs                                  # CI: reads GITHUB_EVENT_PATH
//   node scripts/check/check-ai-attribution.mjs --range <base>..<head>          # explicit range
//   node scripts/check/check-ai-attribution.mjs --message-file .git/COMMIT_EDITMSG   # hook
//   node scripts/check/check-ai-attribution.mjs --pr-title "…" --pr-body-file body.md
// Exit 1 on any hit; prints every offending line with its commit.
//
// Historical allowlist: config/quality/ai-attribution-allowlist.json lists FULL commit SHAs that
// were already merged into a release branch before (or past) this gate and cannot be rewritten —
// the release PR scans the whole main..release range. It only narrows the --range scan; the
// commit-msg hook and the PR title/body checks never consult it.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isMainModule } from "../lib/is-main-module.mjs";
import { resolvePullRequestComparison } from "./pullRequestComparison.mjs";

const DEFAULT_ALLOWLIST = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
  "config",
  "quality",
  "ai-attribution-allowlist.json"
);

/** Full SHAs of historical, already-merged commits the --range scan skips (see header). */
export function loadAllowlist(file = DEFAULT_ALLOWLIST) {
  if (!fs.existsSync(file)) return new Set();
  const doc = JSON.parse(fs.readFileSync(file, "utf8"));
  const shas = Object.keys(doc?.commits ?? {});
  for (const sha of shas) {
    // Abbreviated SHAs would silently match more than the reviewed commit.
    if (!/^[0-9a-f]{40}$/.test(sha))
      throw new Error(`ai-attribution allowlist: not a full SHA: ${sha}`);
    if (!doc.commits[sha]?.reason)
      throw new Error(`ai-attribution allowlist: ${sha} has no reason`);
  }
  return new Set(shas);
}

/** Trailer-name patterns that denote an AI assistant, LLM or automation account. */
// Only unambiguous AI/bot names: "Devin", "Cursor", "Jules", "Gemini" are also human first names or
// products a human may work at, so they are matched only in generation footers, never in trailers.
const AI_NAME_RE =
  /\b(claude|chatgpt|gpt(?:-?\d)?|openai|codex|copilot|anthropic|aider|windsurf|llm|ai assistant)\b|\[bot\]|\bbot\b/i;
/** E-mail domains / addresses owned by AI vendors or bot accounts. */
const AI_EMAIL_RE =
  /@(?:anthropic\.com|openai\.com|users\.noreply\.github\.com\b.*\[bot\]|noreply\.anthropic\.com)|noreply@anthropic\.com|codex@openai\.com|copilot@github\.com|\[bot\]@/i;
/**
 * GitHub's Dependabot co-authors its own dependency-bump commits. It is a first-party dependency
 * bot, not an AI assistant, and it does not hide the real author, so the maintainer exempted it
 * (2026-09-29, v3.8.51 release). Matched on BOTH the exact name and one of its two exact addresses
 * (the noreply co-author address, and `support@github.com` from the `Signed-off-by` Dependabot
 * writes on its bump commits since 2026-10), so no other `[bot]` account (or a look-alike name)
 * can ride on this exemption.
 */
const DEPENDABOT_TRAILER_RE =
  /^dependabot\[bot\]\s*<(?:49699333\+dependabot\[bot\]@users\.noreply\.github\.com|support@github\.com)>$/i;

/** Footers / trailers that advertise AI generation. */
const AI_FOOTER_RE =
  /(generated (?:with|by)\s+\[?(?:claude|chatgpt|gpt|copilot|codex|gemini|cursor|devin|aider|windsurf|an? ai)|🤖 generated with|^\s*claude-session:|^\s*codex-session:|^\s*(?:ai|llm)-generated\s*:)/i;
/**
 * "Made with <tool>" is attribution only when the tool is the object of the phrase,
 * not when a technical term follows it ("table made with cursor pagination").
 * Version suffixes ("Made with GPT-4") and decorations — a trailing URL, emoji or
 * parenthesis — keep the tool as the object, so they still count; only a lowercase
 * ASCII word continuing the sentence (a common noun, as in prose) clears the match.
 * Closing quotes or brackets are skipped before that check, so prose that merely
 * quotes the phrase to discuss it ("Made with Cursor" footers, say) stays clean
 * while a quoted standalone footer is still attribution. The lookahead-capture
 * (?=(…))\\1 keeps the tool name atomic: without it the optional version group can
 * retreat ("GPT-4" → "GPT") to an earlier position where the clearing check no
 * longer sees the prose continuation, and the mention would be flagged anyway.
 */
const AI_MADE_WITH_RE =
  /\bmade\s+with\s+(?=(claude(?:\s+code)?|chatgpt|gpt(?:-?\d+(?:\.\d+)*)?|copilot|codex|gemini|cursor(?:\s+(?:ai|editor|ide))?|devin|aider|windsurf))\1(?!["'”’)\]]*[\s\-–—][a-z])/i;

/** `git commit -v` appends a diff below this scissors line; it is not commit metadata. */
const GIT_VERBOSE_SCISSORS_RE = /^#?\s*-{24} >8 -{24}$/;

function stripGitVerboseScissors(text) {
  const lines = text.split(/\r?\n/);
  const scissors = lines.findIndex((line) => GIT_VERBOSE_SCISSORS_RE.test(line.trim()));
  if (scissors === -1) return text;
  // Strip only what git itself will truncate: in verbose mode git writes the scissors
  // followed by hint comment lines and the uncommented staged diff. A literal scissors
  // line typed into `-m` or the editor is RETAINED in the commit (cleanup=whitespace),
  // so everything below it stays commit metadata and must be scanned.
  const firstPayload = lines
    .slice(scissors + 1)
    .find((line) => line.trim() && !line.trim().startsWith("#"));
  if (firstPayload && firstPayload.trimStart().startsWith("diff --git ")) {
    return lines.slice(0, scissors).join("\n");
  }
  return text;
}

/**
 * Return the offending lines of one message (empty array = clean).
 * Exported for the unit test; pure function of the text.
 */
export function findAiAttribution(text, { stripGitVerboseScissors: stripScissors = false } = {}) {
  const hits = [];
  const scanText = stripScissors ? stripGitVerboseScissors(text) : text;
  for (const raw of scanText.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    const trailer = line.match(
      /^(co-authored-by|signed-off-by|reviewed-by|authored-by)\s*:\s*(.+)$/i
    );
    if (trailer) {
      const who = trailer[2];
      if (DEPENDABOT_TRAILER_RE.test(who.trim())) continue;
      // name part = everything before the first "<" (not HTML sanitization — CodeQL js/incomplete-multi-character-sanitization does not apply)
      const name = who.split("<")[0];
      if (AI_NAME_RE.test(name) || AI_EMAIL_RE.test(who)) {
        hits.push(line);
        continue;
      }
    }
    if (AI_FOOTER_RE.test(line) || AI_MADE_WITH_RE.test(line)) hits.push(line);
  }
  return hits;
}

function git(args) {
  return execFileSync("git", args, { encoding: "utf8", maxBuffer: 1 << 26 });
}

/** Every commit in `range` → [{ hash, subject, hits }] for the ones that hit. */
export function scanRange(range, allow = new Set(), skipped = []) {
  const out = git(["log", "--format=%x01%H%x02%s%x02%B", range]);
  const bad = [];
  for (const rec of out.split("\u0001").filter(Boolean)) {
    const [hash, subject, body = ""] = rec.split("\u0002");
    if (allow.has(hash)) {
      skipped.push(hash);
      continue;
    }
    const hits = findAiAttribution(body);
    if (hits.length) bad.push({ hash: hash.slice(0, 10), subject: subject.trim(), hits });
  }
  return bad;
}

function parseArgs(argv) {
  const a = {
    range: null,
    messageFile: null,
    prTitle: null,
    prBodyFile: null,
    prBodyText: null,
    allowlist: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === "--range") ((a.range = v), i++);
    else if (k === "--message-file") ((a.messageFile = v), i++);
    else if (k === "--pr-title") ((a.prTitle = v), i++);
    else if (k === "--pr-body-file") ((a.prBodyFile = v), i++);
    else if (k === "--allowlist") ((a.allowlist = v), i++);
  }
  return a;
}

/** In GitHub Actions with no CLI args: scan the pull_request of the event payload (null = not a PR). */
export function inputsFromGithubEvent(
  eventPath = process.env.GITHUB_EVENT_PATH,
  { cwd = process.cwd(), env = process.env } = {}
) {
  if (!eventPath || !fs.existsSync(eventPath)) {
    if (env.GITHUB_EVENT_NAME === "pull_request") throw new Error("Missing PR event payload");
    return undefined;
  }
  const ev = JSON.parse(fs.readFileSync(eventPath, "utf8"));
  const pr = ev?.pull_request;
  if (!pr) {
    if (env.GITHUB_EVENT_NAME === "pull_request") throw new Error("Missing PR event identity");
    return null;
  }
  const { baseSha, headSha } = resolvePullRequestComparison({ pr, cwd, env });
  return {
    range: `${baseSha}..${headSha}`,
    prTitle: typeof pr.title === "string" ? pr.title : "",
    prBody: typeof pr.body === "string" ? pr.body : "",
  };
}

export function main(argv = process.argv.slice(2)) {
  const a = parseArgs(argv);
  if (!a.range && !a.messageFile && !a.prTitle && !a.prBodyFile) {
    let ev;
    try {
      ev = inputsFromGithubEvent();
    } catch (error) {
      console.error(`[ai-attribution] INCOMPLETE — ${error.message}`);
      return 2;
    }
    if (ev === null) {
      console.log("[ai-attribution] OK — not a pull_request event, nothing to scan.");
      return 0;
    }
    if (ev) {
      a.range = ev.range;
      console.log(`[ai-attribution] PR comparison range: ${a.range}`);
      a.prTitle = ev.prTitle;
      a.prBodyText = ev.prBody;
    }
  }
  let failed = false;
  const report = (label, hits) => {
    if (!hits.length) return;
    failed = true;
    console.error(`[ai-attribution] ✗ ${label}`);
    for (const h of hits) console.error(`    ${h}`);
  };
  if (a.range) {
    const skipped = [];
    for (const c of scanRange(a.range, loadAllowlist(a.allowlist ?? undefined), skipped))
      report(`commit ${c.hash} — ${c.subject}`, c.hits);
    if (skipped.length)
      console.log(
        `[ai-attribution] skipped ${skipped.length} historical commit(s) listed in config/quality/ai-attribution-allowlist.json`
      );
  }
  if (a.messageFile)
    report(
      "commit message",
      findAiAttribution(fs.readFileSync(a.messageFile, "utf8"), {
        stripGitVerboseScissors: true,
      })
    );
  if (a.prTitle) report("PR title", findAiAttribution(a.prTitle));
  if (a.prBodyFile && fs.existsSync(a.prBodyFile))
    report("PR body", findAiAttribution(fs.readFileSync(a.prBodyFile, "utf8")));
  if (a.prBodyText) report("PR body", findAiAttribution(a.prBodyText));
  if (!a.range && !a.messageFile && !a.prTitle && !a.prBodyFile) {
    console.error(
      "[ai-attribution] usage: --range <a>..<b> | --message-file <f> | --pr-title <t> --pr-body-file <f>"
    );
    return 2;
  }
  if (failed) {
    console.error(
      "[ai-attribution] FAIL — Hard Rule #16: strip AI/bot Co-Authored-By trailers and AI-generation footers " +
        "(human co-authors stay). See AGENTS.md → Hard Rules → #16 and issue #14436."
    );
    return 1;
  }
  console.log("[ai-attribution] OK — no AI/bot attribution in the scanned metadata.");
  return 0;
}

if (isMainModule(import.meta.url)) {
  process.exit(main());
}
