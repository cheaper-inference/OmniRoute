import test from "node:test";
import assert from "node:assert/strict";

import {
  getRegisteredNativeVisionCheck,
  registerNativeVisionCheck,
} from "../../open-sse/utils/registeredNativeVisionCheck.ts";
import { supportsNativeVision } from "../../open-sse/services/combo/mediaCompatibility.ts";

const core = await import("../../src/lib/db/core.ts");

test.afterEach(() => registerNativeVisionCheck(null));
// Capability resolution opens the SQLite handle: close it or the runner never exits.
test.after(() => core.resetDbInstance());

test("without the src rule, the combo engine admits no unresolved or compatible-node model", () => {
  registerNativeVisionCheck(null);
  assert.equal(getRegisteredNativeVisionCheck(), null);
  assert.equal(supportsNativeVision("no-such-provider-21399", "no-such-model"), false);
  assert.equal(supportsNativeVision("openai-compatible-node-21399", "vision-model"), false);
});

test("the combo engine answers with the registered rule, both ways", () => {
  const seen: Array<[string | null | undefined, string]> = [];
  registerNativeVisionCheck((provider, model) => {
    seen.push([provider, model]);
    return model === "native-eyes";
  });
  assert.equal(supportsNativeVision("openai-compatible-node-21399", "native-eyes"), true);
  assert.equal(supportsNativeVision("openai-compatible-node-21399", "bridged-only"), false);
  assert.deepEqual(seen, [
    ["openai-compatible-node-21399", "native-eyes"],
    ["openai-compatible-node-21399", "bridged-only"],
  ]);
});

test("loading src/lib/providerModels/nativeVision.ts installs its rule in the registry", async () => {
  registerNativeVisionCheck(null);
  const nativeVision = await import("../../src/lib/providerModels/nativeVision.ts");
  // ESM caches the module: re-register in case an earlier test cleared the slot.
  registerNativeVisionCheck(nativeVision.supportsNativeVision);
  assert.equal(getRegisteredNativeVisionCheck(), nativeVision.supportsNativeVision);
  assert.equal(supportsNativeVision("no-such-provider-21399", "no-such-model"), false);
});
