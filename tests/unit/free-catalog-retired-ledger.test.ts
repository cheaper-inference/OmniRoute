import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { z } from "zod";

import {
  FREE_MODEL_BUDGETS,
  RETIRED_FREE_ROWS,
  RETIRED_LEDGER_SINCE,
  grantsFreeAccess,
  type FreeModelBudget,
  type RetiredFreeRow,
} from "@omniroute/open-sse/config/freeModelCatalog.ts";
import { FREE_CATALOG_CURATED_AT } from "@omniroute/open-sse/config/freeModelCatalog.data.ts";

const isoDay = z.iso.date();

function assertLedgerRevivals(
  entries: readonly FreeModelBudget[],
  ledger: readonly RetiredFreeRow[]
) {
  for (const r of ledger) {
    const live = entries.find((m) => m.provider === r.provider && m.modelId === r.modelId);
    if (live && grantsFreeAccess(live.freeType)) {
      assert.ok(
        isoDay.safeParse(r.revivedAt).success,
        `${r.provider}/${r.modelId} requires a valid revivedAt date`
      );
    }
  }
}

test("retired rows preserve their last listed quota, a date in range and evidence", () => {
  assert.match(RETIRED_LEDGER_SINCE, /^\d{4}-\d{2}-\d{2}$/);
  for (const r of RETIRED_FREE_ROWS) {
    const key = `${r.provider}/${r.modelId}`;
    // W05, W05b and the 2026-12-05 Antigravity roster cut record retirements without a
    // published monthly quota.
    if (["2026-12-02", "2026-12-04", "2026-12-05"].includes(r.retiredAt))
      assert.equal(r.lastListedMonthlyTokens, 0, key);
    else assert.ok(r.lastListedMonthlyTokens > 0, key);
    assert.match(r.retiredAt, /^\d{4}-\d{2}-\d{2}$/, key);
    assert.ok(r.retiredAt >= RETIRED_LEDGER_SINCE, `${key} retired before the ledger starts`);
    assert.ok(r.retiredAt <= FREE_CATALOG_CURATED_AT, `${key} retired after the catalog date`);
    assert.ok(r.evidence.trim().length > 0, key);
  }
});

test("every live catalog row on the ledger carries a revival date", () => {
  assertLedgerRevivals(FREE_MODEL_BUDGETS, RETIRED_FREE_ROWS);
});

test("the ledger invariant rejects an unmarked revival and accepts a dated one", () => {
  const historical: RetiredFreeRow = {
    provider: "xkiro",
    modelId: "fixture",
    poolKey: "xkiro-free",
    lastListedMonthlyTokens: 150e6,
    retiredAt: "2026-11-23",
    reason: "id-retired",
    evidence: "fixture",
  };
  const entries: FreeModelBudget[] = [
    {
      provider: historical.provider,
      modelId: historical.modelId,
      poolKey: historical.poolKey,
      displayName: "Fixture",
      monthlyTokens: 15e6,
      creditTokens: 0,
      freeType: "recurring-daily",
      tos: "caution",
    },
  ];
  for (const revivedAt of [undefined, "2026-11-31"]) {
    assert.throws(() => assertLedgerRevivals(entries, [{ ...historical, revivedAt }]), {
      message: "xkiro/fixture requires a valid revivedAt date",
    });
  }
  assert.doesNotThrow(() =>
    assertLedgerRevivals(entries, [{ ...historical, revivedAt: "2026-11-27" }])
  );
});

test("ledger keys are unique", () => {
  const keys = RETIRED_FREE_ROWS.map((r) => `${r.provider}/${r.modelId}`);
  assert.equal(new Set(keys).size, keys.length);
});

test("no provider removed from the project appears in the ledger", () => {
  const doc = fs.readFileSync(
    path.join(process.cwd(), "docs/reference/REMOVED_PROVIDERS.md"),
    "utf8"
  );
  const removed = new Set<string>();
  for (const line of doc.split("\n")) {
    if (!line.startsWith("|")) continue;
    const cells = line.split("|").map((c) => c.trim());
    // The provider id is the first back-ticked id in the row.
    const id = cells.map((c) => c.match(/^`([a-z0-9][a-z0-9-]*)`/)?.[1]).find(Boolean);
    if (id) removed.add(id);
  }
  assert.ok(removed.has("puter"), "the parser reads the removed-providers table");
  for (const r of RETIRED_FREE_ROWS) assert.ok(!removed.has(r.provider), r.provider);
});

test("every discontinued catalog row carries no quota and no credit", () => {
  for (const m of FREE_MODEL_BUDGETS.filter((x) => x.freeType === "discontinued")) {
    assert.equal(m.monthlyTokens, 0, `${m.provider}/${m.modelId}`);
    assert.equal(m.creditTokens, 0, `${m.provider}/${m.modelId}`);
  }
});
