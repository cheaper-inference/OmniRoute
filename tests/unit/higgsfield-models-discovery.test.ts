import test from "node:test";
import assert from "node:assert/strict";
import {
  parseHiggsfieldModels,
  PROVIDER_MODELS_CONFIG,
} from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";
import { getDiscoveryClass } from "../../src/lib/providerModels/discoveryClass.ts";

test("parseHiggsfieldModels maps platform items to image/video catalog rows", () => {
  const models = parseHiggsfieldModels({
    total: 2,
    items: [
      {
        slug: "higgsfield-ai/soul/standard",
        title: "Soul Standard",
        output_type: "image",
        operation_type: ["text2image"],
      },
      {
        slug: "kling-video/v4.0/text-to-video",
        title: "Kling Video 4.0",
        output_type: "video",
        operation_type: ["text2video"],
      },
      { title: "missing-slug" },
    ],
  });

  assert.equal(models.length, 2);
  assert.deepEqual(models[0], {
    id: "higgsfield-ai/soul/standard",
    name: "Soul Standard",
    apiFormat: "images-generations",
    supportedEndpoints: ["images"],
    endpointCapabilitySource: "declared",
    supportsVision: true,
    modelType: "image",
  });
  assert.deepEqual(models[1], {
    id: "kling-video/v4.0/text-to-video",
    name: "Kling Video 4.0",
    apiFormat: "video",
    supportedEndpoints: ["videos"],
    endpointCapabilitySource: "declared",
    supportsVision: false,
    modelType: "video",
  });
});

test("higgsfield discovery is registered as openai-compat Key /models", () => {
  const config = PROVIDER_MODELS_CONFIG.higgsfield;
  assert.ok(config);
  assert.equal(config.url, "https://api.higgsfield.ai/models");
  assert.equal(config.authHeader, "Authorization");
  assert.equal(config.authPrefix, "Key ");
  assert.equal(getDiscoveryClass("higgsfield"), "openai-compat");
});
