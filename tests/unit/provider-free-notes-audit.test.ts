import assert from "node:assert/strict";
import test from "node:test";

import { getProviderById } from "@/shared/constants/providers.ts";

const auditedNotes = [
  { id: "baseten", fact: /trial credits.*amount is not published/, outdated: /\$30/ },
  { id: "cerebrium", fact: /stopped new signups and new projects on 2026-11-30/ },
  { id: "dify", fact: /200 message credits, once, with no monthly reset/ },
  { id: "jina-ai", fact: /10M free tokens, once, for non-commercial use/ },
  { id: "lyceum", fact: /one-time \$20 credit after a card check/, outdated: /monthly/i },
  { id: "mixedbread", fact: /\$5 in one-time credits.*embedding and rerank APIs are legacy/ },
  { id: "modal", fact: /\$30\/month of compute.*valid payment method is required/ },
  { id: "sarvam", fact: /₹100 in one-time signup credits that never expire/, outdated: /₹1,000/ },
  { id: "siliconflow", fact: /\$1 one-time starting credit.*¥0 models are on siliconflow\.cn/ },
  { id: "speka", fact: /3-day trial with \$1 of usage.*a card is required/, outdated: /10 RPM/i },
  {
    id: "tencent",
    fact: /Hunyuan Lite is no longer free.*one-time 1M-token trial.*claim by 2026-12-31/,
    outdated: /free Hunyuan Lite/i,
  },
  { id: "unorouter", fact: /:free suffix cost nothing.*1 request\/minute.*no card required/ },
  {
    id: "voyage-ai",
    fact: /up to 200M free tokens per account \(50M on some specialized models\), once/,
  },
  { id: "zerolimitai", fact: /25 calls\/day for 7 days, no card required/ },
];

for (const { id, fact, outdated } of auditedNotes) {
  test(`${id} documents its audited free offer or closure`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} must be registered`);
    const note = provider.freeNote ?? "";
    assert.match(note, fact);
    if (outdated) assert.doesNotMatch(note, outdated);
    assert.match(note, /checked 2026-12-07\)\.$/);
  });
}

test("Cerebrium has no free offer and still explains the deployment Base URL", () => {
  const provider = getProviderById("cerebrium");
  assert.ok(provider, "cerebrium must be registered");
  assert.equal(provider.hasFree, false);
  assert.match(provider.apiHint ?? "", /Base URL.*\/run endpoint/);
});

test("UnoRouter links to its provider website", () => {
  const provider = getProviderById("unorouter");
  assert.ok(provider, "unorouter must be registered");
  assert.equal(provider.website, "https://unorouter.com");
});
