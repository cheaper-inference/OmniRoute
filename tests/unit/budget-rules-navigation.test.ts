import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import {
  HIDEABLE_SIDEBAR_ITEM_IDS,
  SIDEBAR_SECTIONS,
  getSectionItems,
  normalizeHiddenSidebarItems,
} from "../../src/shared/constants/sidebarVisibility.ts";
import { getActiveSidebarHref } from "../../src/shared/utils/sidebarRouteMatch.ts";
import en from "../../src/i18n/messages/en.json" with { type: "json" };

test("budget rules sits right after costs-budget and is hideable", () => {
  assert.ok(HIDEABLE_SIDEBAR_ITEM_IDS.includes("costs-budget-rules"));
  const section = SIDEBAR_SECTIONS.find((item) => item.id === "costs")!;
  const items = getSectionItems(section);
  const ids = items.map((i) => i.id);
  assert.equal(ids.indexOf("costs-budget-rules"), ids.indexOf("costs-budget") + 1);
  const entry = items.find((i) => i.id === "costs-budget-rules")!;
  assert.equal(entry.href, "/dashboard/costs/budget-rules");
  assert.equal(getActiveSidebarHref("/dashboard/costs/budget-rules", items), entry.href);
  // the old Budget page keeps its own, shorter route
  assert.equal(getActiveSidebarHref("/dashboard/costs/budget", items), "/dashboard/costs/budget");
  assert.deepEqual(normalizeHiddenSidebarItems(["costs-budget-rules"]), ["costs-budget-rules"]);
});

test("sidebar and header strings exist and the header maps the item", () => {
  assert.equal(en.sidebar.costsBudgetRules, "Budget rules");
  assert.ok(en.sidebar.costsBudgetRulesSubtitle);
  assert.ok(en.header.costsBudgetRulesDescription);
  const header = fs.readFileSync("src/shared/components/Header.tsx", "utf8");
  assert.match(header, /"costs-budget-rules": "costsBudgetRulesDescription"/);
});

test("budgetRules page strings have no missing markers", () => {
  for (const value of Object.values(en.budgetRules)) {
    assert.ok(typeof value === "string" && value && !value.startsWith("__MISSING__:"));
  }
});
