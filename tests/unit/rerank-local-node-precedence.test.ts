import assert from "node:assert/strict";
import { test } from "node:test";

import { normalizeLocalRerankResponse } from "../../src/app/api/v1/_shared/rerankLocalNodeShapes.ts";

test("a string document takes precedence over TEI text and the original request", () => {
  const results = [
    { index: 0, score: 0.8, document: "excerpt", text: "alternate" },
    { index: 1, score: 0.5, document: "", text: "unused" },
  ];
  assert.deepEqual(
    normalizeLocalRerankResponse(results, ["first", "second"], { return_documents: true }),
    {
      results: [
        { index: 0, relevance_score: 0.8, document: { text: "excerpt" } },
        { index: 1, relevance_score: 0.5, document: { text: "" } },
      ],
    }
  );
});

test("a zero relevance score outranks the fallback field when selecting the top result", () => {
  const results = [
    { index: 0, relevance_score: 0, score: 1, document: "first" },
    { index: 1, relevance_score: null, score: 0.5, document: "second" },
  ];
  assert.deepEqual(normalizeLocalRerankResponse(results, ["first", "second"], { top_n: 1 }), {
    results: [{ index: 1, relevance_score: 0.5 }],
  });
});
