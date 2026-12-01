import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
  CATALOG_PATHS,
  buildFreeProviderReport,
  extractConst,
  extractFreeProviders,
  formatTokens,
  joinPath,
  loadProviderNames,
  parseArgs,
  parseCatalog,
  parseProviderNames,
  parseValue,
  renderJson,
  renderMarkdown,
} from "../../scripts/research/extract-free-providers.mjs";
import {
  FREE_MODEL_BUDGETS,
  FREE_QUOTA_UNIT,
  FREE_REGIME_TRAITS,
  computeFreeModelTotals,
  computePublicFreeHeadline,
} from "../../open-sse/config/freeModelCatalog.ts";
import { FREE_CATALOG_CURATED_AT } from "../../open-sse/config/freeModelCatalog.data.ts";
import { FREE_TIER_BUDGETS, FREE_TIER_TOS } from "../../open-sse/config/freeTierCatalog.ts";
import { FREE_TIER_PROVIDER_SET } from "../../open-sse/config/freeTierProviders.ts";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const SCRIPT = path.join(ROOT, "scripts/research/extract-free-providers.mjs");
const readRepo = (rel: string) => readFileSync(path.join(ROOT, rel), "utf8");

function loadCatalog() {
  return parseCatalog({
    models: readRepo(CATALOG_PATHS.models),
    regimes: readRepo(CATALOG_PATHS.regimes),
    tos: readRepo(CATALOG_PATHS.tos),
  });
}

interface RowInput {
  provider: string;
  modelId: string;
  displayName?: string;
  monthlyTokens?: number;
  creditTokens?: number;
  freeType?: string;
  poolKey?: string | null;
  tos?: string;
  gates?: string[];
}

function row(r: RowInput) {
  return {
    displayName: r.modelId,
    monthlyTokens: 0,
    creditTokens: 0,
    freeType: "recurring-daily",
    poolKey: null,
    tos: "ok",
    gates: [],
    eligibilityGate: null,
    ...r,
  };
}

function syntheticCatalog(rows: ReturnType<typeof row>[], tosMap: Record<string, string> = {}) {
  return { ...loadCatalog(), rows, tosMap };
}

test("parseValue reads the literal subset the catalogs use", () => {
  const src = `{
    // comment
    id: "auto:free", 'quoted-key': 'it\\'s', n: 24_000_000, f: -1.5e3, /* block */
    list: ["a", "b",], none: null, yes: true, esc: "a\\"b\\u00e9",
  }`;
  assert.deepEqual(
    { ...parseValue(src).value },
    {
      id: "auto:free",
      "quoted-key": "it's",
      n: 24000000,
      f: -1500,
      list: ["a", "b"],
      none: null,
      yes: true,
      esc: 'a"bé',
    }
  );
});

test("parseValue reads \\x, \\u{} and CRLF line continuations", () => {
  assert.equal(parseValue('"a\\x41\\u{1F193}"').value, "aA\u{1F193}");
  assert.equal(parseValue('"a\\\r\nb"').value, "ab");
  assert.throws(() => parseValue('"\\x4"'), /Bad \\x escape/);
  assert.throws(() => parseValue('"\\1"'), /Unsupported escape/);
});

test("parseValue rejects anything outside the literal subset", () => {
  for (const bad of [
    "`tpl`",
    "someIdentifier",
    "{ ...spread }",
    "{ shorthand }",
    '"open',
    "[1, 2",
  ]) {
    assert.throws(() => parseValue(bad), SyntaxError, bad);
  }
});

test("parseValue keeps a __proto__ key as plain data", () => {
  const value = parseValue('{ "__proto__": { polluted: true } }').value;
  assert.equal(Object.getPrototypeOf(value), null);
  assert.equal(({} as Record<string, unknown>).polluted, undefined);
});

test("extractConst finds a typed export and reports a missing one", () => {
  const src = 'export const A: Record<string, number> = { x: 1 };\nexport const B = "b";';
  assert.deepEqual({ ...extractConst(src, "A") }, { x: 1 });
  assert.equal(extractConst(src, "B"), "b");
  assert.throws(() => extractConst(src, "C"), /C not found/);
});

test("extractConst rejects code chained after the literal", () => {
  assert.equal(
    extractConst("export const S = { a: 1 } satisfies Record<string, number>;", "S").a,
    1
  );
  for (const tail of [".filter((r) => r.on);", ".concat(MORE);", " + 1;"]) {
    assert.throws(
      () => extractConst(`export const L = [1, 2]${tail}`, "L"),
      /after the literal/,
      tail
    );
  }
});

test("parsed catalog equals the TypeScript catalog modules", () => {
  const catalog = loadCatalog();
  assert.equal(catalog.curatedAt, FREE_CATALOG_CURATED_AT);
  assert.equal(catalog.rows.length, FREE_MODEL_BUDGETS.length);
  catalog.rows.forEach((parsed, i) => {
    const src = FREE_MODEL_BUDGETS[i];
    assert.deepEqual(
      parsed,
      {
        provider: src.provider,
        modelId: src.modelId,
        displayName: src.displayName,
        monthlyTokens: src.monthlyTokens,
        creditTokens: src.creditTokens,
        freeType: src.freeType,
        poolKey: src.poolKey,
        tos: src.tos,
        gates: src.gates ?? [],
        eligibilityGate: src.eligibilityGate ?? null,
      },
      `row ${i} (${src.provider}/${src.modelId})`
    );
  });
  assert.deepEqual(catalog.tosMap, { ...FREE_TIER_TOS });
  assert.deepEqual(catalog.quotaUnits, { ...FREE_QUOTA_UNIT });
  for (const [freeType, traits] of Object.entries(FREE_REGIME_TRAITS)) {
    assert.deepEqual(catalog.regimes[freeType], {
      grantsFreeAccess: traits.grantsFreeAccess,
      tokenBucket: traits.tokenBucket,
    });
  }
});

const MINI_MODELS = `export const FREE_CATALOG_CURATED_AT = "2026-01-01";
export const FREE_MODEL_BUDGETS: FreeModelBudget[] = [
  { provider: "p", modelId: "m", displayName: "M", monthlyTokens: 5, creditTokens: 0, freeType: "FT", poolKey: null, tos: "ok" },
];`;
const MINI_REGIMES = `export const FREE_REGIME_TRAITS = {
  "recurring-daily": { grantsFreeAccess: true, tokenBucket: "steady-monthly", allowsNoAuthShortcut: false },
} satisfies Record<FreeModelFreeType, FreeRegimeTraits>;`;
const MINI_TOS = "export const FREE_TIER_TOS: Record<string, TosVerdict> = {};";

test("parseCatalog accepts an older catalog without gate sets or quota units", () => {
  const catalog = parseCatalog({
    models: MINI_MODELS.replace("FT", "recurring-daily"),
    regimes: MINI_REGIMES,
    tos: MINI_TOS,
  });
  assert.deepEqual(catalog.identityGates, []);
  assert.deepEqual(catalog.socialGates, []);
  assert.deepEqual(catalog.quotaUnits, {});
  const [p] = buildFreeProviderReport(catalog).providers;
  assert.equal(p.freeTokensPerMonth, 5);
  assert.equal(p.quotaUnit, null);
});

test("parseCatalog rejects a row whose regime the catalog does not define", () => {
  assert.throws(
    () =>
      parseCatalog({
        models: MINI_MODELS.replace("FT", "brand-new"),
        regimes: MINI_REGIMES,
        tos: MINI_TOS,
      }),
    /unknown freeType "brand-new"/
  );
});

test("report lists exactly the catalog's free providers and matches its token totals", () => {
  const report = buildFreeProviderReport(loadCatalog());
  const ids = report.providers.map((p) => p.id);
  assert.deepEqual([...ids].sort(), [...FREE_TIER_PROVIDER_SET].sort());
  assert.equal(report.totals.freeTokensPerMonth, computeFreeModelTotals().steadyRecurringTokens);
  assert.equal(
    report.totals.freeTokensPerMonthExcludingAvoid,
    computePublicFreeHeadline().steadyRecurringTokens
  );
  for (const [id, tokens] of Object.entries(FREE_TIER_BUDGETS)) {
    assert.equal(report.providers.find((p) => p.id === id)?.freeTokensPerMonth, tokens, id);
  }
});

test("report is sorted by free tokens per month, highest first", () => {
  const { providers } = buildFreeProviderReport(loadCatalog());
  for (let i = 1; i < providers.length; i++) {
    assert.ok(providers[i - 1].freeTokensPerMonth >= providers[i].freeTokensPerMonth);
  }
  assert.ok(providers[0].freeTokensPerMonth > 0);
});

test("a provider's ToS verdict is the strictest of its rows and FREE_TIER_TOS", () => {
  const catalog = syntheticCatalog(
    [
      row({ provider: "p", modelId: "a", tos: "ok", monthlyTokens: 10 }),
      row({ provider: "p", modelId: "b", tos: "caution", monthlyTokens: 5 }),
      row({ provider: "q", modelId: "c", tos: "ok" }),
    ],
    { q: "avoid" }
  );
  const report = buildFreeProviderReport(catalog);
  assert.equal(report.providers.find((p) => p.id === "p")?.tos, "caution");
  assert.equal(report.providers.find((p) => p.id === "q")?.tos, "avoid");
});

test("totals count a pool shared by two providers once; each provider still shows it", () => {
  const catalog = syntheticCatalog([
    row({ provider: "q", modelId: "a", monthlyTokens: 7, poolKey: "shared" }),
    row({ provider: "r", modelId: "b", monthlyTokens: 7, poolKey: "shared" }),
  ]);
  const report = buildFreeProviderReport(catalog);
  assert.deepEqual(
    report.providers.map((p) => p.freeTokensPerMonth),
    [7, 7]
  );
  assert.equal(report.totals.freeTokensPerMonth, 7);
});

test("the avoid-free total drops avoid rows, not whole providers", () => {
  const catalog = syntheticCatalog(
    [
      row({ provider: "p", modelId: "a", tos: "ok", monthlyTokens: 10 }),
      row({ provider: "p", modelId: "b", tos: "avoid", monthlyTokens: 5 }),
    ],
    { p: "avoid" }
  );
  const report = buildFreeProviderReport(catalog);
  assert.equal(report.providers[0].tos, "avoid");
  assert.equal(report.totals.freeTokensPerMonth, 15);
  assert.equal(report.totals.freeTokensPerMonthExcludingAvoid, 10);
});

test("pools count once; gated and discontinued rows stay out of free tokens", () => {
  const catalog = syntheticCatalog([
    row({ provider: "p", modelId: "a", monthlyTokens: 30, poolKey: "pool" }),
    row({ provider: "p", modelId: "b", monthlyTokens: 20, poolKey: "pool" }),
    row({ provider: "p", modelId: "c", monthlyTokens: 7 }),
    row({ provider: "p", modelId: "d", monthlyTokens: 100, gates: ["card"] }),
    row({ provider: "p", modelId: "e", monthlyTokens: 50, gates: ["telegram"] }),
    row({ provider: "p", modelId: "f", freeType: "discontinued" }),
  ]);
  const [p] = buildFreeProviderReport(catalog).providers;
  assert.equal(p.freeTokensPerMonth, 37);
  assert.equal(p.gatedTokensPerMonth, 150);
  assert.deepEqual(p.gates, ["card", "telegram"]);
  assert.deepEqual(
    p.freeModels.map((m) => m.id),
    ["d", "e", "a", "b", "c"]
  );
});

test("parseProviderNames pairs ids with names at the same indentation", () => {
  const src = [
    "export const X = {",
    '  a: { id: "a", name: "Inline" },',
    "  b: {",
    '    id: "b",',
    '    alias: "bb",',
    '    name: "Bravo \\"B\\"",',
    '    notice: { name: "nested, ignored" },',
    "  },",
    "  c: {",
    '    id: "c",',
    "    name:",
    '      "Next line",',
    "  },",
    "};",
  ].join("\n");
  assert.deepEqual(
    [...parseProviderNames(src)],
    [
      ["b", 'Bravo "B"'],
      ["c", "Next line"],
    ]
  );
});

test("loadProviderNames follows the barrel into provider files only", async () => {
  const files: Record<string, string> = {
    "src/shared/constants/providers.ts": [
      'import { A } from "./providers/alpha";',
      'import { B } from "./providers/apikey";',
      'import { V } from "../validation/providerSchema";',
    ].join("\n"),
    "src/shared/constants/providers/alpha.ts": '  x: {\n    id: "x",\n    name: "Ex",\n  },',
    "src/shared/constants/providers/apikey/index.ts": 'export { G } from "./gateways";',
    "src/shared/constants/providers/apikey/gateways.ts":
      '  y: {\n    id: "y",\n    name: "Why",\n  },',
  };
  const reads: string[] = [];
  const read = async (rel: string) => {
    reads.push(rel);
    if (!(rel in files)) throw new Error("not found");
    return files[rel];
  };
  const { names, warnings } = await loadProviderNames(read);
  assert.deepEqual(Object.fromEntries(names), { x: "Ex", y: "Why" });
  assert.deepEqual(warnings, []);
  assert.ok(!reads.some((r) => r.includes("validation")));
});

test("joinPath resolves . and .. segments", () => {
  assert.equal(
    joinPath("src/shared/constants", "./providers/x"),
    "src/shared/constants/providers/x"
  );
  assert.equal(joinPath("src/a/b", "../c"), "src/a/c");
});

test("formatTokens shortens large numbers", () => {
  assert.equal(formatTokens(24_000_000), "24M");
  assert.equal(formatTokens(1_440_000), "1.44M");
  assert.equal(formatTokens(25_000), "25K");
  assert.equal(formatTokens(2_500_000_000), "2.5B");
  assert.equal(formatTokens(0), "0");
});

test("renderMarkdown escapes table cells and renders one row per provider", () => {
  const catalog = syntheticCatalog([
    row({ provider: "p", modelId: "m", displayName: "A | B", monthlyTokens: 1_000_000 }),
  ]);
  const md = renderMarkdown(buildFreeProviderReport(catalog, new Map([["p", "Pipe|Co"]])));
  assert.match(md, /\| 1 \| Pipe\\\|Co \(`p`\) \| 1M \| ok \| {2}\| A \\\| B \|/);
});

test("renderMarkdown neutralises Markdown and HTML in names", () => {
  const catalog = syntheticCatalog([
    row({
      provider: "p`x",
      modelId: "m",
      displayName: "<b>[l](http://e)</b> *x*",
      monthlyTokens: 1,
    }),
  ]);
  const md = renderMarkdown(buildFreeProviderReport(catalog, new Map([["p`x", "Na`me\nTwo"]])));
  assert.ok(md.includes("| Na\\`me Two (`px`) |"), md);
  assert.ok(md.includes("&lt;b&gt;\\[l\\](http://e)&lt;/b&gt; \\*x\\*"), md);
});

test("the real report resolves every display name and round-trips as JSON", async () => {
  const { report, warnings } = await extractFreeProviders(ROOT);
  assert.deepEqual(warnings, []);
  assert.deepEqual(JSON.parse(renderJson(report)), JSON.parse(JSON.stringify(report)));
});

test("parseArgs validates flags", () => {
  assert.deepEqual(parseArgs(["--format", "md", "--stdout"]), {
    root: null,
    out: ".",
    format: "md",
    stdout: true,
    help: false,
  });
  assert.throws(() => parseArgs(["--format", "xml"]), /--format must be/);
  assert.throws(() => parseArgs(["--root"]), /needs a value/);
  assert.throws(() => parseArgs(["--nope"]), /unknown option/);
  assert.throws(() => parseArgs(["--stdout"]), /--stdout prints one format/);
  assert.equal(parseArgs(["--help", "--format", "xml"]).help, true);
});

test("CLI prints the JSON report to stdout", () => {
  const res = spawnSync(process.execPath, [SCRIPT, "--stdout", "--format", "json"], {
    cwd: ROOT,
    encoding: "utf8",
  });
  assert.equal(res.status, 0, res.stderr);
  const report = JSON.parse(res.stdout);
  assert.equal(report.catalogCuratedAt, FREE_CATALOG_CURATED_AT);
  assert.equal(report.providers.length, FREE_TIER_PROVIDER_SET.size);
});

test("CLI exits 2 with usage on a bad flag", () => {
  const res = spawnSync(process.execPath, [SCRIPT, "--bogus"], { cwd: ROOT, encoding: "utf8" });
  assert.equal(res.status, 2);
  assert.match(res.stderr, /unknown option --bogus/);
});
