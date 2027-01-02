/**
 * A file given by URL (Chat `file.file_url`, Responses `input_file.file_url`) must reach Gemini as a
 * fileData part, not be dropped.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("gemini-file-url");
const chatRoute = await import("../../src/app/api/v1/chat/completions/route.ts");
const responsesRoute = await import("../../src/app/api/v1/responses/route.ts");

await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { convertOpenAIContentToParts } =
  await import("../../open-sse/translator/helpers/geminiHelper.ts");

const PDF_URL = "https://example.com/reports/q3.pdf";
const NO_EXTENSION_URL = "https://example.com/download?id=5";

type GeminiOut = { contents: Array<{ parts: Array<Record<string, unknown>> }> };

test.after(() => harness.cleanup());

test("a file URL with no known extension is sent as application/pdf", () => {
  const parts = convertOpenAIContentToParts([
    { type: "file", file: { file_url: NO_EXTENSION_URL } },
  ]);
  // Control: the older `file.url` key keeps its image fallback.
  const older = convertOpenAIContentToParts([{ type: "file", file: { url: NO_EXTENSION_URL } }]);

  assert.deepEqual(parts, [
    { fileData: { fileUri: NO_EXTENSION_URL, mimeType: "application/pdf" } },
  ]);
  assert.deepEqual(older, [{ fileData: { fileUri: NO_EXTENSION_URL, mimeType: "image/jpeg" } }]);
});

test("a text document URL keeps its own type", () => {
  const types = {
    txt: "text/plain",
    md: "text/plain",
    csv: "text/csv",
    html: "text/html",
    htm: "text/html",
    css: "text/css",
    xml: "text/xml",
    rtf: "text/rtf",
    js: "text/javascript",
    json: "application/json",
  };
  for (const [extension, mimeType] of Object.entries(types)) {
    const url = `https://example.com/data.${extension}`;
    for (const file of [{ file_url: url }, { url }]) {
      const parts = convertOpenAIContentToParts([{ type: "file", file }]);
      assert.deepEqual(parts, [{ fileData: { fileUri: url, mimeType } }]);
    }
  }
});

test("an image URL with a text extension is still sent as an image", () => {
  for (const extension of ["json", "html", "js"]) {
    const url = `https://example.com/render.${extension}`;
    const image = { fileData: { fileUri: url, mimeType: "image/jpeg" } };
    for (const part of [
      { type: "image_url", image_url: { url } },
      { type: "image_url", image_url: url },
      { type: "image", image: url },
    ]) {
      assert.deepEqual(convertOpenAIContentToParts([part]), [image]);
    }
    const claude = translateRequest(FORMATS.CLAUDE, FORMATS.GEMINI, "gemini-3.5-flash", {
      max_tokens: 20,
      messages: [{ role: "user", content: [{ type: "image", source: { type: "url", url } }] }],
    }) as GeminiOut;
    assert.deepEqual(claude.contents.at(-1)?.parts, [image]);
  }
});

test("a file URL in a tool result is sent as a file part, not as JSON text", () => {
  const out = translateRequest(
    FORMATS.OPENAI,
    FORMATS.GEMINI,
    "gemini-test",
    {
      messages: [
        { role: "user", content: "Get the report" },
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "call_1", type: "function", function: { name: "report", arguments: "{}" } },
          ],
        },
        {
          role: "tool",
          tool_call_id: "call_1",
          content: [
            { type: "text", text: "done" },
            { type: "file", file: { file_url: PDF_URL } },
          ],
        },
      ],
    },
    false
  ) as GeminiOut;
  const parts = out.contents.flatMap((content) => content.parts);

  assert.deepEqual(
    parts.filter((part) => part.fileData),
    [{ fileData: { fileUri: PDF_URL, mimeType: "application/pdf" } }]
  );
  assert.equal(JSON.stringify(parts).includes("file_url"), false);
});

test("the Chat and Responses routes send a file URL to Gemini", async () => {
  await harness.resetStorage();
  await harness.seedConnection("gemini", { apiKey: "sk-test-0000" });
  const sent: string[] = [];
  globalThis.fetch = (async (target: string | URL | Request, init: RequestInit = {}) => {
    if (String(target).includes("generateContent")) sent.push(String(init.body));
    return harness.buildGeminiResponse("read it");
  }) as typeof fetch;

  const chat = await chatRoute.POST(
    harness.buildRequest({
      body: {
        model: "gemini/gemini-2.5-flash",
        stream: false,
        messages: [
          { role: "user", content: [{ type: "file", file: { file_url: NO_EXTENSION_URL } }] },
        ],
      },
    })
  );
  const responses = await responsesRoute.POST(
    harness.buildRequest({
      url: "http://localhost/v1/responses",
      body: {
        model: "gemini/gemini-2.5-flash",
        stream: false,
        input: [{ role: "user", content: [{ type: "input_file", file_url: NO_EXTENSION_URL }] }],
      },
    })
  );

  assert.deepEqual([chat.status, responses.status], [200, 200]);
  assert.equal(sent.length, 2);
  for (const body of sent) {
    assert.deepEqual((JSON.parse(body) as GeminiOut).contents.at(-1)?.parts, [
      { fileData: { fileUri: NO_EXTENSION_URL, mimeType: "application/pdf" } },
    ]);
  }
});

test("a Chat file.file_url reaches Gemini as fileData", () => {
  const parts = convertOpenAIContentToParts([
    { type: "text", text: "Summarize this" },
    { type: "file", file: { file_url: PDF_URL, filename: "q3.pdf" } },
  ]);

  assert.deepEqual(parts, [
    { text: "Summarize this" },
    { fileData: { fileUri: PDF_URL, mimeType: "application/pdf" } },
  ]);
});

test("a Responses input_file.file_url reaches Gemini as fileData", () => {
  const out = translateRequest(
    FORMATS.OPENAI_RESPONSES,
    FORMATS.GEMINI,
    "gemini-test",
    {
      input: [
        {
          type: "message",
          role: "user",
          content: [{ type: "input_file", file_url: PDF_URL }],
        },
      ],
    },
    false
  ) as GeminiOut;

  assert.deepEqual(
    out.contents.flatMap((content) => content.parts),
    [{ fileData: { fileUri: PDF_URL, mimeType: "application/pdf" } }]
  );
});

test("file_data wins over file_url, and a file_url that is not http(s) is not sent", () => {
  const data = Buffer.from("%PDF-1.4").toString("base64");
  const both = convertOpenAIContentToParts([
    { type: "file", file: { file_data: `data:application/pdf;base64,${data}`, file_url: PDF_URL } },
  ]);
  const other = convertOpenAIContentToParts([
    { type: "file", file: { file_url: "file:///tmp/q3.pdf" } },
  ]);

  assert.deepEqual(both, [{ inlineData: { mimeType: "application/pdf", data } }]);
  assert.deepEqual(other, []);
});
