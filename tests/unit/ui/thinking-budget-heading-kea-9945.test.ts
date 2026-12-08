/**
 * KEA-9945: Settings → AI card titles follow one heading scale. A card title (h3) is at most the
 * 16px step (`data-size="md"`), never the 18px `lg` that made it larger than the section h2.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(
  "src/app/(dashboard)/dashboard/settings/components/ThinkingBudgetTab.tsx",
  "utf8"
);

test("the Thinking budget card title is an h3 on the 16px heading step", () => {
  const heading = source.match(
    /<h3 className="ci-heading" data-size="(\w+)">\s*\{t\("thinkingBudgetTitle"\)\}/
  );
  assert.ok(heading, "the card title stays a kit-sized h3");
  assert.equal(heading[1], "md");
});
