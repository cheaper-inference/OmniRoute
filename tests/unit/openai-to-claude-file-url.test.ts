/**
 * A file given by URL (Chat `file.file_url`, Responses `input_file.file_url`) must reach Claude as a
 * url document block.
 */
import test from "node:test";
import assert from "node:assert/strict";

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

const PDF_URL = "https://example.com/reports/q3.pdf";

type Out = { messages: Array<{ content: Array<Record<string, unknown>> }> };

function toClaude(source: string, body: Record<string, unknown>): Array<Record<string, unknown>> {
  const out = translateRequest(source, FORMATS.CLAUDE, "claude-test", body, false) as Out;
  return out.messages.flatMap((message) => message.content);
}

const chat = (file: Record<string, unknown>) => ({
  messages: [
    {
      role: "user",
      content: [
        { type: "text", text: "Summarize this" },
        { type: "file", file },
      ],
    },
  ],
});

const documents = (blocks: Array<Record<string, unknown>>) =>
  blocks
    .filter((block) => block.type === "document")
    .map(({ source, title }) => ({ source, title }));

test("a Chat file_url becomes a url document block", () => {
  const blocks = toClaude(FORMATS.OPENAI, chat({ file_url: PDF_URL, filename: "q3.pdf" }));

  assert.deepEqual(documents(blocks), [{ source: { type: "url", url: PDF_URL }, title: "q3.pdf" }]);
});

test("a Responses input_file.file_url becomes a url document block", () => {
  const blocks = toClaude(FORMATS.OPENAI_RESPONSES, {
    input: [
      {
        type: "message",
        role: "user",
        content: [{ type: "input_file", file_url: PDF_URL }],
      },
    ],
  });

  assert.deepEqual(documents(blocks), [
    { source: { type: "url", url: PDF_URL }, title: undefined },
  ]);
});

test("file_data wins over file_url, and a file_url that is not http(s) is not sent", () => {
  const data = Buffer.from("%PDF-1.4").toString("base64");
  const both = toClaude(
    FORMATS.OPENAI,
    chat({ file_data: `data:application/pdf;base64,${data}`, file_url: PDF_URL })
  );
  const other = toClaude(FORMATS.OPENAI, chat({ file_url: "file:///tmp/q3.pdf" }));

  assert.deepEqual(documents(both), [
    { source: { type: "base64", media_type: "application/pdf", data }, title: undefined },
  ]);
  assert.deepEqual(documents(other), []);
});
