import assert from "node:assert/strict";
import test from "node:test";

import en from "../../src/i18n/messages/en.json" with { type: "json" };

const RADAR_COPY = {
  activateDescription:
    "The live Radar catalog and the offers club are free. We ask one thing in return: a star on GitHub. Radar checks for signed catalog, offers and Intel updates about once a day and checks for referral links every few hours.",
  accessScaleTitle: "What Radar gives you",
  accessScaleIntro:
    "Radar makes no network calls until you turn it on. A GitHub star unlocks live updates. The catalog shipped with your release remains available.",
  accessEveryoneRule:
    "A GitHub star unlocks the signed live catalog, promotions, offers and Intel. There is no charge or waiting period. Referral links remain open.",
  accessOffersRule:
    "A person checks each offer before it appears. Offers disappear when they expire.",
  privacyTitle: "What Radar exchanges",
  privacyDownloadsRule:
    "Downloads: signed catalog, referral, offer and Intel files. Your installation checks every signature before using them.",
  privacySendsRule:
    "Radar receives your GitHub token when it verifies your star and a pass containing your GitHub user ID and username with each protected sync. The GitHub sign-in requests no permissions. Radar does not store the token or pass on its servers.",
  privacyNeverRule:
    "Never collected — prompts, responses, conversations, provider credentials, model traffic, uptime, latency, and local provider configuration are never sent to Radar.",
  activateButton: "Keep the catalog updated",
};

test("English Radar opt-in copy explains what the star unlocks and what Radar receives", () => {
  const copy: Record<string, unknown> = en.radarPage;
  for (const [key, expected] of Object.entries(RADAR_COPY)) {
    assert.equal(copy[key], expected, `radarPage.${key}`);
  }
});

// The offers screen became "Promotions" (owner decision P2, 2026-11-27): it reads the reviewed
// promotions feed, and a person still checks each offer before it shows up.
test("English promotions copy describes the reviewed public feed", () => {
  assert.equal(en.radarOffersPage.title, "Promotions");
  assert.equal(
    en.radarOffersPage.subtitle,
    "Limited-time offers from AI providers. A person checks each one before it shows up here."
  );
});

test("the English supporter badge recognizes past support", () => {
  const badge = en.gamification.badges["radar-supporter"];
  assert.equal(badge.description, "Early supporter of OmniRoute Radar");
  assert.equal(badge.criteria, "Awarded to early Radar supporters.");
});
