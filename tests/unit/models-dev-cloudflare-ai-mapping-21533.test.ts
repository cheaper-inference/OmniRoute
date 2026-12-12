/**
 * Reproduction test for #21533:
 * models.dev provider map must map cloudflare, cloudflare-workers-ai, and
 * cloudflare-ai-gateway to OmniRoute's canonical "cloudflare-ai" provider id
 * (and "cf" alias), ensuring capability and pricing sync populate rows for cloudflare-ai.
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import {
  mapProviderId,
  transformModelsDevToCapabilities,
  transformModelsDevToPricing,
  MODELS_DEV_PROVIDER_MAP,
} from "../../src/lib/modelsDevSync/transform.ts";
import { getResolvedModelCapabilities } from "../../src/lib/modelCapabilities.ts";

describe("modelsDevSync provider mapping for cloudflare-ai (#21533)", () => {
  it("maps cloudflare, cloudflare-workers-ai, and cloudflare-ai-gateway to cloudflare-ai and cf", () => {
    assert.deepEqual(mapProviderId("cloudflare"), ["cloudflare-ai", "cf"]);
    assert.deepEqual(mapProviderId("cloudflare-workers-ai"), ["cloudflare-ai", "cf"]);
    assert.deepEqual(mapProviderId("cloudflare-ai-gateway"), ["cloudflare-ai", "cf"]);
  });

  it("registers cloudflare-workers-ai and cloudflare-ai-gateway in MODELS_DEV_PROVIDER_MAP", () => {
    assert.ok(MODELS_DEV_PROVIDER_MAP["cloudflare-workers-ai"]);
    assert.ok(MODELS_DEV_PROVIDER_MAP["cloudflare-ai-gateway"]);
    assert.deepEqual(MODELS_DEV_PROVIDER_MAP["cloudflare"], ["cloudflare-ai", "cf"]);
    assert.deepEqual(MODELS_DEV_PROVIDER_MAP["cloudflare-workers-ai"], ["cloudflare-ai", "cf"]);
    assert.deepEqual(MODELS_DEV_PROVIDER_MAP["cloudflare-ai-gateway"], ["cloudflare-ai", "cf"]);
  });

  it("transforms capabilities for cloudflare-workers-ai and populates cloudflare-ai rows", () => {
    const raw = {
      "cloudflare-workers-ai": {
        id: "cloudflare-workers-ai",
        models: {
          "@cf/meta/llama-3.2-11b-vision-instruct": {
            id: "@cf/meta/llama-3.2-11b-vision-instruct",
            name: "Llama 3.2 11B Vision",
            attachment: true,
            modalities: {
              input: ["text", "image"],
              output: ["text"],
            },
          },
        },
      },
    };

    const caps = transformModelsDevToCapabilities(raw as never);
    assert.ok(caps["cloudflare-ai"], "cloudflare-ai must receive capabilities");
    const cfAiEntry = caps["cloudflare-ai"]["@cf/meta/llama-3.2-11b-vision-instruct"];
    assert.ok(cfAiEntry, "cloudflare-ai must receive the capability entry");
    assert.equal(cfAiEntry.attachment, true);
    assert.equal(cfAiEntry.modalities_input, JSON.stringify(["text", "image"]));

    assert.ok(caps["cf"], "cf alias must receive capabilities");
    const cfAliasEntry = caps["cf"]["@cf/meta/llama-3.2-11b-vision-instruct"];
    assert.ok(cfAliasEntry, "cf alias must receive the capability entry");
  });

  it("transforms pricing for cloudflare-workers-ai and populates cloudflare-ai pricing", () => {
    const raw = {
      "cloudflare-workers-ai": {
        id: "cloudflare-workers-ai",
        models: {
          "@cf/meta/llama-3-8b-instruct": {
            id: "@cf/meta/llama-3-8b-instruct",
            name: "Llama 3 8B Instruct",
            cost: { input: 0.05, output: 0.1 },
          },
        },
      },
    };

    const pricing = transformModelsDevToPricing(raw as never);
    assert.ok(pricing["cloudflare-ai"], "pricing must contain cloudflare-ai");
    assert.deepEqual(pricing["cloudflare-ai"]["@cf/meta/llama-3-8b-instruct"], {
      input: 0.05,
      output: 0.1,
    });
    assert.ok(pricing["cf"], "pricing must contain cf alias");
  });

  it("resolves capabilities with reverse provider lookup for cloudflare-ai", () => {
    const result = getResolvedModelCapabilities({
      provider: "cloudflare-ai",
      model: "@cf/openai/gpt-oss-120b",
    });
    assert.ok(result);
  });
});
