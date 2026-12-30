/**
 * leftover banner must stay session-only: no localStorage/sessionStorage.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const bannerPath = path.join(
  repoRoot,
  "src/app/(dashboard)/dashboard/providers/components/DeprecatedProviderBanner.tsx"
);
const pagePath = path.join(repoRoot, "src/app/(dashboard)/dashboard/providers/page.tsx");

test("banner file exists and never persists dismiss in web storage", () => {
  assert.ok(fs.existsSync(bannerPath), "DeprecatedProviderBanner.tsx must exist");
  const source = fs.readFileSync(bannerPath, "utf8");
  assert.equal(source.includes("localStorage"), false);
  assert.equal(source.includes("sessionStorage"), false);
  assert.equal(source.includes("../../providerPageHelpers"), false);
  assert.match(source, /fetch\(\s*"\/api\/providers\/deprecated"/);
  assert.match(source, /method:\s*"POST"/);
  assert.match(source, /credentials:\s*"same-origin"/);
});

test("providers page mounts the leftover banner", () => {
  const source = fs.readFileSync(pagePath, "utf8");
  assert.match(source, /DeprecatedProviderBanner/);
});

// KEA-7886 (lote 2b): the kit migration (SectionHeader / Modal / EmptyState) shrank the page
// from 2020 to 2010 lines; the freeze is re-pinned at the measured size.
// KEA-7886 P8 (#18144): section-header dots moved to <CategoryDot category=…>, shrinking it
// again from 2010 to 1989 lines; re-pinned at the measured size.
// UI review 2026-11-15: two headings lost classes the kit typography overrides
// (tests/unit/dead-typography-classes.test.ts) and fit on one line each, shrinking it from
// 1989 to 1985 lines; re-pinned at the measured size.
// The connection status filter shares a single filtering call across the provider groups.
// The .env repair reads its refusal in one line, shrinking it from 1865 to 1864 lines.
// The error tag of a provider card moved to connectionErrorTag.ts, where it can be tested,
// shrinking the page from 1864 to 1817 lines; re-pinned at the measured size.
test("providers page stays frozen at 1817 lines", () => {
  const lines = fs.readFileSync(pagePath, "utf8").split("\n").length;
  assert.equal(lines, 1817);
});

test("purge surfaces notify.error when POST is not ok", () => {
  const source = fs.readFileSync(bannerPath, "utf8");
  assert.match(source, /useNotificationStore/);
  assert.match(source, /notify\.error\(/);
  const purgeIdx = source.indexOf("async function purge");
  assert.ok(purgeIdx >= 0, "purge helper must exist");
  const purgeBody = source.slice(purgeIdx);
  const okIdx = purgeBody.indexOf("if (res.ok)");
  const errIdx = purgeBody.indexOf("notify.error(");
  assert.ok(okIdx >= 0, "purge must branch on res.ok");
  assert.ok(errIdx > okIdx, "failed POST must notify after the ok branch");
});

test("purge surfaces notify.success when POST is ok", () => {
  const source = fs.readFileSync(bannerPath, "utf8");
  const purgeIdx = source.indexOf("async function purge");
  assert.ok(purgeIdx >= 0, "purge helper must exist");
  const purgeBody = source.slice(purgeIdx);
  const okIdx = purgeBody.indexOf("if (res.ok)");
  const successIdx = purgeBody.indexOf("notify.success(");
  assert.ok(okIdx >= 0, "purge must branch on res.ok");
  assert.ok(successIdx > okIdx, "successful POST must notify.success in the ok branch");
});

test("banner leftover type comes from the classifier module", () => {
  const source = fs.readFileSync(bannerPath, "utf8");
  assert.match(source, /DeprecatedProviderLeftoverGroup/);
  assert.match(source, /from\s+["']@\/lib\/providers\/deprecatedProviderCleanup["']/);
  assert.equal(source.includes("type LeftoverGroup = {"), false);
});
