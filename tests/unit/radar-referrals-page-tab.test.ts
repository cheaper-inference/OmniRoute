/**
 * tests/unit/radar-referrals-page-tab.test.ts
 *
 * Structural regression guard for the "Pegue seus créditos grátis" tab (D28)
 * added to the existing /dashboard/radar page (no new dashboard route was
 * created — per spec, less i18n/routing surface). Verifies:
 *
 *  - The page source wires a `referrals` tab fetching the LOCAL
 *    /api/radar/referrals route only (never the private feed server).
 *  - Every `t("...")` key the page references under the new tab exists (with
 *    a non-empty value) in en.json — a stand-in for a full i18n-ui-coverage
 *    run without needing to execute that whole gate here.
 *  - No new dashboard route directory was created for this feature.
 */

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import i18nConfig from "../../config/i18n.json" with { type: "json" };
import en from "../../src/i18n/messages/en.json" with { type: "json" };

const PAGE_PATH = path.resolve(process.cwd(), "src/app/(dashboard)/dashboard/radar/page.tsx");
const PAGE_SRC = fs.readFileSync(PAGE_PATH, "utf-8");

test("radar page: fetches referrals only from the local /api/radar/referrals route", () => {
  assert.ok(
    PAGE_SRC.includes('fetch("/api/radar/referrals")'),
    "page must fetch the local referrals route"
  );
  // Never a direct call to an external feed-server URL from this component.
  assert.ok(
    !/https?:\/\/(?!localhost)/.test(PAGE_SRC.replace(/\/\*[\s\S]*?\*\//g, "")),
    "page must never fetch an external URL directly (NEVER proxy the private feed server)"
  );
});

test("radar page: renders a referrals tab with catalogTab/freeCreditsTab labels", () => {
  assert.ok(PAGE_SRC.includes('t("catalogTab")'));
  assert.ok(PAGE_SRC.includes('t("freeCreditsTab")'));
  assert.ok(PAGE_SRC.includes('activeTab === "referrals"'));
});

test("radar page: campaigns render for everyone", () => {
  assert.ok(!PAGE_SRC.includes('tier === "community"'), "campaigns must not depend on a tier");
  assert.ok(PAGE_SRC.includes("referrals.campaigns.map"), "active campaigns must still render");
});

test("no new dashboard route was created for the free-credits feature (spec: reuse /dashboard/radar)", () => {
  const dashboardDir = path.resolve(process.cwd(), "src/app/(dashboard)/dashboard");
  assert.ok(
    !fs.existsSync(path.join(dashboardDir, "referrals")),
    "must not create src/app/(dashboard)/dashboard/referrals/"
  );
  assert.ok(
    !fs.existsSync(path.join(dashboardDir, "radar", "referrals")),
    "must not create src/app/(dashboard)/dashboard/radar/referrals/ either — same page, new tab"
  );
});

const referralKeys = [
  "catalogTab",
  "freeCreditsTab",
  "freeCreditsSubtitle",
  "fixedLinksEmpty",
  "requiredActionLabel",
  "claimButton",
  "campaignsTitle",
  "campaignsEmpty",
  "campaignsValidUntil",
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

test('every t("...") key referenced in the referrals tab section exists (non-empty) in en.json', () => {
  const radarPage = en.radarPage;
  assert.ok(radarPage, "en.json must have a radarPage namespace");

  for (const key of referralKeys) {
    assert.ok(
      PAGE_SRC.includes(`t("${key}")`) || PAGE_SRC.includes(`t("${key}",`),
      `page.tsx must reference t("${key}")`
    );
    assert.equal(typeof radarPage[key], "string", `en.json radarPage.${key} must be a string`);
    assert.ok(radarPage[key].length > 0, `en.json radarPage.${key} must be non-empty`);
  }
});

test("every locale message file (config/i18n.json) carries every new radarPage key with a non-empty value", () => {
  const messagesDir = path.resolve(process.cwd(), "src/i18n/messages");
  const files = fs.readdirSync(messagesDir).filter((f: string) => f.endsWith(".json"));
  assert.ok(
    files.length >= i18nConfig.locales.length,
    `expected the ${i18nConfig.locales.length} configured locales, found ${files.length}`
  );

  for (const file of files) {
    const data: unknown = JSON.parse(fs.readFileSync(path.join(messagesDir, file), "utf-8"));
    assert.ok(isRecord(data) && isRecord(data.radarPage), `${file}: missing radarPage namespace`);
    for (const key of referralKeys) {
      const value: unknown = data.radarPage[key];
      assert.ok(typeof value === "string", `${file}: radarPage.${key} must be a string`);
      assert.ok(value.length > 0, `${file}: radarPage.${key} is empty`);
    }
  }
});
