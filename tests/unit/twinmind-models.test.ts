import assert from "node:assert/strict";
import test from "node:test";

import {
  discoverTwinmindModels,
  TWINMIND_FALLBACK_MODELS,
  TWINMIND_MODELS_URLS,
} from "../../open-sse/services/twinmindModels.ts";

test("Twinmind retries an empty catalog and skips malformed providers and models", async () => {
  const calls: string[] = [];
  const models = await discoverTwinmindModels({
    token: "",
    fetchImpl: async (url) => {
      calls.push(String(url));
      if (calls.length === 1) return Response.json({ providers: "invalid" });
      return Response.json({
        providers: [
          null,
          [],
          { models: 42 },
          {
            models: [
              null,
              "ignored",
              { name: 7 },
              { name: " chat ", display_name: " Chat model " },
              { id: "chat" },
            ],
          },
        ],
        default_model: { id: "other", display_name: false },
      });
    },
  });
  assert.deepEqual(calls, TWINMIND_MODELS_URLS);
  assert.deepEqual(models, [
    { id: "auto", name: "Auto" },
    { id: "chat", name: "Chat model" },
    { id: "other", name: "other" },
  ]);
});

test("Twinmind returns the fallback catalog when no response has usable entries", async () => {
  const models = await discoverTwinmindModels({
    token: "",
    fetchImpl: async () => Response.json(null),
  });
  assert.deepEqual(models, TWINMIND_FALLBACK_MODELS);
});
