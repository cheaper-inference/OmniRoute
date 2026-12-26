// Docs counts gate in two modes (plan "derived numbers and texts resolved only at release",
// 2026-11-13). A feature PR is judged only on what it did to a managed number; the release mode
// keeps the strict comparison with the live code; the release refresh plans the rewrites.
//
// Everything here runs on facts and file contents held in memory, plus tiny throwaway git
// repositories for the diff base — never the tsx facts probe.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

type Claim = { value: unknown; start: number; end: number; text: string; key?: string };
type Verdict = { ok: boolean; detail: string };
type Check = {
  label: string;
  actual: unknown;
  docKey: string;
  strict: boolean;
  scope: "derived" | "invariant" | "release-only";
  files: string[];
  requireClaim?: boolean;
  validate?: (content: string, file?: string) => Verdict;
  extract?: (content: string) => Claim[];
};
type Violation = { file: string; label: string; kind: string; detail: string };
type GateResult = {
  mode: string;
  exitCode: number;
  strict: number;
  soft: number;
  infra: { kind: string; detail: string } | null;
  lines: string[];
  footer: { stream: string; text: string }[];
  violations: Violation[];
};
type Reader = (file: string) => string | null;
type Plan = {
  files: {
    path: string;
    before: string;
    after: string;
    changes: { label: string; from: string; to: string; index: number }[];
  }[];
  manual: { path: string; label: string; detail: string }[];
};

const gate = (await import("../../scripts/check/check-docs-counts-sync.mjs")) as unknown as {
  buildChecks: (opts?: { facts?: unknown }) => Check[];
  evaluatePrDiff: (args: {
    checks: Check[];
    readBase?: Reader;
    readHead?: Reader;
    writerBranch?: boolean | string;
    changedFiles?: string[];
  }) => { violations: Violation[]; lines: string[] };
  runCountsGate: (opts: Record<string, unknown>) => GateResult;
  planDerivedRewrites: (args: { facts: unknown; readFile: Reader }) => Plan;
  resolveCountsDiffBase: (args: {
    env: Record<string, string>;
    cwd: string;
  }) => { sha: string; ref: string } | null;
  isDerivedWriterBranch: (branch: string) => boolean;
  __setSpawnSyncForTest: (fn: unknown) => void;
  __resetSpawnSyncForTest: () => void;
};
const claimsLib = (await import("../../scripts/check/lib/derivedClaims.mjs")) as unknown as {
  locateVersionClaims: (content: string) => Claim[];
};
const bump = (await import("../../scripts/release/bump-version-claims.mjs")) as unknown as {
  findVersionClaims: (content: string) => Claim[];
};

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

// Facts in the scripts/release/facts.mjs document format (section 3 of the phase contract).
const FACTS = {
  schemaVersion: 1,
  version: "3.8.54",
  providers: 393,
  providerReferenceTotal: 393,
  migrations: 239,
  dbModules: 213,
  locales: 66,
  routingStrategies: 21,
  scoringFactors: 16,
  coverageFloors: { statements: 67.33, lines: 67.33, functions: 72.02, branches: 65.08 },
  executors: 177,
  oauthProviders: 32,
  a2aSkills: 6,
  cloudAgents: 4,
  code: {
    freeSteady: 1.4e9,
    entries: 120,
    freeFirst: 1.6e9,
    freeGated: 6e6,
    // The free-tier headline checks judge the real figure (computePublicFreeHeadline), published
    // as headlineSteady/headlineFirst; freeSteady/freeFirst keep feeding the other checks.
    headlineSteady: 1.4e9,
    headlineFirst: 1.6e9,
    freePools: 30,
    engines: 5,
    cliTotal: 33,
    cliCode: 25,
    cliAgent: 8,
    mcpTools: 110,
    mcpScopes: 33,
    providers: 393,
    freeForever: 40,
    modePacks: [
      "ship-fast",
      "cost-saver",
      "quality-first",
      "offline-friendly",
      "balanced",
      "chaos-mode",
    ],
    catalogDate: "2026-11-01",
    sortBy: "reliability",
    intelligentKeys: 16,
    hardStop: 10,
    trainsOnPrompts: 5,
    freeTierCount: 50,
    freeTierReg: 49,
    manifestFreeTier: 49,
  },
};

// Every README carries the big free-token figure with its label and the real one (D47/D48; the
// "Row-sum figure required" invariant runs in both modes). Fixture READMEs carry the short pair so
// the tests keep judging what they are about; ~1.4B matches FACTS.code.headlineSteady.
const PAIR = "~9.9B as others count · ~1.4B real\n";

const mem =
  (files: Record<string, string | null>): Reader =>
  (file) =>
    Object.prototype.hasOwnProperty.call(files, file) ? files[file] : null;

const readReal: Reader = (file) => {
  const abs = path.join(ROOT, file);
  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
};

const checks = gate.buildChecks({ facts: FACTS });
const derived = checks.filter((c) => c.scope === "derived");
const byLabel = (label: string) => {
  const found = checks.find((c) => c.label === label);
  assert.ok(found, `no check labelled ${label}`);
  return found;
};

const mirrorRow = (count: string) =>
  `<table><tr><td><b>Database</b></td><td>better-sqlite3 (SQLite, WAL) + LowDB (JSON) — 137 وحدة، ${count} ترحيلًا</td></tr></table>\n`;

// --- classification ---------------------------------------------------------------------

test("every check declares its scope, and every derived check has a locator", () => {
  const expected: Record<string, Check["scope"]> = {
    "DB migrations count (README mirrors)": "derived",
    "DB modules count (README mirrors)": "derived",
    // Reach figures (docs/reference/reach-facts.json). These fixture facts carry no snapshot, so
    // the checks judge the shape of the two README blocks only, in both modes.
    "README reach Collected on (distributionCollectedOn)": "invariant",
    "README reach npmDownloads30d": "invariant",
    "README reach dockerPulls": "invariant",
    "README reach releaseDownloads": "invariant",
    "README reach discordMembers": "invariant",
    "README reach telegramMembers": "invariant",
    "README reach whatsappFollowers": "invariant",
    "README reach youtubeVideos": "invariant",
    "README reach youtubeViews": "invariant",
    "README reach instagramVideos": "invariant",
    "README reach instagramViews": "invariant",
    "README reach tiktokVideos": "invariant",
    "README reach tiktokViews": "invariant",
    "README reach videos": "invariant",
    "README reach videoViews": "invariant",
    "README reach snapshotCollectedOn": "invariant",
    "README reach snapshotVideos": "invariant",
    "README reach snapshotYouTube": "invariant",
    "README reach snapshotTikTok": "invariant",
    "README reach snapshotInstagram": "invariant",
    "README reach snapshotViews": "invariant",
    "README reach snapshotCreators": "invariant",
    "Provider count": "derived",
    "Provider count (secondary docs and skills)": "derived",
    "No exact provider count (package.json description)": "invariant",
    "Row-sum figure placement (free-tier docs)": "invariant",
    "Row-sum figure placement (method page)": "invariant",
    "Row-sum figure kept out (package.json, llm.txt, MCP/A2A outputs)": "invariant",
    "No free-token figure (package.json, llm.txt)": "invariant",
    "Row-sum figure required (headline block files)": "invariant",
    "DB migrations count": "derived",
    "DB modules count": "derived",
    "Package version (docs prose)": "derived",
    "Coverage floor (docs vs blocking ratchet)": "derived",
    "i18n locales count": "release-only",
    "Auto-Combo mode packs": "derived",
    "Auto-Combo mode packs (reference doc must state the count)": "derived",
    "Auto-Combo mode packs (named in the reference doc)": "release-only",
    "mode packs pin quality explicitly (live code)": "invariant",
    "Provider reference total (doc vs live modules)": "release-only",
    "Manifest free-tier capability count (live code)": "release-only",
    "SVG canonical numbers (live code)": "derived",
    "Free-tier headline (live catalog)": "derived",
    "Free-tier catalog audit date (README)": "derived",
    "Free-tier catalog audit date (README budget image alt text)": "derived",
    "Free-tier catalog audit date (reference heading)": "derived",
    "Per-provider free-tier table (live catalog)": "derived",
    "compression engines (live code)": "derived",
    "MCP tools (live code)": "derived",
    "MCP scopes (live code)": "derived",
    "CLI tools (live code)": "derived",
    "free-forever providers (live code)": "derived",
    "free-tier catalog entries (live code)": "derived",
    "recurring pools (live code)": "derived",
    "providers with free access (live code)": "derived",
    "free providers with an API key (live code)": "derived",
    "free providers without a key (live code)": "derived",
    "free providers through a tool account (live code)": "derived",
    "free providers through a web chat (live code)": "derived",
    "pools with a published quota (live code)": "derived",
    "catalog rows with free access (live code)": "derived",
    "distinct free models (live code)": "derived",
    "hard-stop-guaranteed entries (live code)": "derived",
    "training-disclosure entries (live code)": "derived",
    "Free provider rankings sortBy (live code)": "invariant",
    "FREE_CATALOG_CURATED_AT (live code)": "release-only",
    "INTELLIGENT vs DEFAULT (live code)": "invariant",
    "ToS caution (16) (live docs)": "invariant",
    "quality neutral prose (live docs)": "invariant",
    "Executors count": "release-only",
    "Auto-Combo scoring factors count": "derived",
    "Routing strategies count": "release-only",
    "Routing strategies count (prose claims)": "derived",
    "OAuth providers count": "release-only",
    "A2A skills count": "release-only",
    "Cloud agents count": "release-only",
  };
  // One invariant per agent-instruction file (phase 2): listed from the tree, so judged apart.
  const INSTRUCTION = "No derived counts (agent-instruction file ";
  const instruction = checks.filter((c) => c.label.startsWith(INSTRUCTION));
  assert.deepEqual(
    Object.fromEntries(
      checks.filter((c) => !c.label.startsWith(INSTRUCTION)).map((c) => [c.label, c.scope])
    ),
    expected,
    "a new check must be classified (derived / invariant / release-only)"
  );
  const guarded = instruction.flatMap((c) => c.files);
  for (const file of [
    "AGENTS.md",
    "llm.txt",
    "docs/i18n/bs/AGENTS.md",
    "open-sse/services/AGENTS.md",
    "src/shared/constants/agentSkills.ts",
    "skills/README.md",
    "skills/omni-mcp/SKILL.md",
  ]) {
    assert.ok(guarded.includes(file), `${file} is not guarded as an agent-instruction file`);
  }
  for (const c of instruction) {
    assert.equal(c.scope, "invariant", c.label);
    assert.equal(c.strict, true, c.label);
  }
  for (const c of derived) assert.equal(typeof c.extract, "function", `${c.label} has no locator`);
});

test("a check built without code facts still collapses into the strict ERR check", () => {
  const err = gate.buildChecks({ facts: { ...FACTS, code: null } }).find((c) => c.actual === "ERR");
  assert.ok(err?.validate);
  assert.equal(err.strict, true);
  assert.match(err.validate("").detail, /readCodeFacts unavailable/);
});

// --- pr mode: the diff matrix ------------------------------------------------------------

test("pr: a file the PR did not touch passes even when the base is behind the code", () => {
  const stale = "OmniRoute routes 392 providers with 101 MCP tools.\n";
  assert.equal(byLabel("Provider count").validate?.(stale).ok, false, "release mode sees drift");
  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ "README.md": stale }),
    readHead: mem({ "README.md": stale }),
  });
  assert.deepEqual(violations, []);
});

test("pr: editing a managed number fails — even when the new value is the live one", () => {
  for (const to of ["393", "400"]) {
    const { violations } = gate.evaluatePrDiff({
      checks: derived,
      readBase: mem({ "README.md": "Intro.\nOmniRoute routes 392 providers.\n" }),
      readHead: mem({ "README.md": `Intro.\nOmniRoute routes ${to} providers.\n` }),
    });
    assert.equal(violations.length, 1, JSON.stringify(violations));
    assert.equal(violations[0].kind, "edited-value");
    assert.equal(violations[0].label, "Provider count");
    assert.equal(violations[0].file, "README.md");
    assert.match(violations[0].detail, new RegExp(`"${to} providers" \\(line 2\\)`));
    assert.match(violations[0].detail, /release:refresh-derived/);
  }
});

test("the README's module count is managed next to its migration count", () => {
  const row = (modules: number, migrations: number) =>
    `<tr><td><b>Database</b></td><td>SQLite — ${modules} modules in <code>src/lib/db/</code>, ${migrations} migrations</td></tr>\n`;
  // other "N modules" prose is not this claim
  const other = "The router is split in 12 modules.\n";
  const plan = gate.planDerivedRewrites({
    facts: FACTS,
    readFile: mem({ "README.md": PAIR + other + row(178, 230) }),
  });
  const readme = plan.files.find((f) => f.path === "README.md");
  assert.equal(readme?.after, PAIR + other + row(213, 239));

  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ "README.md": row(178, 239) }),
    readHead: mem({ "README.md": row(213, 239) }),
  });
  assert.deepEqual(
    violations.map((v) => [v.file, v.label, v.kind]),
    [["README.md", "DB modules count", "edited-value"]]
  );
});

test("the repository map's module count is managed too", () => {
  const map = "docs/architecture/REPOSITORY_MAP.md";
  const row = (modules: number) => `About ${modules} domain modules (providers, combos, …)\n`;
  const plan = gate.planDerivedRewrites({ facts: FACTS, readFile: mem({ [map]: row(175) }) });
  assert.equal(plan.files.find((f) => f.path === map)?.after, row(213));

  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ [map]: row(175) }),
    readHead: mem({ [map]: row(213) }),
  });
  assert.deepEqual(
    violations.map((v) => [v.file, v.label, v.kind]),
    [[map, "DB modules count", "edited-value"]]
  );
});

test("the architecture docs' database counts are managed too", () => {
  const rows: [file: string, label: string, live: number, row: (count: number) => string][] = [
    [
      "docs/architecture/ARCHITECTURE.md",
      "DB modules count",
      213,
      (n) => `- Local persistence for providers, settings, pricing (${n} DB modules)\n`,
    ],
    [
      "docs/architecture/CODEBASE_DOCUMENTATION.md",
      "DB migrations count",
      239,
      (n) => `\`migrations/\` holds ${n} versioned \`.sql\` files (idempotent, transactional)\n`,
    ],
    [
      "docs/architecture/REPOSITORY_MAP.md",
      "DB migrations count",
      239,
      (n) => `Numbered, idempotent \`.sql\` migrations (${n} files at the time of writing)\n`,
    ],
  ];
  // other "N files" prose is not this claim
  const other = "The unit tests live in 1821 files.\n";
  for (const [file, label, live, row] of rows) {
    const plan = gate.planDerivedRewrites({
      facts: FACTS,
      readFile: mem({ [file]: other + row(122) }),
    });
    assert.equal(plan.files.find((f) => f.path === file)?.after, other + row(live));

    const { violations } = gate.evaluatePrDiff({
      checks: derived,
      readBase: mem({ [file]: row(122) }),
      readHead: mem({ [file]: row(live) }),
    });
    assert.deepEqual(
      violations.map((v) => [v.file, v.label, v.kind]),
      [[file, label, "edited-value"]]
    );
  }
});

// A reworded sentence would leave its number out of the refresh without any other failure.
test("every file the database count checks read still states the count (real tree)", () => {
  for (const label of ["DB migrations count", "DB modules count"]) {
    const { files, extract } = byLabel(label);
    for (const file of files) {
      const claims = extract?.(readReal(file) ?? "") ?? [];
      assert.ok(claims.length > 0, `${label}: no claim found in ${file}`);
    }
  }
});

test("a README mirror's module count is managed too, in the mirror's own digits", () => {
  const fa = "docs/i18n/fa/README.md";
  const row = (modules: string) => mirrorRow("۲۳۹").replace("137", modules);
  const plan = gate.planDerivedRewrites({ facts: FACTS, readFile: mem({ [fa]: row("۱۷۸") }) });
  assert.equal(plan.files.find((f) => f.path === fa)?.after, row("۲۱۳"));

  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ [fa]: row("۱۷۸") }),
    readHead: mem({ [fa]: row("۲۱۳") }),
  });
  assert.deepEqual(
    violations.map((v) => [v.file, v.label, v.kind]),
    [[fa, "DB modules count (README mirrors)", "edited-value"]]
  );
});

test("facts without a module count leave every module claim unjudged", () => {
  const files = { "README.md": "—", "docs/i18n/fa/README.md": mirrorRow("۲۳۹") };
  files["README.md"] = "SQLite — 178 modules in <code>src/lib/db/</code>, 239 migrations\n";
  const { dbModules: _absent, ...older } = FACTS;
  const checks = gate
    .buildChecks({ facts: older as typeof FACTS })
    .filter((c) => c.label.startsWith("DB modules count"));
  assert.equal(checks.length, 2);
  for (const c of checks) {
    const file = c.label.endsWith("(README mirrors)") ? "docs/i18n/fa/README.md" : "README.md";
    assert.equal(c.validate?.(files[file]).ok, true, c.label);
  }
  const plan = gate.planDerivedRewrites({ facts: older as typeof FACTS, readFile: mem(files) });
  assert.equal(
    plan.files.find((f) => f.changes.some((ch) => ch.label.startsWith("DB modules count"))),
    undefined
  );
});

test("pr: reusing a value the base already states is not an edit", () => {
  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ "README.md": "OmniRoute routes 392 providers.\n" }),
    readHead: mem({
      "README.md": "OmniRoute routes 392 providers.\nAll 392 providers are listed.\n",
    }),
  });
  assert.deepEqual(violations, []);
});

test("pr: removing a required claim fails (the refresh would lose its marker)", () => {
  const cases: [string, string, string, string][] = [
    [
      "docs/routing/AUTO-COMBO.md",
      "Auto-Combo ships 6 curated mode packs.\n",
      "Auto-Combo ships curated packs.\n",
      "Auto-Combo mode packs (reference doc must state the count)",
    ],
    [
      "docs/reference/FREE_TIERS.md",
      "About ~1.4B free tokens a month, +~6M behind regional identity verification.\n",
      "About ~1.4B free tokens a month.\n",
      "Free-tier headline (live catalog)",
    ],
    [
      "docs/i18n/ar/README.md",
      mirrorRow("239"),
      "<p>no table any more</p>\n",
      "DB migrations count (README mirrors)",
    ],
    [
      "README.md",
      "> <sub>Catalog last audited on 2026-11-23.</sub>\n",
      "> <sub>Catalog last audited recently.</sub>\n",
      "Free-tier catalog audit date (README)",
    ],
  ];
  for (const [file, base, head, label] of cases) {
    const { violations } = gate.evaluatePrDiff({
      checks: derived,
      readBase: mem({ [file]: base }),
      readHead: mem({ [file]: head }),
    });
    const removed = violations.filter((v) => v.kind === "removed-required-claim");
    assert.equal(removed.length, 1, `${file}: ${JSON.stringify(violations)}`);
    assert.equal(removed[0].label, label);
  }
});

test("pr: the README can omit the gated figure and keep the audit date after a break", () => {
  const headline = "~116M free tokens a month";
  const note = "<sub>Catalog last audited on 2026-11-23.</sub>";
  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({
      "README.md": `${headline}, +~6M behind regional identity verification.\n> ${note}\n`,
    }),
    readHead: mem({ "README.md": `${headline}.\n> <br/> ${note}\n` }),
  });
  assert.deepEqual(violations, []);
});

test("pr: a deleted file and an unchanged file are not judged", () => {
  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({
      "docs/routing/AUTO-COMBO.md": "6 curated mode packs\n",
      "README.md": "1 providers",
    }),
    readHead: mem({ "docs/routing/AUTO-COMBO.md": null, "README.md": "999 providers\n" }),
    changedFiles: ["docs/routing/AUTO-COMBO.md"],
  });
  assert.deepEqual(violations, []);
});

test("pr: writer branches may write managed numbers", () => {
  const files = {
    readBase: mem({ "README.md": "OmniRoute routes 392 providers.\n" + PAIR }),
    readHead: mem({ "README.md": "OmniRoute routes 393 providers.\n" + PAIR }),
    changedFiles: ["README.md"],
  };
  for (const branch of [
    "chore/derived-refresh",
    "release/v3.8.54",
    "docs/i18n-wave-1113",
    "chore/i18n-mirror-refresh",
  ]) {
    assert.equal(gate.isDerivedWriterBranch(branch), true, branch);
    const r = gate.runCountsGate({ mode: "pr", branch, ...files });
    assert.equal(r.exitCode, 0, `${branch}: ${r.lines.join("\n")}`);
    assert.deepEqual(r.violations, []);
  }
  const feature = gate.runCountsGate({ mode: "pr", branch: "feat/new-provider", ...files });
  assert.equal(feature.exitCode, 1);
  assert.equal(feature.violations.length, 1);
  assert.match(feature.footer.map((f) => f.text).join("\n"), /managed-value edit/);
});

test("pr mode accepts moving the same figures to a starred heading and note", () => {
  const [big, real] = PAIR.match(/~[\d.]+[BM]/g) ?? [];
  assert.ok(big && real);
  const heading = `## ${big}\\* Free Tokens / Month`;
  const label = "* Sum of every row in the catalog, ended offers included.";
  const steady = `Counting each shared quota once, one account per provider reaches about ${real} a month today.`;
  const link = "[How we count →](docs/reference/FREE_TIERS.md#how-we-count)";
  const run = (content: string) =>
    gate.runCountsGate({
      mode: "pr",
      branch: "docs/free-token-footnote",
      readBase: mem({ "README.md": PAIR }),
      readHead: mem({ "README.md": content }),
      changedFiles: ["README.md"],
    });
  const result = run(`${heading}\n\n<sub>${label} ${steady} ${link}</sub>`);
  assert.equal(result.exitCode, 0, result.lines.join("\n"));
  assert.deepEqual(result.violations, []);
});

for (const [name, note] of [
  ["the footnote", ""],
  ["the ended offers", "* Sum of every row in the catalog. REAL LINK"],
  ["the real figure", "* Sum of every row in the catalog, ended offers included. LINK"],
  ["the method link", "* Sum of every row in the catalog, ended offers included. REAL"],
] as const) {
  test(`pr mode rejects a starred figure missing ${name}`, () => {
    const [big, real] = PAIR.match(/~[\d.]+[BM]/g) ?? [];
    assert.ok(big && real);
    const footnote = note
      .replace("REAL", `${real} counting each shared quota once.`)
      .replace("LINK", "[How we count →](docs/reference/FREE_TIERS.md#how-we-count)");
    const result = gate.runCountsGate({
      mode: "pr",
      branch: "docs/free-token-footnote",
      readBase: mem({ "README.md": PAIR }),
      readHead: mem({ "README.md": `${PAIR}\n## Another claim: ${big}*\n\n${footnote}` }),
      changedFiles: ["README.md"],
    });
    assert.equal(result.exitCode, 1, result.lines.join("\n"));
    assert.ok(
      result.lines.some((l) => /README.md.*footnote/.test(l)),
      result.lines.join("\n")
    );
  });
}

test("an invariant that breaks fails in both modes", () => {
  const broken = mem({
    "open-sse/services/autoCombo/modePacks.ts": "  quality: 0.02,\n  quality: 0.03,\n",
    "docs/README.md": "66 languages",
    "docs/guides/I18N.md": "66 locales",
  });
  const pr = gate.runCountsGate({
    mode: "pr",
    branch: "feat/x",
    readBase: broken,
    readHead: broken,
    changedFiles: [],
  });
  assert.equal(pr.exitCode, 1);
  assert.equal(pr.strict, 1);
  assert.ok(
    pr.lines.some((l) =>
      /✗ open-sse\/services\/autoCombo\/modePacks\.ts — only 2 quality pins/.test(l)
    )
  );

  const release = gate.runCountsGate({ mode: "release", facts: FACTS, readHead: broken });
  assert.equal(release.exitCode, 1);
  assert.equal(release.strict, 1, release.lines.join("\n"));
  assert.ok(release.lines.some((l) => /only 2 quality pins/.test(l)));
});

test("pr mode never runs release-only checks and never collects facts", () => {
  gate.__setSpawnSyncForTest(() => {
    throw new Error("pr mode must not start the facts probe");
  });
  try {
    const r = gate.runCountsGate({
      mode: "pr",
      branch: "feat/x",
      readBase: mem({}),
      readHead: mem({}),
      changedFiles: [],
    });
    assert.equal(r.exitCode, 0, r.lines.join("\n"));
    assert.equal(r.lines[0], "Docs counts sync report — mode=pr (flag: --mode=pr)");
    for (const c of checks.filter((x) => x.scope === "release-only")) {
      assert.ok(!r.lines.some((l) => l.startsWith(`\n• ${c.label}:`)), `${c.label} ran in pr mode`);
    }
    for (const c of checks.filter((x) => x.scope === "invariant")) {
      assert.ok(
        r.lines.some((l) => l.startsWith(`\n• ${c.label}:`)),
        `${c.label} did not run`
      );
    }
    const summary = r.lines.find((l) => l.startsWith("• Release-only checks"));
    assert.match(summary ?? "", /Provider reference total \(doc vs live modules\)/);
    assert.match(summary ?? "", /Auto-Combo mode packs \(named in the reference doc\)/);
  } finally {
    gate.__resetSpawnSyncForTest();
  }
});

// --- release mode: infrastructure vs divergence ------------------------------------------

test("release: code facts that cannot be collected exit 2 as infrastructure, not drift", () => {
  const locales = { "docs/README.md": "66 languages", "docs/guides/I18N.md": "66 locales" };
  const infra = gate.runCountsGate({
    mode: "release",
    facts: { ...FACTS, code: null },
    factsError: { kind: "timeout", detail: "probe exceeded 600000 ms" },
    readHead: mem(locales),
  });
  assert.equal(infra.exitCode, 2);
  assert.equal(infra.strict, 0);
  assert.equal(infra.infra?.kind, "timeout");
  // The report itself is unchanged: the ERR check still prints as it always did.
  assert.ok(infra.lines.some((l) => /✗ Code-derived counts — readCodeFacts unavailable/.test(l)));
  assert.match(infra.footer.map((f) => f.text).join("\n"), /NOT a documentation divergence/);

  // A real divergence next to the infrastructure failure still reads as a divergence.
  const both = gate.runCountsGate({
    mode: "release",
    facts: { ...FACTS, code: null },
    factsError: { kind: "exit", detail: "probe exited 1" },
    readHead: mem({ ...locales, "README.md": "OmniRoute routes 392 providers.\n" + PAIR }),
  });
  assert.equal(both.exitCode, 1);
  assert.equal(both.strict, 1);
  assert.match(both.footer.map((f) => f.text).join("\n"), /Code facts could not be collected/);
});

test("release: a clean in-memory run passes and keeps the historical footer", () => {
  const r = gate.runCountsGate({
    mode: "release",
    facts: FACTS,
    readHead: mem({ "docs/README.md": "66", "docs/guides/I18N.md": "66" }),
  });
  assert.equal(r.lines[0], "Docs counts sync report — mode=release (flag: --mode=release)");
  assert.equal(r.lines[1], "=======================");
  // the soft file-count checks (executors, …) find no file in memory → soft drift, exit 0
  assert.equal(r.exitCode, 0);
  assert.equal(r.strict, 0);
  assert.match(r.footer[0].text, /potential \(soft\) drift/);
  assert.equal(
    gate.runCountsGate({ mode: "release", facts: FACTS, readHead: mem({}), strictSoft: true })
      .exitCode,
    1
  );
});

// --- release refresh plan ------------------------------------------------------------------

test("planDerivedRewrites + release mode clear every rewritable STRICT drift (real tree)", () => {
  const shifted = {
    ...FACTS,
    version: "9.9.9",
    providerReferenceTotal: 777,
    migrations: 999,
    scoringFactors: 23,
    routingStrategies: 22,
    coverageFloors: { statements: 99.5, lines: 99.5, functions: 99.5, branches: 99.5 },
    code: {
      ...FACTS.code,
      providers: 777,
      mcpTools: 321,
      mcpScopes: 44,
      freePools: 55,
      entries: 444,
    },
  };
  const plan = gate.planDerivedRewrites({ facts: shifted, readFile: readReal });
  assert.ok(
    plan.files.length > 66,
    `expected the README mirrors and sources, got ${plan.files.length}`
  );
  const after = new Map(plan.files.map((f) => [f.path, f.after]));
  const overlay: Reader = (file) =>
    after.has(file) ? (after.get(file) as string) : readReal(file);
  for (const f of plan.files) {
    assert.notEqual(f.before, f.after);
    for (const ch of f.changes)
      assert.equal(f.before.slice(ch.index, ch.index + ch.from.length), ch.from);
  }

  // After the plan, every STRICT failure is one the plan handed to `manual`.
  const shiftedChecks = gate.buildChecks({ facts: shifted });
  let strictLeft = 0;
  for (const c of shiftedChecks) {
    if (!c.strict || c.actual === 0 || c.actual === "ERR") continue;
    for (const file of c.files) {
      const content = overlay(file);
      if (content == null && c.validate) continue;
      const ok = c.validate
        ? c.validate(content as string, file).ok
        : (content ?? "").includes(String(c.actual));
      if (ok) continue;
      strictLeft++;
      assert.ok(
        plan.manual.some((m) => m.path === file && m.label === c.label),
        `${file} — ${c.label} is still STRICT after the plan and not listed as manual`
      );
    }
  }
  const release = gate.runCountsGate({ mode: "release", facts: shifted, readHead: overlay });
  assert.equal(release.strict, strictLeft);

  // Idempotent: planning again over the rewritten tree changes nothing.
  assert.deepEqual(gate.planDerivedRewrites({ facts: shifted, readFile: overlay }).files, []);
});

test("planDerivedRewrites keeps a mirror's own digits and refreshes the headline and the gated figure", () => {
  const persian = mirrorRow("۲۳۹");
  const plan = gate.planDerivedRewrites({
    facts: { ...FACTS, migrations: 240 },
    readFile: mem({
      "docs/i18n/fa/README.md": persian,
      "docs/reference/FREE_TIERS.md":
        "About ~9.9B free tokens a month, +~7M behind regional identity verification.\n",
    }),
  });
  const fa = plan.files.find((f) => f.path === "docs/i18n/fa/README.md");
  assert.ok(fa);
  assert.ok(fa.after.includes("۲۴۰ ترحيلًا"), fa.after);
  assert.equal(
    byLabel("DB migrations count (README mirrors)").validate?.(fa.after).ok,
    false,
    "fixture facts say 239"
  );
  assert.equal(
    gate
      .buildChecks({ facts: { ...FACTS, migrations: 240 } })
      .find((c) => c.label === "DB migrations count (README mirrors)")
      ?.validate?.(fa.after).ok,
    true
  );
  // The gated figure is printed the way the formatter prints it, so the plan refreshes it with
  // the headline instead of leaving a manual item. FACTS carries 6M behind the regional check.
  assert.deepEqual(
    plan.manual.filter(
      (m) =>
        m.path === "docs/reference/FREE_TIERS.md" && m.label === "Free-tier headline (live catalog)"
    ),
    []
  );
  assert.equal(
    plan.files.find((f) => f.path === "docs/reference/FREE_TIERS.md")?.after,
    "About ~1.4B free tokens a month, +~6M behind regional identity verification.\n"
  );
});

// --- shared locators ---------------------------------------------------------------------

test("the gate's version locator finds the same spans as bump-version-claims (real README/llm.txt)", () => {
  for (const file of ["README.md", "llm.txt"]) {
    const content = readReal(file) ?? "";
    const spans = (claims: Claim[]) =>
      [...new Map(claims.map((c) => [c.start, `${c.start}-${c.end}=${c.value}`])).values()].sort();
    const ours = spans(claimsLib.locateVersionClaims(content));
    assert.ok(ours.length > 0, `${file} carries no version claim`);
    assert.deepEqual(ours, spans(bump.findVersionClaims(content)), file);
    for (const c of claimsLib.locateVersionClaims(content)) {
      assert.equal(content.slice(c.start, c.end), c.value);
    }
  }
});

// --- pr base resolution against real (tiny) git repositories --------------------------------

function git(cwd: string, ...args: string[]): string {
  return execFileSync(
    "git",
    [
      "-c",
      "user.name=test",
      "-c",
      "user.email=test@example.invalid",
      "-c",
      "init.defaultBranch=main",
      ...args,
    ],
    { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }
  ).trim();
}

function commitFile(repo: string, file: string, content: string, message: string): string {
  fs.mkdirSync(path.dirname(path.join(repo, file)), { recursive: true });
  fs.writeFileSync(path.join(repo, file), content);
  git(repo, "add", "-A");
  git(repo, "commit", "-q", "-m", message);
  return git(repo, "rev-parse", "HEAD");
}

/**
 * An origin with main at `baseSha`, a feature branch, and GitHub's PR merge commit stored as
 * refs/pull/1/merge; `moveBase` adds a commit on main BEFORE the merge commit is computed.
 */
function prRepo(
  feature: { file: string; content: string },
  moveBase?: { file: string; content: string }
) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "docs-counts-pr-"));
  const origin = path.join(dir, "origin");
  fs.mkdirSync(origin);
  git(origin, "init", "-q");
  commitFile(origin, "README.md", "OmniRoute routes 392 providers.\n" + PAIR, "c1");
  const eventBase = commitFile(origin, "notes.txt", "base\n", "c2");
  git(origin, "switch", "-q", "-c", "feat/x");
  commitFile(origin, feature.file, feature.content, "feature");
  git(origin, "switch", "-q", "main");
  const mergeBase = moveBase
    ? commitFile(origin, moveBase.file, moveBase.content, "c3")
    : eventBase;
  git(origin, "merge", "-q", "--no-ff", "-m", "merge", "feat/x");
  const merge = git(origin, "rev-parse", "HEAD");
  git(origin, "update-ref", "refs/pull/1/merge", merge);
  git(origin, "reset", "-q", "--hard", mergeBase);
  return { dir, origin, eventBase, mergeBase, merge };
}

/** What actions/checkout does for a pull_request with `fetch-depth: n`. */
function ciCheckout(repo: { dir: string; origin: string; merge: string }, depth: number | null) {
  const ci = fs.mkdtempSync(path.join(repo.dir, "ci-"));
  git(ci, "init", "-q");
  git(ci, "remote", "add", "origin", `file://${repo.origin}`);
  const fetch = ["fetch", "-q", ...(depth ? [`--depth=${depth}`] : []), "origin"];
  git(ci, ...fetch, `+${repo.merge}:refs/remotes/pull/1/merge`);
  if (!depth) git(ci, "fetch", "-q", "origin", "+refs/heads/*:refs/remotes/origin/*");
  git(ci, "checkout", "-q", "--detach", repo.merge);
  return ci;
}

const prEnv = (baseSha: string) => ({
  GITHUB_ACTIONS: "true",
  CI: "true",
  GITHUB_EVENT_NAME: "pull_request",
  GITHUB_HEAD_REF: "feat/x",
  BASE_SHA: baseSha,
});

test("fetch-depth 2 + BASE_SHA: the base resolves on GitHub's PR merge commit", () => {
  const repo = prRepo({ file: "README.md", content: "OmniRoute routes 393 providers.\n" + PAIR });
  try {
    const ci = ciCheckout(repo, 2);
    assert.equal(
      fs
        .readFileSync(path.join(ci, ".git", "shallow"), "utf8")
        .trim()
        .split("\n").length,
      2
    );
    const base = gate.resolveCountsDiffBase({ env: prEnv(repo.eventBase), cwd: ci });
    assert.equal(base?.sha, repo.eventBase);

    const r = gate.runCountsGate({ mode: "pr", root: ci, env: prEnv(repo.eventBase) });
    assert.equal(r.exitCode, 1, r.lines.join("\n"));
    assert.deepEqual(
      r.violations.map((v) => [v.file, v.kind]),
      [["README.md", "edited-value"]]
    );
  } finally {
    fs.rmSync(repo.dir, { recursive: true, force: true });
  }
});

test("a base that moved after the event: the merge commit's first parent is the base", () => {
  // The release refresh rewrote README.md on main after the PR event; the PR touched notes only.
  const repo = prRepo(
    { file: "notes.txt", content: "feature\n" },
    { file: "README.md", content: "OmniRoute routes 395 providers.\n" + PAIR }
  );
  try {
    for (const depth of [2, null]) {
      const ci = ciCheckout(repo, depth);
      const base = gate.resolveCountsDiffBase({ env: prEnv(repo.eventBase), cwd: ci });
      assert.equal(base?.sha, repo.mergeBase, `depth ${depth ?? "full"}`);
      const r = gate.runCountsGate({ mode: "pr", root: ci, env: prEnv(repo.eventBase) });
      assert.equal(r.exitCode, 0, `depth ${depth ?? "full"}:\n${r.lines.join("\n")}`);
    }
  } finally {
    fs.rmSync(repo.dir, { recursive: true, force: true });
  }
});

test("pr base: unresolvable in CI is exit 2; local, no-PR and queue runs skip the diff", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "docs-counts-nobase-"));
  try {
    git(dir, "init", "-q");
    commitFile(dir, "README.md", "OmniRoute routes 392 providers.\n" + PAIR, "only");

    const ci = gate.runCountsGate({ mode: "pr", root: dir, env: prEnv("0".repeat(40)) });
    assert.equal(ci.exitCode, 2, ci.lines.join("\n"));
    assert.equal(ci.infra?.kind, "base");
    assert.match(ci.footer.map((f) => f.text).join("\n"), /NOT a documentation divergence/);

    const local = gate.runCountsGate({ mode: "pr", root: dir, env: {} });
    assert.equal(local.exitCode, 0);
    assert.ok(
      local.lines.some((l) => /PR diff base: skipped — no merge base found locally/.test(l))
    );

    const scheduled = gate.runCountsGate({
      mode: "pr",
      root: dir,
      env: {
        GITHUB_ACTIONS: "true",
        GITHUB_EVENT_NAME: "schedule",
        GITHUB_REF_NAME: "release/v3.8.54",
      },
    });
    assert.equal(scheduled.exitCode, 0);
    assert.ok(scheduled.lines.some((l) => /no pull request in this run \(schedule\)/.test(l)));

    for (const env of [
      { GITHUB_ACTIONS: "true", GITHUB_EVENT_NAME: "merge_group", BASE_SHA: "0".repeat(40) },
      { ...prEnv("0".repeat(40)), GITHUB_HEAD_REF: "mergify/merge-queue/abc" },
    ]) {
      const queued = gate.runCountsGate({ mode: "pr", root: dir, env });
      assert.equal(queued.exitCode, 0, queued.lines.join("\n"));
      assert.ok(queued.lines.some((l) => /queue batch/.test(l)));
    }
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("planDerivedRewrites moves every strategy-count claim #15159 pins (real tree)", () => {
  // The tree states the strategy count and the version of the last refresh (the snapshot), not
  // the fixture's. With the fixture's version the plan would also rewrite the version prose of
  // llm.txt after a bump (v3.8.55 cut, 2026-11-16: "3.8.55" -> "3.8.54"), and the llm.txt check
  // below would fail for a reason that has nothing to do with strategy counts.
  const snapshot = JSON.parse(readReal("docs/reference/derived-facts.json") as string);
  const treeCount = snapshot.routingStrategies as number;
  assert.ok(Number.isInteger(treeCount) && treeCount >= 20, `snapshot count ${treeCount}`);
  assert.match(String(snapshot.version), /^\d+\.\d+\.\d+$/, "snapshot version");
  const treeFacts = { ...FACTS, routingStrategies: treeCount, version: String(snapshot.version) };
  const live = gate.planDerivedRewrites({ facts: treeFacts, readFile: readReal });
  const next = treeCount + 1;
  const plan = gate.planDerivedRewrites({
    facts: { ...treeFacts, routingStrategies: next },
    readFile: readReal,
  });
  const after = (file: string) =>
    plan.files.find((f) => f.path === file)?.after ?? (readReal(file) as string);
  const counts = (text: string, re: RegExp) => [...text.matchAll(re)].map((m) => Number(m[1]));
  // Phase 2: the agent-instruction files state no strategy count, so the refresh never edits
  // them; the docs that do state it (#15159 pins AUTO-COMBO.md) move to the new count.
  for (const file of ["AGENTS.md", "open-sse/services/AGENTS.md", "llm.txt"]) {
    assert.ok(!plan.files.some((f) => f.path === file), `${file} must not be rewritten`);
  }
  const autoCombo = counts(
    after("docs/routing/AUTO-COMBO.md"),
    /(\d+)\s+(?:routing\s+)?strategies/g
  );
  assert.ok(autoCombo.length >= 2);
  assert.ok(
    autoCombo.every((n) => n === next),
    String(autoCombo)
  );
  for (const file of ["docs/architecture/RESILIENCE_GUIDE.md", "README.md"]) {
    assert.ok(
      counts(after(file), /(\d+)\*{0,2}\s+(?:routing\s+)?strategies/g).every((n) => n === next),
      file
    );
  }
  // with the tree's own count nothing about strategies is planned
  const strategyLabels = /^Routing strategies count/;
  assert.ok(!live.files.some((f) => f.changes.some((c) => strategyLabels.test(c.label))));
  assert.ok(!plan.manual.some((m) => strategyLabels.test(m.label)), JSON.stringify(plan.manual));
});

// --- Review findings (2026-11-13) --------------------------------------------------------------

test("pr: a slash-separated list that cannot be a coverage floor is not a managed value", () => {
  // AGENTS.md lists the provider breaker's HTTP statuses as `408/500/502/503/504`. The coverage
  // floor locator used to read any four slash-separated numbers, so adding a status was flagged
  // as "PR edited a managed value" although release mode accepts the line.
  const floor =
    "Coverage gate (67.33 / 67.33 / 72.02 / 65.08 — statements/lines/functions/branches).";
  const base = `${floor}\nOnly 408/500/502/503/504 trip the provider breaker.\n`;
  const head = `${floor}\nOnly 408/429/500/502/503/504 trip the provider breaker.\n`;
  const coverage = byLabel("Coverage floor (docs vs blocking ratchet)");
  assert.equal(coverage.validate?.(head).ok, true, "release mode accepts the edited status list");
  const { violations } = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ "AGENTS.md": base }),
    readHead: mem({ "AGENTS.md": head }),
  });
  assert.deepEqual(violations, []);

  // The coverage floor itself is still a managed value: editing it is still caught.
  const edited = gate.evaluatePrDiff({
    checks: derived,
    readBase: mem({ "AGENTS.md": base }),
    readHead: mem({ "AGENTS.md": base.replace("72.02", "70") }),
  });
  assert.equal(edited.violations.length, 1, JSON.stringify(edited.violations));
  assert.equal(edited.violations[0].label, "Coverage floor (docs vs blocking ratchet)");
  assert.equal(edited.violations[0].kind, "edited-value");
});

test("pr: a declared batch (the merge train) skips the managed-value diff", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "docs-counts-batch-"));
  try {
    git(dir, "init", "-q");
    commitFile(dir, "README.md", "OmniRoute routes 392 providers.\n" + PAIR, "base");
    const baseSha = git(dir, "rev-parse", "HEAD");
    commitFile(dir, "README.md", "OmniRoute routes 395 providers.\n" + PAIR, "nightly refresh");
    // Detached, as the train's worktree is: no branch name tells a writer from a feature.
    git(dir, "checkout", "-q", "--detach");

    const asOnePr = gate.runCountsGate({ mode: "pr", root: dir, env: { BASE_REF: baseSha } });
    assert.equal(asOnePr.exitCode, 1, "without the signal the sum is judged like one feature PR");

    const batch = gate.runCountsGate({
      mode: "pr",
      root: dir,
      env: { BASE_REF: baseSha, OMNIROUTE_GATE_BATCH: "1" },
    });
    assert.equal(batch.exitCode, 0, batch.lines.join("\n"));
    assert.ok(batch.lines.some((l) => /batch run \(OMNIROUTE_GATE_BATCH=1\)/.test(l)));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test("the package.json description guard is an invariant: an exact count fails in both modes", () => {
  const guard = byLabel("No exact provider count (package.json description)");
  assert.equal(guard.scope, "invariant");
  const pkg = (description: string) => JSON.stringify({ name: "omniroute", description });
  assert.equal(guard.validate?.(pkg("Unified AI router with hundreds of providers")).ok, true);
  const counted = pkg("Unified AI router with 394 providers");
  assert.equal(guard.validate?.(counted).ok, false);
  const pr = gate.runCountsGate({
    mode: "pr",
    base: null,
    readBase: mem({ "package.json": counted }),
    readHead: mem({ "package.json": counted }),
    changedFiles: ["package.json"],
    env: {},
  });
  assert.equal(pr.exitCode, 1, `pr mode must reject it too:\n${pr.lines.join("\n")}`);
});
