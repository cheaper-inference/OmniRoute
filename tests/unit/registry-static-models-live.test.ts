import assert from "node:assert/strict";
import test from "node:test";

import { REGISTRY } from "@omniroute/open-sse/config/providerRegistry.ts";

const DEAD_STATIC_IDS: Record<string, string[]> = {
  // 2026-12-07: https://docs.xkiro.com/models/pricing/ and https://api.xkiro.com/v1/models
  xkiro: [
    "minimax/minimax-m2.7:free",
    "minimax/minimax-m2.7-highspeed:free",
    "minimax/minimax-m2.5:free",
    "minimax/minimax-m3:free",
    "minimax/minimax-m2.1-highspeed:free",
    "minimax/minimax-m2.5-highspeed:free",
    "minimax/minimax-m2.1:free",
    "minimax/minimax-m2:free",
    "mistralai/mistral-large-2512",
    "mistralai/mistral-medium-3.5",
    "mistralai/mistral-small-2603",
    "mistralai/codestral-2508",
    "mistralai/devstral-medium",
    "mistralai/ministral-8b",
    "mistralai/ministral-3b",
    "mistralai/ministral-14b",
    "sensenova/sensenova-6.7-flash-lite",
  ],
  // 2026-12-07: https://bazaarlink.ai/en/docs/models-api and https://bazaarlink.ai/api/v1/models
  bazaarlink: [
    "gpt-5.4-nano",
    "deepseek-v3.2",
    "kimi-k2.6",
    "kimi-k2.5",
    "glm-5.1",
    "glm-5",
    "mimo-v2.5-pro",
    "mimo-v2.5",
    "minimax-m2.7",
    "minimax-m2.5",
    "llama-4-maverick",
    "llama-4-scout",
    "llama-3.3-70b-instruct",
    "mistral-large-2512",
    "mistral-medium-3.1",
    "mistral-small-2603",
    "nemotron-3-super-120b-a12b",
  ],
  // 2026-12-07: https://api.aionlabs.ai/v1/models
  aion: ["aion-labs/aion-2.5"],
  // 2026-12-07: https://docs.ainative.studio/docs/api/models/
  ainative: ["gemini-flash"],
  // 2026-12-07: https://inference-docs.cerebras.ai/support/deprecation
  cerebras: ["zai-glm-4.7"],
  // 2026-12-07: https://docs.cloud.google.com/gemini/platform/models/deprecations/open-models
  vertex: [
    "deepseek-ai/deepseek-v3.2-maas",
    "deepseek-ai/deepseek-v3.1-maas",
    "qwen/qwen3-next-80b-a3b-instruct-maas",
    "zai-org/glm-5-maas",
  ],
};

for (const [provider, ids] of Object.entries(DEAD_STATIC_IDS)) {
  for (const id of ids) {
    const qualifiedId = `${provider}/${id}`;
    test(`registry omits retired static model ${qualifiedId}`, () => {
      assert.equal(
        REGISTRY[provider].models.some((model) => model.id === id),
        false,
        qualifiedId
      );
    });
  }
}
