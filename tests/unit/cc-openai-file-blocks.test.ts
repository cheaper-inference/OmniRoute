import assert from "node:assert/strict";
import { test } from "node:test";

import { convertOpenAiMediaBlock } from "../../open-sse/services/ccOpenAiMediaBlocks.ts";

function convertFile(file: Record<string, unknown>) {
  return convertOpenAiMediaBlock({ type: "file", file });
}

test("PDF files keep the trimmed title and prefer file_data over data", () => {
  assert.deepEqual(
    convertFile({
      filename: "  notes.pdf ",
      file_data: "data:application/pdf;base64,YQ==",
      data: "https://example.com/other.pdf",
    }),
    {
      type: "document",
      title: "notes.pdf",
      source: { type: "base64", media_type: "application/pdf", data: "YQ==" },
    }
  );
});

test("image files omit the filename and unsupported inline files are ignored", () => {
  assert.deepEqual(convertFile({ filename: "x.png", data: "data:image/png;base64,YQ==" }), {
    type: "image",
    source: { type: "base64", media_type: "image/png", data: "YQ==" },
  });
  assert.equal(convertFile({ data: "data:text/plain;base64,YQ==" }), null);
});

test("blank file_data falls back to a remote document without an empty title", () => {
  const url = "https://example.com/report.pdf";
  assert.deepEqual(convertFile({ file_data: " ", data: url, filename: " " }), {
    type: "document",
    source: { type: "url", url },
  });
  assert.equal(convertFile({ data: "relative.pdf" }), null);
});
