import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// #13316 + outer-scroll follow-up: Compare columns keep horizontal containment (min-w-0
// and overflow-x-clip on the grid) without internal vertical scrollbars or height traps, so
// the outer dashboard shell scrolls all columns cleanly.

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const componentsDir = join(
  root,
  "src",
  "app",
  "(dashboard)",
  "dashboard",
  "playground",
  "components"
);

test("#13316 Compare column stays horizontally constrained without internal scroll traps", () => {
  const src = readFileSync(join(componentsDir, "CompareColumn.tsx"), "utf8");
  const rootClass = src.match(/<div className="(flex flex-col[^"]*)"/)?.[1] ?? "";
  assert.match(rootClass, /\bmin-w-0\b/);
  assert.doesNotMatch(rootClass, /\boverflow-hidden\b/);
  assert.doesNotMatch(rootClass, /\bmin-h-0\b/);
  assert.doesNotMatch(rootClass, /\bh-full\b/);
  assert.doesNotMatch(src, /\boverflow-y-auto\b/);
});

test("#13316 Compare grid clips horizontally without forcing vertical auto overflow", () => {
  const src = readFileSync(join(componentsDir, "tabs", "CompareTab.tsx"), "utf8");
  const gridClass = src.match(/className="(flex-1 grid[^"]*)"/)?.[1] ?? "";
  assert.match(gridClass, /\boverflow-x-clip\b/);
  assert.doesNotMatch(gridClass, /\boverflow-x-hidden\b/);
  assert.doesNotMatch(gridClass, /(^|\s)overflow-hidden(\s|$)/);
  assert.doesNotMatch(gridClass, /\bmin-h-0\b/);
});
