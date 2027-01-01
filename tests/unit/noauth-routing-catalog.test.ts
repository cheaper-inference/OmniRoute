import assert from "node:assert/strict";
import test from "node:test";
import {
  BROWSER_BACKED_NOAUTH_PROVIDER_IDS,
  getEmulatedToolCallingNoAuthProviders,
} from "../../open-sse/services/autoCombo/emulatedNoAuthAllowlist.ts";
import { deriveNoAuthFreeProviders } from "../../open-sse/services/tierConfig.ts";

test("chat tier eligibility is broader than emulated tool routing", () => {
  const chat = deriveNoAuthFreeProviders();
  const emulated = getEmulatedToolCallingNoAuthProviders();
  assert.ok(chat.includes("minimax-code"));
  assert.equal(emulated.has("minimax-code"), false);
  assert.equal(chat.includes("veoaifree-web"), false);
  assert.equal(chat.includes("rosebud"), false);
});

test("the transport gate excludes local CLI and browser models without changing the catalog", () => {
  const gated = getEmulatedToolCallingNoAuthProviders({ transportGate: true });
  const ungated = getEmulatedToolCallingNoAuthProviders();
  for (const id of ["devin-cli-agentic", "duckduckgo-web"]) {
    assert.ok(ungated.has(id));
    assert.equal(gated.has(id), false);
    assert.ok(deriveNoAuthFreeProviders().includes(id));
  }
  assert.ok(BROWSER_BACKED_NOAUTH_PROVIDER_IDS.has("duckduckgo-web"));
  assert.equal(BROWSER_BACKED_NOAUTH_PROVIDER_IDS.has("devin-cli-agentic"), false);
});
