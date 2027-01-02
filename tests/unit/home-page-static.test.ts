import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");

function readHomePage(): string {
  return readFileSync(join(repoRoot, "src/app/(dashboard)/home/page.tsx"), "utf8");
}

function readReadinessCard(): string {
  return readFileSync(
    join(repoRoot, "src/app/(dashboard)/dashboard/FirstRunReadinessCard.tsx"),
    "utf8"
  );
}

function readEnKeys(): string[] {
  const en = JSON.parse(readFileSync(join(repoRoot, "src/i18n/messages/en.json"), "utf8")) as {
    home: Record<string, string>;
  };
  return Object.keys(en.home);
}

describe("home page first-run readiness card", () => {
  it("does not hard-redirect incomplete setup to onboarding", () => {
    const source = readHomePage();
    assert.doesNotMatch(source, /redirect\(["']\/dashboard\/onboarding["']\)/);
    assert.match(source, /FirstRunReadinessCard/);
    assert.match(source, /setupComplete=\{Boolean\(settings\.setupComplete\)\}/);
  });

  it("keeps the readiness card dismissable via localStorage", () => {
    const source = readReadinessCard();
    assert.match(source, /omniroute-first-run-readiness-dismissed/);
    assert.match(source, /localStorage/);
    assert.match(source, /readinessContinue/);
    assert.match(source, /readinessDismiss/);
  });

  it("uses t() keys for readiness copy", () => {
    const source = readReadinessCard();
    for (const key of [
      "readinessEyebrow",
      "readinessTitle",
      "readinessSubtitle",
      "readinessStep1",
      "readinessStep2",
      "readinessStep3",
      "readinessStep4",
    ]) {
      assert.match(source, new RegExp(key));
    }
  });

  it("new i18n keys exist in en.json home namespace", () => {
    const keys = readEnKeys();
    for (const key of [
      "readinessEyebrow",
      "readinessTitle",
      "readinessSubtitle",
      "readinessStep1",
      "readinessStep2",
      "readinessStep3",
      "readinessStep4",
      "readinessContinue",
      "readinessDismiss",
    ]) {
      assert.ok(keys.includes(key), `Missing home.${key}`);
    }
  });
});

describe("home page usage widgets", () => {
  it("gates each block on its own setting and defaults to showing it", () => {
    const source = readHomePage();
    assert.match(source, /showStats=\{settings\.showUsageStatsOnHome !== false\}/);
    assert.match(source, /showHeatmap=\{settings\.showActivityHeatmapOnHome !== false\}/);
    assert.match(
      source,
      /settings\.pinProviderQuotaToHome !== false \? \(\s*<LazyProviderQuotaWidget/
    );
  });

  it("reads and writes the quota switch under the setting that already existed", () => {
    const tab = readFileSync(
      join(repoRoot, "src/app/(dashboard)/dashboard/settings/components/AppearanceTab.tsx"),
      "utf8"
    );
    assert.match(tab, /settings\.pinProviderQuotaToHome !== false/);
    assert.match(tab, /updateSetting\("pinProviderQuotaToHome", checked\)/);
  });

  it("loads the usage and quota blocks lazily, on the client", () => {
    const page = readHomePage();
    assert.doesNotMatch(page, /from "\.\/HomeUsageWidgets"/);
    assert.doesNotMatch(page, /from "\.\/ProviderQuotaWidget"/);

    const lazy = readFileSync(
      join(repoRoot, "src/app/(dashboard)/home/LazyHomeWidgets.tsx"),
      "utf8"
    );
    assert.match(lazy, /^"use client";/);
    assert.match(lazy, /import\("\.\/HomeUsageWidgets"\)/);
    assert.match(lazy, /import\("\.\/ProviderQuotaWidget"\)/);
  });
});
