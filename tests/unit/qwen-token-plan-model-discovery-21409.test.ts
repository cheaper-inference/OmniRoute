import assert from "node:assert/strict";
import test from "node:test";
import { PROVIDER_MODELS_CONFIG } from "../../src/app/api/providers/[id]/models/discovery/providerModelsConfig.ts";
import { resolveAlibabaProviderModelsUrl } from "../../src/shared/constants/alibabaProviderRegions.ts";
import { buildTokenPlanCatalogRequest } from "../../src/lib/providerModels/tokenPlanModelDiscovery.ts";

test("#21409 qwen-cloud-token-plan uses live authenticated models API instead of public web catalog", () => {
  // Must NOT be read from the public web catalog
  const request = buildTokenPlanCatalogRequest("qwen-cloud-token-plan", {}, "plan-key");
  assert.equal(request.scope, "connection");
  assert.equal(request.url, "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/models");

  const config = PROVIDER_MODELS_CONFIG["qwen-cloud-token-plan"];
  assert.ok(config, "qwen-cloud-token-plan must be registered in PROVIDER_MODELS_CONFIG");
  assert.equal(config.url, "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/models");
  assert.equal(config.method, "GET");
  assert.equal(config.authHeader, "Authorization");
  assert.equal(config.authPrefix, "Bearer ");

  // Regional resolution check
  const sgUrl = resolveAlibabaProviderModelsUrl("qwen-cloud-token-plan", { region: "global-sg" });
  assert.equal(sgUrl, "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1/models");

  const bjUrl = resolveAlibabaProviderModelsUrl("qwen-cloud-token-plan", {
    region: "china-beijing",
  });
  assert.equal(bjUrl, "https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1/models");

  // Parse response keeps text/reasoning models (including qwen4) and filters non-text media models
  const rawApiData = {
    data: [
      { id: "qwen4-max" },
      { id: "qwen4-plus" },
      { id: "qwen3.8-flash" },
      { id: "deepseek-v4-pro" },
      { id: "glm-5.2" },
      { id: "wan2.7-image" },
      { id: "qwen-image-3.0-pro" },
      { id: "happyhorse-1.1-i2v" },
      { id: "qwen-audio-3.0-asr-flash" },
    ],
  };

  const parsed = config.parseResponse ? config.parseResponse(rawApiData) : [];
  assert.deepEqual(
    parsed.map((m: { id: string }) => m.id),
    ["qwen4-max", "qwen4-plus", "qwen3.8-flash", "deepseek-v4-pro", "glm-5.2"]
  );
});
