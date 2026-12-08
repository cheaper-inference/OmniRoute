import test from "node:test";
import assert from "node:assert/strict";

const { extractResponsesWebSearchEvidence } =
  await import("../../open-sse/translator/response/openai-responses/pureHelpers.ts");

const item = (action: Record<string, unknown>, extra: Record<string, unknown> = {}) => ({
  type: "response.output_item.done",
  output_index: 0,
  item: { id: "ws_1", type: "web_search_call", status: "completed", action, ...extra },
});

test("a search action with one query keeps that query", () => {
  const evidence = extractResponsesWebSearchEvidence(item({ type: "search", query: "weather" }));
  assert.equal(evidence.call?.query, "weather");
});

test("a search action with only a queries array joins the queries", () => {
  const evidence = extractResponsesWebSearchEvidence(
    item({ type: "search", queries: ["alpha", "beta"] })
  );
  assert.equal(evidence.call?.query, "alpha; beta");
});

test("query wins over queries when both are present", () => {
  const evidence = extractResponsesWebSearchEvidence(
    item({ type: "search", query: "main", queries: ["a", "b"] })
  );
  assert.equal(evidence.call?.query, "main");
});

test("an open_page action is not a search call", () => {
  const evidence = extractResponsesWebSearchEvidence(
    item({ type: "open_page", url: "https://example.com/page" })
  );
  assert.equal(evidence.call, undefined);
});

test("an action without a type still counts as a search (older shape)", () => {
  const evidence = extractResponsesWebSearchEvidence(item({ query: "legacy" }));
  assert.equal(evidence.call?.query, "legacy");
});

test("an open_page call in the final response output is skipped too", () => {
  const evidence = extractResponsesWebSearchEvidence({
    type: "response.completed",
    response: {
      output: [
        {
          id: "ws_1",
          type: "web_search_call",
          status: "completed",
          action: { type: "open_page", url: "https://example.com" },
        },
      ],
    },
  });
  assert.equal(evidence.call, undefined);
});
