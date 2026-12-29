import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

import { AI_PROVIDERS } from "../../src/shared/constants/providers.ts";

// Owner decision (2026-12-18): WorkBuddy, CodeBuddy CN and CodeBuddy Intl show the
// unofficial-service notice instead of the OAuth one. The upstream has restricted accounts used
// this way for "abnormal behavior" (HTTP 403), and another router withdrew these channels. The
// unofficial-service text covers both cases: the terms restrict this kind of use, and the
// account can be blocked without notice. The notice text already exists, so no string changes.
const CODEBUDDY_FAMILY = ["codebuddy-cn", "codebuddy-intl", "workbuddy"] as const;

const en = JSON.parse(
  fs.readFileSync(new URL("../../src/i18n/messages/en.json", import.meta.url), "utf8")
);

test("the CodeBuddy family asks for the risk acknowledgment with the unofficial-service notice", () => {
  for (const id of CODEBUDDY_FAMILY) {
    const provider = AI_PROVIDERS[id];
    assert.ok(provider, `${id} is registered`);
    assert.equal(provider.subscriptionRisk, true, `${id} still asks for the acknowledgment`);
    assert.equal(provider.riskNoticeVariant, "unofficial-service", `${id} uses the terms notice`);
  }
});

test("the unofficial-service notice already has an English text about restricted use and blocked accounts", () => {
  const text = en.providers.riskNotice["unofficial-service"];
  assert.equal(typeof text, "string");
  assert.match(text, /its terms restrict this kind of use/);
  assert.match(text, /the account or the service itself can be blocked/);
});
