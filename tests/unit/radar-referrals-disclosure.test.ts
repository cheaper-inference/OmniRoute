import assert from "node:assert/strict";
import test from "node:test";

import { getRadarReferrals } from "../../src/lib/radar/index.ts";
import * as referralsSchema from "../../src/lib/radar/referralsFeedSchema.ts";

const { RadarReferralsFeedSchema } = referralsSchema;

const NOW = "2026-12-02T12:00:00.000Z";
const fixedLink = {
  provider: "example",
  url: "https://provider.example/signup?ref=project",
  kind: "fixo",
  validUntil: null,
  requiredAction: "Referral link · Prefer no referral? https://provider.example/signup",
  isDefault: true,
};
const disclosure = {
  officialUrl: "https://provider.example/signup",
  userBenefit: { en: "Bonus trial", pt: "Período de teste" },
  projectBenefit: null,
  termsUrl: "https://provider.example/terms",
};

function feed(fixed: unknown[], campaigns: unknown[] = []) {
  return {
    feed: "omniroute-radar-referrals",
    schemaVersion: 1,
    generatedAt: NOW,
    referrals: { fixed, campaigns },
  };
}

test("the standalone feed preserves all optional disclosure fields on both kinds of link", () => {
  const fixed = { ...fixedLink, ...disclosure };
  const campaign = { ...fixed, kind: "campanha", isDefault: false };
  const parsed = RadarReferralsFeedSchema.parse(feed([fixed], [campaign]));
  assert.deepEqual(parsed.referrals, { fixed: [fixed], campaigns: [campaign] });
});

test("legacy links without disclosure fields still round-trip", () => {
  const legacy = { ...fixedLink, requiredAction: "Create an account" };
  const parsed = RadarReferralsFeedSchema.parse(feed([legacy]));
  assert.deepEqual(parsed.referrals.fixed, [legacy]);
});

test("malformed optional disclosure fields are ignored without losing valid fields or links", () => {
  const parsed = RadarReferralsFeedSchema.parse(
    feed([
      {
        ...fixedLink,
        officialUrl: "http://provider.example/signup",
        userBenefit: { pt: "Missing English" },
        projectBenefit: 42,
        termsUrl: disclosure.termsUrl,
      },
      { ...fixedLink, ...disclosure, termsUrl: "https://user:pass@provider.example/terms" },
    ])
  );
  const [partial, invalidTerms] = parsed.referrals.fixed;
  assert.equal(partial.url, fixedLink.url);
  assert.equal(partial.officialUrl, undefined);
  assert.equal(partial.userBenefit, undefined);
  assert.equal(partial.projectBenefit, undefined);
  assert.equal(partial.termsUrl, disclosure.termsUrl);
  assert.equal(invalidTerms.termsUrl, undefined);
  assert.equal(invalidTerms.officialUrl, disclosure.officialUrl);
});

test("the referrals accessor drops campaigns at and after expiry and preserves disclosure fields", (t) => {
  t.mock.timers.enable({ apis: ["Date"], now: new Date(NOW) });
  const campaign = { ...fixedLink, ...disclosure, kind: "campanha", isDefault: false };
  const openEnded = { ...campaign, provider: "open-ended" };
  const future = { ...campaign, provider: "future", validUntil: "2026-12-03T12:00:00.000Z" };
  const payload = feed(
    [{ ...fixedLink, ...disclosure }],
    [
      { ...campaign, provider: "expired", validUntil: "2026-12-02T11:59:59.999Z" },
      { ...campaign, provider: "ends-now", validUntil: NOW },
      openEnded,
      future,
    ]
  );
  const result = getRadarReferrals({
    getFlag: () => true,
    getSettings: () => ({ optIn: true }),
    getCache: () => ({
      generatedAt: NOW,
      fetchedAt: NOW,
      tier: "live",
      payload: JSON.stringify(payload),
    }),
  });
  assert.deepEqual(result, {
    fixed: [{ ...fixedLink, ...disclosure }],
    campaigns: [openEnded, future],
  });
});

test("only the server's two required-action prefixes classify a link as disclosed", () => {
  assert.equal(referralsSchema.referralDisclosureOf(fixedLink.requiredAction), "referral");
  assert.equal(
    referralsSchema.referralDisclosureOf("No referral · Create an account"),
    "no-referral"
  );
  assert.equal(
    referralsSchema.referralDisclosureOf("Create an account using a referral link"),
    "legacy"
  );
  assert.equal(referralsSchema.referralDisclosureOf(null), "legacy");
});
