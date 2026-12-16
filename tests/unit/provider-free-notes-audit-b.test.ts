import assert from "node:assert/strict";
import test from "node:test";

import en from "@/i18n/messages/en.json" with { type: "json" };
import { getProviderServiceKinds } from "@/lib/providers/serviceKindIndex.ts";
import { getProviderById } from "@/shared/constants/providers.ts";

const auditedNotes = [
  { id: "featherless-ai", fact: /prepaid, with top-ups starting at \$5/, hasFree: false },
  { id: "together", fact: /\$15 first credit purchase and \$5 minimum top-ups/, hasFree: false },
  {
    id: "cheaperinference",
    fact: /Wallet funding starts at \$25\. Selected models are listed at zero cost/,
    hasFree: undefined,
  },
  {
    id: "clova-studio",
    fact: /KRW 100,000 in cloud credits valid for three months after registering a payment method/,
    hasFree: undefined,
  },
  { id: "codestral", fact: /Mistral's Free mode does not include API usage/, hasFree: undefined },
  {
    id: "command-code",
    fact: /free during promotions, with daily limits on some models.*pay-as-you-go credits/,
    hasFree: undefined,
  },
  {
    id: "databricks",
    fact: /14-day Databricks trial includes up to \$400 in credits with no credit card required.*non-commercial use/,
    hasFree: undefined,
  },
  {
    id: "datarobot",
    fact: /one-time 30-day trial includes up to 1,000 LLM API calls/,
    hasFree: undefined,
  },
  {
    id: "deapi",
    fact: /\$5 in API credits at sign-up with no credit card required/,
    hasFree: undefined,
  },
  {
    id: "demonroute",
    fact: /prepaid crypto balance\. No card or identity verification is required/,
    hasFree: undefined,
  },
  {
    id: "gisoo",
    fact: /Gisoo app with mobile sign-in\. API requests use prepaid credit/,
    hasFree: undefined,
  },
  {
    id: "gitlab",
    fact: /30-day GitLab Ultimate trial includes 16 GitLab Credits per user for GitLab Duo Agent Platform/,
    hasFree: undefined,
  },
  {
    id: "unifically",
    fact: /\$0\.50 in starting balance, plus a \$5 bonus on a first top-up of \$25 or more/,
    hasFree: false,
  },
  {
    id: "upstage",
    fact: /educational and public-interest institutions can receive free Solar Pro access for up to one year/,
    hasFree: undefined,
  },
  {
    id: "volcengine",
    fact: /one-time inference token allowance per model.*requires identity verification/,
    hasFree: undefined,
  },
] as const;

function getAuditedProvider(id: string, hasFree: false | undefined) {
  const provider = getProviderById(id);
  assert.ok(provider, `${id} must be registered`);
  assert.equal(provider.hasFree, hasFree, `${id} must keep its hasFree value`);
  return provider;
}

for (const { id, fact, hasFree } of auditedNotes) {
  test(`${id} documents the audited API access terms and keeps its hasFree value`, () => {
    const provider = getAuditedProvider(id, hasFree);
    assert.match(provider.freeNote ?? "", fact);
  });
}

test("Featherless AI onboarding uses the prepaid API note", () => {
  const provider = getAuditedProvider("featherless-ai", false);
  const description = en.providers.onboardingProviderDescriptions["featherless-ai"];
  assert.equal(description, "API usage is prepaid, with top-ups starting at $5.");
  assert.equal(description, provider.freeNote);
});

test("Writer has no free note", () => {
  assert.equal(getAuditedProvider("writer", false).freeNote, undefined);
});

test("GLM Thinking links to the Z.ai subscription page", () => {
  assert.equal(getAuditedProvider("glmt", undefined).website, "https://z.ai/subscribe");
});

// Media kinds are derived from the media registries, not declared by hand.
// The audit only checks that the resolved kinds cover what each API serves.
const auditedServiceKinds = [
  { id: "recraft", kinds: ["image"] },
  { id: "topaz", kinds: ["image"] },
  { id: "deapi", kinds: ["embedding", "image", "stt", "tts", "video"] },
];

for (const { id, kinds } of auditedServiceKinds) {
  test(`${id} resolves its integrated media service kinds from the registries`, () => {
    const provider = getAuditedProvider(id, undefined);
    assert.deepEqual(provider.serviceKinds, []);
    assert.deepEqual([...getProviderServiceKinds(id, provider.serviceKinds)].sort(), kinds);
  });
}
