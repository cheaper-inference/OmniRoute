import assert from "node:assert/strict";
import test from "node:test";

import * as catalog from "../../open-sse/config/freeModelCatalog.ts";
import { renderFreeTierProviderTable } from "../../scripts/docs/freeTierProviderTable.mjs";
import {
  formatFreeTierTokens,
  summarizeFreeTierBudget,
} from "../../scripts/docs/readmeFactsFreeTier.mjs";
import {
  hasFreeTierProviderVocabulary,
  isFreeTierProviderTableRefresh,
} from "../../scripts/release/derived-refresh-provider-table.mjs";
import { buildFreeTierProviderRows } from "../../scripts/release/lib/free-catalog-facts.mjs";

const heading = "## Per-provider free-tier";
const row = {
  provider: "example",
  freeType: "recurring",
  realTokensPerMonth: "~1.2M (2 per-model caps)",
  firstMonthCredit: "1.60B",
  tos: "ok",
  models: "2",
};
const rows = [
  row,
  {
    ...row,
    provider: "new-provider",
    realTokensPerMonth: "behind a Telegram check",
    firstMonthCredit: "—",
  },
];

function document(tableRows: (typeof row)[], count = 2) {
  return [
    `Access with ${count} providers.`,
    "",
    heading,
    "",
    renderFreeTierProviderTable(tableRows),
    "",
    "## Notes",
    "",
    "Read `tool 2` before use.",
    "",
    "```sh",
    "tool --count 2",
    "```",
    "",
    `Count ${count}.`,
    "",
  ].join("\n");
}

const before = document([row]);
const after = document(rows);

test("accepts the regenerated table with digit edits above and below it", () => {
  assert.equal(isFreeTierProviderTableRefresh(before, document(rows, 3), rows), true);
});

test("accepts a change to the table alone", () => {
  assert.equal(isFreeTierProviderTableRefresh(before, after, rows), true);
});

test("requires an actual change", () => {
  assert.equal(isFreeTierProviderTableRefresh(after, after, rows), false);
});

for (const [cell, value] of [
  ["freeType", "free for everyone"],
  ["realTokensPerMonth", "[claim tokens](https://example.com)"],
  ["firstMonthCredit", "<b>1K</b>"],
  ["tos", "ok | caution"],
  ["provider", "Not-an-id"],
  ["models", "02"],
  ["realTokensPerMonth", "behind a different check"],
  ["realTokensPerMonth", "uncapped*"],
  ["realTokensPerMonth", "~1.2M (0 per-model caps)"],
  ["realTokensPerMonth", "~1.2M\n"],
  ["firstMonthCredit", "1.5K"],
  ["firstMonthCredit", "10.5M"],
  ["firstMonthCredit", "1.2B"],
  ["firstMonthCredit", "1e3"],
] as const) {
  test(`rejects the value ${JSON.stringify(value)} in ${cell}`, () => {
    const invalidRows = [row, { ...rows[1], [cell]: value }];
    assert.equal(hasFreeTierProviderVocabulary(invalidRows), false);
    assert.equal(isFreeTierProviderTableRefresh(before, document(invalidRows), invalidRows), false);
  });
}

test("requires a byte-for-byte match with the renderer", () => {
  assert.equal(
    isFreeTierProviderTableRefresh(before, after.replace("| ok ", "| avoid "), rows),
    false
  );
  assert.equal(
    isFreeTierProviderTableRefresh(before, after.replace("| Provider", "|  Provider"), rows),
    false
  );
});

const numberedRows = Array.from({ length: 501 }, (_, index) => ({
  ...row,
  provider: `provider-${index}`,
}));

for (const [name, snapshotRows] of [
  ["absent", undefined],
  ["not an array", {}],
  ["missing a cell", [{ provider: row.provider }]],
  ["using a numeric cell", [{ ...row, models: 2 }]],
  ["empty", []],
  ["using a duplicate provider ID", [row, { ...row, models: "3" }]],
  ["over 500 rows", numberedRows],
] as const) {
  test(`rejects rows from the snapshot when ${name}`, () => {
    assert.equal(hasFreeTierProviderVocabulary(snapshotRows), false);
    assert.equal(isFreeTierProviderTableRefresh(before, after, snapshotRows), false);
  });
}

test("accepts exactly 500 valid provider rows", () => {
  const maxRows = numberedRows.slice(0, 500);
  assert.equal(isFreeTierProviderTableRefresh(before, document(maxRows), maxRows), true);
});

for (const [name, changedDoc] of [
  ["a word change after the table", after.replace("## Notes", "## Remarks")],
  ["a line added after the table", after.replace("## Notes", "Extra\n\n## Notes")],
  ["a line removed before the table", after.replace("providers.\n\n", "providers.\n")],
  ["digits in inline code", after.replace("`tool 2`", "`tool 3`")],
  ["digits in fenced code after the table", after.replace("--count 2", "--count 3")],
  ["a missing final newline", after.slice(0, -1)],
  ["a missing section in the head", after.replace(heading, "## Providers")],
  ["a duplicate section in the head", after + `\n${heading}\n`],
  ["a duplicate table in the head", after.replace("## Notes", renderFreeTierProviderTable(rows))],
] as const) {
  test(`rejects ${name}`, () => {
    assert.equal(isFreeTierProviderTableRefresh(before, changedDoc, rows), false);
  });
}

for (const [name, changedDoc] of [
  ["a missing section in the merge base", before.replace(heading, "## Providers")],
  ["a duplicate section in the merge base", before + `\n${heading}\n`],
  [
    "a duplicate table in the merge base",
    before.replace("## Notes", renderFreeTierProviderTable([row])),
  ],
] as const) {
  test(`rejects ${name}`, () => {
    assert.equal(isFreeTierProviderTableRefresh(changedDoc, after, rows), false);
  });
}

test("accepts the token formatter's output across the K, M and B thresholds", () => {
  for (const tokens of [
    1, 500, 999_499, 999_500, 1_440_000, 9_999_999, 22_700_000, 999_600_000, 1.62e9,
  ]) {
    const amount = formatFreeTierTokens(tokens);
    assert.equal(
      hasFreeTierProviderVocabulary([
        { ...row, realTokensPerMonth: `~${amount}`, firstMonthCredit: amount },
      ]),
      true,
      amount
    );
  }
});

test("every provider row generated from the live catalog matches the autoland vocabulary", () => {
  const totals = catalog.computePublicFreeHeadline({});
  const budget = summarizeFreeTierBudget(totals, (id: string) => id);
  const liveRows: (typeof row)[] = buildFreeTierProviderRows({ catalog, budget });
  for (const liveRow of liveRows) {
    assert.equal(hasFreeTierProviderVocabulary([liveRow]), true, JSON.stringify(liveRow));
  }
  assert.equal(hasFreeTierProviderVocabulary(liveRows), true);
});
