import assert from "node:assert/strict";
import test from "node:test";

import { RuleBasedSummarizer } from "../../../open-sse/services/compression/summarizer";

function summarize(content: string | unknown[]) {
  return new RuleBasedSummarizer().summarize([{ role: "assistant", content }]);
}

const fence = "```";

test("the summary preserves four lines and shortens five without losing surrounding prose", () => {
  const short = [fence + "js", "a", "b", "c", "d", fence].join("\n");
  const long = [fence + "ts", "1", "2", "3", "4", "5", fence].join("\n");
  const expected = [fence + "ts", "1", "2", "3", "…", "5", fence].join("\n");
  assert.equal(
    summarize(["Start", short, "Then", long, "End"].join("\n")),
    ["[COMPRESSED:summary] Last decision: Start", short, "Then", expected, "End."].join("\n")
  );
});

test("incomplete fences preserve the unfinished decision after a complete block", () => {
  const prefix = [fence, "first", fence, "Next"].join("\n");
  for (const tail of [fence + "ts", fence + "ts\na\nb\nc\nd\ne"]) {
    const text = prefix + "\n" + tail;
    assert.equal(summarize(text), "[COMPRESSED:summary] Last decision: " + text + ".");
  }
});

test("multipart decisions ignore non-text blocks and keep code split across text parts", () => {
  const parts = [
    null,
    { type: "text", text: fence + "ts" },
    { type: "image" },
    { type: "text", text: "a\nb\nc\nd\ne" },
    { type: "text", text: fence },
  ];
  assert.equal(
    summarize(parts),
    "[COMPRESSED:summary] Last decision: " +
      [fence + "ts", "a", "b", "c", "…", "e", fence].join("\n") +
      "."
  );
});

test("nullable text parts preserve line breaks without adding spurious file names", () => {
  const parts = [
    { type: "text", text: "Draft v1.2" },
    { type: "text", text: null },
    { type: "text", text: "Review app.ts" },
  ];
  assert.equal(
    summarize(parts),
    "[COMPRESSED:summary] Files touched: app.ts. Last decision: Draft v1.2\n\nReview app.ts."
  );
});
