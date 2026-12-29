// W14 free-offer expectations are based on provider sources reviewed on 2026-12-07.
import assert from "node:assert/strict";
import test from "node:test";

import { getProviderById } from "@/shared/constants/providers.ts";

const E7_OFF = ["segmind", "yolo-auto", "zenmux-free", "sdwebui", "comfyui"];
const E7_ON = [
  "kie",
  "stability-ai",
  "piapi",
  "bedrock",
  "codebuddy-intl",
  "workbuddy",
  "kilocode",
  "trae",
  "zed-hosted",
];

for (const id of E7_OFF) {
  test(`${id} explains why it has no free offer`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} must be registered`);
    assert.equal(provider.hasFree, false);
    assert.match(provider.freeNote, /\S/);
  });
}

test("OVHcloud documents the annual anonymous request limit", () => {
  const provider = getProviderById("ovhcloud");
  assert.ok(provider, "ovhcloud must be registered");
  assert.equal(provider.hasFree, true);
  assert.match(provider.freeNote, /1 request per model, per IP, per year/);
  assert.match(provider.freeNote, /2026-12-10/);
});

for (const id of E7_ON) {
  test(`${id} has a free offer with a dated note`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} must be registered`);
    assert.equal(provider.hasFree, true);
    assert.match(provider.freeNote, /2026-12-07/);
  });
}

test("chatanywhere documents its weekly points and non-commercial terms", () => {
  const provider = getProviderById("chatanywhere");
  assert.ok(provider, "chatanywhere must be registered");
  assert.equal(provider.hasFree, true);
  assert.match(provider.freeNote, /50,000 points per week/);
  assert.match(provider.freeNote, /never commercial/);
});

for (const id of ["kilocode", "zed-hosted"]) {
  test(`${id} retains its OAuth subscription risk notice`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} must be registered`);
    assert.equal(provider.subscriptionRisk, true);
    assert.equal(provider.riskNoticeVariant, "oauth");
  });
}

// CodeBuddy and WorkBuddy moved to the unofficial-service notice: see
// codebuddy-family-risk-notice.test.ts.
for (const id of ["codebuddy-intl", "workbuddy"]) {
  test(`${id} keeps a subscription risk notice, now the unofficial-service one`, () => {
    const provider = getProviderById(id);
    assert.ok(provider, `${id} must be registered`);
    assert.equal(provider.subscriptionRisk, true);
    assert.equal(provider.riskNoticeVariant, "unofficial-service");
  });
}
