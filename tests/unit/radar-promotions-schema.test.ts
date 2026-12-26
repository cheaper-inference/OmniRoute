import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  computeActivePromotions,
  filterVisiblePromotions,
  resolveReferralPresentation,
} from "../../src/lib/radar/promotionsCompute.ts";
import {
  localizePromotionText,
  parseRadarPromotionsFeed,
} from "../../src/lib/radar/promotionsSchema.ts";

const canonicalBytes = readFileSync(
  new URL("../fixtures/radar-promotions-canonical.json", import.meta.url)
);
const canonical = JSON.parse(canonicalBytes.toString("utf8"));
const activeCases = JSON.parse(
  readFileSync(new URL("../fixtures/radar-promotions-active-cases.json", import.meta.url), "utf8")
);
const now = new Date(activeCases.now);

function parseFeed(raw: unknown) {
  const parsed = parseRadarPromotionsFeed(raw);
  assert.ok(parsed);
  return parsed;
}

test("canonical promotions fixture matches the server SHA-256 and feed", () => {
  assert.equal(
    createHash("sha256").update(canonicalBytes).digest("hex"),
    "e1df2d95cb367b59d048f3c68292034f32ca0489d5e7aa675658993ed88ec1b4"
  );
  assert.deepEqual(parseFeed(canonical), { feed: canonical, dropped: 0 });
});

test("schema version 2 ignores unknown envelope and nested fields", () => {
  const [first, ...others] = canonical.promotions;
  const result = parseFeed({
    ...canonical,
    schemaVersion: 2,
    newEnvelopeField: true,
    promotions: [
      {
        ...first,
        internal: { private: true },
        title: { ...first.title, newLocale: "A title" },
        links: {
          ...first.links,
          referral: { ...first.links.referral, projectBenefit: "private" },
        },
      },
      ...others,
    ],
  });
  assert.deepEqual(result, { feed: { ...canonical, schemaVersion: 2 }, dropped: 0 });
});

test("unknown promotion enum values are exposed as other", () => {
  const [first] = canonical.promotions;
  const { feed } = parseFeed({
    ...canonical,
    promotions: [
      {
        ...first,
        category: "future-category",
        scope: "future-scope",
        gates: ["card", "future-gate"],
        discovery: "future-discovery",
        evidence: { ...first.evidence, method: "future-method" },
      },
    ],
  });
  assert.deepEqual(feed.promotions[0], {
    ...first,
    category: "other",
    scope: "other",
    gates: ["card", "other"],
    discovery: "other",
    evidence: { ...first.evidence, method: "other" },
  });
});

test("unknown amount kind and period and unknown gates never contribute tokens", () => {
  const [first] = activeCases.promotions;
  const { feed, dropped } = parseFeed({
    ...canonical,
    promotions: [
      { ...first, amount: { kind: "future-kind", count: 10_000_000 } },
      { ...first, id: "unknown-period", amount: { ...first.amount, period: "weekly" } },
      { ...first, id: "unknown-gate", gates: ["future-gate"] },
    ],
  });
  assert.equal(dropped, 0);
  assert.deepEqual(feed.promotions[0].amount, { kind: "other" });
  assert.deepEqual(feed.promotions[1].amount, { ...first.amount, period: "other" });
  assert.deepEqual(feed.promotions[2].gates, ["other"]);
  assert.deepEqual(computeActivePromotions(feed.promotions, now), {
    tokens: 0,
    count: 0,
    nextExpiry: null,
    asOf: activeCases.now,
  });
});

test("an unsafe or missing official URL drops only its promotion", () => {
  const [first, second] = canonical.promotions;
  for (const official of [
    undefined,
    "http://example.com",
    "https://user:pass@example.com",
    "bad",
  ]) {
    assert.deepEqual(
      parseFeed({
        ...canonical,
        promotions: [{ ...first, links: { ...first.links, official } }, second],
      }),
      { feed: { ...canonical, promotions: [second] }, dropped: 1 }
    );
  }
});

test("malformed known amounts and limited promotions without an end date are dropped", () => {
  const [first, second] = canonical.promotions;
  const { feed, dropped } = parseFeed({
    ...canonical,
    promotions: [
      first,
      { ...second, amount: { kind: "tokens", count: -1, period: "daily" } },
      { ...second, validUntil: null },
    ],
  });
  assert.deepEqual(feed.promotions, [first]);
  assert.equal(dropped, 2);
});

test("feeds with malformed versions are rejected", () => {
  assert.equal(parseRadarPromotionsFeed({ ...canonical, version: "2026.12.1.1" }), null);
});

test("the active sum matches the server cases including unverified case J", () => {
  const { feed, dropped } = parseFeed({ ...canonical, promotions: activeCases.promotions });
  assert.equal(dropped, 0);
  assert.deepEqual(computeActivePromotions(feed.promotions, now), activeCases.expected);
  assert.deepEqual(
    computeActivePromotions(
      feed.promotions.map((promotion) => ({ ...promotion, verified: !promotion.verified })),
      now
    ),
    activeCases.expected
  );
});

test("unknown and missing verification become false without affecting the sum", () => {
  const { feed, dropped } = parseFeed({
    ...canonical,
    promotions: activeCases.promotions.map((promotion: Record<string, unknown>) => ({
      ...promotion,
      verified: promotion.id === "j" ? undefined : "future-status",
    })),
  });
  assert.equal(dropped, 0);
  assert.ok(feed.promotions.every(({ verified }) => verified === false));
  assert.deepEqual(computeActivePromotions(feed.promotions, now), activeCases.expected);
});

test("visibility excludes expired promotions and keeps future and undated promotions", () => {
  const { feed } = parseFeed({ ...canonical, promotions: activeCases.promotions });
  assert.deepEqual(
    filterVisiblePromotions(feed.promotions, now).map(({ id }) => id),
    ["a", "b", "c", "d", "e", "f", "g", "i", "j"]
  );
});

test("localized text falls back to English and official links stay available beside referrals", () => {
  assert.equal(localizePromotionText({ en: "English", pt: "Português" }, "pt-BR"), "Português");
  assert.equal(localizePromotionText({ en: "English" }, "pt-BR"), "English");
  assert.equal(localizePromotionText({ en: "English", pt: "Português" }, "de"), "English");
  const [first, second] = parseFeed(canonical).feed.promotions;
  assert.ok(first.links.referral);
  assert.deepEqual(resolveReferralPresentation(first.links), {
    primary: "referral",
    officialUrl: first.links.official,
    referral: first.links.referral,
  });
  const referral = { ...first.links.referral, userBenefit: null };
  assert.deepEqual(resolveReferralPresentation({ ...first.links, referral }), {
    primary: "official",
    officialUrl: first.links.official,
    referral,
  });
  assert.deepEqual(resolveReferralPresentation(second.links), {
    primary: "official",
    officialUrl: second.links.official,
    referral: null,
  });
});
