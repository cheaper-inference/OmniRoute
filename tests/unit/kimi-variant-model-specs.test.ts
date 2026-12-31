// Kimi K3.2 Flash and the Fireworks spelling of Kimi K3.1 Pro read images. Without a spec of their
// own, a combo sends an image request to its next target.
import test from "node:test";
import assert from "node:assert/strict";
import { getModelSpec } from "../../src/shared/constants/modelSpecs.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

for (const [provider, model] of [
  ["token-kiosk", "kimi-k3.2-flash"],
  ["zenmux", "moonshotai/kimi-k3.2-flash"],
  ["fireworks", "kimi-k3p1-pro"],
  ["fireworks", "accounts/fireworks/models/kimi-k3p1-pro"],
  ["fireworks", "accounts/fireworks/routers/kimi-k3p1-pro-us"],
] as const) {
  test(`${provider}/${model} is known to read images`, () => {
    assert.equal(getResolvedModelCapabilities({ provider, model }).supportsVision, true);
  });
}

test("both keep the 1M window that their providers document", () => {
  for (const model of ["kimi-k3.2-flash", "kimi-k3p1-pro"]) {
    assert.equal(getModelSpec(model)?.contextWindow, 1048576, model);
    assert.equal(getModelSpec(model)?.maxOutputTokens, 1048576, model);
  }
});
