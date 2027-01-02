import assert from "node:assert/strict";
import test from "node:test";

import { createCatalogVisibilityAnnotator } from "../../src/lib/modelCatalogVisibility.ts";

test("identical catalog ids retain independent visibility across modalities", () => {
  const row = { owned_by: "example", id: "example/studio", type: "image" };
  const annotate = createCatalogVisibilityAnnotator([row], {
    nodes: [],
    getHiddenModels: () => new Map(),
  });
  const targets = [{ provider: "example", modelId: "studio" }];
  assert.deepEqual(annotate(row), { visibility: { modality: "images", targets } });
  assert.deepEqual(annotate({ ...row, type: "video" }), {
    hidden: true,
    visibility: { modality: "videos", targets },
  });
});

test("OpenRouter image rows use chat visibility and keep nested model paths", () => {
  const row = { owned_by: "openrouter", id: "openrouter/vendor/studio", type: "image" };
  const annotate = createCatalogVisibilityAnnotator([row], {
    nodes: [{ id: "openai-compatible-chat-demo", prefix: "openrouter" }],
    getHiddenModels: () => new Map(),
  });
  assert.deepEqual(annotate(row), {
    visibility: {
      modality: "chat",
      targets: [{ provider: "openrouter", modelId: "vendor/studio" }],
    },
  });
});

test("rows without a usable model id do not produce visibility targets or look up hidden models", () => {
  const annotate = createCatalogVisibilityAnnotator([], {
    nodes: [{ id: "unconfigured" }],
    getHiddenModels: () => assert.fail("unexpected hidden model lookup"),
  });
  for (const id of ["example/", null, 42]) {
    assert.deepEqual(annotate({ owned_by: "example", id }), {});
  }
});

test("a hidden Codex model reports both matching stored provider keys", () => {
  const annotate = createCatalogVisibilityAnnotator([], {
    nodes: [],
    getHiddenModels: () =>
      new Map([
        ["codex", new Set(["demo"])],
        ["openai", new Set(["demo", "unrelated"])],
      ]),
  });
  assert.deepEqual(annotate({ owned_by: "codex", id: "codex/demo" }), {
    hidden: true,
    visibility: {
      modality: "chat",
      targets: [
        { provider: "codex", modelId: "demo" },
        { provider: "openai", modelId: "demo" },
      ],
    },
  });
});
