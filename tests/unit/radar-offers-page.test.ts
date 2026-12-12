import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

import en from "../../src/i18n/messages/en.json" with { type: "json" };

const pagePath = path.resolve(process.cwd(), "src/app/(dashboard)/dashboard/radar/offers/page.tsx");
const radarPagePath = path.resolve(process.cwd(), "src/app/(dashboard)/dashboard/radar/page.tsx");
const cardPath = path.join(path.dirname(pagePath), "components", "PromotionCard.tsx");

function pageSource(): string {
  return fs.existsSync(pagePath) ? fs.readFileSync(pagePath, "utf8") : "";
}

test("Radar links to the dedicated Promotions page at the existing offers URL", () => {
  assert.ok(fs.existsSync(pagePath), "missing /dashboard/radar/offers page");
  assert.match(fs.readFileSync(radarPagePath, "utf8"), /href="\/dashboard\/radar\/offers"/);
  assert.equal(en.radarPage.offers, "Promotions");
  assert.equal(en.breadcrumbs.offers, "Promotions");
});

test("the promotions page uses only local settings, sync and cache routes", () => {
  const source = pageSource();
  assert.match(source, /fetch\("\/api\/radar\/settings"\)/);
  assert.match(source, /fetch\("\/api\/radar\/promotions\/sync",\s*\{\s*method:\s*"POST"/);
  assert.match(source, /fetch\("\/api\/radar\/promotions"\)/);
  assert.doesNotMatch(
    source,
    /\/api\/radar\/offers|RADAR_FEED_URL|radar\.omniroute\.online|localDb|getDbInstance/
  );
});

test("the screen filters expired promotions and uses the feed's formatting and disclosure helpers", () => {
  const source = pageSource();
  assert.match(source, /filterVisiblePromotions/);
  const card = fs.readFileSync(cardPath, "utf8");
  assert.match(card, /localizePromotionText/);
  assert.match(card, /formatTokenHeadline/);
  assert.match(card, /resolveReferralPresentation/);
  assert.match(card, /<ReferralDisclosure/);
  assert.doesNotMatch(
    source + card,
    /hasSupporterKey|supporterPlansUrl|contributorClaimUrl|keyRequired/
  );
});

test("English defines the new Promotions copy and every locale retains the shared keys", () => {
  const sharedKeys = [
    "title",
    "subtitle",
    "backToRadar",
    "loading",
    "refresh",
    "refreshing",
    "loadFailed",
    "empty",
    "conditionsLabel",
    "validUntil",
    "noExpiry",
    "trialDays",
  ];
  const newKeys = [
    "weeklyUpdates",
    "noReferral",
    "checkedOn",
    "checkedManually",
    "verified",
    "notVerified",
    "toolOnly",
    "startsOn",
    "tokens",
    "requests",
    "daily",
    "monthly",
    "oneTime",
  ];
  const messagesDir = path.resolve(process.cwd(), "src/i18n/messages");
  const files = fs.readdirSync(messagesDir).filter((file) => file.endsWith(".json"));

  for (const file of files) {
    const messages = JSON.parse(fs.readFileSync(path.join(messagesDir, file), "utf8")) as {
      radarOffersPage?: Record<string, unknown>;
    };
    for (const key of file === "en.json" ? [...sharedKeys, ...newKeys] : sharedKeys) {
      const value = messages.radarOffersPage?.[key];
      assert.equal(typeof value, "string", `${file}: missing radarOffersPage.${key}`);
      assert.ok((value as string).trim().length > 0, `${file}: empty radarOffersPage.${key}`);
    }
  }
  assert.equal(en.radarOffersPage.title, "Promotions");
  assert.doesNotMatch(
    JSON.stringify(en.radarOffersPage),
    /supporter|contributor|support the project/i
  );
});
