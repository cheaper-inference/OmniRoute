import test from "node:test";
import assert from "node:assert/strict";

import { hopscotchProvider } from "../../open-sse/config/providers/registry/hopscotch/index.ts";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { APIKEY_PROVIDERS_GATEWAYS } from "../../src/shared/constants/providers/apikey/gateways.ts";
import { NAMED_OPENAI_STYLE_PROVIDERS } from "../../src/app/api/providers/[id]/models/discovery/providerSets.ts";

test("hopscotch registry entry is an OpenAI-compatible bearer provider", () => {
  assert.equal(REGISTRY.hopscotch, hopscotchProvider);
  assert.equal(hopscotchProvider.baseUrl, "https://api.hopscotchlabs.ai/v1/chat/completions");
  assert.equal(hopscotchProvider.format, "openai");
  assert.equal(hopscotchProvider.authType, "apikey");
  assert.equal(hopscotchProvider.authHeader, "bearer");
  assert.equal(hopscotchProvider.passthroughModels, true);
});

test("hopscotch seed models are pinned provider/model ids reachable only with the prefix", () => {
  const glm = hopscotchProvider.models.find((m) => m.id === "z-ai/glm-5.3");
  assert.ok(glm, "z-ai/glm-5.3 missing from the registry seed");
  assert.equal(glm.toolCalling, true);
  for (const model of hopscotchProvider.models) {
    assert.match(model.id, /^[^/]+\/.+/, `${model.id} is not a provider/model id`);
    assert.equal(model.requiresProviderPrefix, true, `${model.id} must not shadow a vendor`);
  }
});

test("hopscotch is listed as an API-key gateway with live model discovery", () => {
  const meta = APIKEY_PROVIDERS_GATEWAYS.hopscotch;
  assert.equal(meta.id, "hopscotch");
  assert.equal(meta.name, "Hopscotch");
  assert.deepEqual(meta.serviceKinds, ["llm"]);
  assert.ok(NAMED_OPENAI_STYLE_PROVIDERS.has("hopscotch"));
});
