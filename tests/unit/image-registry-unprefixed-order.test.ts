// parseImageModel() resolves an unprefixed image model id by first match over the
// IMAGE_PROVIDERS iteration order. A provider added later must therefore not take over
// an id that an earlier provider already serves: callers that send the bare id keep
// reaching the provider they reached before, and the newcomer stays reachable by prefix.
import { test } from "node:test";
import assert from "node:assert/strict";
import { IMAGE_PROVIDERS, parseImageModel } from "@omniroute/open-sse/config/imageRegistry.ts";

function listsModel(providerId: string, modelId: string): boolean {
  const config = IMAGE_PROVIDERS[providerId];
  return (
    config.models.some((model) => model.id === modelId || model.catalogId === modelId) ||
    Boolean(config.routingAliases?.includes(modelId))
  );
}

test("an unprefixed qwen-image-2.1 resolves to nan, the provider that already served it", () => {
  assert.deepEqual(parseImageModel("qwen-image-2.1"), {
    provider: "nan",
    model: "qwen-image-2.1",
  });
});

test("qwen-image-2.1 stays reachable on LunaRoute through its prefix and its alias", () => {
  assert.deepEqual(parseImageModel("lunaroute/qwen-image-2.1"), {
    provider: "lunaroute",
    model: "qwen-image-2.1",
  });
  assert.deepEqual(parseImageModel("lr/qwen-image-2.1"), {
    provider: "lunaroute",
    model: "qwen-image-2.1",
  });
});

test("no unprefixed id that another image provider also lists resolves to lunaroute", () => {
  const lunaroute = IMAGE_PROVIDERS.lunaroute;
  assert.ok(lunaroute, "lunaroute missing from IMAGE_PROVIDERS");
  const shared: string[] = [];
  for (const model of lunaroute.models) {
    const owners = Object.keys(IMAGE_PROVIDERS).filter(
      (providerId) => providerId !== "lunaroute" && listsModel(providerId, model.id)
    );
    if (owners.length === 0) continue;
    shared.push(model.id);
    assert.equal(
      parseImageModel(model.id).provider,
      owners[0],
      `unprefixed ${model.id} must go to ${owners[0]}`
    );
  }
  assert.ok(shared.includes("qwen-image-2.1"), "expected qwen-image-2.1 to be a shared id");
});

test("lunaroute is registered after every provider that already served a shared id", () => {
  const keys = Object.keys(IMAGE_PROVIDERS);
  assert.ok(keys.indexOf("lunaroute") > keys.indexOf("nan"));
});
