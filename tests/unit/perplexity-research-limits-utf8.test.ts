import assert from "node:assert/strict";
import { test } from "node:test";

import {
  clampResearchResult,
  LIMITS,
} from "../../open-sse/mcp-server/tools/perplexityResearchLimits.ts";
import type { ResearchParse } from "../../open-sse/mcp-server/tools/perplexityResearchParse.ts";

function byteSize(value: unknown) {
  return Buffer.byteLength(JSON.stringify(value), "utf8");
}

function atLimit(citations: ResearchParse["citations"]): ResearchParse {
  const input: ResearchParse = { outcome: "success", report: "", citations, warnings: [] };
  const remaining = LIMITS.responseChars - byteSize({ ...input, truncated: false });
  input.report = "界".repeat(Math.floor(remaining / 3)) + "a".repeat(remaining % 3);
  assert.ok(input.report.length < LIMITS.reportChars);
  return input;
}

test("a UTF-8 response at the exact byte limit keeps an untitled citation and the full report", () => {
  const input = atLimit([{ name: null, url: "https://example.test/1", snippet: "概要" }]);
  const result = clampResearchResult(input);
  assert.equal(byteSize(result), LIMITS.responseChars);
  assert.deepEqual(result, { ...input, truncated: false });
});

test("dropping the last citation preserves the full report and earlier citations", () => {
  const first = { name: "First", url: "https://example.test/1", snippet: "概要" };
  const input = atLimit([first]);
  input.citations.push({ name: "Last", url: "https://example.test/2", snippet: "extra" });
  const result = clampResearchResult(input);
  assert.deepEqual(result, { ...input, citations: [first], truncated: true });
  assert.equal(input.citations.length, 2);
  assert.ok(byteSize(result) <= LIMITS.responseChars);
});

test("a multibyte report that exceeds the byte limit on its own is shortened after citations run out", () => {
  const input = atLimit([]);
  input.report += "界";
  input.citations.push({ name: null, url: "https://example.test", snippet: "source" });
  const result = clampResearchResult(input);
  assert.deepEqual(result.citations, []);
  assert.equal(result.truncated, true);
  assert.equal(result.report, input.report.slice(0, Math.floor(input.report.length / 2)));
  assert.ok(byteSize(result) <= LIMITS.responseChars);
});
