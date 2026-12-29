import assert from "node:assert/strict";
import test from "node:test";

import { parseSpeechModel } from "../../open-sse/config/audioRegistry.ts";
import { parseEmbeddingModel } from "../../open-sse/config/embeddingRegistry.ts";
import { resolveSearchProviderId } from "../../open-sse/config/searchRegistry.ts";
import { getExecutor } from "../../open-sse/executors/index.ts";
import { parseModel } from "../../open-sse/services/model.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { createProviderConnection } from "../../src/lib/db/providers.ts";
import { getProviderCredentials } from "../../src/sse/services/auth.ts";
import { getModelInfo } from "../../src/sse/services/model.ts";

const chatAliases = {
  azure: "azure-openai",
  ven: "venice-web",
  ollama: "ollama-local",
  lmstudio: "lm-studio",
  dmr: "docker-model-runner",
  ooba: "oobabooga",
  cpa: "cliproxyapi",
  nr: "9router",
};

test.after(() => resetDbInstance());

for (const [alias, id] of Object.entries(chatAliases)) {
  test(`${alias}/x uses the ${id} chat connection and executor`, async () => {
    const parsed = parseModel(`${alias}/x`);
    assert.equal(parsed.provider, id);

    const connection = await createProviderConnection({
      provider: id,
      authType: "apikey",
      apiKey: `test-key-${id}`,
      name: `Test ${id}`,
      isActive: true,
    });
    assert.ok(connection);

    const canonical = await getModelInfo(`${id}/x`);
    const aliased = await getModelInfo(`${alias}/x`);
    assert.equal(canonical.provider, id);
    assert.equal(aliased.provider, canonical.provider);
    assert.equal(aliased.model, canonical.model);

    const credentials = await getProviderCredentials(aliased.provider, null, null, aliased.model, {
      serviceKind: "llm",
    });
    assert.equal(credentials?.connectionId, connection.id);
    assert.equal(await getExecutor(aliased.provider), await getExecutor(canonical.provider));
  });
}

test("Ollama search keeps its own provider", () => {
  assert.equal(resolveSearchProviderId("ollama"), "ollama-search");
});

test("Ollama speech resolves the dashboard alias", () => {
  assert.deepEqual(parseSpeechModel("ollama/phonon"), {
    provider: "ollama-local",
    model: "phonon",
  });
});

test("LM Studio embeddings accept both prefixes", () => {
  for (const prefix of ["lmstudio", "lm-studio"]) {
    assert.deepEqual(parseEmbeddingModel(`${prefix}/nomic-embed-text`), {
      provider: "lmstudio",
      model: "nomic-embed-text",
    });
  }
});

test("Ollama Cloud and Azure AI Foundry keep their chat prefixes", () => {
  assert.equal(parseModel("ollamacloud/x").provider, "ollama-cloud");
  assert.equal(parseModel("ollama-cloud/x").provider, "ollama-cloud");
  assert.equal(parseModel("azure-ai/x").provider, "azure-ai");
});
