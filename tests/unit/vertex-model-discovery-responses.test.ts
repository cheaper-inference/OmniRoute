import assert from "node:assert/strict";
import { test } from "node:test";

import {
  discoverVertexModelsWithApiKey,
  discoverVertexModelsWithBearer,
  VERTEX_MODEL_GARDEN_PUBLISHERS,
} from "../../src/lib/providerModels/vertexModelDiscovery.ts";

test("non-string page tokens stop both catalog loops after their first page", async () => {
  let calls = 0;
  const result = await discoverVertexModelsWithBearer({
    bearerToken: "fixture",
    fetchImpl: async () => {
      calls++;
      return Response.json({ models: [], publisherModels: [], nextPageToken: ["invalid"] });
    },
  });
  assert.equal(calls, 1 + VERTEX_MODEL_GARDEN_PUBLISHERS.length);
  assert.deepEqual(result, { models: [] });
});

test("discovery skips malformed details before a valid project consumer", async () => {
  const details = [
    null,
    1,
    { metadata: { consumer: [] } },
    { metadata: { consumer: "projects/sample" } },
  ];
  const result = await discoverVertexModelsWithApiKey({
    apiKey: "fixture",
    fetchImpl: async () => Response.json({ error: { details } }, { status: 403 }),
  });
  assert.deepEqual(result, {
    models: [],
    failureStatus: 403,
    unavailable: false,
    projectId: "sample",
  });
});

test("invalid error JSON preserves the upstream failure status", async () => {
  const result = await discoverVertexModelsWithApiKey({
    apiKey: "fixture",
    fetchImpl: async () => new Response("unavailable", { status: 503 }),
  });
  assert.deepEqual(result, { models: [], failureStatus: 503, unavailable: true });
});
