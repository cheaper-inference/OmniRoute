import { test } from "node:test";
import assert from "node:assert/strict";

import { openaiToOpenAIResponsesRequest } from "../../open-sse/translator/request/openai-responses.ts";

const URL = "https://files.example.test/report.pdf";

function inputFile(file: Record<string, unknown>, type = "file") {
  const body = {
    messages: [
      { role: "user", content: [{ type, [type === "document" ? "document" : "file"]: file }] },
    ],
  };
  const out = openaiToOpenAIResponsesRequest("gpt-5.5", body, true, null) as {
    input: Array<{ content: Array<Record<string, unknown>> }>;
  };
  return out.input[0].content[0];
}

test("file_url together with filename sends file_url only", () => {
  assert.deepEqual(inputFile({ file_url: URL, filename: "report.pdf" }), {
    type: "input_file",
    file_url: URL,
  });
});

test("bare url and name aliases are handled the same way", () => {
  assert.deepEqual(inputFile({ url: URL, name: "report.pdf" }), {
    type: "input_file",
    file_url: URL,
  });
  assert.deepEqual(inputFile({ file_url: URL, name: "report.pdf" }, "document"), {
    type: "input_file",
    file_url: URL,
  });
});

test("file_data keeps its filename", () => {
  assert.deepEqual(
    inputFile({ file_data: "data:application/pdf;base64,QUJD", filename: "a.pdf" }),
    {
      type: "input_file",
      file_data: "data:application/pdf;base64,QUJD",
      filename: "a.pdf",
    }
  );
});

test("file_id keeps its filename", () => {
  assert.deepEqual(inputFile({ file_id: "file-abc", filename: "a.pdf" }), {
    type: "input_file",
    file_id: "file-abc",
    filename: "a.pdf",
  });
});

test("file_url alone is unchanged", () => {
  assert.deepEqual(inputFile({ file_url: URL }), { type: "input_file", file_url: URL });
});
