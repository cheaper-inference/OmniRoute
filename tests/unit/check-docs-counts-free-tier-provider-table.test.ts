import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import * as catalog from "../../open-sse/config/freeModelCatalog.ts";
import * as counts from "../../open-sse/config/freeModelCatalog.counts.ts";
import { buildChecks, planDerivedRewrites } from "../../scripts/check/check-docs-counts-sync.mjs";
import * as catalogFacts from "../../scripts/release/lib/free-catalog-facts.mjs";

const PATH = "docs/reference/FREE_TIERS.md";
const CLAIM = "free-tier-provider-table";
const heading = "## Per-provider free-tier (catalog audited 2026-11-23)";
const header = "| Provider | Free type | Real tokens/mo | First-month credit | ToS | Models |";
const divider = "| --- | --- | --- | --- | --- | --- |";
const originalRow = "| `original` | keyless | — | — | ok | 1 |";
const originalTable = [header, divider, originalRow].join("\n");
const content = `${heading}\n\n> Note\n\n${originalTable}\n\n## Other\n\n${originalTable}\n`;
const factsRow = {
  provider: "replacement",
  freeType: "recurring",
  realTokensPerMonth: "~1.4M",
  firstMonthCredit: "—",
  tos: "ok",
  models: "1",
};

function tableCheck(rows?: unknown) {
  const code = rows === undefined ? {} : { freeTierProviderRows: rows };
  const check = buildChecks({ facts: { code } }).find(({ claimId }) => claimId === CLAIM);
  assert.ok(check?.validate && check.plan && check.extract, "provider table check is registered");
  assert.equal(check.scope, "derived");
  assert.equal(check.strict, true);
  assert.deepEqual(check.files, [PATH]);
  return check;
}

test("the provider table locator isolates one section and names each kind of missing or duplicate anchor", async () => {
  const { locateFreeTierProviderTable } =
    await import("../../scripts/docs/freeTierProviderTable.mjs");
  const start = content.indexOf(originalTable);
  assert.deepEqual(locateFreeTierProviderTable(content), {
    start,
    end: start + originalTable.length,
  });
  const crlf = content.replaceAll("\n", "\r\n");
  const located = locateFreeTierProviderTable(crlf);
  assert.equal(crlf.slice(located.start, located.end), originalTable.replaceAll("\n", "\r\n"));
  for (const [bad, reason] of [
    [content.replace(heading, "## Elsewhere"), /section.*missing/i],
    [`${content}\n${heading}\n`, /section.*duplicate/i],
    [`${heading}\n\n| Unrelated | table |\n| --- | --- |\n`, /table.*missing/i],
    [`${heading}\n\n${originalTable}\n\n${originalTable}\n`, /table.*duplicate/i],
    [`${heading}\n\n${header}\n`, /table.*missing/i],
  ] as const) {
    assert.match(locateFreeTierProviderTable(bad).error, reason);
  }
});

test("the provider table check skips old snapshots and reports malformed rows", () => {
  const absent = tableCheck();
  assert.equal(absent.validate("no section").ok, true);
  assert.deepEqual(absent.extract(content), []);
  assert.deepEqual(absent.plan("no section"), { edits: [], manual: [] });
  for (const rows of [null, {}, [null], [{ provider: "id" }], [{ ...factsRow, models: 1 }]]) {
    const check = tableCheck(rows);
    const verdict = check.validate(content);
    assert.equal(verdict.ok, false);
    assert.match(verdict.detail, /invalid code\.freeTierProviderRows.*six string/i);
    assert.deepEqual(check.plan(content), { edits: [], manual: [verdict.detail] });
  }
});

test("the provider table check replaces exactly one table block and is idempotent", () => {
  const check = tableCheck([factsRow]);
  assert.equal(check.validate(content).ok, false);
  const [claim] = check.extract(content);
  assert.equal(claim.text, originalTable);
  const { edits, manual } = check.plan(content);
  assert.deepEqual(manual, []);
  assert.equal(edits.length, 1);
  const [{ start, end, to }] = edits;
  assert.equal(content.slice(start, end), originalTable);
  assert.match(to, /\| `replacement` {1,32}\| recurring/);
  const after = content.slice(0, start) + to + content.slice(end);
  assert.equal(check.validate(after).ok, true);
  assert.deepEqual(check.plan(after), { edits: [], manual: [] });
  assert.equal(after.slice(after.indexOf("## Other")), content.slice(content.indexOf("## Other")));
});

test("the provider table plan defers missing or duplicate anchors to a manual edit", () => {
  const check = tableCheck([factsRow]);
  for (const [bad, reason] of [
    ["", /section.*missing/i],
    [`${content}\n${heading}\n`, /section.*duplicate/i],
    [`${heading}\n\nNo table.\n`, /table.*missing/i],
    [`${heading}\n\n${originalTable}\n\n${originalTable}\n`, /table.*duplicate/i],
  ] as const) {
    const verdict = check.validate(bad);
    assert.equal(verdict.ok, false);
    assert.match(verdict.detail, reason);
    assert.deepEqual(check.plan(bad), { edits: [], manual: [verdict.detail] });
  }
});

test("the live rewrite plan refreshes the legacy provider table and satisfies the pool assertions", () => {
  const code = catalogFacts.buildFreeCatalogFacts({
    lib: { catalog, counts },
    membershipOf: () => ({ noAuth: false, oauth: false, webCookie: false }),
    hasFreeIds: new Set<string>(),
    searchIds: new Set<string>(),
    audioIds: new Set<string>(),
    displayName: (id: string) => id,
  });
  const rows = catalogFacts.buildFreeTierProviderRows({
    catalog,
    budget: code.publicFreeTierBudget,
  });
  const facts = { code: { freeTierProviderRows: rows }, reach: null };
  const before = readFileSync(PATH, "utf8");
  const plan = (text: string) =>
    planDerivedRewrites({
      facts,
      readFile: (path: string) => (path === PATH ? text : null),
    });
  const first = plan(before);
  const edits = first.files.flatMap(({ changes }) =>
    changes.filter(({ claimId }) => claimId === CLAIM)
  );
  const after = first.files.find(({ path }) => path === PATH)?.after ?? before;
  const check = tableCheck(rows);
  assert.equal(edits.length, check.validate(before).ok ? 0 : 1);
  assert.equal(check.validate(after).ok, true);
  assert.ok(!first.manual.some(({ label }) => label === check.label));
  assert.ok(
    !plan(after).files.some(({ changes }) => changes.some(({ claimId }) => claimId === CLAIM))
  );
  const [claim] = check.extract(after);
  const providerLines = claim.text.split("\n").filter((line: string) => line.startsWith("| `"));
  const pools = code.publicFreeTierBudget.pools.map(
    ({ provider }: { provider: string }) => provider
  );
  // W05b: 57 → 56 rendered provider rows after removing Liquid.
  // W06: 56 → 58 after adding the Meldport and Lucidity pools.
  // W07 adds four providers with uncapped access: 58 → 62.
  // W08 adds two uncapped offers and two signup-credit offers: 62 → 66.
  // W08z adds the uncapped Z.AI offer: 66 → 67.
  // W09 adds six offers, three with a numeric pool: 67 → 73.
  // W10 adds the Inferbase pool: 73 → 74.
  // W11 adds the JamAI Base pool: 74 → 75.
  // Plan 09 W01 adds the DreamPrompting and Rewind pools and the Crazyrouter and SiliconFlow CN
  // offers: 75 → 79. W12 adds five gated offers and retires two providers' old offers: 79 → 82.
  // W16 adds the GonkaRouter signup offer: 82 → 83.
  // W18 adds Hanzo's daily request quota: 83 → 84. https://docs.hanzo.ai/docs/agents/ (2026-12-07).
  // 2026-12-10: OVHcloud's anonymous tier is one request per model, IP and year, so its row leaves: 84 → 83.
  // W15 adds the Nabh Cloud row: 83 → 84.
  // W23 adds the Merkium and Gonka Broker rows: 84 → 86.
  // #22966 adds the kilocode provider row: 86 → 87.
  // #23197 removes the logfare provider row (service shut down 2026-12-17): 87 → 86.
  // Three FreeAI Auto routes share a single rate-limited provider row.
  assert.equal(providerLines.length, 87);
  assert.equal(providerLines.filter((row: string) => row.startsWith("| `freeai`")).length, 1);
  assert.ok(!pools.includes("freeai"));
  assert.ok(providerLines.length > pools.length);
  for (const line of providerLines.filter((row: string) => row.includes("~"))) {
    const id = line.split("`")[1];
    assert.ok(pools.includes(id), `${id} carries a tilde but has no live pool`);
  }
  for (const id of pools) {
    assert.ok(
      providerLines.some((line: string) => line.startsWith(`| \`${id}\``)),
      `pool ${id} has no row`
    );
  }
});
