import assert from "node:assert/strict";
import { test } from "node:test";

import {
  appendSearchCitations,
  formatStreamContent,
  isThinkingModel,
} from "../../open-sse/executors/deepseek-web/stream-format.ts";

test("search footnotes sort numerically and skip unindexed results without reordering input", () => {
  const results = [
    { cite_index: 10, title: "Later", url: "https://example.test/b" },
    { title: "Unindexed", url: "https://example.test/other" },
    { cite_index: 2, title: "Earlier", url: "https://example.test/a" },
  ];
  const original = structuredClone(results);
  assert.equal(
    appendSearchCitations(results, "deepseek-search"),
    "[2]: [Earlier](https://example.test/a)\n[10]: [Later](https://example.test/b)"
  );
  assert.deepEqual(results, original);
  assert.equal(appendSearchCitations([], "deepseek-search"), "");
});

test("silent search suppresses inline markers and the reference list", () => {
  const model = "DeepSeek-SEARCH-SILENT";
  assert.equal(
    formatStreamContent("WEB_SEARCH A[citation:1] B[citation:12]FINISHED", model),
    "A B"
  );
  assert.equal(
    appendSearchCitations([{ cite_index: 1, title: "Source", url: "https://example.test" }], model),
    ""
  );
});

test("search and fold rewrite only numeric references while plain chat preserves the markers", () => {
  const text = "A[citation:10][citation:2] [citation:note]";
  for (const model of ["deepseek-search", "DeepSeek-FOLD"]) {
    assert.equal(
      formatStreamContent("SEARCH " + text + "FINISHED", model),
      "A[10][2] [citation:note]"
    );
  }
  assert.equal(formatStreamContent(text, "deepseek-chat"), text);
});

test("thinking aliases are case insensitive and independent of search", () => {
  for (const model of ["DeepSeek-R1", "deepseek-THINK-search", "DeepSeek-Reasoner"]) {
    assert.equal(isThinkingModel(model), true);
  }
  assert.equal(isThinkingModel("deepseek-search"), false);
});
