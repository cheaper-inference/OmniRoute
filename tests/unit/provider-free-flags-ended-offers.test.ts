import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import { getProviderById } from "../../src/shared/constants/providers.ts";

// Free-offer flags re-checked on the providers' own pages on 2026-11-23.
// Rule: hasFree is true when the provider offers some API access today without
// paying for usage (recurring quota, uncapped access or a signup credit, with or
// without a card). It is false when the free plan ended, the free access is for
// paying members only, the product is gone, or the id is a duplicate.

const ENDED = [
  "mistral",
  "huggingface",
  "bluesminds",
  "arcee-ai",
  "huggingchat",
  "ollama-cloud",
  "stepfun",
  "ainative",
  "poolside",
  "amazon-q",
];
// Registry fixes: dead host, duplicate id, no published quota, bonus with no usable model.
const NOT_FREE_TODAY = ["chat-oripe", "naga-ai", "llm7", "dxnt"];

test("ended free offers are no longer flagged as free", () => {
  for (const id of [...ENDED, ...NOT_FREE_TODAY]) {
    assert.equal(getProviderById(id)?.hasFree, false, id);
  }
});

test("every provider that lost the flag says why, with the check date", () => {
  for (const id of [...ENDED, ...NOT_FREE_TODAY]) {
    const note = getProviderById(id)?.freeNote ?? "";
    assert.ok(note.length > 0, `${id} needs a freeNote with the reason`);
    assert.match(note, /20\d\d-\d\d-\d\d/, `${id} freeNote needs a date`);
    assert.doesNotMatch(note, /—/, `${id} freeNote uses plain punctuation`);
  }
  assert.match(getProviderById("amazon-q")?.freeNote ?? "", /2026-05-15/);
  assert.doesNotMatch(getProviderById("llm7")?.freeNote ?? "", /unverifiable/i);
  assert.doesNotMatch(getProviderById("dxnt")?.freeNote ?? "", /100 calls\/day/i);
});

test("duplicate and dead registry entries are deprecated", () => {
  assert.equal(getProviderById("naga-ac")?.hasFree, true);
  const naga = getProviderById("naga-ai");
  assert.equal(naga?.deprecated, true);
  assert.match(naga?.deprecationReason ?? "", /naga-ac/);
  const llamagate = getProviderById("llamagate");
  assert.equal(llamagate?.deprecated, true);
  assert.match(llamagate?.deprecationReason ?? "", /no longer exists/i);
});

test("confirmed free offers name their payment or account requirements", () => {
  const navy = getProviderById("navy");
  assert.equal(navy?.hasFree, true);
  assert.match(navy.freeNote ?? "", /150,000 shared tokens per day.*Discord.*2026-12-01/);
  assert.match(navy.authHint ?? "", /Sign in with Discord/);
  // https://router.bynara.id/api/plans and https://router.bynara.id/docs (2026-11-27).
  assert.equal(getProviderById("nara")?.hasFree, true);
  assert.match(getProviderById("nara")?.freeNote ?? "", /7 million tokens a day.*Telegram/);
  // https://www.scaleway.com/en/docs/billing/how-to/add-payment-method/ (2026-11-27).
  for (const id of ["cerebras", "aion", "scaleway"]) {
    assert.equal(getProviderById(id)?.hasFree, true, id);
    assert.match(getProviderById(id)?.freeNote ?? "", /card|payment method/i, id);
  }
  // https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/start/express-mode/overview (2026-11-27).
  assert.equal(getProviderById("vertex")?.hasFree, true);
  assert.match(
    getProviderById("vertex")?.freeNote ?? "",
    /express mode.*90 days.*no billing information/i
  );
  // https://docs.tokenfactory.nebius.com/other-capabilities/billing-new.md (2026-11-27).
  assert.equal(getProviderById("nebius")?.hasFree, false);
  assert.match(getProviderById("nebius")?.freeNote ?? "", /bank card.*Builder Program/i);
  const aion = getProviderById("aion");
  assert.doesNotMatch(aion?.authHint ?? "", /no card/i);
});

test("gated free offers name their gate", () => {
  assert.match(getProviderById("fastrouter")?.freeNote ?? "", /paid balance above \$1/);
  assert.doesNotMatch(getProviderById("predibase")?.freeNote ?? "", /\$25 free trial/i);
});

test("AgentRouter stays free with the amounts its own status page publishes", () => {
  const agentrouter = getProviderById("agentrouter");
  assert.equal(agentrouter?.hasFree, true);
  assert.doesNotMatch(agentrouter?.freeNote ?? "", /\$200|\$100/);
  assert.match(agentrouter?.freeNote ?? "", /\$25/);
  // Owner kept the link on 2026-11-28 after the sources were rechecked (daily $25 check-in, $50 per invite).
  assert.match(agentrouter?.freeNote ?? "", /2026-11-28/);
});

// What the provider onboarding wizard shows: the en.json key wins, then
// apiHint || authHint || freeNote (providerOnboardingCatalog.ts).
const EN = JSON.parse(
  readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
);
const DESC: Record<string, string> = EN.providers.onboardingProviderDescriptions;
const shown = (id: string) => {
  const p = getProviderById(id);
  return DESC[id] || p?.apiHint || p?.authHint || p?.freeNote || "";
};
const OLD_PROMISE: Record<string, RegExp> = {
  mistral: /Free Experiment tier/i,
  bluesminds: /free daily credits/i,
  huggingface: /Free Inference API/i,
  agentrouter: /\$200|\$100/,
  predibase: /\$25 free trial/i,
  nara: /Free-tier models are pinned|free NaraRouter account|every model needs credit/i,
  ainative: /free API key/i,
  llm7: /free token|without API key/i,
  aion: /no card/i,
  // Provider sources: free-provider-coverage.expectations.ts (E2, 2026-11-27).
  ai21: /3 months/i,
  deepinfra: /free signup/i,
  deepseek: /5M free tokens/i,
  fireworks: /free starter credits/i,
  hyperbolic: /\$1-5/i,
  longcat: /10M-token/i,
  novita: /\$0\.50 trial/i,
  nscale: /\$5 free credits/i,
  scaleway: /Llama 70B/i,
  vertex: /\$300/i,
};

test("the onboarding wizard stops promising ended offers", () => {
  for (const [id, old] of Object.entries(OLD_PROMISE)) {
    const p = getProviderById(id);
    for (const text of [shown(id), p?.apiHint ?? "", p?.authHint ?? ""]) {
      assert.doesNotMatch(text, old, id);
    }
  }
  assert.match(DESC.nebius, /card|payment method/i);
  assert.match(DESC.cerebras, /payment method/i);
});
