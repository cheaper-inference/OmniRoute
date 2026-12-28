import assert from "node:assert/strict";
import { test } from "node:test";

import { parseResearchFrames } from "../../open-sse/mcp-server/tools/perplexityResearchParse.ts";

function frame(payload: Record<string, unknown>) {
  return `data: ${JSON.stringify(payload)}\n\n`;
}

test("unconfirmed answers retain only available ask_text chunks in arrival order", () => {
  const stream =
    frame({
      blocks: [
        { intended_usage: "ask_text", markdown_block: { chunks: ["first "] } },
        { intended_usage: "ask_text" },
        { intended_usage: "progress", markdown_block: { chunks: ["working"] } },
        { intended_usage: "ask_text", markdown_block: {} },
      ],
    }) +
    frame({
      blocks: [{ intended_usage: "ask_text", markdown_block: { chunks: ["second", "."] } }],
      status: "COMPLETED",
    });
  assert.deepEqual(parseResearchFrames(stream), {
    outcome: "report_unconfirmed",
    report: "first second.",
    citations: [],
    warnings: ["report_unconfirmed"],
  });
});

test("incomplete assets and draft reports do not hide a later final report", () => {
  const stream =
    frame({
      artifact_entries: [
        {},
        {
          assets: [
            { asset_type: "RESEARCH_REPORT" },
            {
              asset_type: "RESEARCH_REPORT",
              research_report: { final: false, source_content: "draft" },
            },
            { asset_type: "OTHER", research_report: { final: true, source_content: "unrelated" } },
          ],
        },
      ],
    }) +
    frame({
      final_sse_message: true,
      artifact_entries: [
        {
          assets: [
            {
              asset_type: "RESEARCH_REPORT",
              research_report: { final: true, source_content: "published" },
            },
          ],
        },
      ],
    });
  assert.deepEqual(parseResearchFrames(stream), {
    outcome: "success",
    report: "published",
    citations: [],
    warnings: [],
  });
});

test("a final artifact missing source content cannot confirm the streamed text", () => {
  const stream = frame({
    status: "COMPLETED",
    blocks: [{ intended_usage: "ask_text", markdown_block: { chunks: ["preview"] } }],
    artifact_entries: [
      { assets: [{ asset_type: "RESEARCH_REPORT", research_report: { final: true } }] },
    ],
  });
  assert.deepEqual(parseResearchFrames(stream), {
    outcome: "report_unconfirmed",
    report: "",
    citations: [],
    warnings: ["report_unconfirmed"],
  });
});
