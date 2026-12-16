import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

import en from "../../src/i18n/messages/en.json" with { type: "json" };

const REMOVED_KEYS = {
  radarPage: [
    "accessCommunityRule",
    "accessSingleUseRule",
    "accessContributorRule",
    "accessSupporterRule",
    "accessUseTitle",
    "accessInstallationRule",
    "accessAbuseRule",
    "keySectionTitle",
    "keyInvalidFormatError",
    "activateWithKeyButton",
    "changeKeyButton",
    "claimSectionTitle",
    "contributorButton",
    "contributorHint",
    "supporterButton",
    "supporterHint",
    "campaignsUpsellCommunity",
    "feedTier",
    "tierLive",
    "tierCommunity",
  ],
  radarOffersPage: [
    "keyRequiredTitle",
    "keyRequiredDescription",
    "contributorButton",
    "supporterButton",
  ],
  radarIntelPage: ["supporterBadge"],
};

function leaves(value: object, prefix: string): Array<[string, string]> {
  return Object.entries(value).flatMap(([key, entry]) => {
    const path = `${prefix}.${key}`;
    return typeof entry === "object" && entry !== null
      ? leaves(entry, path)
      : [[path, String(entry)]];
  });
}

test("Radar and free-tier English copy no longer advertises key-based access", () => {
  const forbidden =
    /30-day|supporter key|supporter offers|one-time purchase|star \+ follow|star to unlock|Community \(/i;
  const forbiddenWithLifetime = new RegExp(`${forbidden.source}|lifetime`, forbidden.flags);
  for (const namespace of [
    "radarPage",
    "radarOffersPage",
    "radarIntelPage",
    "radarSetupPage",
    "radarCombosPage",
    "freeBudget",
  ] as const) {
    for (const [key, text] of leaves(en[namespace], namespace)) {
      const pattern = key === "freeBudget.live.priceCompare" ? forbidden : forbiddenWithLifetime;
      assert.doesNotMatch(text, pattern, `${key}: ${text}`);
    }
  }
  for (const [, text] of leaves(en.gamification.badges["radar-supporter"], "radar-supporter")) {
    assert.doesNotMatch(text, /verify|live .*feed/i, text);
  }
  const priceCompare = en.freeBudget.live.priceCompare;
  assert.doesNotMatch(priceCompare, /\d/);
  assert.match(priceCompare, /(?=.*\{yearly\})(?=.*\{lifetime\})/);
});

test("English messages retire the keys for the removed access tiers", () => {
  for (const [namespace, keys] of Object.entries(REMOVED_KEYS)) {
    const messages: Record<string, unknown> = en[namespace as keyof typeof REMOVED_KEYS];
    for (const key of keys) {
      assert.equal(messages[key], undefined, `${namespace}.${key}`);
    }
  }
});

test("the star unlock describes the approved terms for live access before the K-T copy change", () => {
  // The original invitation and access copy stay published until K-T.
  const copy = JSON.stringify(en.starUnlock);
  assert.doesNotMatch(copy, /No paywall|Nothing in OmniRoute depends on it/);
  assert.doesNotMatch(
    copy,
    /(?:[$€£]|\b(?:30[- ]days?|billing|charges?|purchase|paid plan|subscription)\b)/i
  );
  assert.equal(en.starUnlock.title, "Unlock the live catalog with a GitHub star");
  assert.equal(
    en.starUnlock.body,
    "The live Radar catalog and the offers club are free. In return, we ask for a star on GitHub. We request no permissions and keep neither the token nor the pass on our servers."
  );
  assert.equal(en.starUnlock.button, "Unlock with GitHub");
  assert.equal(
    en.starUnlock.notStarred,
    "We could not find your star yet. Star the repository, then check again."
  );
  assert.equal(en.starUnlock.unlocked, "Unlocked as @{login}. Thank you for the star.");
  assert.equal(
    en.starUnlock.announced,
    "From {date}, live Radar updates will ask for a GitHub star. Unlock now to keep them."
  );
});

test("the Radar page removes the key form, claim and plan buttons, and tier upsell", () => {
  const page = readFileSync("src/app/(dashboard)/dashboard/radar/page.tsx", "utf8");
  assert.match(page, /export default function RadarPage\b/);
  for (const removed of [
    "supporterKey",
    "contributorClaimUrl",
    "supporterPlansUrl",
    "tierCommunity",
    "campaignsUpsellCommunity",
    "contributorButton",
    "supporterButton",
  ]) {
    assert.ok(!page.includes(removed), removed);
  }
});
