import test from "node:test";
import assert from "node:assert/strict";
import { REGISTRY } from "../../open-sse/config/providers/index.ts";
import { getModelInfoCore } from "../../open-sse/services/model.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import * as providersDb from "../../src/lib/db/providers.ts";

test.after(resetDbInstance);

const PROVIDERS = ["popnow", "sparkray"];

const seedIds = (provider: string) => REGISTRY[provider].models.map((model) => model.id);

async function connect(provider: string) {
  await providersDb.createProviderConnection({
    provider,
    authType: "apikey",
    name: `${provider}-main`,
    apiKey: `unit-${provider}`,
    isActive: true,
    testStatus: "active",
  });
}

// Their ids start with another vendor's name (`zai/glm-5.4/chat`) and both catalogs list some of
// the same ones. Without the provider prefix such an id must keep the route it had before.
test("PopNow and SparkRay serve their catalog ids only with the provider prefix", async () => {
  for (const provider of PROVIDERS) await connect(provider);

  for (const provider of PROVIDERS) {
    assert.ok(seedIds(provider).length > 0);
    for (const id of seedIds(provider)) {
      const bare = await getModelInfoCore(id, null);
      assert.ok(!PROVIDERS.includes(String(bare.provider)), `${id} went to ${bare.provider}`);

      const prefixed = await getModelInfoCore(`${provider}/${id}`, null);
      assert.equal(prefixed.provider, provider);
      assert.equal(prefixed.model, id);
    }
  }
});

test("a SparkRay id that starts with another provider's name stays with that provider", async () => {
  assert.ok(seedIds("sparkray").includes("zai/glm-5.4/chat"));
  const info = await getModelInfoCore("zai/glm-5.4/chat", null);
  assert.equal(info.provider, "zai");
  assert.equal(info.model, "glm-5.4/chat");
});

test("an id that both catalogs list goes to neither without the prefix", async () => {
  const shared = seedIds("popnow").filter((id) => seedIds("sparkray").includes(id));
  assert.ok(shared.includes("deepseek/v4-pro/chat"));
  assert.ok(shared.includes("deepseek/v4.1-flash/chat"));
  for (const id of shared) {
    const info = await getModelInfoCore(id, null);
    assert.equal(info.provider, "deepseek");
  }
});
