#!/usr/bin/env node
// Validates that count-based assertions in docs match the actual code state.
//
// Two tiers of checks:
//   • STRICT (always blocking — exit 1 on drift): high-confidence, slow-moving counts
//     that historically caused the worst drift across user-facing documentation.
//       - provider count (source of truth: docs/reference/PROVIDER_REFERENCE.md total,
//         which is auto-generated from src/shared/constants/providers.ts)
//       - i18n locale count (source of truth: config/i18n.json `locales`)
//   • SOFT (heuristic — only fails with --strict): file-count based assertions that can
//     false-positive.
//       - executors count in open-sse/executors/
//       - routing strategies in src/shared/constants/routingStrategies.ts
//       - OAuth providers in src/lib/oauth/providers/
//       - A2A skills in src/lib/a2a/skills/
//       - Cloud agents in src/lib/cloudAgent/agents/
//
// Two MODES (plan "derived numbers and texts resolved only at release", 2026-11-13; the mode
// comes from scripts/check/lib/gateMode.mjs: --mode=pr|release, OMNIROUTE_GATE_MODE, then the
// Actions event — a feature pull_request or a queue batch is `pr`, everything else `release`):
//
//   release  strict equality between the docs and the live code, exactly as this gate always
//            ran: the release PR, the release skill, `release:refresh-derived --check`, local runs.
//   pr       judges only what the change did. A derived number is written once, by the release
//            refresh (`npm run release:refresh-derived`) or the nightly refresh PR, so between
//            releases the base is stale BY DESIGN and a feature PR must not be red for it. Each
//            derived check reads its claims at the PR base and at the head with the SAME locator
//            the release mode uses, and fails only (1) a value the PR wrote that the base did not
//            have, or (2) a required claim the base had and the PR removed. Content invariants
//            that need no facts run in both modes; checks that need the live facts and have no
//            claim span to diff run in release mode only. No tsx subprocess in pr mode.
//
// Every check carries `scope`: "derived" | "invariant" | "release-only".
//
// Exit codes: 0 ok · 1 divergence (STRICT, soft with --strict, or a PR violation) ·
// 2 infrastructure (code facts could not be collected; PR diff base unresolvable in CI) — never
// a documentation divergence.
// Run: node scripts/check/check-docs-counts-sync.mjs [--mode=pr|release] [--strict]
//
// NOTE: PROVIDER_REFERENCE.md is no longer blindly trusted — a STRICT check compares
// the doc's `Total providers` against the live provider modules (the same collections
// the generator reads), so a hand-stale doc is a red, not a silently propagated total.
// Fix by running `npm run gen:provider-reference`. Additional STRICT coverage added in
// the 2026-08-12 hardening: llm.txt (providers), migration count (README/AGENTS/llm.txt),
// and canonical numbers inside the README SVG diagrams (providers / MCP tools / routing
// strategies / free-tier pools). The package.json description must stay count-free
// (2026-11-13): a STRICT guard rejects an exact provider count there.

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildReadmeDatabaseRowChecks } from "./lib/readmeMigrationCount.mjs";
import {
  SVG_CANONICAL_PATTERNS,
  applyEdits,
  locateCoverageFloorClaims,
  locateManagedCoverageFloorClaims,
  locateFreeTokenClaims,
  locateGatedClaims,
  locateHeadlineClaims,
  locateNumberClaims,
  locateSvgCanonicalClaims,
  locateVersionClaims,
  lineOf,
} from "./lib/derivedClaims.mjs";
import {
  evaluatePrDiff,
  isDerivedWriterBranch,
  planRewritesForChecks,
} from "./lib/derivedClaimsDiff.mjs";
import { buildFreeTierProviderTableCheck } from "./lib/freeTierProviderTableCheck.mjs";
import {
  describeGateMode,
  listChangedFiles,
  resolveGateModeInfo,
  resolveHeadBranch,
  resolvePrDiffBase,
} from "./lib/gateMode.mjs";
import {
  buildReachChecks,
  hasReachSections,
  parseReachFacts,
  readReachFacts,
  REACH_FACTS_PATH,
} from "./lib/reachClaims.mjs";
import * as factsLib from "../release/facts.mjs";
import { realpathSync } from "node:fs";
import {
  countFiles,
  parseProviderTotal,
  countRoutingStrategies,
  countScoringFactors,
  readProviderTotal,
  countMigrations,
  countLocales,
  readCodeFacts,
  readPackageVersion,
  readCoverageRatchetFloors,
} from "../release/facts.mjs";

// The fact readers live in scripts/release/facts.mjs (shared with `npm run facts` and
// `npm run release:refresh-derived`). Re-exported so existing importers keep working.
export {
  __setSpawnSyncForTest,
  __resetSpawnSyncForTest,
  parseScoringFactors,
  parseProviderTotal,
  readProviderTotal,
  countMigrations,
  countLocales,
  readPackageVersion,
  readCoverageRatchetFloors,
} from "../release/facts.mjs";

export {
  DERIVED_VALUE_WRITER_BRANCHES,
  evaluatePrDiff,
  isDerivedWriterBranch,
} from "./lib/derivedClaimsDiff.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");

// A parity test keeps this copy of the catalog formatter in sync so the gate can skip app imports.
export function formatTokenHeadline(tokens) {
  if (!Number.isFinite(tokens) || tokens < 0) {
    throw new RangeError(
      `formatTokenHeadline: expected a non-negative finite number, got ${tokens}`
    );
  }
  const millions = Math.round(tokens / 1e6);
  if (millions < 1000) return `~${millions}M`;
  return `~${(tokens / 1e9).toFixed(1)}B`;
}

// PURE: the reference document must NAME every shipped pack. Reporting which one is
// missing is the point — "6 packs" tells a doc it is stale, "chaos-mode is missing"
// tells it what to write.
export function makeModePackNamesValidator(names) {
  return (content) => {
    if (!names.length) return { ok: true, detail: "no mode packs found in source — skipping" };
    // Token boundary, not `includes`: "ship-fast" is a substring of
    // "ship-fast-v2", so a doc could satisfy the gate while naming a pack that
    // does not ship — and a future pack named as a prefix of another would be
    // masked by it.
    const missing = names.filter(
      (name) =>
        !new RegExp(`(^|[^\\w-])${name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^\\w-]|$)`).test(
          content
        )
    );
    if (!missing.length) return { ok: true, detail: `all ${names.length} mode packs are named` };
    return { ok: false, detail: `mode pack(s) never named in this file: ${missing.join(", ")}` };
  };
}

// PURE: tally STRICT vs SOFT drift for a list of checks, given a content lookup.
// `getContent(file) -> string | null`. A check whose `actual` is 0 is skipped (the
// source count could not be determined). `actual==="ERR"` is a STRICT failure, not a skip.
// Returns { strict, soft, lines }.
export function tallyDrift(checks, getContent) {
  let strict = 0;
  let soft = 0;
  const lines = [];
  for (const c of checks) {
    const tier = c.strict ? "STRICT" : "soft";
    lines.push(`\n• ${c.label}: ${c.actual} (real) [${tier}]`);
    if (c.actual === "ERR") {
      if (c.validate) {
        const v = c.validate("", `code facts:${c.actual}`);
        lines.push(`  ${v.ok ? "✓" : c.strict ? "✗" : "⚠"} ${c.label} — ${v.detail}`);
        if (!v.ok) {
          if (c.strict) strict++;
          else soft++;
        }
      } else {
        lines.push(`  ${c.strict ? "✗" : "⚠"} ${c.label} — readCodeFacts unavailable`);
        if (c.strict) strict++;
        else soft++;
      }
      continue;
    }
    if (c.actual === 0 || c.actual === "0") {
      lines.push(`  ⚠ could not determine ${c.docKey} count from source — skipping`);
      continue;
    }
    for (const f of c.files) {
      const content = getContent(f);
      if (c.validate) {
        if (content == null) continue;
        const v = c.validate(content, f);
        lines.push(`  ${v.ok ? "✓" : c.strict ? "✗" : "⚠"} ${f} — ${v.detail}`);
        if (!v.ok) {
          if (c.strict) strict++;
          else soft++;
        }
        continue;
      }
      const found = content != null && content.includes(String(c.actual));
      if (found) {
        lines.push(`  ✓ ${f} mentions "${c.actual}"`);
      } else {
        lines.push(`  ${c.strict ? "✗" : "⚠"} ${f} does NOT mention "${c.actual}" for ${c.docKey}`);
        if (c.strict) strict++;
        else soft++;
      }
    }
  }
  return { strict, soft, lines };
}

// Lightweight literal claim helper — checks that the expected string appears in the file.
function makeLiteralClaimValidator(expected, opts) {
  return (content) =>
    content.includes(String(expected))
      ? { ok: true, detail: `literal "${expected}" present — ${opts?.what ?? "literal"}` }
      : {
          ok: false,
          detail: `expected literal "${expected}" not found — ${opts?.what ?? "literal"}`,
        };
}

// The docs publish rounded free-token figures ("~93M", "~1.62B", "~11.4B"). Each claim is judged
// against the live value of ITS kind only (lib/derivedClaims.mjs → locateFreeTokenClaims): a
// first-month figure printed as the real one fails even when it matches the first month. The
// tolerance follows the printed precision: half a unit of the last digit plus 0.5% of the live
// value ("~2.22B" for 2.2127B passes; "~12.0B" for 11.35B fails, "~12B" would not — so the docs
// always print through formatTokenHeadline). Figures outside the whitelist (the theoretical
// ceiling, the historical "previous ~1.94B", per-provider and per-model rows) are never claims.
//
// `extractHeadlineClaims` keeps its historical shape (headline kinds only, value in tokens).
export function extractHeadlineClaims(content) {
  return locateHeadlineClaims(content).map(({ value, text }) => ({ value, text }));
}

// The eligibility-gated figure ("+~6M behind regional identity verification") has its own anchor.
export function extractGatedClaims(content) {
  return locateGatedClaims(content).map(({ tokens, unit, text }) => ({ tokens, unit, text }));
}

// Live value of each claim kind, from the totals passed to checkFreeTierHeadline. `r` is a share
// (0..1); its claims are printed in percentage points.
const FREE_TOKEN_TOTAL_OF = {
  "headline:steady": (t) => t.s,
  "headline:first": (t) => t.m,
  "rowSum:live": (t) => t.l,
  "rowSum:total": (t) => t.t,
  retiredShare: (t) => (Number.isFinite(t.r) ? t.r * 100 : undefined),
};
const FREE_TOKEN_KIND_NAME = {
  "headline:steady": "real",
  "headline:first": "first month",
  "rowSum:live": "live row sum",
  "rowSum:total": "row sum with ended offers",
  retiredShare: "share from ended offers",
};

function describeLive(key, live) {
  return key === "retiredShare"
    ? `${live.toFixed(2)}%`
    : `${formatTokenHeadline(live)} (${live} tokens)`;
}

function isStaleFreeTokenClaim(claim, live) {
  const margin = claim.key === "retiredShare" ? 0.1 : 0.005 * live;
  return Number.isFinite(live) && Math.abs(claim.value - live) > claim.halfStep + margin;
}

/**
 * Judges every free-token claim of `content` against the live value of its kind.
 * `totals`: s real, m first month, g regional-identity gated, l live row sum, t row sum with
 * ended offers (tokens), r share from ended offers (0..1). A kind without a finite total is not
 * judged; a token claim passes when |claim − live| ≤ halfStep + 0.5% of live, a share claim when
 * |claim − live| ≤ half a printed unit + 0.1 point.
 * A document can omit the gated figure when requireGated is false.
 */
export function checkFreeTierHeadline(content, totals, { requireGated = true } = {}) {
  const claims = locateFreeTokenClaims(content);
  if (!claims.length) return { ok: true, detail: "no aggregate free-tier headline in this file" };
  const problems = [];
  const stale = [];
  const judged = new Map();
  for (const c of claims) {
    const live = FREE_TOKEN_TOTAL_OF[c.key](totals);
    if (!Number.isFinite(live)) continue;
    judged.set(c.key, live);
    if (isStaleFreeTokenClaim(c, live)) stale.push(c);
  }
  if (stale.length) {
    const quoted = [...new Set(stale.map((c) => `${c.text} (${FREE_TOKEN_KIND_NAME[c.key]})`))];
    const live = [...new Set(stale.map((c) => c.key))].map(
      (key) => `${FREE_TOKEN_KIND_NAME[key]} ${describeLive(key, judged.get(key))}`
    );
    problems.push(
      `stale free-token figure(s) ${quoted.join(", ")} — live catalog computes ${live.join(", ")}`
    );
  }
  if (Number.isFinite(totals.g) && totals.g > 0) {
    const gated = extractGatedClaims(content);
    const tol = (c) => (c.unit === "B" ? 0.05e9 : 0.5e6);
    const gatedStale = gated.filter((c) => Math.abs(c.tokens - totals.g) >= tol(c));
    if (requireGated && !gated.length) {
      problems.push(
        `missing gated figure — live catalog computes ${Math.round(totals.g / 1e6)}M behind regional identity verification`
      );
    } else if (gatedStale.length) {
      problems.push(
        `stale gated figure ${[...new Set(gatedStale.map((c) => c.text))].join(", ")} — live catalog ` +
          `computes ${Math.round(totals.g / 1e6)}M behind regional identity verification`
      );
    }
  }
  if (!problems.length) {
    return {
      ok: true,
      detail: `${claims.length} free-token claim(s) match the live catalog (${judged.size} kind(s) judged)`,
    };
  }
  return { ok: false, detail: problems.join("; ") };
}

// G-06 (#15159): every claim that asserts which OmniRoute version is CURRENT must equal
// package.json. The seven anchored phrasings and why a bare semver is never a claim are
// documented with the locator (lib/derivedClaims.mjs → locateVersionClaims).
export function makeVersionClaimValidator(expected) {
  return (content) => {
    if (!expected) return { ok: false, detail: "package.json version could not be read" };

    const claims = locateVersionClaims(content);

    if (!claims.length) return { ok: true, detail: "no version claim in this file" };
    const stale = claims.filter((c) => c.value !== expected);
    if (!stale.length)
      return {
        ok: true,
        detail: `${claims.length} version claim(s) match package.json ${expected}`,
      };
    return {
      ok: false,
      detail:
        `stale version: ${[...new Set(stale.map((c) => `"${c.text}"`))].join(", ")} — ` +
        `package.json is ${expected}`,
    };
  };
}

/**
 * G-08 (#15159): validate a documented coverage floor against the BLOCKING
 * ratchet, not against `npm run test:coverage`.
 *
 * AGENTS.md advertised `60/60/60/60` (statements/lines/functions/branches).
 * That number is accurate in isolation — it is what test:coverage hardcodes —
 * but the blocking gate enforces 67.33 / 67.33 / 72.02 / 65.08 from
 * config/quality/quality-baseline.json. So an agent reading AGENTS.md alone
 * would run the floor below the real one and be surprised by a red quality-gate
 * on correct work. AGENTS.md is also an agent-instruction surface: a wrong floor
 * there misleads every future session, not just a human reading docs.
 *
 * Deliberately narrow: it only fires on an explicit four-number coverage-floor
 * claim, so ordinary prose about coverage is untouched.
 *
 * @param {{statements:number,lines:number,functions:number,branches:number}} floors
 * @returns {(content: string) => {ok: boolean, detail: string}}
 */
export function makeCoverageFloorClaimValidator(floors) {
  return (content) => {
    const claims = locateCoverageFloorClaims(content);
    if (!claims.length) return { ok: true, detail: "no coverage-floor claim in this file" };

    const required = [floors.statements, floors.lines, floors.functions, floors.branches];
    const problems = [];
    for (const claim of claims) {
      // Only compare against the requirement it can actually fail: a floor claim
      // sits BELOW the blocking floor, so any component below its requirement is
      // a real understatement. Being above is harmless (stricter than required).
      const shortfalls = required
        .map((required_, i) => ({ required: required_, claimed: claim.values[i] }))
        .filter((c) => c.claimed < c.required);
      if (shortfalls.length) {
        // Show the surrounding line so the report names the offending text.
        const lineStart = content.lastIndexOf("\n", claim.index) + 1;
        const lineEnd = content.indexOf("\n", claim.index);
        const line = content.slice(lineStart, lineEnd === -1 ? undefined : lineEnd).trim();
        problems.push(
          `${claim.text} understates the blocking coverage floor ` +
            `(${shortfalls
              .map((c) => `claims ${c.claimed}, gate requires ${c.required}`)
              .join("; ")}) — ${line}`
        );
      }
    }

    if (!problems.length)
      return {
        ok: true,
        detail: `${claims.length} coverage-floor claim(s) meet or exceed the blocking ratchet`,
      };
    return { ok: false, detail: problems.join(" | ") };
  };
}

// --- Generic numeric-claim gate ---------------------------------------------
// Same principle as the free-tier headline: docs legitimately carry numbers that are
// NOT the aggregate being gated (per-module tool counts like "Memory tool definitions
// (3 tools)", the CLI catalog's "33 tools (25 CLI Code's ...)" next to the MCP total).
// So every check declares what to skip rather than assuming any "N tools" is the claim.
export function extractNumberClaims(content, opts) {
  return locateNumberClaims(content, opts).map(({ value, text }) => ({ value, text }));
}

// Three spellings of the same claim are in use across the docs, and all three
// must be watched: "6 curated **mode packs**", "6 pre-defined weight profiles",
// "4 weight profiles". Matching only the first left the other two unguarded.
const MODE_PACK_CLAIM_PATTERN =
  /(\d+)\s+(?:curated\s+|pre-defined\s+)?\*{0,2}(?:mode\s+packs?|weight\s+profiles?)\b/gi;

export function makeNumberClaimValidator(expected, opts) {
  return (content) => {
    const claims = extractNumberClaims(content, opts);
    if (!claims.length) {
      // Most files in a check's list legitimately never mention the number, so
      // "no claim" is normally a pass. But for a reference document that is
      // supposed to state it, silence is the failure mode that matters: reword
      // the sentence past the pattern and the gate goes quiet while reporting
      // green. `requireClaim` says this file must carry the claim.
      if (opts.requireClaim)
        return {
          ok: false,
          detail:
            `no ${opts.what} claim found, and this file is required to state one — ` +
            `either the sentence was reworded past the pattern, or it was deleted ` +
            `(code has ${expected})`,
        };
      return { ok: true, detail: `no ${opts.what} claim in this file` };
    }
    const stale = claims.filter((c) => c.value !== expected);
    if (!stale.length)
      return { ok: true, detail: `${claims.length} ${opts.what} claim(s) match the code` };
    return {
      ok: false,
      detail:
        `stale ${opts.what}: ${[...new Set(stale.map((c) => `"${c.text}"`))].join(", ")} — ` +
        `code has ${expected}`,
    };
  };
}

// --- v3.8.50 hardening validators --------------------------------------------
// PURE: doc total must equal the live provider-module total (closes the falso-verde
// found in the 2026-08-12 audit: the doc sat hand-stale at 291 while the modules
// defined 338, and every downstream check inherited the stale total).
export function makeProviderReferenceValidator(expected) {
  return (content) => {
    const total = parseProviderTotal(content);
    if (!total) return { ok: false, detail: "no `Total providers: **N**` marker found" };
    if (total === expected)
      return { ok: true, detail: `doc total ${total} matches the live provider modules` };
    return {
      ok: false,
      detail:
        `doc total ${total} is stale — the live provider modules define ${expected} ` +
        `(run npm run gen:provider-reference)`,
    };
  };
}

// PURE: the npm package description must NOT carry an exact provider count. The
// count changes with almost every provider PR, so a number here made every such PR
// conflict on this one line (25 open PRs on 2026-11-13). The description stays
// count-free ("hundreds of providers"); this guard keeps a number from coming back.
// `_expected` is accepted for call-site compatibility and ignored.
const PACKAGE_DESCRIPTION_PROVIDER_COUNT = /\b\d[\d,.]*\+?\s+(?:AI\s+|LLM\s+)?providers?\b/i;

export function makePackageDescriptionValidator(_expected) {
  return (content) => {
    let desc = "";
    try {
      desc = String(JSON.parse(content).description || "");
    } catch {
      return { ok: false, detail: "package.json could not be parsed" };
    }
    if (!desc.trim()) return { ok: false, detail: "package.json has an empty description" };
    const hit = desc.match(PACKAGE_DESCRIPTION_PROVIDER_COUNT);
    if (hit)
      return {
        ok: false,
        detail:
          `description carries an exact provider count ("${hit[0]}") — keep it count-free ` +
          `(e.g. "hundreds of providers"); the number is release-derived: "${desc}"`,
      };
    return { ok: true, detail: "description carries no exact provider count" };
  };
}

// PURE: sweep an SVG's text/aria content for the canonical numbers. Patterns are
// deliberately narrow (lib/derivedClaims.mjs → SVG_CANONICAL_PATTERNS) so path coordinates,
// width/font-size attributes and small unrelated counts can never register as claims.
export function checkSvgCanonicalNumbers(content, expected) {
  const keys = SVG_CANONICAL_PATTERNS.filter(({ key }) => expected[key] != null).map((p) => p.key);
  const claims = locateSvgCanonicalClaims(content, keys);
  const stale = claims
    .filter((c) => c.value !== expected[c.key])
    .map((c) => `"${c.text}" (${c.what} — code has ${expected[c.key]})`);
  if (!claims.length) return { ok: true, detail: "no canonical-number claims in this SVG" };
  if (!stale.length)
    return { ok: true, detail: `${claims.length} canonical claim(s) match the code` };
  return { ok: false, detail: `stale: ${[...new Set(stale)].join(", ")}` };
}

// The README-embedded diagrams that historically rotted because no gate read them
// (the alt-text in README.md is checked, the SVG text nodes never were).
const SVG_DIAGRAM_FILES = [
  "docs/diagrams/readme-hero.svg",
  "docs/diagrams/free-tier-budget.svg",
  "docs/diagrams/promise-pillars.svg",
  "docs/diagrams/comparison-table.svg",
  "docs/diagrams/cli-terminal.svg",
  "docs/diagrams/tier-cascade.svg",
  "public/images/tier-flow-dark.svg",
  "public/images/tier-flow-light.svg",
];

const PROVIDER_COUNT_CLAIM = {
  what: "aggregate provider count",
  // Subsets and approximate counts (100+) have their own denominators.
  pattern: /\b(\d{3,4})\*{0,2}(?:\s+(?:(?:AI|LLM|registered|unique)\s+)?providers\b|-provider\b)/gi,
  skipBefore: /chat model registry covers\s+\*{0,2}$/i,
  skipAfter: /^\s+in\s+(?:>\s*)?OmniRoute v\d+\.\d+\.\d+/i,
};

// "281 migrations" (README), "281 versioned `.sql` files" (codebase guide) and
// "`.sql` migrations (281 files" (repository map).
const MIGRATIONS_CLAIM = {
  what: "migrations",
  pattern:
    /(\d+)\+? (?:(?:versioned )?(?:SQL )?migrations?|versioned `\.sql` files|(?<=`\.sql` migrations \(\d+ )files)\b/gi,
};
// "213 modules in <code>src/lib/db/</code>" (README), "About 213 domain modules" (repository map)
// and "213 DB modules" (architecture overview).
const DB_MODULES_CLAIM = {
  what: "modules in src/lib/db/",
  pattern: /(\d+) (?:modules in <code>src\/lib\/db\/<\/code>|(?:domain|DB) modules\b)/gi,
};
const SCORING_FACTORS_CLAIM = { what: "scoring factors", pattern: /(\d+)[- ]factors?\b/gi };
// "N public strategies" / "N routing strategies" / "**N** strategies" / "(…, N strategies)".
const ROUTING_STRATEGIES_CLAIM = {
  what: "routing strategies",
  pattern: /(?<![\d.])(\d+)\*{0,2}\s+(?:public\s+|routing\s+)?strategies\b/gi,
};
const MCP_TOOLS_CLAIM = {
  what: "MCP tools",
  pattern: /(\d+)[- ]tools?\b/gi,
  // per-module rows ("Memory tool definitions (3 tools)") and the CLI catalog
  // total ("33 tools (25 CLI Code's …)") are not the MCP aggregate
  // per-module rows read "… tool definitions (N tools" / "… management tools
  // (N tools" — the word tool(s)/definitions sits right before the paren. The
  // aggregate ("MCP Server (109 tools", "all 109 tools") never does.
  // "Phase 2 tool handlers" is a phase number, not a tool count
  skipBefore: /(tools?|definitions?)\s*\(\s*$|phase\s+$/i,
  skipAfter: /^\s*\(\d+ CLI/,
};
const MCP_SCOPES_CLAIM = { what: "MCP scopes", pattern: /(\d+) scopes/gi };

// --- Agent-instruction files carry no derived counts (plan 2026-11-13, phase 2) ------------
// AGENTS.md, llm.txt (+ its mirrors, copies of it), the bs AGENTS.md fork, the services guide
// and the skills are read as authority by every agent session. A count there is stale the
// moment a sibling PR lands, and every provider PR used to rewrite it (on 2026-11-13, 37 open
// PRs edited AGENTS.md's count lines, proposing 13 different provider totals). These files point
// to the source and to `npm run facts` instead; this invariant keeps a count from coming back,
// in both modes.
const INSTRUCTION_COUNT_CLAIMS = [
  PROVIDER_COUNT_CLAIM,
  MIGRATIONS_CLAIM,
  SCORING_FACTORS_CLAIM,
  ROUTING_STRATEGIES_CLAIM,
  { what: "routing strategies", pattern: /Strategies\*{0,2}\s*\((\d+)\)/g },
  MCP_TOOLS_CLAIM,
  MCP_SCOPES_CLAIM,
  { what: "mode packs", pattern: MODE_PACK_CLAIM_PATTERN },
];
// The bs fork translates the prose; Bosnian declines the noun after the number.
const INSTRUCTION_COUNT_CLAIMS_BS = [
  { what: "provider count (bs)", pattern: /\b(\d{3,4})\s+(?:LLM\s+)?dobavlja\p{L}*/giu },
  { what: "migrations (bs)", pattern: /\b(\d+)\s+migracij\p{L}*/giu },
  { what: "MCP tools (bs)", pattern: /\b(\d{2,4})\s+alat\p{L}*/giu },
  { what: "MCP scopes (bs)", pattern: /\b(\d+)\s+opseg\p{L}*/giu },
  { what: "routing strategies (bs)", pattern: /\b(\d+)\s+(?:javn\p{L}*\s+)?strategij\p{L}*/giu },
  { what: "scoring factors (bs)", pattern: /\b(\d+)\s+faktor\p{L}*/giu },
];

/** The agent-instruction files the invariant guards (skills listed from the tree). */
export function agentInstructionFiles(root = ROOT) {
  const skills = [];
  const dir = path.join(root, "skills");
  if (fs.existsSync(dir)) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory() && fs.existsSync(path.join(dir, entry.name, "SKILL.md"))) {
        skills.push(`skills/${entry.name}/SKILL.md`);
      }
    }
  }
  return [
    "AGENTS.md",
    "llm.txt",
    "docs/i18n/bs/AGENTS.md",
    "open-sse/services/AGENTS.md",
    "src/shared/constants/agentSkills.ts",
    "skills/README.md",
    ...skills.sort(),
  ];
}

/** PURE. Rejects any derived count in an agent-instruction file. */
export function makeInstructionCountFreeValidator(file) {
  const specs =
    file === "docs/i18n/bs/AGENTS.md" ? INSTRUCTION_COUNT_CLAIMS_BS : INSTRUCTION_COUNT_CLAIMS;
  return (content) => {
    const found = [];
    for (const spec of specs) {
      for (const c of locateNumberClaims(content, spec)) {
        const line = content.slice(0, c.start).split("\n").length;
        found.push(`"${c.text}" (${spec.what}, line ${line})`);
      }
    }
    if (!found.length) return { ok: true, detail: "no derived count" };
    return {
      ok: false,
      detail:
        `agent-instruction file carries derived count(s): ${found.join(", ")} — point to the ` +
        "source and to `npm run facts` instead (plan 2026-11-13, phase 2)",
    };
  };
}

// --- Row-sum figure placement ---------------------------------------------------------------
// Owner decisions D47 and D48 (2026-11-21). The big figure (rowSum:total: every row added up,
// ended offers included, the way other catalogs count) is public, printed first, and never
// travels alone: it carries its label and the real figure (headline:steady) sits in the same
// block — or, on a one-line surface (a `#` heading, an `alt="…"` text), on the same line. The
// row sum of the live catalog (rowSum:live) belongs to the method page. package.json and llm.txt
// carry no token figure at all; MCP/A2A outputs carry the real figure only.
// Owner decision (2026-11-26): a starred total can put its label and the real figure in an
// asterisk footnote in the same section. The note links to the method outside the method page.
// Alt text carries the full pair inline, with no asterisk. On 2026-12-07 the owner removed the
// README's two footnotes and shortened its hero alt. These invariants run in both modes.

/** Files that must carry the big figure: the two pages that print the D47 block (Radar v2, plan 02). */
export const ROW_SUM_REQUIRED_FILES = ["README.md", "docs/reference/FREE_TIERS.md"];
// Trees whose *.ts sources produce MCP/A2A output text. Test files are not outputs: a test that
// pins "the output never says ~11.4B as others count" has to spell the string.
const ROW_SUM_FORBIDDEN_TREES = ["open-sse/mcp-server", "src/lib/a2a"];

function listOutputSources(root, dir) {
  const out = [];
  const walk = (rel) => {
    let entries;
    try {
      entries = fs.readdirSync(path.join(root, rel), { withFileTypes: true });
    } catch {
      return;
    }
    for (const e of entries) {
      const child = `${rel}/${e.name}`;
      if (e.isDirectory()) {
        if (e.name !== "node_modules" && e.name !== "__tests__") walk(child);
      } else if (e.name.endsWith(".ts") && !/\.(?:test|spec)\.ts$/.test(e.name)) {
        out.push(child);
      }
    }
  };
  walk(dir);
  return out.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}

/** Files that never carry a row-sum figure: package.json, llm.txt and the MCP/A2A sources. */
export const ROW_SUM_FORBIDDEN_FILES = [
  "package.json",
  "llm.txt",
  ...ROW_SUM_FORBIDDEN_TREES.flatMap((dir) => listOutputSources(ROOT, dir)),
];
/** Files that carry no free-token figure of any kind. */
export const TOKEN_FIGURE_FREE_FILES = ["package.json", "llm.txt"];
/**
 * The big figure is public. `false` is the exit rule (spec §5.3): it leaves every surface the
 * gate reads, and ROW_SUM_REQUIRED_FILES is emptied in the same PR. Flipped only by a recorded
 * owner decision.
 */
export const ROW_SUM_TOTAL_PUBLIC = true;

const ROW_SUM_PAIR_DISTANCE = 600;
// Figures quoted from other catalogs never appear in these documents; comparisons stay generic.
const QUOTED_FIGURE = /(?<![\d.,])10[.,]1\s?B/;
const COMPARISON_WINDOW = 120;
const COMPARISON = /\b(?:more\s+than|mais\s+que|supera|beats)\b/i;

function altSpans(content) {
  const spans = [];
  for (const m of content.matchAll(/\balt\s*=\s*(?:"[^"]*"|'[^']*')/g)) {
    spans.push({ start: m.index, end: m.index + m[0].length });
  }
  return spans;
}

/** The one-line surface around `index` (an alt text or a `#` line), or null. */
function oneLineSurface(content, index, alts) {
  const alt = alts.find((a) => index >= a.start && index < a.end);
  if (alt) return { kind: "alt text", ...alt };
  const start = content.lastIndexOf("\n", index - 1) + 1;
  const nl = content.indexOf("\n", index);
  const end = nl === -1 ? content.length : nl;
  return content.slice(start, end).trimStart().startsWith("#")
    ? { kind: "heading", start, end }
    : null;
}

const gap = (a, b) => (b.start >= a.end ? b.start - a.end : a.start >= b.end ? a.start - b.end : 0);

function hasPairedSteady(claim, steady, surface = null) {
  return surface
    ? steady.some((r) => r.start >= surface.start && r.end <= surface.end)
    : steady.some((r) => gap(claim, r) <= ROW_SUM_PAIR_DISTANCE);
}

const CATALOG_ROW_SUM =
  /\b(?:sum\s+of\s+(?:every|all(?:\s+the)?)\s+(?:catalog\s+rows?|rows?\s+in\s+the\s+catalog)|(?:every|all(?:\s+the)?)\s+(?:catalog\s+)?rows?\s+added\s+up|adding\s+up\s+every\s+catalog\s+row)\b/i;
const ENDED_OFFERS_INCLUDED = /\bended\s+offers\s+included\b/i;
const METHOD_TARGET = "free_tiers.md#how-we-count";

/** True for `FREE_TIERS.md#how-we-count`, alone or after a path, with or without `<…>`. */
function isMethodTarget(target) {
  const bare = target.startsWith("<") && target.endsWith(">") ? target.slice(1, -1) : target;
  const path = bare.toLowerCase();
  if (!path.endsWith(METHOD_TARGET)) return false;
  const prefix = path.slice(0, -METHOD_TARGET.length);
  return prefix === "" || prefix.endsWith("/");
}

/** The quoted href of one `<a …>` tag, or null. */
function hrefOf(tag) {
  const attribute = /\shref=(["'])/i.exec(tag);
  if (!attribute) return null;
  const from = attribute.index + attribute[0].length;
  const to = tag.indexOf(attribute[1], from);
  return to === -1 ? null : tag.slice(from, to);
}

// A real link to the method section: a markdown link (not an image) or an anchor tag. The targets
// are compared as strings, so the patterns stay linear.
function hasMethodLink(text) {
  for (const link of text.matchAll(/(?<!!)\[[^\]\n]+\]\(([^()\s]+)\)/g)) {
    if (isMethodTarget(link[1])) return true;
  }
  for (const [tag] of text.matchAll(/<a\s[^>]*>/gi)) {
    const href = hrefOf(tag);
    if (href !== null && isMethodTarget(href)) return true;
  }
  return false;
}
const FOOTNOTE_MARKER = String.raw`[ \t]*(?:<sub>[ \t]*)?\\?\*(?!\*)[ \t]*(?=\S)`;
const FOOTNOTE_START = new RegExp(`^${FOOTNOTE_MARKER}`, "gim");
// A wrapped note stays together up to the next paragraph, bullet, heading or closing sub tag.
const FOOTNOTE_END = new RegExp(
  String.raw`</sub>|\r?\n(?:[ \t]*\r?\n|${FOOTNOTE_MARKER}|[ \t]*#{1,6}[ \t])`,
  "i"
);

function footnotesInSection(content, claim, headings) {
  const headingIndex = headings.findLastIndex((heading) => heading.index <= claim.start);
  const heading = headings[headingIndex];
  const start = heading ? heading.index + heading[0].length : 0;
  // Include nested headings until the next heading at this level or above.
  const end = headings
    .slice(headingIndex + 1)
    .find((next) => !heading || next[1].length <= heading[1].length)?.index;
  const section = content.slice(start, end);
  return Array.from(section.matchAll(FOOTNOTE_START), (marker) => {
    const offset = marker.index + marker[0].length;
    const [text] = section.slice(offset).split(FOOTNOTE_END, 1);
    return { text, start: start + offset, end: start + offset + text.length };
  });
}

function sectionHeadings(content) {
  return [...content.matchAll(/^ {0,3}(#{1,6})[ \t]+[^\r\n]*/gm)];
}

function footnoteProblems(content, claim, steady, headings, methodPage) {
  const notes = footnotesInSection(content, claim, headings);
  if (!notes.length) return ["missing an asterisk footnote in the same section"];
  const missing = notes.map((note) => {
    const parts = [];
    if (!CATALOG_ROW_SUM.test(note.text)) parts.push("the sum of every catalog row");
    if (!ENDED_OFFERS_INCLUDED.test(note.text)) parts.push('"ended offers included"');
    if (!hasPairedSteady(claim, steady, note)) parts.push("the real figure");
    if (!methodPage && !hasMethodLink(note.text)) {
      parts.push("a link to FREE_TIERS.md#how-we-count");
    }
    return parts;
  });
  const best = missing.reduce((a, b) => (a.length <= b.length ? a : b), missing[0]);
  return best.map((part) => `the asterisk footnote is missing ${part}`);
}

function isUnpairedReadmeTotal(content, claim, surface) {
  const start = content.lastIndexOf("\n", claim.start - 1) + 1;
  // The claim's editable span covers only the digits. The text includes the tilde and unit.
  const end = claim.start - 1 + claim.text.length;
  if (surface?.kind === "alt text") {
    const image = content.slice(start, surface.start);
    return (
      claim.via === "label" &&
      /^<img src="\.\/docs\/diagrams\/readme-hero\.svg" [^<>]*$/.test(image) &&
      content
        .slice(end, surface.end)
        .startsWith(" free tokens a month adding up every catalog row, ended offers included")
    );
  }
  if (claim.via !== "asterisk") return false;
  const before = content.slice(start, claim.start - 1);
  return (
    (before === "**" && content.startsWith(String.raw`\* free tokens a month.`, end)) ||
    (surface?.kind === "heading" &&
      before === "## " &&
      content.slice(end, surface.end) ===
        String.raw`\* Free Tokens / Month Across Third-Party Free Tiers`)
  );
}

/**
 * A starred rowSum:total needs a complete footnote in its section. An unstarred total still
 * needs its inline label outside the method page and a headline:steady within 600 characters
 * (same heading or alt text on a one-line surface). A rowSum:live needs the real figure within
 * 600 characters and stays off one-line surfaces. Quoted figures, nearby comparisons and
 * retired figures are checked regardless of placement. The README's hero and free-tokens
 * title use the 2026-12-07 exceptions above.
 *
 * @param {string} content
 * @param {{ totalPublic?: boolean, methodPage?: boolean, readme?: boolean }} [opts]
 */
export function checkRowSumPlacement(content, opts = {}) {
  const totalPublic = opts.totalPublic ?? ROW_SUM_TOTAL_PUBLIC;
  const methodPage = opts.methodPage ?? false;
  const claims = locateFreeTokenClaims(content);
  const steady = claims.filter((c) => c.key === "headline:steady");
  const alts = altSpans(content);
  const headings = claims.some((c) => c.via === "asterisk") ? sectionHeadings(content) : [];
  const problems = [];
  const at = (c) => `"${c.text}" (line ${lineOf(content, c.start)})`;
  const realNear = (c) => hasPairedSteady(c, steady);

  for (const c of claims) {
    if (c.key === "rowSum:total") {
      if (!totalPublic) {
        problems.push(`${at(c)}: the big figure is retired (ROW_SUM_TOTAL_PUBLIC = false)`);
        continue;
      }
      const surface = oneLineSurface(content, c.start, alts);
      const unpairedReadmeTotal = opts.readme && isUnpairedReadmeTotal(content, c, surface);
      if (c.via === "asterisk") {
        if (surface?.kind === "alt text") {
          problems.push(`${at(c)}: an asterisk is not allowed in alt text; spell out the pair`);
        } else if (!unpairedReadmeTotal) {
          for (const problem of footnoteProblems(content, c, steady, headings, methodPage)) {
            problems.push(`${at(c)}: ${problem}`);
          }
        }
      } else if (surface) {
        if (!unpairedReadmeTotal && !hasPairedSteady(c, steady, surface)) {
          problems.push(
            `${at(c)}: big figure on a one-line surface (${surface.kind}) without the real figure on the same line`
          );
        }
      } else if (!realNear(c)) {
        problems.push(`${at(c)}: big figure without the real figure in the same block`);
      }
      if (!methodPage && c.via === "method") {
        problems.push(
          `${at(c)}: big figure without its label ("counted the way other catalogs count" or "as others count")`
        );
      }
    } else if (c.key === "rowSum:live") {
      const surface = oneLineSurface(content, c.start, alts);
      if (surface) {
        problems.push(`${at(c)}: live row sum on a one-line surface (${surface.kind})`);
      } else if (!realNear(c)) {
        problems.push(`${at(c)}: live row sum without the real figure in the same block`);
      }
    } else if (c.key === "retiredShare" && !totalPublic) {
      problems.push(`${at(c)}: share from ended offers left after the big figure was retired`);
    }
    if (c.key.startsWith("rowSum:")) {
      const after = content.slice(c.end, c.end + COMPARISON_WINDOW);
      if (COMPARISON.test(after)) {
        problems.push(
          `${at(c)}: comparison word next to a row-sum figure; comparisons stay generic`
        );
      }
    }
  }
  const quoted = content.match(QUOTED_FIGURE);
  if (quoted) {
    problems.push(
      `"${quoted[0]}" (line ${lineOf(content, quoted.index)}): a figure quoted from other catalogs`
    );
  }
  if (problems.length) return { ok: false, detail: problems.join("; ") };
  const rowSums = claims.filter((c) => c.key.startsWith("rowSum:")).length;
  return {
    ok: true,
    detail: rowSums
      ? `${rowSums} row-sum figure(s) follow placement rules`
      : "no row-sum figure in this file",
  };
}

function rowSumPlacementChecks() {
  const invariant = (label, files, validate) => ({
    label,
    actual: ROW_SUM_TOTAL_PUBLIC ? "D47/D48 rules, big figure public" : "D47/D48 exit rule",
    docKey: "free-token figures",
    strict: true,
    scope: "invariant",
    files,
    validate,
  });
  const forbidden = (content) => {
    const found = locateFreeTokenClaims(content).filter(
      (c) => c.key.startsWith("rowSum:") || (!ROW_SUM_TOTAL_PUBLIC && c.key === "retiredShare")
    );
    return found.length
      ? {
          ok: false,
          detail: `row-sum figure(s) ${found.map((c) => `"${c.text}" (line ${lineOf(content, c.start)})`).join(", ")} — this file carries the real figure only`,
        }
      : { ok: true, detail: "no row-sum figure" };
  };
  const figureFree = (content) => {
    const found = locateFreeTokenClaims(content);
    return found.length
      ? {
          ok: false,
          detail: `free-token figure(s) ${found.map((c) => `"${c.text}" (${c.key}, line ${lineOf(content, c.start)})`).join(", ")} — this file carries no token figure`,
        }
      : { ok: true, detail: "no free-token figure" };
  };
  const required = (content) => {
    if (!ROW_SUM_TOTAL_PUBLIC) return { ok: true, detail: "big figure retired — not required" };
    return locateFreeTokenClaims(content).some((c) => c.key === "rowSum:total")
      ? { ok: true, detail: "big figure present" }
      : { ok: false, detail: "missing the big figure (rowSum:total) this file must carry" };
  };
  return [
    invariant(
      "Row-sum figure placement (free-tier docs)",
      ["README.md", "docs/getting-started/FREE-TIERS-GUIDE.md"],
      (content, file) => checkRowSumPlacement(content, { readme: file === "README.md" })
    ),
    invariant(
      "Row-sum figure placement (method page)",
      ["docs/reference/FREE_TIERS.md"],
      (content) => checkRowSumPlacement(content, { methodPage: true })
    ),
    invariant(
      "Row-sum figure kept out (package.json, llm.txt, MCP/A2A outputs)",
      ROW_SUM_FORBIDDEN_FILES,
      forbidden
    ),
    invariant("No free-token figure (package.json, llm.txt)", TOKEN_FIGURE_FREE_FILES, figureFree),
    invariant("Row-sum figure required (headline block files)", ROW_SUM_REQUIRED_FILES, required),
  ];
}

// --- Derived-check plumbing (PR diff + release refresh) ------------------------
// A derived check keeps its release validator untouched and adds the locator its validator
// reads (`extract`) plus the rewrite that brings a file to the live value (`plan`).

/** Edits for every numeric claim that differs from `expected`. */
function numericPlan(expected, opts) {
  return (content) => {
    const claims = locateNumberClaims(content, opts);
    if (!claims.length && opts.requireClaim) {
      return {
        edits: [],
        manual: [
          `no ${opts.what} claim found, and this file is required to state one (code has ${expected})`,
        ],
      };
    }
    return {
      edits: claims
        .filter((c) => c.value !== expected && c.start >= 0)
        .map((c) => ({ start: c.start, end: c.end, to: String(expected) })),
      manual: [],
    };
  };
}

/** A check over a numeric claim pattern, wired for the release, PR and refresh views. */
function numericClaimCheck({ label, claimId, actual, docKey, strict = true, files, claim }) {
  return {
    label,
    ...(claimId ? { claimId } : {}),
    actual,
    docKey,
    strict,
    scope: "derived",
    requireClaim: Boolean(claim.requireClaim),
    files,
    validate: makeNumberClaimValidator(actual, claim),
    extract: (content) => locateNumberClaims(content, claim),
    plan: numericPlan(actual, claim),
  };
}

// A facts document without this count (pr mode, an older snapshot) leaves the claim
// unjudged instead of comparing it with `undefined` or planning a rewrite to it.
function unjudgedWithoutFact(check) {
  if (Number.isFinite(check.actual)) return check;
  return {
    ...check,
    validate: () => ({ ok: true, detail: `no ${check.docKey} fact — not judged` }),
    plan: () => ({ edits: [], manual: [] }),
  };
}

function versionPlan(expected) {
  return (content) => ({
    edits: locateVersionClaims(content)
      .filter((c) => c.value !== expected && c.start >= 0)
      .map((c) => ({ start: c.start, end: c.end, to: String(expected) })),
    manual: [],
  });
}

function coverageFloorPlan(floors) {
  const required = [floors.statements, floors.lines, floors.functions, floors.branches];
  return (content) => {
    const edits = [];
    for (const claim of locateManagedCoverageFloorClaims(content)) {
      claim.values.forEach((claimed, i) => {
        if (claimed < required[i] && claim.parts[i].start >= 0) {
          edits.push({ ...claim.parts[i], to: String(required[i]) });
        }
      });
    }
    return { edits, manual: [] };
  };
}

function svgPlan(expected) {
  return (content) => ({
    edits: locateSvgCanonicalClaims(
      content,
      SVG_CANONICAL_PATTERNS.filter(({ key }) => expected[key] != null).map((p) => p.key)
    )
      .filter((c) => c.value !== expected[c.key] && c.start >= 0)
      .map((c) => ({ start: c.start, end: c.end, to: String(expected[c.key]) })),
    manual: [],
  });
}

// --- Facts ------------------------------------------------------------------------------

/**
 * Facts in the scripts/release/facts.mjs document format, collected from the tree at `root`.
 * Unlike `collectFacts()` (which refuses a partial document), the top-level counts are kept
 * when the code facts fail, so the release report still judges every check that does not need
 * them; `facts.code` is then null and `error` says why (infrastructure, not drift).
 *
 * @returns {{ facts: object, error: null | { kind: string, detail: string } }}
 */
export function collectGateFacts({ root = ROOT, timeoutMs } = {}) {
  const result =
    typeof factsLib.readCodeFactsResult === "function"
      ? factsLib.readCodeFactsResult({ root, timeoutMs })
      : (() => {
          const code = readCodeFacts();
          return code
            ? { facts: code, error: null }
            : { facts: null, error: { kind: "exit", detail: "readCodeFacts returned null" } };
        })();
  const code = result.facts ?? null;
  return {
    facts: {
      schemaVersion: 1,
      version: readPackageVersion(root),
      providers: code?.providers ?? null,
      providerReferenceTotal: readProviderTotal(root),
      migrations: countMigrations(root),
      dbModules: countFiles("src/lib/db", ".ts", root),
      locales: countLocales(root),
      routingStrategies: countRoutingStrategies(root),
      scoringFactors: countScoringFactors(root),
      coverageFloors: readCoverageRatchetFloors(root),
      executors: countFiles("open-sse/executors", ".ts", root),
      oauthProviders: countFiles("src/lib/oauth/providers", ".ts", root),
      a2aSkills: countFiles("src/lib/a2a/skills", ".ts", root),
      cloudAgents: countFiles("src/lib/cloudAgent/agents", ".ts", root),
      reach: readReachFacts(root),
      code,
    },
    error: code ? null : (result.error ?? { kind: "exit", detail: "code facts unavailable" }),
  };
}

// PR mode builds the checks without facts: derived checks only need their locators, and the
// invariants read content rules alone. `code: {}` keeps the code-derived block expanded (an
// absent `code` collapses it into the ERR check) so its invariants still run. Exported so tests
// prove every check builds from it.
export const PR_MODE_FACTS = Object.freeze({
  schemaVersion: 1,
  version: null,
  providers: null,
  providerReferenceTotal: null,
  migrations: null,
  dbModules: null,
  locales: null,
  routingStrategies: null,
  scoringFactors: null,
  coverageFloors: { statements: null, lines: null, functions: null, branches: null },
  executors: null,
  oauthProviders: null,
  a2aSkills: null,
  cloudAgents: null,
  reach: null,
  code: {},
});

// --- Checks -----------------------------------------------------------------------------

/**
 * Every check, built from facts in the scripts/release/facts.mjs document format. With
 * `facts` it never starts a subprocess (tests, the refresh, the snapshot); without it the
 * facts are collected from the live tree, as the gate always did.
 */
export function buildChecks({ facts } = {}) {
  return assembleChecks(facts ?? collectGateFacts().facts);
}

function assembleChecks(facts, { checkReach = true } = {}) {
  const providerTotal = facts.providerReferenceTotal;
  const migrations = facts.migrations;
  const version = facts.version;
  const floors = facts.coverageFloors ?? {};
  const [mirrorMigrations, mirrorModules] = buildReadmeDatabaseRowChecks(ROOT, facts);
  return [
    mirrorMigrations,
    unjudgedWithoutFact(mirrorModules),
    ...(checkReach ? buildReachChecks(facts.reach ?? null) : []),
    numericClaimCheck({
      label: "Provider count",
      actual: providerTotal,
      docKey: "providers",
      files: ["README.md"],
      claim: { ...PROVIDER_COUNT_CLAIM, requireClaim: true },
    }),
    numericClaimCheck({
      label: "Provider count (secondary docs and skills)",
      actual: providerTotal,
      docKey: "providers",
      files: [
        "docs/architecture/ARCHITECTURE.md",
        "docs/architecture/CODEBASE_DOCUMENTATION.md",
        "docs/architecture/REPOSITORY_MAP.md",
        "docs/frameworks/A2A-SERVER.md",
        "docs/frameworks/ACP.md",
        "docs/frameworks/AGENTBRIDGE.md",
        "docs/frameworks/OPEN_SSE_ARCHITECTURE.md",
        "docs/getting-started/FREE-TIERS-GUIDE.md",
        "docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md",
        "docs/guides/FREE_PROVIDER_RANKINGS.md",
      ],
      claim: PROVIDER_COUNT_CLAIM,
    }),
    {
      // Invariant (both modes): the npm description stays count-free ("hundreds of providers").
      // An exact count there made every provider PR conflict on that one line.
      label: "No exact provider count (package.json description)",
      actual: "count-free",
      docKey: "providers",
      strict: true,
      scope: "invariant",
      files: ["package.json"],
      validate: makePackageDescriptionValidator(),
    },
    ...rowSumPlacementChecks(),
    numericClaimCheck({
      label: "DB migrations count",
      claimId: "database-migrations",
      actual: migrations,
      docKey: "migrations",
      files: [
        "README.md",
        "docs/architecture/CODEBASE_DOCUMENTATION.md",
        "docs/architecture/REPOSITORY_MAP.md",
      ],
      claim: MIGRATIONS_CLAIM,
    }),
    unjudgedWithoutFact(
      numericClaimCheck({
        label: "DB modules count",
        claimId: "database-modules",
        actual: facts.dbModules,
        docKey: "db modules",
        files: [
          "README.md",
          "docs/architecture/ARCHITECTURE.md",
          "docs/architecture/REPOSITORY_MAP.md",
        ],
        claim: DB_MODULES_CLAIM,
      })
    ),
    {
      // The README footer and llm.txt each carry the product version as prose; both
      // shipped stale ("v3.8.50" on a 3.8.51 tree) in the 2026-08-31 audit. Compare
      // every such claim against package.json, which is authoritative.
      label: "Package version (docs prose)",
      actual: version,
      docKey: "package version",
      strict: true,
      scope: "derived",
      files: ["README.md", "llm.txt"],
      validate: makeVersionClaimValidator(version),
      extract: locateVersionClaims,
      plan: versionPlan(version),
    },
    {
      // G-08 (#15159): AGENTS.md advertised `60/60/60/60`, which is what
      // test:coverage hardcodes but NOT what the BLOCKING ratchet enforces. Read
      // the real floors from quality-baseline.json rather than hardcoding them
      // here, so a future rebaseline cannot leave the docs silently wrong.
      label: "Coverage floor (docs vs blocking ratchet)",
      actual: [floors.statements, floors.lines, floors.functions, floors.branches].join(" / "),
      docKey: "coverage floor",
      strict: true,
      scope: "derived",
      files: ["AGENTS.md", "README.md"],
      validate: makeCoverageFloorClaimValidator(floors),
      extract: locateManagedCoverageFloorClaims,
      plan: coverageFloorPlan(floors),
    },
    {
      // Release-only: an `includes()` of the count anywhere in the file — no claim span. A
      // locator is not safe here: these files state two different totals (67 languages vs 66
      // translated locales) plus historical and subset counts ("all 65 locales" in an incident
      // note, "30 locales have …"), so "N locales" / "N languages" cannot tell the claim apart.
      label: "i18n locales count",
      actual: facts.locales,
      docKey: "i18n locales",
      strict: true,
      scope: "release-only",
      files: ["docs/README.md", "docs/guides/I18N.md"],
    },
    ...buildCodeFactChecks(facts),
    {
      label: "ToS caution (16) (live docs)",
      actual: 16,
      docKey: "ToS caution (16)",
      strict: false,
      scope: "invariant",
      files: ["docs/reference/FREE_TIERS.md"],
      validate: makeNumberClaimValidator(16, {
        what: "ToS caution (16)",
        pattern: /Caution[^\n]*\(\s*(16)\s*\)/gi,
        requireClaim: true,
      }),
    },
    {
      label: "quality neutral prose (live docs)",
      actual: "quality neutral 0.5",
      docKey: "quality neutral",
      strict: false,
      scope: "invariant",
      files: ["docs/routing/AUTO-COMBO.md"],
      validate: (content) =>
        /quality.*neutral.*0\.5/is.test(content)
          ? { ok: true, detail: "quality neutral 0.5 mentioned" }
          : {
              ok: false,
              detail: "quality neutral 0.5 not found — prose must carry quality neutral 0.5",
            },
    },
    {
      label: "Executors count",
      actual: facts.executors,
      docKey: "executors",
      strict: false,
      scope: "release-only",
      files: ["docs/architecture/ARCHITECTURE.md", "docs/architecture/CODEBASE_DOCUMENTATION.md"],
    },
    // The Auto-Combo engine is advertised as "N-factor" in a dozen places, in
    // prose and in code comments alike, and N had drifted to five different
    // values (6, 9, 12, 13, 14) against a code that declares 15. The number
    // now comes from `DEFAULT_WEIGHTS`; adding a factor without touching the
    // prose fails here. `CHANGELOG.md` is deliberately out of scope: its old
    // entries record what was true when they were written.
    numericClaimCheck({
      label: "Auto-Combo scoring factors count",
      actual: facts.scoringFactors,
      docKey: "scoring factors",
      files: [
        "README.md",
        "docs/routing/AUTO-COMBO.md",
        "docs/guides/TIERS.md",
        "docs/guides/FEATURES.md",
        "docs/guides/FREE_PROVIDER_RANKINGS.md",
        "docs/diagrams/strategies-grid.svg",
        "docs/diagrams/auto-combo-scoring.mmd",
        "docs/architecture/ARCHITECTURE.md",
        "docs/architecture/REPOSITORY_MAP.md",
        "docs/architecture/RESILIENCE_GUIDE.md",
        "docs/frameworks/OPEN_SSE_ARCHITECTURE.md",
        "docs/getting-started/AUTO-COMBO-GUIDE.md",
        "open-sse/services/autoCombo/routerStrategy.ts",
        "open-sse/services/taskAwareRouter.ts",
        "tests/unit/lkgp-enabled-context-11181.test.ts",
        "tests/integration/combo-matrix/auto.test.ts",
      ],
      claim: SCORING_FACTORS_CLAIM,
    }),
    {
      label: "Routing strategies count",
      actual: facts.routingStrategies,
      docKey: "strategies",
      strict: false,
      scope: "release-only",
      files: ["docs/routing/AUTO-COMBO.md", "docs/architecture/RESILIENCE_GUIDE.md"],
    },
    // The strategy COUNT as prose states it (#15159 DOC-01: AGENTS.md, AUTO-COMBO.md and
    // open-sse/services/AGENTS.md had drifted to 17 and 19). The soft `includes()` check above
    // has no span to rewrite, so the release refresh needs these two narrow, rewritable claims:
    // "N public strategies" / "N routing strategies" / "**N** strategies" / "(…, N strategies)",
    // and the services guide's "**Strategies** (N)". Every match in these files is the public
    // total today (no subset phrasing), so no skip is needed. The docs/i18n mirrors are carried
    // by the refresh, as for every other derived number.
    numericClaimCheck({
      label: "Routing strategies count (prose claims)",
      actual: facts.routingStrategies,
      docKey: "strategies",
      files: [
        "README.md",
        "docs/routing/AUTO-COMBO.md",
        "docs/architecture/RESILIENCE_GUIDE.md",
        "docs/architecture/ARCHITECTURE.md",
        "docs/guides/FEATURES.md",
      ],
      claim: ROUTING_STRATEGIES_CLAIM,
    }),
    ...agentInstructionFiles().map((file) => ({
      label: `No derived counts (agent-instruction file ${file})`,
      actual: "count-free",
      docKey: "instruction counts",
      strict: true,
      scope: "invariant",
      files: [file],
      validate: makeInstructionCountFreeValidator(file),
    })),
    {
      label: "OAuth providers count",
      actual: facts.oauthProviders,
      docKey: "OAuth providers",
      strict: false,
      scope: "release-only",
      files: ["docs/architecture/ARCHITECTURE.md"],
    },
    {
      label: "A2A skills count",
      actual: facts.a2aSkills,
      docKey: "A2A skills",
      strict: false,
      scope: "release-only",
      files: ["docs/frameworks/A2A-SERVER.md"],
    },
    {
      label: "Cloud agents count",
      actual: facts.cloudAgents,
      docKey: "cloud agents",
      strict: false,
      scope: "release-only",
      files: ["docs/frameworks/CLOUD_AGENT.md", "docs/frameworks/AGENT_PROTOCOLS_GUIDE.md"],
    },
  ];
}

const finiteOrUndefined = (value) => (Number.isFinite(value) ? value : undefined);

// A figure printed the way the formatter prints its own value follows the formatter: the plan
// rewrites it as soon as the live value gets another label, even while validation still accepts
// the old one. A figure with a hand-picked precision is left to the drift and paired-figure rules.
function canonicalLabelEdit(claim, live) {
  const isShare = claim.key === "retiredShare";
  const format = isShare ? (value) => `${value.toFixed(1)}%` : formatTokenHeadline;
  const to = format(live);
  if (to === claim.text || format(claim.value) !== claim.text) return null;
  // The locator's span covers the digits. Match the full literal, including its unit and "~".
  const start = isShare ? claim.start : claim.start - 1;
  return { start, end: start + claim.text.length, to };
}

function planFreeTokenEdits(content, totals) {
  const claims = locateFreeTokenClaims(content);
  const staleSteady = claims.filter(
    (c) => c.key === "headline:steady" && isStaleFreeTokenClaim(c, totals.s)
  );
  const alts = staleSteady.length ? altSpans(content) : [];
  const headings =
    staleSteady.length && claims.some((c) => c.via === "asterisk") ? sectionHeadings(content) : [];
  const edits = [];
  for (const c of claims) {
    const live = FREE_TOKEN_TOTAL_OF[c.key](totals);
    if (!Number.isFinite(live)) continue;
    const relabeled = canonicalLabelEdit(c, live);
    if (relabeled) {
      edits.push(relabeled);
      continue;
    }
    // When the real figure needs a rewrite, refresh its partner too if it rounds differently,
    // even when the validation margin still accepts the old total.
    const refreshPartner =
      c.key === "rowSum:total" &&
      staleSteady.length > 0 &&
      Math.abs(c.value - live) > c.halfStep &&
      (c.via === "asterisk"
        ? footnotesInSection(content, c, headings).some((note) =>
            hasPairedSteady(c, staleSteady, note)
          )
        : hasPairedSteady(c, staleSteady, oneLineSurface(content, c.start, alts)));
    if (!isStaleFreeTokenClaim(c, live) && !refreshPartner) continue;
    const isShare = c.key === "retiredShare";
    // The locator's span covers the digits. Match the full literal, including its unit and "~".
    const start = isShare ? c.start : c.start - 1;
    const to = isShare ? `${live.toFixed(1)}%` : formatTokenHeadline(live);
    edits.push({ start, end: start + c.text.length, to });
  }
  return edits;
}

const isWordChar = (ch) => ch !== undefined && /\w/.test(ch);

// The gated figure follows the formatter like the other free-token figures: once the catalog
// rounds to another label, the plan rewrites the anchored figure. A "+"-prefixed figure also moves
// every copy of itself on the same line, such as the summary cell of the row whose sentence
// carries the anchor. A precision the formatter never prints was picked by hand and stays manual.
function planGatedEdits(content, gatedTotal) {
  if (!Number.isFinite(gatedTotal) || gatedTotal <= 0) return [];
  const label = formatTokenHeadline(gatedTotal);
  const byStart = new Map();
  for (const claim of locateGatedClaims(content)) {
    // The locator's span covers the digits. The unit follows them, and "~" may precede them.
    const tilde = content[claim.start - 1] === "~";
    const start = tilde ? claim.start - 1 : claim.start;
    const literal = content.slice(start, claim.end + 1);
    const to = tilde ? label : label.slice(1);
    const printedByFormatter = formatTokenHeadline(claim.tokens).slice(tilde ? 0 : 1) === literal;
    if (literal === to || !printedByFormatter) continue;
    byStart.set(start, { start, end: start + literal.length, to });
    if (!claim.text.startsWith("+")) continue;
    const lineStart = content.lastIndexOf("\n", start) + 1;
    const lineEnd = content.indexOf("\n", start);
    const line = content.slice(lineStart, lineEnd === -1 ? content.length : lineEnd);
    const prefix = claim.text.length - literal.length;
    for (let at = line.indexOf(claim.text); at !== -1; at = line.indexOf(claim.text, at + 1)) {
      if (isWordChar(line[at + claim.text.length])) continue;
      const copy = lineStart + at + prefix;
      byStart.set(copy, { start: copy, end: copy + literal.length, to });
    }
  }
  return [...byStart.values()].sort((a, b) => a.start - b.start);
}

const FIRST_MONTH_ANCHOR = "counting each shared quota once. ";

function locateReadmeBudgetAlt(content) {
  for (const tag of content.matchAll(/^[ \t]*<img(?=[ \t])[^<>\r\n]{0,2048}>/gm)) {
    const attrs = [
      ...tag[0].matchAll(
        /[ \t]([\w:-]{1,32})[ \t]{0,16}=[ \t]{0,16}(?:"([^"]{0,2048})"|'([^']{0,2048})')/dg
      ),
    ];
    const src = attrs.find((attr) => attr[1] === "src");
    const srcValue = src?.[2] ?? src?.[3];
    if (srcValue !== FREE_COUNT_CARD && srcValue !== `./${FREE_COUNT_CARD}`) continue;
    const alt = attrs.find((attr) => attr[1] === "alt");
    if (!alt) continue;
    const [start] = alt.indices[2] ?? alt.indices[3];
    return { start: tag.index + start, text: alt[2] ?? alt[3] };
  }
  return null;
}

function locateFirstMonthSentence(alt) {
  if (!alt) return null;
  const match =
    /\bUp to ~[0-9]{1,15}(?:\.[0-9]{1,3})?[MB] in your first month with one-time signup credits\. /.exec(
      alt.text
    );
  if (!match) return null;
  const start = alt.start + match.index;
  return { start, end: start + match[0].length };
}

// The README requires the real figure and validates the gated figure if present. The reference
// page requires the gated figure, and the guide carries no gated line.
// Facts missing (pr mode builds with `code: {}`; the committed snapshot gains the
// headline/rowSum keys only at release) leave that kind unjudged instead of failing the build.
function freeTierHeadlineChecks(f) {
  const actual = Number.isFinite(f.headlineSteady) ? formatTokenHeadline(f.headlineSteady) : "n/a";
  const entry = ({ file, gated, requiredKeys, requireSteady = false }) => {
    const totals = {
      s: finiteOrUndefined(f.headlineSteady),
      m: finiteOrUndefined(f.headlineFirst),
      g: gated ? finiteOrUndefined(f.freeGated) : undefined,
      l: finiteOrUndefined(f.rowSumLive),
      t: finiteOrUndefined(f.rowSumTotal),
      r: finiteOrUndefined(f.rowSumRetiredShare),
    };
    const readme = file === "README.md";
    const comparable = totals.m !== undefined && totals.s !== undefined;
    const addsCredits = comparable && totals.m > totals.s;
    const validate = (content) => {
      const sentence = readme ? locateFirstMonthSentence(locateReadmeBudgetAlt(content)) : null;
      const judged =
        sentence && !comparable ? applyEdits(content, [{ ...sentence, to: "" }]) : content;
      let v = checkFreeTierHeadline(judged, totals, {
        requireGated: requiredKeys.includes("gated"),
      });
      if (sentence && comparable && !addsCredits) {
        const redundant =
          "redundant first-month sentence — the first-month figure does not exceed the real one";
        v = { ok: false, detail: v.ok ? redundant : `${v.detail}; ${redundant}` };
      }
      if (!requireSteady || locateHeadlineClaims(judged).some((c) => c.key === "headline:steady")) {
        return v;
      }
      const missing = "no headline:steady claim — this file must state the real free-token figure";
      return { ok: false, detail: v.ok ? missing : `${v.detail}; ${missing}` };
    };
    return {
      label: "Free-tier headline (live catalog)",
      actual,
      docKey: "free-tier headline",
      strict: true,
      scope: "derived",
      requiredKeys,
      files: [file],
      validate,
      extract: (content) => [...locateFreeTokenClaims(content), ...locateGatedClaims(content)],
      plan: (content) => {
        let edits = [...planFreeTokenEdits(content, totals), ...planGatedEdits(content, totals.g)];
        const alt = readme ? locateReadmeBudgetAlt(content) : null;
        const sentence = locateFirstMonthSentence(alt);
        if (sentence && !addsCredits) {
          // The sentence owns its token figure when removed or left unjudged.
          edits = edits.filter((edit) => edit.start < sentence.start || edit.end > sentence.end);
          if (comparable) edits.push({ ...sentence, to: "" });
        } else if (alt && !sentence && addsCredits) {
          const anchor = alt.text.indexOf(FIRST_MONTH_ANCHOR);
          if (anchor !== -1) {
            const start = alt.start + anchor + FIRST_MONTH_ANCHOR.length;
            const label = formatTokenHeadline(totals.m);
            edits.push({
              start,
              end: start,
              to: `Up to ${label} in your first month with one-time signup credits. `,
            });
          }
        }
        const v = validate(applyEdits(content, edits));
        return { edits, manual: v.ok ? [] : [v.detail] };
      },
    };
  };
  return [
    entry({
      file: "README.md",
      gated: true,
      requiredKeys: ["headline:steady"],
      requireSteady: true,
    }),
    entry({ file: "docs/reference/FREE_TIERS.md", gated: true, requiredKeys: ["gated"] }),
    entry({ file: "docs/getting-started/FREE-TIERS-GUIDE.md", gated: false, requiredKeys: [] }),
  ];
}

const FREE_COUNT_DOCS = ["README.md", "docs/reference/FREE_TIERS.md"];
const FREE_COUNT_CARD = "docs/diagrams/free-tier-budget.svg";
const FREE_PROVIDER_COUNT_DOCS = [
  ...FREE_COUNT_DOCS,
  "docs/getting-started/SELF_HOST_GUIDE.md",
  "docs/guides/FREE_PROVIDER_RANKINGS.md",
  "docs/comparison/OMNIROUTE_VS_ALTERNATIVES.md",
];

function isCatalogDate(value) {
  if (typeof value !== "string" || !/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function freeCatalogDateChecks(expected) {
  const [readme, reference] = FREE_COUNT_DOCS;
  const anchors = [
    [
      "readme-budget-alt",
      "README budget image alt text",
      readme,
      /^<img src="\.\/docs\/diagrams\/free-tier-budget\.svg" width="100%" alt="[^"\r\n]{0,1024}, catalog audited ([^."\r\n]{0,32})\./dgm,
    ],
    [
      "readme",
      "README",
      readme,
      /^> (?:<br\/> )?<sub>Catalog last audited on ([^.\r\n]{0,32})\./dgm,
    ],
    [
      "reference-heading",
      "reference heading",
      reference,
      /^## Per-provider free-tier \(catalog audited ([^)\r\n]{0,32})\)$/dgm,
    ],
  ];
  const validFact = isCatalogDate(expected);
  return anchors.map(([id, surface, file, pattern]) => {
    const label = `Free-tier catalog audit date (${surface})`;
    const findClaim = (content) => {
      const matches = [...content.matchAll(pattern)];
      if (matches.length > 1)
        return { error: `${label}: ambiguous claim (${matches.length} matches)` };
      const match = matches[0];
      if (!match || !isCatalogDate(match[1])) {
        return { error: `${label}: missing or malformed audit date claim` };
      }
      const [start, end] = match.indices[1];
      return { claim: { start, end, text: match[1], value: match[1] } };
    };
    const compare = (content) => {
      if (expected == null) return { ok: true, detail: "no code.catalogDate fact — not judged" };
      if (!validFact) {
        return {
          ok: false,
          detail: "invalid code.catalogDate: expected a YYYY-MM-DD calendar date",
        };
      }
      const { claim, error } = findClaim(content);
      if (error) return { ok: false, detail: error };
      if (claim.value === expected) return { ok: true, detail: `mentions "${expected}"` };
      return {
        ok: false,
        detail: `${label}: found "${claim.text}", expected "${expected}"`,
        edit: { start: claim.start, end: claim.end, to: expected },
      };
    };
    return {
      label,
      claimId: `free-catalog-date-${id}`,
      actual: validFact ? expected : "YYYY-MM-DD",
      docKey: "free-tier catalog audit date",
      files: [file],
      scope: "derived",
      strict: true,
      requireClaim: true,
      validate(content) {
        const { ok, detail } = compare(content);
        return { ok, detail };
      },
      extract(content) {
        const { claim } = findClaim(content);
        return claim ? [claim] : [];
      },
      plan(content) {
        const { ok, detail, edit } = compare(content);
        return { edits: edit ? [edit] : [], manual: ok || edit ? [] : [detail] };
      },
    };
  });
}

/** The public free-catalog counts, one claim per published sentence. */
function freeCatalogCountClaims(f, claim) {
  const p = f.freeProviders ?? {};
  return [
    [
      p.total,
      "providers with free access",
      // "50 with free access" (README, guides) and the reference's bold label
      // "**Providers with free access** (50 today: 43 with an API key, …)": one capture group,
      // so the release refresh rewrites the total in both forms. The second form is anchored on
      // the API-key count that follows it, not on a lookbehind, which keeps the match linear and
      // leaves "**Catalog rows with free access** (214 today: …)" out.
      /\b(\d+)(?: (?:providers )?with free access\b| today: \d+ with an API key\b)/gi,
    ],
    [p.apiKey, "free providers with an API key", /(\d+) with an API key\b/gi],
    [p.keyless, "free providers without a key", /(\d+) without a key\b/gi],
    [p.toolAccount, "free providers through a tool account", /(\d+) through a tool account\b/gi],
    [p.webChat, "free providers through a web chat", /(\d+) through a web chat\b/gi],
    [
      f.freePublishedPools,
      "pools with a published quota",
      /(\d+) pools with a published quota\b/gi,
    ],
    [f.freeAccessRows, "catalog rows with free access", /(\d+) catalog rows with free access\b/gi],
    [f.freeModels, "distinct free models", /(\d+) distinct free models?\b/gi],
  ].map(([expected, what, pattern]) => {
    const files =
      what === "providers with free access"
        ? FREE_PROVIDER_COUNT_DOCS
        : what === "pools with a published quota" || what === "catalog rows with free access"
          ? [...FREE_COUNT_DOCS, FREE_COUNT_CARD]
          : FREE_COUNT_DOCS;
    return unjudgedWithoutFact(claim(expected, what, { pattern }, files));
  });
}

function buildCodeFactChecks(facts) {
  const f = facts.code;
  if (!f)
    return [
      {
        label: "Code-derived counts",
        actual: "ERR",
        docKey: "code facts",
        strict: true,
        scope: "release-only",
        files: [],
        validate: () => ({
          ok: false,
          detail: "readCodeFacts unavailable — tsx/spawnSync failed",
        }),
      },
    ];
  const claim = (expected, what, opts, files) =>
    numericClaimCheck({
      label: `${what} (live code)`,
      actual: expected,
      docKey: what,
      files,
      claim: { what, ...opts },
    });
  const packs = Array.isArray(f.modePacks) ? f.modePacks : [];
  const strategies = facts.routingStrategies;
  return [
    // Two packs shipped after the docs were written and nothing noticed.
    // The count and the names are two different gates: a table can carry
    // the right number and still describe the wrong four out of six.
    numericClaimCheck({
      label: "Auto-Combo mode packs",
      actual: packs.length,
      docKey: "mode packs",
      files: [
        "README.md",
        "docs/guides/FEATURES.md",
        "docs/architecture/ARCHITECTURE.md",
        "docs/architecture/REPOSITORY_MAP.md",
        "docs/routing/AUTO-COMBO.md",
      ],
      // Three spellings are in use across the docs, and all three are the
      // same claim: "6 curated **mode packs**", "6 pre-defined weight
      // profiles", "4 weight profiles". Matching only the first left the
      // other two unwatched.
      claim: { what: "mode packs", pattern: MODE_PACK_CLAIM_PATTERN },
    }),
    // Same claim, but on the one document that MUST carry it. Without
    // `requireClaim` the strongest gate in this file is also the easiest to
    // silence: reword the sentence and "no claim in this file" reads as a pass.
    numericClaimCheck({
      label: "Auto-Combo mode packs (reference doc must state the count)",
      actual: packs.length,
      docKey: "mode packs",
      files: ["docs/routing/AUTO-COMBO.md"],
      claim: { what: "mode packs", pattern: MODE_PACK_CLAIM_PATTERN, requireClaim: true },
    }),
    {
      // Release-only: names come from the live MODE_PACKS and are prose, not a span the refresh
      // can rewrite — a missing pack name is written by hand.
      label: "Auto-Combo mode packs (named in the reference doc)",
      actual: packs.length,
      docKey: "mode packs",
      strict: true,
      scope: "release-only",
      files: ["docs/routing/AUTO-COMBO.md"],
      validate: makeModePackNamesValidator(packs),
    },
    {
      // Every pack must pin `quality` explicitly (6 pins, 0.02/0.03) so
      // no pack silently inherits a future DEFAULT. Validates live code,
      // not docs — the gate loops `files` content through `validate`.
      label: "mode packs pin quality explicitly (live code)",
      actual: 6,
      docKey: "packs quality pins",
      strict: true,
      scope: "invariant",
      files: ["open-sse/services/autoCombo/modePacks.ts"],
      validate: (content) => {
        const pins = (content.match(/^\s*quality:\s*0\.0\d,?\s*$/gm) ?? []).length;
        return pins >= 6
          ? { ok: true, detail: `${pins} quality pins` }
          : { ok: false, detail: `only ${pins} quality pins — every pack must pin quality` };
      },
    },
    {
      // Release-only: the doc total against the live provider modules (the refresh regenerates
      // the doc with `npm run gen:provider-reference` before anything else).
      label: "Provider reference total (doc vs live modules)",
      actual: f.providers,
      docKey: "providers (live)",
      strict: true,
      scope: "release-only",
      files: ["docs/reference/PROVIDER_REFERENCE.md"],
      validate: makeProviderReferenceValidator(f.providers),
    },
    // Gate: manifest emission vs catalogue intersection. Both numbers are
    // live code facts from the same spawnSync computeur. The catalogue can
    // name providers the registry does not serve yet (arcee-ai at
    // 9d1a896c6), so the leaf raw size is informational — the gate
    // compares the intersected count, never the raw size, and the script
    // itself always exists so tallyDrift runs validate (skips null only).
    {
      label: "Manifest free-tier capability count (live code)",
      actual: f.manifestFreeTier,
      docKey: "free-tier capability",
      strict: true,
      scope: "release-only",
      files: ["scripts/check/check-docs-counts-sync.mjs"],
      validate: () => ({
        ok: f.manifestFreeTier === f.freeTierReg,
        detail: `manifest ${f.manifestFreeTier} vs leaf∩registry ${f.freeTierReg} (leaf ${f.freeTierCount})`,
      }),
    },
    (() => {
      const expected = {
        providers: f.providers,
        mcpTools: f.mcpTools,
        strategies,
        pools: f.freePools,
      };
      return {
        label: "SVG canonical numbers (live code)",
        actual:
          `${f.providers} providers / ${f.mcpTools} MCP tools / ` +
          `${strategies} strategies / ${f.freePools} pools`,
        docKey: "SVG canonical numbers",
        strict: true,
        scope: "derived",
        files: SVG_DIAGRAM_FILES,
        validate: (content) => checkSvgCanonicalNumbers(content, expected),
        extract: (content) => locateSvgCanonicalClaims(content),
        plan: svgPlan(expected),
      };
    })(),
    // Derived, but the refresh does not rewrite them: the figures are ROUNDED, so a stale one goes
    // to `manual`. One entry per file, all under the same label.
    ...freeTierHeadlineChecks(f),
    ...freeCatalogDateChecks(f.catalogDate),
    buildFreeTierProviderTableCheck(f.freeTierProviderRows),
    claim(
      f.engines,
      "compression engines",
      { pattern: /(\d+)[-\s](?:engine stack|composable engines|stacked engines)/gi },
      ["README.md"]
    ),
    claim(
      f.mcpTools,
      "MCP tools",
      {
        pattern: MCP_TOOLS_CLAIM.pattern,
        skipBefore: MCP_TOOLS_CLAIM.skipBefore,
        skipAfter: MCP_TOOLS_CLAIM.skipAfter,
      },
      ["README.md", "docs/frameworks/MCP-SERVER.md", "open-sse/mcp-server/README.md"]
    ),
    claim(f.mcpScopes, "MCP scopes", { pattern: MCP_SCOPES_CLAIM.pattern }, ["README.md"]),
    claim(f.cliTotal, "CLI tools", { pattern: /(\d+) tools(?=\s*\(\d+ CLI)/gi }, ["README.md"]),
    claim(
      f.freeForever,
      "free-forever providers",
      { pattern: /(\d+)(?:\s+recurring(?:\/|\s+or\s+)keyless)?\s+free[- ]forever/gi },
      ["README.md", "docs/diagrams/promise-pillars.svg"]
    ),
    claim(
      f.entries,
      "free-tier catalog entries",
      { pattern: /(\d+) (?:cataloged |catalogued )?(?:free-tier |catalog )entries\b/gi },
      ["README.md", "docs/diagrams/free-tier-budget.svg"]
    ),
    claim(
      f.freePools,
      "recurring pools",
      {
        pattern: /(\d+) (?:documented )?(?:recurring|free-tier) pool(?:s|(?:\s+keys))?\b/gi,
        // "20 recurring pools with a published positive monthly budget" is the
        // positive-budget SUBSET, not the recurring-pool total — never gate it.
        skipAfter: /^\s+with a published positive/i,
      },
      ["README.md", "docs/diagrams/free-tier-budget.svg", "docs/reference/FREE_TIERS.md"]
    ),
    // Public free-catalog counts (Radar v2, plan 02): providers with free access by access type,
    // catalog rows with free access, pools with a published quota and distinct free models. Each
    // sentence spells its unit, so one count can never be read as another ("214 catalog rows with
    // free access" is not a provider count). Facts come from computeFreeCatalogCounts().
    ...freeCatalogCountClaims(f, claim),
    // The reference page says what an entry vouches for. These two facts are
    // curated by hand rather than inferred, so the page quotes their counts —
    // and quoting a count is how a page goes stale. The patterns are deliberately
    // narrow: FREE_TIERS.md is full of numbers, and a loose one would gate a
    // token budget by accident.
    claim(
      f.hardStop,
      "hard-stop-guaranteed entries",
      {
        // `requireClaim`: this page is the one place that states the number,
        // so a reworded or deleted sentence must fail rather than pass as
        // "no claim in this file" — otherwise the gate is one edit from silent.
        requireClaim: true,
        pattern:
          /(\d+) entr(?:y|ies) (?:that )?(?:carry|carries) an? independently documented hard stop/gi,
      },
      ["docs/reference/FREE_TIERS.md"]
    ),
    claim(
      f.trainsOnPrompts,
      "training-disclosure entries",
      {
        requireClaim: true,
        pattern:
          /(\d+) entr(?:y|ies) (?:that )?(?:carry|carries) a (?:prompt-)?training disclosure/gi,
      },
      ["docs/reference/FREE_TIERS.md"]
    ),
    {
      label: "Free provider rankings sortBy (live code)",
      actual: f.sortBy ?? "reliability",
      docKey: "rankings sortBy",
      strict: true,
      scope: "invariant",
      files: ["src/lib/freeProviderRankings.ts", "src/app/api/free-provider-rankings/route.ts"],
      validate: (content) => {
        // Disjunctive: the gate loops over two files with different shapes —
        // freeProviderRankings.ts carries the union + branch, route.ts the z.enum.
        const hasUnion = /sortBy\?\s*:\s*"elo"\s*\|\s*"reliability"/.test(content);
        const hasReliabilityBranch =
          /sortBy\s*===\s*"reliability"|sortBy\s*!==\s*"reliability"/.test(content);
        const hasZEnum = /z\.enum\(\["elo",\s*"reliability"\]\)/.test(content);
        return (hasUnion && hasReliabilityBranch) || hasZEnum
          ? { ok: true, detail: "union+branch (rankings) or z.enum (route) present" }
          : { ok: false, detail: "ELO-only regression: union+branch and z.enum both missing" };
      },
    },
    {
      // Release-only: the expected literal is itself read from the data file by the facts probe.
      label: "FREE_CATALOG_CURATED_AT (live code)",
      actual: f.catalogDate ?? 0,
      docKey: "FREE_CATALOG_CURATED_AT",
      strict: false,
      scope: "release-only",
      files: ["open-sse/config/freeModelCatalog.data.ts"],
      validate: makeLiteralClaimValidator(f.catalogDate, { what: "FREE_CATALOG_CURATED_AT" }),
    },
    // Duplicate coverage with combo-scoring-weights-schema-coverage.test.ts — soft gate only.
    {
      label: "INTELLIGENT vs DEFAULT (live code)",
      actual: f.intelligentKeys ?? 16,
      docKey: "INTELLIGENT vs DEFAULT",
      strict: false,
      scope: "invariant",
      files: ["src/lib/combos/intelligentRouting.ts", "open-sse/services/autoCombo/scoring.ts"],
      validate: (content) =>
        content.includes("DEFAULT_INTELLIGENT_WEIGHTS") || content.includes("DEFAULT_WEIGHTS")
          ? {
              ok: true,
              detail:
                "weight constant present (strict coverage in combo-scoring-weights-schema-coverage:66)",
            }
          : { ok: false, detail: "no weight constant found" },
    },
  ];
}

// --- Release refresh -----------------------------------------------------------------------

/**
 * Pure rewrite plan (nothing is written): the edits that bring every derived claim to `facts`.
 * Applying `files[].after` and running the release mode on the result clears every STRICT drift
 * the plan rewrites; whatever cannot be rewritten safely (mode pack names, a gated token
 * figure, a missing required sentence, release-only checks) is listed in `manual`.
 *
 * @param {{ facts: object, readFile: (path: string) => string | null }} args
 */
export function planDerivedRewrites({ facts, readFile }) {
  if (!facts || typeof facts !== "object") throw new Error("planDerivedRewrites needs facts");
  // The numbers step supplies its own facts and reads the tree through an overlay. Read the
  // separate snapshot through that same reader unless the caller explicitly supplied reach facts.
  const reach = Object.hasOwn(facts, "reach")
    ? facts.reach
    : parseReachFacts(readFile(REACH_FACTS_PATH));
  return planRewritesForChecks(assembleChecks({ ...facts, reach }), readFile);
}

// --- Gate run --------------------------------------------------------------------------------

// Queue batches (Mergify drafts, the omni-queue candidate, GitHub's merge queue) are sums of PRs
// this gate already judged one by one; a batch holding the nightly refresh PR next to a feature
// would otherwise read as a feature editing managed values.
const QUEUE_BRANCHES = [/^mergify\/merge-queue\//, /^omni-queue\//, /^gh-readonly-queue\//];
const PR_EVENTS = new Set(["pull_request", "pull_request_target"]);
const BASE_ENV = ["BASE_SHA", "GITHUB_BASE_SHA", "BASE_REF", "GITHUB_BASE_REF"];

function tryGit(args, cwd) {
  try {
    return execFileSync("git", args, {
      cwd,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      maxBuffer: 64 * 1024 * 1024,
    });
  } catch {
    return null;
  }
}

const revParse = (ref, cwd) =>
  tryGit(["rev-parse", "--verify", "--quiet", `${ref}^{commit}`], cwd)?.trim() || null;

/**
 * Diff base for pr mode. `resolvePrDiffBase` (BASE_SHA, …, origin/release/v<version>) first.
 * On a pull_request run the checkout is GitHub's merge commit: its FIRST PARENT is exactly the
 * base the PR was merged onto, so it is used when nothing else resolves (a `fetch-depth: 2`
 * clone holds HEAD and its two parents) and when the event's base SHA is older than that parent
 * (the base moved between the event and the merge commit — diffing against the older SHA would
 * judge the base's own commits as the PR's).
 */
export function resolveCountsDiffBase({ env = process.env, cwd = ROOT } = {}) {
  const base = resolvePrDiffBase({ env, cwd });
  if (!PR_EVENTS.has(env.GITHUB_EVENT_NAME || "")) return base;
  const first = revParse("HEAD^1", cwd);
  const second = revParse("HEAD^2", cwd);
  if (!first || !second) return base;
  const merged = { sha: first, ref: "HEAD^1 (base side of the PR merge commit)" };
  if (!base) return merged;
  if (
    base.sha !== first &&
    tryGit(["merge-base", "--is-ancestor", base.sha, first], cwd) !== null
  ) {
    return merged;
  }
  return base;
}

/**
 * What the pr mode diffs against: `{ base, branch, skip, infra }` — exactly one of `base`,
 * `skip` (a reason the diff is not judged: writer branch, queue batch, no PR in this run, local
 * run without a base) or `infra` (a PR run in CI whose base cannot be resolved) is set.
 */
export function resolvePrDiffContext({ env = process.env, cwd = ROOT, branch } = {}) {
  const head = branch ?? resolveHeadBranch({ env, cwd });
  const event = env.GITHUB_EVENT_NAME || "";
  // A local batch (the merge train's detached worktree) sums PRs whose own CI already judged
  // their managed values; it cannot know which of them is a writer branch (the nightly refresh
  // PR, a translation wave), so it declares itself a batch instead of being diffed as one PR.
  if ((env.OMNIROUTE_GATE_BATCH || "").trim() === "1") {
    return {
      branch: head,
      skip: "batch run (OMNIROUTE_GATE_BATCH=1) — the PRs it sums were judged one by one",
    };
  }
  if (event === "merge_group" || QUEUE_BRANCHES.some((re) => re.test(head))) {
    return {
      branch: head,
      skip: `queue batch (${head || event}) — the PRs it sums were judged one by one`,
    };
  }
  if (isDerivedWriterBranch(head)) return { branch: head, writer: true };
  const inCi = env.GITHUB_ACTIONS === "true";
  const prContext =
    PR_EVENTS.has(event) || BASE_ENV.some((name) => (env[name] || "").trim() !== "");
  if (inCi && !prContext) {
    return {
      branch: head,
      skip: `no pull request in this run (${event || "no event"}) — nothing to diff`,
    };
  }
  const base = resolveCountsDiffBase({ env, cwd });
  if (base) return { branch: head, base };
  if (inCi) {
    return {
      branch: head,
      infra:
        "the PR diff base could not be resolved (BASE_SHA / GITHUB_BASE_REF not reachable, and " +
        "HEAD is not a merge commit) — check the job's checkout depth and BASE_SHA",
    };
  }
  return {
    branch: head,
    skip:
      "no merge base found locally — set BASE_REF=<ref> or fetch origin/release/v<version> " +
      "to judge managed values",
  };
}

function readRepoFile(root) {
  return (rel) => {
    const abs = path.join(root, rel);
    return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
  };
}

// A complete checkout owns these sections even if both have been removed. Callers supplying
// a partial tree or older facts can still judge the reach format by including either section.
function readmeHasReachChecks(readFile) {
  const readme = readFile("README.md");
  // An absent README is reported by the checks themselves, like every other invariant.
  if (readme == null) return true;
  return readFile("scripts/check/lib/reachClaims.mjs") != null || hasReachSections(readme);
}

function gitShowReader(sha, cwd) {
  return (rel) => tryGit(["show", `${sha}:${rel}`], cwd);
}

const INFRA_HINT =
  "This is an infrastructure failure, NOT a documentation divergence — re-run the job; if it " +
  "persists, fix the environment (tsx, OMNIROUTE_FACTS_TIMEOUT_MS, checkout depth).";

/**
 * One run of the gate. Pure apart from what the defaults read: pass `facts` (release) or
 * `base`/`readBase`/`readHead`/`changedFiles` (pr) to run it entirely in memory.
 *
 * @param {object} opts
 * @param {"pr"|"release"} [opts.mode]
 * @param {object} [opts.modeInfo]      resolveGateModeInfo() result, for the header line
 * @param {object} [opts.facts]         release: facts document (collected when absent)
 * @param {object} [opts.factsError]    release: infrastructure error that came with `facts`
 * @param {string} [opts.root]
 * @param {{sha:string,ref:string}|null} [opts.base]  pr: diff base (resolved when undefined)
 * @param {string} [opts.branch]        pr: head branch (resolved when undefined)
 * @param {boolean} [opts.strictSoft]   --strict: soft drift fails too
 * @returns {{ mode, exitCode: 0|1|2, strict: number, soft: number, infra: null|{kind:string,detail:string}, lines: string[], footer: Array<{stream:"log"|"warn"|"error",text:string}>, violations: object[] }}
 */
export function runCountsGate(opts = {}) {
  const mode = opts.modeInfo?.mode ?? opts.mode ?? "release";
  const info = opts.modeInfo ?? { mode, source: "flag", reason: `--mode=${mode}` };
  const root = opts.root ?? ROOT;
  const lines = [`Docs counts sync report — ${describeGateMode(info)}`, "======================="];
  const readHead = opts.readHead ?? readRepoFile(root);
  return mode === "pr"
    ? runPrMode({ ...opts, root, lines, readHead })
    : runReleaseMode({ ...opts, root, lines, readHead });
}

function runReleaseMode({ facts, factsError, root, lines, readHead, strictSoft }) {
  let error = factsError ?? null;
  let resolved = facts;
  if (!resolved) {
    const collected = collectGateFacts({ root });
    resolved = collected.facts;
    error = collected.error;
  }
  if (!resolved.code && !error) error = { kind: "exit", detail: "code facts unavailable" };
  const checks = assembleChecks(resolved, {
    checkReach: Object.hasOwn(resolved, "reach") || readmeHasReachChecks(readHead),
  });
  const tally = tallyDrift(checks, readHead);
  lines.push(...tally.lines, "");
  const infra = error ? { kind: error.kind, detail: error.detail } : null;
  const strict = tally.strict - (infra ? checks.filter((c) => c.actual === "ERR").length : 0);
  const footer = [];
  let exitCode = 0;
  if (strict > 0) {
    footer.push({
      stream: "error",
      text:
        `✗ ${strict} STRICT drift(s) detected. ` +
        `Update the docs above to the real counts, or regenerate auto-generated sources ` +
        `(npm run gen:provider-reference).`,
    });
    exitCode = 1;
  }
  if (infra) {
    footer.push({
      stream: "error",
      text: `✗ Code facts could not be collected (${infra.kind}): ${infra.detail}. ${INFRA_HINT}`,
    });
    if (!exitCode) exitCode = 2;
  }
  // As before the split: a STRICT drift ends the report; otherwise soft drift is reported (and
  // fails only with --strict), and a clean run says so.
  if (strict === 0) {
    if (tally.soft > 0) {
      footer.push({
        stream: "warn",
        text: `⚠ ${tally.soft} potential (soft) drift(s) detected. Review the docs above.`,
      });
      if (strictSoft && !exitCode) exitCode = 1;
    } else if (!infra) {
      footer.push({ stream: "log", text: "✓ All checks pass." });
    }
  }
  return {
    mode: "release",
    exitCode,
    strict,
    soft: tally.soft,
    infra,
    lines,
    footer,
    violations: [],
  };
}

function runPrMode(opts) {
  const { root, lines, readHead, strictSoft } = opts;
  const env = opts.env ?? process.env;
  const checks = assembleChecks(PR_MODE_FACTS, { checkReach: readmeHasReachChecks(readHead) });
  const invariants = checks.filter((c) => c.scope === "invariant");
  const derived = checks.filter((c) => c.scope === "derived");
  const releaseOnly = checks.filter((c) => c.scope === "release-only");

  let context;
  if (opts.base !== undefined || opts.readBase) {
    context = { branch: opts.branch ?? "", base: opts.base ?? null };
    if (opts.branch && isDerivedWriterBranch(opts.branch)) context.writer = true;
  } else {
    context = resolvePrDiffContext({ env, cwd: root, branch: opts.branch });
  }

  if (context.base) {
    lines.push(
      `PR diff base: ${context.base.ref} @ ${context.base.sha.slice(0, 10)}` +
        (context.branch ? ` (head ${context.branch})` : "")
    );
  } else if (context.writer) {
    lines.push(`PR diff base: not needed — ${context.branch} writes managed values`);
  } else if (context.skip) {
    lines.push(`PR diff base: skipped — ${context.skip}`);
  } else if (context.infra) {
    lines.push(`PR diff base: UNRESOLVED — ${context.infra}`);
  } else if (opts.readBase) {
    lines.push("PR diff base: provided by the caller");
  }

  const tally = tallyDrift(invariants, readHead);
  lines.push(...tally.lines, "");

  let violations = [];
  if (context.writer) {
    lines.push(...evaluatePrDiff({ checks: derived, writerBranch: context.branch || true }).lines);
  } else if (context.base || opts.readBase) {
    const readBase = opts.readBase ?? gitShowReader(context.base.sha, root);
    let changedFiles = opts.changedFiles;
    if (changedFiles === undefined && context.base) {
      changedFiles = listChangedFiles(context.base.sha, {
        cwd: root,
        includeWorktree: !env.CI,
      });
    }
    const diff = evaluatePrDiff({ checks: derived, readBase, readHead, changedFiles });
    violations = diff.violations;
    lines.push(...diff.lines);
  } else {
    lines.push(`• Managed values edited by this change: not judged (${context.skip || "no base"})`);
  }
  lines.push(
    `• Release-only checks (need the live code facts; run by the release PR and ` +
      `release:refresh-derived --check): ${releaseOnly.map((c) => c.label).join("; ")}`,
    ""
  );

  const infra = context.infra ? { kind: "base", detail: context.infra } : null;
  const footer = [];
  let exitCode = 0;
  if (tally.strict > 0 || violations.length > 0) {
    footer.push({
      stream: "error",
      text:
        `✗ ${tally.strict} STRICT drift(s) and ${violations.length} managed-value edit(s) ` +
        `detected. Managed numbers are written by the release refresh ` +
        `(npm run release:refresh-derived) — restore the lines above to the base text.`,
    });
    exitCode = 1;
  }
  if (infra) {
    footer.push({
      stream: "error",
      text: `✗ PR diff base unresolved: ${infra.detail}. ${INFRA_HINT}`,
    });
    if (!exitCode) exitCode = 2;
  }
  if (!exitCode) {
    if (tally.soft > 0) {
      footer.push({
        stream: "warn",
        text: `⚠ ${tally.soft} potential (soft) drift(s) detected. Review the docs above.`,
      });
      if (strictSoft) exitCode = 1;
    } else {
      footer.push({ stream: "log", text: "✓ All checks pass." });
    }
  }
  return {
    mode: "pr",
    exitCode,
    strict: tally.strict,
    soft: tally.soft,
    infra,
    lines,
    footer,
    violations,
  };
}

function main() {
  let info;
  try {
    info = resolveGateModeInfo({ argv: process.argv, env: process.env });
  } catch (err) {
    console.error(`✗ ${err.message}`);
    process.exit(2);
  }
  let result;
  try {
    result = runCountsGate({
      modeInfo: info,
      env: process.env,
      strictSoft: process.argv.includes("--strict"),
    });
  } catch (err) {
    console.error(`✗ Docs counts gate could not run: ${err?.stack || err}\n${INFRA_HINT}`);
    process.exit(2);
  }
  for (const l of result.lines) console.log(l);
  for (const { stream, text } of result.footer) console[stream](text);
  process.exit(result.exitCode);
}

const invokedDirectly = process.argv[1] && realpathSync(process.argv[1]) === import.meta.filename;
if (invokedDirectly) main();
