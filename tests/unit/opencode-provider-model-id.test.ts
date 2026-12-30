import assert from "node:assert/strict";
import test from "node:test";

import { createOmniRouteProvider } from "../../@omniroute/opencode-provider/src/index";

test("mixed catalog entries use the first normalized model and its context limit", () => {
  const { models } = createOmniRouteProvider({
    baseURL: "https://example.test",
    apiKey: "test-only",
    models: [
      { id: "   ", contextLength: 1024 },
      { id: "  demo/model  ", contextLength: 8192 },
      "demo/model",
      " other ",
      { id: "other", contextLength: 4096 },
    ],
    modelContextLengths: { "demo/model": 2048, other: 512 },
    modelLabels: { "demo/model": "Demo" },
  });
  assert.deepEqual(Object.keys(models), ["demo/model", "other"]);
  assert.equal(models["demo/model"].name, "Demo");
  assert.equal(models["demo/model"].limit?.context, 8192);
  assert.equal(models.other.limit?.context, 512);
});
