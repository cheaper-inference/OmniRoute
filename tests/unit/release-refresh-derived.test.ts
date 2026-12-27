// scripts/release/refresh-derived.mjs + scripts/release/lib/derived-mirrors.mjs: the single
// writer of derived values. Runs against a minimal temporary tree with injected facts and an
// injected rewrite plan, so no tsx subprocess and no real repository file is involved.
import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  applyChanges,
  normalizeProviderReference,
  parseRefreshArgs,
  refreshDerived,
  refreshExitCode,
} from "../../scripts/release/refresh-derived.mjs";
import {
  findNumberOccurrences,
  propagateChangesToMirror,
  refreshI18nStateEntry,
  sha256,
} from "../../scripts/release/lib/derived-mirrors.mjs";
import { loadFactsSnapshot, serializeFacts } from "../../scripts/release/facts.mjs";
import { renderFreeTierProviderTable } from "../../scripts/docs/freeTierProviderTable.mjs";

const roots: string[] = [];
afterEach(() => {
  for (const r of roots.splice(0)) fs.rmSync(r, { recursive: true, force: true });
});

function tree(files: Record<string, string>) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "refresh-derived-"));
  roots.push(root);
  for (const [rel, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(root, rel)), { recursive: true });
    fs.writeFileSync(path.join(root, rel), text);
  }
  return root;
}
const read = (root: string, rel: string) => {
  const abs = path.join(root, rel);
  return fs.existsSync(abs) ? fs.readFileSync(abs, "utf8") : null;
};

const FACTS = { schemaVersion: 1, version: "3.8.55", providers: 395, code: { mcpTools: 111 } };

// A fake gate plan: rewrite every whole "393" to "395" and "OmniRoute v3.8.54" to 3.8.55, the
// shape planDerivedRewrites() returns (pure; reads through readFile).
function fakePlan(paths: string[], extraManual: object[] = []) {
  return ({ facts, readFile }: { facts: typeof FACTS; readFile: (p: string) => string | null }) => {
    assert.equal(facts.providers, 395, "the plan receives the facts");
    const files = [];
    for (const p of paths) {
      const before = readFile(p);
      if (before == null) continue;
      const changes = [];
      for (const index of findNumberOccurrences(before, "393"))
        changes.push({ label: "Provider count", from: "393", to: "395", index });
      const v = before.indexOf("OmniRoute v3.8.54");
      if (v !== -1)
        changes.push({
          label: "Package version (docs prose)",
          from: "3.8.54",
          to: "3.8.55",
          index: v + "OmniRoute v".length,
        });
      if (!changes.length) continue;
      files.push({ path: p, before, after: applyChanges(before, changes), changes });
    }
    return { files, manual: extraManual };
  };
}

const README = "# OmniRoute\n\n393 providers. OmniRoute v3.8.54 · one endpoint.\n";
const README_PT = "# OmniRoute\n\n393 provedores. OmniRoute v3.8.54 · um endpoint.\n";
const GUIDE = "Routes across 393 providers.\n";
const GUIDE_PT = "Roteia entre 393 provedores (393 no total).\n"; // extra occurrence → manual

function stateFor(files: Record<string, string>, opts: { driftedGuide?: boolean } = {}) {
  const entry = (src: string, mirror: string) => ({
    source_hash: sha256(src),
    locales: {
      "pt-BR": {
        source_hash: sha256(src),
        target_hash: sha256(mirror),
        section_hashes: ["abc"],
        updated_at: "2026-01-01T00:00:00.000Z",
      },
    },
  });
  return {
    sources: {
      "README.md": entry(files["README.md"], files["docs/i18n/pt-BR/README.md"]),
      "docs/guides/GUIDE.md": {
        ...entry(files["docs/guides/GUIDE.md"], files["docs/i18n/pt-BR/docs/guides/GUIDE.md"]),
        ...(opts.driftedGuide ? { source_hash: "stale" } : {}),
      },
    },
  };
}

function fixture(opts: { driftedGuide?: boolean } = {}) {
  const files: Record<string, string> = {
    "README.md": README,
    "docs/i18n/pt-BR/README.md": README_PT,
    "docs/guides/GUIDE.md": GUIDE,
    "docs/i18n/pt-BR/docs/guides/GUIDE.md": GUIDE_PT,
  };
  files[".i18n-state.json"] = JSON.stringify(stateFor(files, opts), null, 2) + "\n";
  return tree(files);
}

const ONLY = ["facts", "numbers"];

describe("argument parsing", () => {
  it("defaults to the release profile, writing mode", () => {
    const o = parseRefreshArgs([]);
    assert.deepEqual(
      { check: o.check, profile: o.profile, only: o.only, withChangelog: o.withChangelog },
      { check: false, profile: "release", only: null, withChangelog: false }
    );
    assert.equal(o.error, null);
  });
  it("accepts --check --profile=nightly --only=a,b --json", () => {
    const o = parseRefreshArgs(["--check", "--profile=nightly", "--only=facts,numbers", "--json"]);
    assert.equal(o.error, null);
    assert.deepEqual(o.only, ["facts", "numbers"]);
    assert.equal(o.profile, "nightly");
  });
  it("rejects --with-changelog outside the release profile, unknown steps and flags", () => {
    assert.match(parseRefreshArgs(["--profile=nightly", "--with-changelog"]).error, /release/);
    assert.match(parseRefreshArgs(["--only=facts,bogus"]).error, /bogus/);
    assert.match(parseRefreshArgs(["--profile=weekly"]).error, /profile/);
    assert.match(parseRefreshArgs(["--frobnicate"]).error, /unknown option/);
  });
});

describe("mirror propagation (conservative)", () => {
  it("finds whole numbers only", () => {
    assert.deepEqual(
      findNumberOccurrences("393 a3930 1,393 v393 3.393 393.5 (393) ~4.56B", "393"),
      [0, 34]
    );
    assert.deepEqual(findNumberOccurrences("~4.56B free", "4.56"), [1]);
  });

  it("carries a number when source and mirror hold the same occurrences", () => {
    const changes = [{ label: "Provider count", from: "393", to: "395", index: 0 }];
    const r = propagateChangesToMirror({
      sourceBefore: "393 providers",
      changes,
      mirrorText: "393 provedores",
    });
    assert.equal(r.content, "395 provedores");
    assert.equal(r.replaced, 1);
    assert.deepEqual(r.manual, []);
  });

  it("leaves the mirror alone (manual) when it has a different number of occurrences", () => {
    const r = propagateChangesToMirror({
      sourceBefore: GUIDE,
      changes: [{ label: "Provider count", from: "393", to: "395", index: 15 }],
      mirrorText: GUIDE_PT,
    });
    assert.equal(r.content, GUIDE_PT);
    assert.equal(r.replaced, 0);
    assert.match(r.manual[0].detail, /mirror has 2/);
  });

  it("leaves the mirror alone when the source has an occurrence the plan does not rewrite", () => {
    const r = propagateChangesToMirror({
      sourceBefore: "393 providers, issue #393",
      changes: [{ label: "Provider count", from: "393", to: "395", index: 0 }],
      mirrorText: "393 provedores, issue #393",
    });
    assert.equal(r.replaced, 0);
    assert.equal(r.manual.length, 1);
  });

  it("refuses one old value with two targets, and a non-numeric change", () => {
    const r = propagateChangesToMirror({
      sourceBefore: "21 a 21 b · alpha",
      changes: [
        { label: "x", from: "21", to: "22", index: 0 },
        { label: "y", from: "21", to: "23", index: 5 },
        { label: "z", from: "alpha", to: "beta", index: 12 },
      ],
      mirrorText: "21 a 21 b · alpha",
    });
    assert.equal(r.replaced, 0);
    assert.equal(r.manual.length, 2);
  });

  it("carries version claims through the claim detector", () => {
    const r = propagateChangesToMirror({
      sourceBefore: README,
      changes: [{ label: "Package version", from: "3.8.54", to: "3.8.55", index: 0 }],
      mirrorText: README_PT,
    });
    assert.ok(r.content.includes("OmniRoute v3.8.55"));
    assert.equal(r.replaced, 1);
  });

  it(".i18n-state: refreshed only when the source was in sync before the rewrite", () => {
    const state = {
      sources: {
        "a.md": {
          source_hash: sha256("old"),
          locales: {
            // in sync with the source before the rewrite → refreshed
            de: { source_hash: sha256("old"), section_hashes: [1] },
            // already behind an older source → keeps its source hash (stays stale)
            fr: { source_hash: "x", section_hashes: [2] },
          },
        },
        "b.md": { source_hash: "drifted", locales: {} },
      },
    };
    assert.equal(
      refreshI18nStateEntry(state, "a.md", {
        sourceBefore: "old",
        sourceAfter: "new",
        mirrors: [
          { locale: "de", content: "neu" },
          { locale: "fr", content: "nouveau" },
        ],
        now: "T",
      }),
      "refreshed"
    );
    assert.equal(state.sources["a.md"].source_hash, sha256("new"));
    assert.deepEqual(state.sources["a.md"].locales.de, {
      source_hash: sha256("new"),
      target_hash: sha256("neu"),
      section_hashes: [1],
      updated_at: "T",
    });
    assert.deepEqual(state.sources["a.md"].locales.fr, {
      source_hash: "x",
      target_hash: sha256("nouveau"),
      section_hashes: [2],
      updated_at: "T",
    });
    assert.equal(
      refreshI18nStateEntry(state, "b.md", {
        sourceBefore: "old",
        sourceAfter: "new",
        mirrors: [],
        now: "T",
      }),
      "drifted"
    );
    assert.equal(state.sources["b.md"].source_hash, "drifted");
    assert.equal(
      refreshI18nStateEntry(state, "c.md", {
        sourceBefore: "",
        sourceAfter: "",
        mirrors: [],
        now: "",
      }),
      "untracked"
    );
  });
});

describe("refreshDerived on a temporary tree", () => {
  it("--check lists what would change and writes nothing", async () => {
    const root = fixture();
    const snapshotBefore = Object.fromEntries(
      ["README.md", "docs/i18n/pt-BR/README.md", ".i18n-state.json"].map((f) => [f, read(root, f)])
    );
    const r = await refreshDerived({
      root,
      check: true,
      only: ONLY,
      facts: FACTS,
      planDerivedRewrites: fakePlan(["README.md", "docs/guides/GUIDE.md"]),
    });
    assert.deepEqual(r.changedFiles, [
      ".i18n-state.json",
      "README.md",
      "docs/guides/GUIDE.md",
      "docs/i18n/pt-BR/README.md",
      "docs/reference/derived-facts.json",
    ]);
    assert.ok(r.manual.some((m) => m.path === "docs/i18n/pt-BR/docs/guides/GUIDE.md"));
    for (const [f, text] of Object.entries(snapshotBefore)) assert.equal(read(root, f), text, f);
    assert.equal(read(root, "docs/reference/derived-facts.json"), null);
    assert.equal(refreshExitCode(r, { check: true }), 1);
    const byId = Object.fromEntries(r.steps.map((s) => [s.id, s.status]));
    assert.equal(byId.facts, "changed");
    assert.equal(byId.numbers, "changed");
    assert.equal(byId["readme-diagrams"], "skipped");
  });

  it("writes sources, mirrors, the snapshot and .i18n-state (in-sync source only)", async () => {
    const root = fixture({ driftedGuide: true });
    const stateBefore = JSON.parse(read(root, ".i18n-state.json")!);
    const r = await refreshDerived({
      root,
      only: ONLY,
      facts: FACTS,
      planDerivedRewrites: fakePlan(["README.md", "docs/guides/GUIDE.md"]),
    });
    assert.equal(refreshExitCode(r, { check: false }), 0);
    const readme = read(root, "README.md")!;
    const mirror = read(root, "docs/i18n/pt-BR/README.md")!;
    assert.equal(readme, "# OmniRoute\n\n395 providers. OmniRoute v3.8.55 · one endpoint.\n");
    assert.equal(mirror, "# OmniRoute\n\n395 provedores. OmniRoute v3.8.55 · um endpoint.\n");
    assert.equal(read(root, "docs/guides/GUIDE.md"), "Routes across 395 providers.\n");
    assert.equal(
      read(root, "docs/i18n/pt-BR/docs/guides/GUIDE.md"),
      GUIDE_PT,
      "unsafe mirror untouched"
    );
    assert.equal(read(root, "docs/reference/derived-facts.json"), serializeFacts(FACTS));

    const state = JSON.parse(read(root, ".i18n-state.json")!);
    // README was in sync → hashes follow the rewrite; section_hashes are never touched
    assert.equal(state.sources["README.md"].source_hash, sha256(readme));
    assert.equal(state.sources["README.md"].locales["pt-BR"].source_hash, sha256(readme));
    assert.equal(state.sources["README.md"].locales["pt-BR"].target_hash, sha256(mirror));
    assert.deepEqual(state.sources["README.md"].locales["pt-BR"].section_hashes, ["abc"]);
    // the guide was already drifted → its state is left to the i18n wave
    assert.deepEqual(
      state.sources["docs/guides/GUIDE.md"],
      stateBefore.sources["docs/guides/GUIDE.md"]
    );

    // a second run with the same facts is a no-op
    const again = await refreshDerived({
      root,
      check: true,
      only: ONLY,
      facts: FACTS,
      planDerivedRewrites: fakePlan(["README.md", "docs/guides/GUIDE.md"]),
    });
    assert.deepEqual(again.changedFiles, []);
  });

  it("nightly: never rewrites version claims (manual) and never touches the changelog", async () => {
    const root = fixture();
    fs.mkdirSync(path.join(root, "changelog.d", "fixes"), { recursive: true });
    fs.writeFileSync(path.join(root, "changelog.d", "fixes", "1-x.md"), "- fix (#1)\n");
    fs.writeFileSync(path.join(root, "CHANGELOG.md"), "## [3.8.55]\n\n### 🐛 Bug Fixes\n");
    const r = await refreshDerived({
      root,
      profile: "nightly",
      only: ["changelog", ...ONLY],
      facts: FACTS,
      planDerivedRewrites: fakePlan(["README.md"]),
    });
    assert.equal(r.steps.find((s) => s.id === "changelog")?.status, "skipped");
    assert.equal(read(root, "CHANGELOG.md"), "## [3.8.55]\n\n### 🐛 Bug Fixes\n");
    assert.ok(fs.existsSync(path.join(root, "changelog.d", "fixes", "1-x.md")));
    assert.equal(
      read(root, "README.md"),
      "# OmniRoute\n\n395 providers. OmniRoute v3.8.54 · one endpoint.\n"
    );
    assert.equal(
      read(root, "docs/i18n/pt-BR/README.md"),
      "# OmniRoute\n\n395 provedores. OmniRoute v3.8.54 · um endpoint.\n"
    );
    assert.ok(r.manual.some((m) => /release-only/.test(m.detail)));
    await assert.rejects(
      refreshDerived({ root, profile: "nightly", withChangelog: true, only: [] }),
      /release/
    );
  });

  it("release --with-changelog --check reports the fragments without consuming them", async () => {
    const root = tree({
      "package.json": JSON.stringify({ version: "3.8.55" }),
      "CHANGELOG.md": "## [3.8.55]\n\n### 🐛 Bug Fixes\n",
      "changelog.d/fixes/1-x.md": "- fix (#1)\n",
    });
    const r = await refreshDerived({ root, check: true, withChangelog: true, only: ["changelog"] });
    assert.equal(r.steps[0].status, "changed");
    assert.ok(r.changedFiles.includes("CHANGELOG.md"));
    assert.ok(r.changedFiles.some((f) => f.endsWith("1-x.md")));
    assert.equal(read(root, "CHANGELOG.md"), "## [3.8.55]\n\n### 🐛 Bug Fixes\n");
    assert.ok(fs.existsSync(path.join(root, "changelog.d", "fixes", "1-x.md")));
    // without the opt-in, --check never looks at changelog.d/
    const off = await refreshDerived({ root, check: true, only: ["changelog"] });
    assert.equal(off.steps[0].status, "skipped");
    assert.deepEqual(off.changedFiles, []);
  });

  it("a plan computed on other content is never applied", async () => {
    const root = fixture();
    const stale = () => ({
      files: [{ path: "README.md", before: "old", after: "new", changes: [] }],
      manual: [{ path: "AGENTS.md", label: "mode packs", detail: "names" }],
    });
    const r = await refreshDerived({
      root,
      only: ["numbers"],
      facts: FACTS,
      planDerivedRewrites: stale,
    });
    assert.equal(read(root, "README.md"), README);
    assert.ok(r.manual.some((m) => m.path === "README.md" && /different content/.test(m.detail)));
    assert.ok(
      r.manual.some((m) => m.path === "AGENTS.md"),
      "plan.manual is passed through"
    );
  });

  it("facts that cannot be collected fail the dependent steps as infrastructure (exit 2)", async () => {
    const root = fixture();
    const r = await refreshDerived({
      root,
      check: true,
      only: ONLY,
      collectFacts: () => ({
        facts: null,
        error: { kind: "timeout", detail: "probe timed out — infrastructure" },
      }),
      planDerivedRewrites: fakePlan(["README.md"]),
    });
    assert.deepEqual(
      r.steps.filter((s) => s.status === "failed").map((s) => s.id),
      ["facts", "numbers"]
    );
    assert.match(r.infraError, /probe timed out/);
    assert.equal(refreshExitCode(r, { check: true }), 2);
  });
});

describe("provider reference comparison", () => {
  it("ignores only the generation date", () => {
    const a =
      "lastUpdated: 2026-11-12\n> **Last generated:** 2026-11-12\nTotal providers: **393**.";
    const b =
      "lastUpdated: 2026-11-13\n> **Last generated:** 2026-11-13\nTotal providers: **393**.";
    assert.equal(normalizeProviderReference(a), normalizeProviderReference(b));
    assert.notEqual(
      normalizeProviderReference(a),
      normalizeProviderReference(b.replace("393", "394"))
    );
  });
});

describe("docker-pulls refresh step", () => {
  const badgePath = "docs/badges/docker-pulls.json";

  it("writes the badge in release and stays clean in nightly when the displayed count is unchanged", async () => {
    const root = tree({});
    const written = await refreshDerived({
      root,
      only: ["docker-pulls"],
      fetchDockerPullCounts: async () => ({ total: 2_119_712 }),
    });
    const step = written.steps.find((s) => s.id === "docker-pulls")!;
    assert.equal(step.status, "changed");
    assert.match(step.detail, /2119712.*2\.1M/);
    assert.deepEqual(written.changedFiles, [badgePath]);
    assert.equal(refreshExitCode(written, { check: false }), 0);

    const json = read(root, badgePath)!;
    assert.deepEqual(JSON.parse(json), {
      schemaVersion: 1,
      label: "docker pulls",
      message: "2.1M",
      color: "2496ED",
      namedLogo: "docker",
      cacheSeconds: 3600,
    });
    assert.ok(json.endsWith("\n"));

    const nightly = await refreshDerived({
      root,
      profile: "nightly",
      only: ["docker-pulls"],
      fetchDockerPullCounts: async () => ({ total: 2_119_713 }),
    });
    const unchanged = nightly.steps.find((s) => s.id === "docker-pulls")!;
    assert.equal(unchanged.status, "clean");
    assert.match(unchanged.detail, /2119713.*2\.1M/);
    assert.deepEqual(nightly.changedFiles, []);
    assert.equal(read(root, badgePath), json);
  });

  it("skips the network-dependent step in check mode without calling the fetcher", async () => {
    const root = tree({});
    let fetchCalls = 0;
    const result = await refreshDerived({
      root,
      check: true,
      only: ["docker-pulls"],
      fetchDockerPullCounts: async () => {
        fetchCalls++;
        return { total: 10 };
      },
    });
    const step = result.steps.find((s) => s.id === "docker-pulls")!;
    assert.equal(step.status, "skipped");
    assert.match(step.detail, /requires network.*excluded from --check/);
    assert.equal(fetchCalls, 0);
    assert.deepEqual(result.changedFiles, []);
    assert.equal(read(root, badgePath), null);
    assert.equal(refreshExitCode(result, { check: true }), 0);
  });

  it("keeps the previous badge and exits 0 when Docker Hub is unreachable", async () => {
    const previous = '{"schemaVersion":1,"label":"docker pulls","message":"2M","color":"2496ED"}\n';
    const root = tree({ [badgePath]: previous });
    const result = await refreshDerived({
      root,
      only: ["docker-pulls"],
      fetchDockerPullCounts: async () => {
        throw new Error("HTTP 503");
      },
    });
    const step = result.steps.find((s) => s.id === "docker-pulls")!;
    assert.equal(step.status, "skipped");
    assert.equal(step.detail, `Docker Hub unreachable (HTTP 503): ${badgePath} kept as is`);
    assert.equal(result.infraError, null);
    assert.deepEqual(result.changedFiles, []);
    assert.equal(read(root, badgePath), previous);
    assert.equal(refreshExitCode(result, { check: false }), 0);
  });
});

// Review findings (2026-11-13): the REAL gate plan lists the README mirrors' database row BEFORE
// README.md. The refresh must still carry everything once, refresh .i18n-state.json and leave no
// manual item — and must never certify a mirror that kept an old value, nor a stale locale.
describe("refreshDerived with the real gate plan (README + mirrors + state)", () => {
  it("refreshes free-token figures in the source docs and their translated mirrors", async () => {
    const files = {
      "README.md":
        '<img alt="~11.3B as others count · ~93M real"> +~6M behind regional identity verification',
      "docs/i18n/pt-BR/README.md":
        '<img alt="~11.3B como outros contam · ~93M reais"> Arquivo de ~93MB.',
      "docs/reference/FREE_TIERS.md":
        "~93M real today. ~11.3B summed row by row, 98.6% from retired rows. +~6M behind regional identity verification",
      "docs/i18n/pt-BR/docs/reference/FREE_TIERS.md":
        "~93M reais hoje. ~11.3B somados linha por linha, 98.6% de ofertas que já acabaram.",
      "docs/getting-started/FREE-TIERS-GUIDE.md": "~93M real today.",
      "docs/i18n/pt-BR/docs/getting-started/FREE-TIERS-GUIDE.md": "~93M reais hoje.",
    };
    const root = tree(files);
    const snapshot = loadFactsSnapshot();
    assert.ok(snapshot);
    const facts = {
      ...snapshot,
      code: {
        ...snapshot.code,
        headlineSteady: 89_780_000,
        rowSumTotal: 11_352_500_000,
        rowSumTotalLabel: "~11.4B",
        rowSumRetiredShare: 0.9761,
        // The fixtures print "+~6M" behind the regional check; keep the catalog on that label.
        freeGated: 6_000_000,
        // These one-line fixtures carry the token figures only. Without the rows the gate skips
        // the per-provider table, which the next test covers, instead of asking for a section
        // these fixtures never had.
        freeTierProviderRows: undefined,
      },
    };
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    assert.equal(result.infraError, null);
    assert.deepEqual(result.changedFiles, Object.keys(files).sort());
    assert.deepEqual(
      result.manual.filter((m) => /Live catalog|free-tier headline/i.test(m.label)),
      []
    );
    for (const [file, before] of Object.entries(files)) {
      const after = before
        .replace("~11.3B", "~11.4B")
        .replace("~93M", "~90M")
        .replace("98.6%", "97.6%");
      assert.equal(read(root, file), after, file);
    }
  });

  const firstMonthSentence = "Up to ~156M in your first month with one-time signup credits. ";
  const readmeWithBudgetCard = (sentence: string, pools: number) =>
    '<img src="./docs/diagrams/free-tier-budget.svg" width="100%" alt="' +
    "~11.4B free tokens a month adding up every catalog row, ended offers included; " +
    `~90M a month counting each shared quota once. ${sentence}${pools} pools with a published quota."/>\n` +
    "+~6M behind regional identity verification\n";

  for (const { name, before, after, headlineFirst, freePublishedPools } of [
    {
      name: "removes the redundant first-month sentence from the README budget card",
      before: readmeWithBudgetCard(firstMonthSentence, 19),
      after: readmeWithBudgetCard("", 19),
      headlineFirst: 89_780_000,
      freePublishedPools: 19,
    },
    {
      name: "restores the first-month sentence and rewrites the adjacent pool count",
      before: readmeWithBudgetCard("", 19),
      after: readmeWithBudgetCard(firstMonthSentence, 20),
      headlineFirst: 156_000_000,
      freePublishedPools: 20,
    },
  ]) {
    it(name, async () => {
      const root = tree({ "README.md": before });
      const snapshot = loadFactsSnapshot();
      assert.ok(snapshot);
      const facts = {
        ...snapshot,
        code: {
          ...snapshot.code,
          headlineSteady: 89_780_000,
          headlineFirst,
          rowSumTotal: 11_352_500_000,
          rowSumTotalLabel: "~11.4B",
          rowSumRetiredShare: 0.9761,
          freeGated: 6_000_000,
          freePublishedPools,
          freeTierProviderRows: undefined,
        },
      };

      const result = await refreshDerived({ root, only: ["numbers"], facts });
      assert.equal(result.infraError, null);
      assert.deepEqual(result.changedFiles, ["README.md"]);
      assert.equal(read(root, "README.md"), after);
      assert.deepEqual(
        result.manual.filter((m) => m.label === "Free-tier headline (live catalog)"),
        []
      );
    });
  }

  it("rewrites the per-provider table from its rows and reports a page that lost the section", async () => {
    const rows = [
      {
        provider: "alpha",
        freeType: "recurring",
        realTokensPerMonth: "~12M",
        firstMonthCredit: "—",
        tos: "ok",
        models: "3",
      },
      {
        provider: "beta",
        freeType: "keyless",
        realTokensPerMonth: "not counted",
        firstMonthCredit: "—",
        tos: "caution",
        models: "1",
      },
    ];
    const page = (table: string) =>
      `## Per-provider free-tier\n\nGenerated from the catalog.\n\n${table}\n\n## Method\n\nText.\n`;
    const tablePath = "docs/reference/FREE_TIERS.md";
    const tableLabel = "Per-provider free-tier table (live catalog)";
    const snapshot = loadFactsSnapshot();
    assert.ok(snapshot);
    const facts = { ...snapshot, code: { ...snapshot.code, freeTierProviderRows: rows } };

    const stale = renderFreeTierProviderTable([{ ...rows[0], models: "2" }]);
    const root = tree({ [tablePath]: page(stale) });
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    assert.equal(result.infraError, null);
    assert.deepEqual(
      result.manual.filter((m) => m.label === tableLabel),
      []
    );
    assert.equal(read(root, tablePath), page(renderFreeTierProviderTable(rows)));

    const withoutSection = tree({ [tablePath]: "~93M real today.\n" });
    const missing = await refreshDerived({ root: withoutSection, only: ["numbers"], facts });
    assert.deepEqual(
      missing.manual.filter((m) => m.label === tableLabel),
      [{ path: tablePath, label: tableLabel, detail: "Per-provider free-tier section is missing" }]
    );
  });

  it("refreshes the starred README heading, the distant footnote and the full alt text in place", async () => {
    const snapshot = loadFactsSnapshot();
    assert.ok(snapshot);
    const beforeBig = String(snapshot.code.rowSumTotalLabel);
    const beforeReal = String(snapshot.code.headlineSteadyLabel);
    const { formatTokenHeadline } = await import("../../scripts/check/check-docs-counts-sync.mjs");
    const rowSumTotal = snapshot.code.rowSumTotal + 80_000_000;
    const headlineSteady = snapshot.code.headlineSteady + 10_000_000;
    const facts = { ...snapshot, code: { ...snapshot.code, headlineSteady, rowSumTotal } };
    const before = [
      `## ${beforeBig}\\* Free Tokens / Month Across Third-Party Free Tiers`,
      "",
      '<img alt="Free tokens a month: ' +
        `${beforeBig} free tokens a month adding up every catalog row, ended offers included; ${beforeReal} a month counting each shared quota once.">`,
      "",
      "Body text. ".repeat(70),
      "",
      `<sub>\\* Sum of every row in the catalog, ended offers included, the way free-tier catalogs count. Counting each shared quota once, one account per provider reaches about ${beforeReal} a month today. [How we count →](docs/reference/FREE_TIERS.md#how-we-count)</sub>`,
      "",
    ].join("\n");
    const root = tree({ "README.md": before });
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    assert.equal(result.infraError, null);
    assert.deepEqual(result.changedFiles, ["README.md"]);
    assert.equal(
      read(root, "README.md"),
      before
        .replaceAll(beforeBig, formatTokenHeadline(rowSumTotal))
        .replaceAll(beforeReal, formatTokenHeadline(headlineSteady))
    );
  });

  const REPO = path.resolve(import.meta.dirname, "../..");
  const realFile = (rel: string) => fs.readFileSync(path.join(REPO, rel), "utf8");
  const LOCALES = ["pt-BR", "fa"];

  // The README database row (better-sqlite3 + LowDB, untranslated in every mirror) carries the
  // migrations claim the gate rewrites; fa writes the count in Persian digits. Any OTHER line that
  // happens to show the same number makes the mirror carry ambiguous, and the refresh then
  // correctly asks for a manual edit (v3.8.55 cut, 2026-11-16: "240 migrations" next to
  // "240 by Dependabot" in the PR census). Those coincidental lines are left out, so the outcome
  // depends on the carry logic, not on what else the live docs happen to say.
  // Same identity as the production locator (scripts/check/lib/readmeMigrationCount.mjs: the one
  // table row naming better-sqlite3). The English row no longer names LowDB, which the code
  // stopped importing; the translated mirrors still do until their next refresh.
  const isDatabaseRow = (l: string) => l.includes("<td nowrap><b>") && l.includes("better-sqlite3");
  const toDigits = (n: number, zero: number) =>
    String(n).replace(/\d/g, (d) => String.fromCodePoint(zero + Number(d)));
  function withoutCoincidences(text: string, count: number) {
    const forms = [String(count), toDigits(count, 0x6f0), toDigits(count, 0x660)];
    const same = new RegExp(`(?<![\\d۰-۹٠-٩])(?:${forms.join("|")})(?![\\d۰-۹٠-٩])`);
    return text
      .split("\n")
      .filter((l) => isDatabaseRow(l) || !same.test(l))
      .join("\n");
  }

  function realFixture(
    opts: {
      staleLocale?: string;
      preserveCoincidences?: boolean;
      addControlledCensus?: boolean;
    } = {}
  ) {
    const count = Number((loadFactsSnapshot(REPO) as Record<string, unknown>).migrations);
    const doc = (rel: string) => {
      const text = realFile(rel);
      assert.ok(text.split("\n").some(isDatabaseRow), `${rel}: the database row is missing`);
      const content = opts.preserveCoincidences ? text : withoutCoincidences(text, count);
      return opts.addControlledCensus
        ? `${content}\nHistoric fixture: ${count} Dependabot PRs.\n`
        : content;
    };
    const files: Record<string, string> = { "README.md": doc("README.md") };
    for (const l of LOCALES) files[`docs/i18n/${l}/README.md`] = doc(`docs/i18n/${l}/README.md`);
    const src = sha256(files["README.md"]);
    const locales: Record<string, object> = {};
    for (const l of LOCALES) {
      locales[l] = {
        source_hash: opts.staleLocale === l ? "older-source" : src,
        target_hash: sha256(files[`docs/i18n/${l}/README.md`]),
        section_hashes: ["keep"],
        updated_at: "2026-01-01T00:00:00.000Z",
      };
    }
    files[".i18n-state.json"] =
      JSON.stringify({ sources: { "README.md": { source_hash: src, locales } } }, null, 2) + "\n";
    return tree(files);
  }

  async function snapshotFacts() {
    const { loadFactsSnapshot } = await import("../../scripts/release/facts.mjs");
    const facts = loadFactsSnapshot(REPO) as Record<string, unknown>;
    assert.ok(facts, "docs/reference/derived-facts.json is missing");
    return { ...facts, migrations: Number(facts.migrations) + 1 };
  }

  it("a coincident census count survives the real migration rewrite without false manual work", async () => {
    const root = realFixture({ preserveCoincidences: true, addControlledCensus: true });
    const facts = await snapshotFacts();
    const oldCount = Number(facts.migrations) - 1;
    const census = `Historic fixture: ${oldCount} Dependabot PRs.`;
    assert.ok(read(root, "README.md")!.includes(census));
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    assert.deepEqual(result.manual, []);
    assert.ok(read(root, "README.md")!.includes(`${oldCount + 1} migrations`));
    assert.ok(read(root, "README.md")!.includes(census));
    const state = JSON.parse(read(root, ".i18n-state.json")!).sources["README.md"];
    for (const locale of LOCALES) {
      assert.equal(state.locales[locale].source_hash, state.source_hash);
      assert.equal(
        state.locales[locale].target_hash,
        sha256(read(root, `docs/i18n/${locale}/README.md`)!)
      );
    }
  });

  it("the module count reaches the mirrors when the same number appears elsewhere", async () => {
    const facts = { ...(await snapshotFacts()), dbModules: 213 };
    const doc = (modules: string, census: string) =>
      `<tr><td nowrap><b>Database</b></td><td>better-sqlite3 — ${modules}, ${facts.migrations} migrations</td></tr>\n${census}\n`;
    const mirror = "docs/i18n/pt-BR/README.md";
    const root = tree({
      "README.md": doc("178 modules in <code>src/lib/db/</code>", "178 Dependabot PRs."),
      [mirror]: doc("178 módulos em <code>src/lib/db/</code>", "178 PRs do Dependabot."),
    });
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    // the two rows are the whole fixture, so the README's other required blocks are missing
    assert.deepEqual(
      result.manual.filter(({ label }) => label.startsWith("DB modules count")),
      []
    );
    assert.equal(
      read(root, mirror),
      doc("213 módulos em <code>src/lib/db/</code>", "178 PRs do Dependabot.")
    );
  });

  it("the repository map's module count reaches its mirrors", async () => {
    const facts = { ...(await snapshotFacts()), dbModules: 213 };
    const map = "docs/architecture/REPOSITORY_MAP.md";
    const mirror = `docs/i18n/pt-BR/${map}`;
    const root = tree({
      [map]: "About 175 domain modules (providers, combos, …)\n",
      [mirror]: "Cerca de 175 módulos de domínio (provedores, combos, …)\n",
    });
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    assert.equal(read(root, map), "About 213 domain modules (providers, combos, …)\n");
    assert.equal(read(root, mirror), "Cerca de 213 módulos de domínio (provedores, combos, …)\n");
    assert.deepEqual(
      result.manual.filter(({ path }) => path.endsWith(map)),
      []
    );
  });

  it("the architecture docs' database counts reach their mirrors", async () => {
    const facts = { ...(await snapshotFacts()), dbModules: 213, migrations: 281 };
    const docs: [rel: string, live: number, en: string, pt: string][] = [
      [
        "docs/architecture/ARCHITECTURE.md",
        213,
        "- Local persistence for settings, pricing (122 DB modules)\n",
        "- Persistência local de configurações e preços (122 módulos de banco)\n",
      ],
      [
        "docs/architecture/CODEBASE_DOCUMENTATION.md",
        281,
        "`migrations/` holds 122 versioned `.sql` files (idempotent, transactional)\n",
        "`migrations/` contém 122 arquivos `.sql` versionados (idempotentes, transacionais)\n",
      ],
      [
        "docs/architecture/REPOSITORY_MAP.md",
        281,
        "Numbered, idempotent `.sql` migrations (122 files at the time of writing)\n",
        "Migrações `.sql` numeradas e idempotentes (122 arquivos quando isto foi escrito)\n",
      ],
    ];
    const mirror = (rel: string) => `docs/i18n/pt-BR/${rel}`;
    const root = tree(
      Object.fromEntries(
        docs.flatMap(([rel, , en, pt]) => [
          [rel, en],
          [mirror(rel), pt],
        ])
      )
    );
    const result = await refreshDerived({ root, only: ["numbers"], facts });
    for (const [rel, live, en, pt] of docs) {
      assert.equal(read(root, rel), en.replace("122", String(live)));
      assert.equal(read(root, mirror(rel)), pt.replace("122", String(live)));
      assert.deepEqual(
        result.manual.filter(({ path }) => path.endsWith(rel)),
        []
      );
    }
  });

  it("migrations+1: source and every mirror carry the new count, state refreshed, no manual", async () => {
    const root = realFixture();
    const facts = await snapshotFacts();
    const before = Number(facts.migrations) - 1;
    const r = await refreshDerived({ root, only: ["numbers"], facts });
    assert.deepEqual(r.manual, [], JSON.stringify(r.manual, null, 1));
    assert.equal(refreshExitCode(r, { check: false }), 0);

    const readme = read(root, "README.md")!;
    assert.ok(readme.includes(`${before + 1} migrations`), "README carries the new count");
    assert.ok(!readme.includes(`${before} migrations`), "README lost the old count");
    for (const l of LOCALES) {
      const mirror = read(root, `docs/i18n/${l}/README.md`)!;
      const input = withoutCoincidences(realFile(`docs/i18n/${l}/README.md`), before);
      assert.notEqual(mirror, input, `${l} mirror rewritten`);
      assert.match(
        mirror,
        new RegExp(`${before + 1}|${toDigits(before + 1, 0x6f0)}`),
        `${l} mirror carries the new count`
      );
    }
    const state = JSON.parse(read(root, ".i18n-state.json")!);
    const entry = state.sources["README.md"];
    assert.equal(entry.source_hash, sha256(readme), "top-level source hash refreshed");
    for (const l of LOCALES) {
      const mirror = read(root, `docs/i18n/${l}/README.md`)!;
      assert.equal(entry.locales[l].source_hash, entry.source_hash, `${l} in sync`);
      assert.equal(entry.locales[l].target_hash, sha256(mirror), `${l} target hash = file`);
      assert.deepEqual(entry.locales[l].section_hashes, ["keep"], "section hashes untouched");
    }
  });

  it("a locale that was already stale keeps its source hash (never certified)", async () => {
    const root = realFixture({ staleLocale: "pt-BR" });
    const r = await refreshDerived({ root, only: ["numbers"], facts: await snapshotFacts() });
    assert.deepEqual(r.manual, []);
    const entry = JSON.parse(read(root, ".i18n-state.json")!).sources["README.md"];
    assert.equal(entry.locales["pt-BR"].source_hash, "older-source", "still stale");
    assert.equal(
      entry.locales["pt-BR"].target_hash,
      sha256(read(root, "docs/i18n/pt-BR/README.md")!),
      "its new content is recorded"
    );
    assert.equal(
      entry.locales.fa.source_hash,
      entry.source_hash,
      "the in-sync locale is refreshed"
    );
  });
});

describe("propagateChangesToMirror: partial carry is never certified", () => {
  it("one change reaches the mirror, another does not → manual", () => {
    const source = "393 providers and 239 migrations; 239 SQL files.\n";
    const mirror = "393 provedores e 239 migrações.\n"; // the translation merged the two 239s
    const changes = [
      { label: "Provider count", from: "393", to: "394", index: 0 },
      { label: "DB migrations count", from: "239", to: "240", index: source.indexOf("239") },
      { label: "DB migrations count", from: "239", to: "240", index: source.lastIndexOf("239") },
    ];
    const r = propagateChangesToMirror({ sourceBefore: source, changes, mirrorText: mirror });
    assert.equal(r.manual.length, 1, JSON.stringify(r.manual));
    assert.match(r.manual[0].detail, /"239" → "240"/);
    assert.ok(r.content.startsWith("394 provedores"), "the safe change still lands");
  });

  it("a change the plan already applied in local digits counts as carried", () => {
    const source = "Database: 236 migrations.\n";
    const planned = "پایگاه داده: ۲۳۷ مایگریشن.\n"; // the plan rewrote ۲۳۶ → ۲۳۷ itself
    const r = propagateChangesToMirror({
      sourceBefore: source,
      changes: [{ label: "DB migrations count", from: "236", to: "237", index: 10 }],
      mirrorText: planned,
      alreadyApplied: [{ from: "۲۳۶", to: "۲۳۷" }],
    });
    assert.deepEqual(r.manual, []);
    assert.equal(r.content, planned);
  });
});

// Phase-4/5 integration (contract with session 4, 2026-11-14): the UI-key sync prunes keys the
// English catalog dropped and sends English values rewritten since the last release back to
// translation; the e2e shard timings step runs once the tree ships syncE2eTimings.
describe("phase-4/5 steps", () => {
  const gitInit = (root: string) => {
    const run = (...a: string[]) =>
      execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@example.invalid", ...a], {
        cwd: root,
        stdio: "ignore",
      });
    run("init", "-q");
    run("add", "-A");
    run("commit", "-q", "-m", "init");
  };

  it("parses --rewritten-since (default origin/main)", () => {
    assert.equal(parseRefreshArgs([]).rewrittenSince, "origin/main");
    assert.equal(parseRefreshArgs(["--rewritten-since=v3.8.53"]).rewrittenSince, "v3.8.53");
    assert.equal(parseRefreshArgs(["--rewritten-since=v3.8.53"]).error, null);
  });

  it("ui-keys: syncUiKeys gets pruneExtra, the rewritten-since ref and no translation in --check", async () => {
    const root = tree({
      "scripts/i18n/sync-ui-keys.mjs":
        'import fs from "node:fs";\nimport path from "node:path";\n' +
        "export async function syncUiKeys(opts) {\n" +
        '  fs.appendFileSync(path.join(opts.root, "calls.jsonl"), JSON.stringify(opts) + "\\n");\n' +
        "  return { changedFiles: [], added: 0 };\n}\n",
      "src/i18n/messages/en.json": "{}\n",
    });
    gitInit(root);
    const r = await refreshDerived({
      root,
      check: true,
      only: ["ui-keys"],
      rewrittenSince: "HEAD",
    });
    assert.equal(r.steps.find((s) => s.id === "ui-keys")?.status, "clean");
    const calls = read(root, "calls.jsonl")!
      .trim()
      .split("\n")
      .map((l) => JSON.parse(l));
    assert.deepEqual(
      calls.map((c) => c.catalog),
      ["ui", "cli"]
    );
    for (const c of calls) {
      assert.equal(c.pruneExtra, true);
      assert.equal(c.rewrittenSinceRef, "HEAD");
      assert.equal(c.translate, false, "never translates in --check");
      assert.equal(c.dryRun, true);
    }

    const missing = await refreshDerived({
      root,
      check: true,
      only: ["ui-keys"],
      rewrittenSince: "no-such-ref",
    });
    assert.match(
      missing.steps.find((s) => s.id === "ui-keys")!.detail,
      /no-such-ref not resolvable/
    );
  });

  // A stub sync-ui-keys that records every call and reports `pending` values to translate.
  const uiKeysStub = (pending: { added: number; failed?: number }) => ({
    "scripts/i18n/sync-ui-keys.mjs":
      'import fs from "node:fs";\nimport path from "node:path";\n' +
      "export function loadDotEnv(envPath, env) {\n" +
      "  if (!fs.existsSync(envPath)) return;\n" +
      '  for (const line of fs.readFileSync(envPath, "utf8").split("\\n")) {\n' +
      '    const i = line.indexOf("=");\n' +
      "    if (i > 0 && env[line.slice(0, i)] === undefined) env[line.slice(0, i)] = line.slice(i + 1);\n" +
      "  }\n}\n" +
      "export async function syncUiKeys(opts) {\n" +
      '  fs.appendFileSync(path.join(opts.root, "calls.jsonl"), JSON.stringify({ catalog: opts.catalog, dryRun: opts.dryRun, translate: opts.translate }) + "\\n");\n' +
      `  return { changedFiles: [], added: ${pending.added}, markedRewritten: 0, failed: opts.translate ? ${pending.failed ?? 0} : 0 };\n}\n`,
    "src/i18n/messages/en.json": "{}\n",
  });
  const calls = (root: string) =>
    (read(root, "calls.jsonl") ?? "")
      .trim()
      .split("\n")
      .filter(Boolean)
      .map((l) => JSON.parse(l));
  // These tests own the OMNIROUTE_TRANSLATION_* variables: none from the operator's shell leaks in.
  const withoutTranslationEnv = async (fn: () => Promise<void>) => {
    const saved = Object.entries(process.env).filter(([k]) =>
      k.startsWith("OMNIROUTE_TRANSLATION_")
    );
    for (const [k] of saved) delete process.env[k];
    try {
      await fn();
    } finally {
      for (const k of Object.keys(process.env))
        if (k.startsWith("OMNIROUTE_TRANSLATION_")) delete process.env[k];
      for (const [k, v] of saved) process.env[k] = v;
    }
  };

  it("ui-keys: without a backend the release fails and writes nothing, the nightly skips, --allow-untranslated writes markers", async () =>
    withoutTranslationEnv(async () => {
      const release = tree(uiKeysStub({ added: 3 }));
      const failed = await refreshDerived({
        root: release,
        only: ["ui-keys"],
        rewrittenSince: null,
      });
      const step = failed.steps.find((s) => s.id === "ui-keys")!;
      assert.equal(step.status, "failed");
      assert.match(step.detail, /no translation backend is configured/);
      assert.ok(
        calls(release).every((c) => c.dryRun === true),
        "only a dry run, nothing written"
      );
      assert.equal(refreshExitCode(failed, { check: false }), 2);

      const nightly = tree(uiKeysStub({ added: 3 }));
      const skipped = await refreshDerived({
        root: nightly,
        only: ["ui-keys"],
        profile: "nightly",
        rewrittenSince: null,
      });
      const nightlyStep = skipped.steps.find((s) => s.id === "ui-keys")!;
      assert.equal(nightlyStep.status, "skipped");
      assert.match(nightlyStep.detail, /never writes __MISSING__ markers/);
      assert.ok(calls(nightly).every((c) => c.dryRun === true));

      const allowed = tree(uiKeysStub({ added: 3 }));
      await refreshDerived({
        root: allowed,
        only: ["ui-keys"],
        rewrittenSince: null,
        allowUntranslated: true,
      });
      assert.ok(
        calls(allowed).some((c) => c.dryRun === false && c.translate === false),
        "--allow-untranslated writes the markers on purpose"
      );
    }));

  it("ui-keys: reads ONLY the OMNIROUTE_TRANSLATION_* keys from .env and translates; leftover failures fail the step", async () =>
    withoutTranslationEnv(async () => {
      const files = {
        ...uiKeysStub({ added: 3 }),
        ".env": "OMNIROUTE_TRANSLATION_ENGINE=google\nUNRELATED_SECRET=do-not-leak\n",
      };
      const root = tree(files);
      const r = await refreshDerived({ root, only: ["ui-keys"], rewrittenSince: null });
      assert.equal(r.steps.find((s) => s.id === "ui-keys")?.status, "changed");
      assert.ok(calls(root).some((c) => c.dryRun === false && c.translate === true));
      assert.equal(process.env.OMNIROUTE_TRANSLATION_ENGINE, "google");
      assert.equal(process.env.UNRELATED_SECRET, undefined, "the rest of .env never leaks");

      const partial = tree({ ...uiKeysStub({ added: 3, failed: 2 }), ".env": files[".env"] });
      const bad = await refreshDerived({ root: partial, only: ["ui-keys"], rewrittenSince: null });
      const step = bad.steps.find((s) => s.id === "ui-keys")!;
      assert.equal(step.status, "failed");
      assert.match(step.detail, /2 value\(s\) failed to translate/);
    }));

  it("parses --allow-untranslated", () => {
    assert.equal(parseRefreshArgs([]).allowUntranslated, false);
    assert.equal(parseRefreshArgs(["--allow-untranslated"]).allowUntranslated, true);
    assert.equal(parseRefreshArgs(["--allow-untranslated"]).error, null);
  });

  it("e2e-timings: skipped until syncE2eTimings exists, then reported in --check", async () => {
    const bare = tree({ "README.md": "x\n" });
    const skipped = await refreshDerived({ root: bare, check: true, only: ["e2e-timings"] });
    assert.equal(skipped.steps.find((s) => s.id === "e2e-timings")?.status, "skipped");

    const root = tree({
      "scripts/quality/balance-e2e-shards.mjs":
        "export async function syncE2eTimings({ dryRun }) {\n" +
        '  return { changedFiles: ["config/quality/e2e-timings.json"], dryRun };\n}\n',
    });
    const r = await refreshDerived({ root, check: true, only: ["e2e-timings"] });
    assert.equal(r.steps.find((s) => s.id === "e2e-timings")?.status, "changed");
    assert.ok(r.changedFiles.includes("config/quality/e2e-timings.json"));
    assert.equal(refreshExitCode(r, { check: true }), 1);
  });

  it("verify-generated: skipped in --check; after a write both gates run in release mode", async () => {
    const root = tree({
      "scripts/check/check-generated-artifacts.mjs": "// stub\n",
      "scripts/skills/generate-agent-skills.mjs": "// stub\n",
    });
    const calls: string[][] = [];
    const ok = (args: string[]) => {
      calls.push(args);
      return { status: 0, stdout: "", stderr: "", failure: null };
    };

    const checked = await refreshDerived({
      root,
      check: true,
      only: ["verify-generated"],
      runNode: ok,
    });
    assert.equal(checked.steps.find((s) => s.id === "verify-generated")?.status, "skipped");
    assert.equal(calls.length, 0, "--check writes nothing, so nothing is verified");

    const written = await refreshDerived({ root, only: ["verify-generated"], runNode: ok });
    assert.equal(written.steps.find((s) => s.id === "verify-generated")?.status, "clean");
    assert.deepEqual(calls, [
      ["--import", "tsx/esm", "scripts/check/check-generated-artifacts.mjs", "--mode=release"],
      ["--import", "tsx/esm", "scripts/skills/generate-agent-skills.mjs", "--mode=release"],
    ]);
    assert.equal(refreshExitCode(written, { check: false }), 0);

    const stale = await refreshDerived({
      root,
      only: ["verify-generated"],
      runNode: (args: string[]) =>
        args[2].includes("generated-artifacts")
          ? {
              status: 1,
              stdout: "",
              stderr: "docs/diagrams/readme-hero.svg is stale",
              failure: null,
            }
          : { status: 0, stdout: "", stderr: "", failure: null },
    });
    const step = stale.steps.find((s) => s.id === "verify-generated")!;
    assert.equal(step.status, "failed");
    assert.match(
      step.detail,
      /check:generated-artifacts \(exit 1\): docs\/diagrams\/readme-hero\.svg is stale/
    );
    assert.equal(refreshExitCode(stale, { check: false }), 2);

    const partial = await refreshDerived({ root, only: ["readme-diagrams"], runNode: ok });
    assert.equal(
      partial.steps.find((s) => s.id === "verify-generated")?.status,
      "skipped",
      "a partial refresh (--only) leaves the other artifacts alone, so it is not verified"
    );
  });
});
