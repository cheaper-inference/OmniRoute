import test from "node:test";
import assert from "node:assert/strict";
import { Buffer } from "node:buffer";

// A Gemini client can send a document by URL (fileData.fileUri). The Gemini → OpenAI translator
// keeps that URL in `file.file_data`, the convention the Claude translator already reads as a
// document URL. The ChatGPT Web and Gemini Web readers wrapped every `file_data` that was not a
// data URL as base64, so the URL became an invalid attachment. They now fetch an http(s) URL
// there the way they fetch `file_url`, through the SSRF-guarded media fetcher.
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { extractChatGptWebAttachmentSources, resolveChatGptWebAttachments } =
  await import("../../open-sse/utils/chatgptWebAttachments.ts");
const { extractGeminiWebAttachments, resolveGeminiWebAttachments } =
  await import("../../open-sse/executors/gemini-web/attachments.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");

// translateRequest reads model-compat overrides from SQLite (getModelPreserveVideoUrl).
test.after(() => {
  resetDbInstance();
});

type Part = { type?: string; source?: unknown; image_url?: { url?: string } };
type Message = { role?: string; content?: unknown };
type FetchCall = { url: string; options: Record<string, unknown> };

const PDF_URL = "https://example.com/reports/q3.pdf";
const PDF_BYTES = Buffer.from("%PDF-1.4\n%test\n");

function geminiBody(fileData: Record<string, unknown>) {
  return { contents: [{ role: "user", parts: [{ text: "Summarize this" }, { fileData }] }] };
}

function translate(
  target: string,
  model: string,
  fileData: Record<string, unknown>,
  provider: string
) {
  return translateRequest(
    FORMATS.GEMINI,
    target,
    model,
    geminiBody(fileData),
    false,
    null,
    provider
  ) as {
    messages?: Message[];
  };
}

function toOpenAI(fileData: Record<string, unknown>, provider: string) {
  return translate(FORMATS.OPENAI, "gpt-4o", fileData, provider);
}

function contentParts(body: { messages?: Message[] }): Part[] {
  return (body.messages ?? []).flatMap((message) =>
    Array.isArray(message.content) ? (message.content as Part[]) : []
  );
}

function pdfFetcher(calls: FetchCall[]) {
  return (async (url: string, options: Record<string, unknown>) => {
    calls.push({ url, options });
    return { buffer: PDF_BYTES, contentType: "application/pdf", url };
  }) as never;
}

function assertGuardedFetch(calls: FetchCall[]) {
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, PDF_URL);
  assert.equal(calls[0].options.guard, "public-only");
  assert.equal(calls[0].options.pinDns, true);
}

test("Gemini → Claude keeps a fileData document URL as a Claude document URL", () => {
  const body = translate(
    FORMATS.CLAUDE,
    "claude-sonnet-4-5",
    { mimeType: "application/pdf", fileUri: PDF_URL },
    "claude"
  );
  const documents = contentParts(body).filter((part) => part?.type === "document");
  assert.deepEqual(
    documents.map((part) => part.source),
    [{ type: "url", url: PDF_URL }]
  );
});

test("ChatGPT Web fetches a document URL sent in file_data through the guarded fetcher", async () => {
  const body = toOpenAI({ mimeType: "application/pdf", fileUri: PDF_URL }, "chatgpt-web");
  const sources = extractChatGptWebAttachmentSources(body.messages ?? []);
  assert.deepEqual(
    sources.map(({ kind, ref }) => ({ kind, ref })),
    [{ kind: "file", ref: PDF_URL }]
  );

  const calls: FetchCall[] = [];
  const [file] = await resolveChatGptWebAttachments(sources, {
    fetchRemoteMedia: pdfFetcher(calls),
  });
  assertGuardedFetch(calls);
  assert.equal(file.mimeType, "application/pdf");
  assert.deepEqual(file.data, PDF_BYTES);
});

test("Gemini Web fetches a document URL sent in file_data through the guarded fetcher", async () => {
  const body = toOpenAI({ mimeType: "application/pdf", fileUri: PDF_URL }, "gemini-web");
  const sources = extractGeminiWebAttachments(body.messages ?? []);
  assert.deepEqual(
    sources.map((source) => source.ref),
    [PDF_URL]
  );

  const calls: FetchCall[] = [];
  const [file] = await resolveGeminiWebAttachments(sources, {
    fetchRemoteMedia: pdfFetcher(calls),
  });
  assertGuardedFetch(calls);
  assert.equal(file.mimeType, "application/pdf");
  assert.deepEqual(file.data, PDF_BYTES);
});

test("raw base64 in file_data still becomes a data URL in both web readers", () => {
  // "httpsAAA" is valid base64: only a real http(s):// prefix marks a URL.
  const encoded = [PDF_BYTES.toString("base64"), "httpsAAA"];
  const messages = [
    {
      role: "user",
      content: encoded.map((fileData) => ({
        type: "file",
        file: { filename: "q3.pdf", file_data: fileData, mime_type: "application/pdf" },
      })),
    },
  ];
  const expected = encoded.map((fileData) => `data:application/pdf;base64,${fileData}`);
  assert.deepEqual(
    extractChatGptWebAttachmentSources(messages).map((source) => source.ref),
    expected
  );
  assert.deepEqual(
    extractGeminiWebAttachments(messages).map((source) => source.ref),
    expected
  );
});

test("an image sent by URL in Gemini fileData keeps its image_url", () => {
  const url = "https://example.com/chart.png";
  const parts = contentParts(toOpenAI({ mimeType: "image/png", fileUri: url }, "openai"));
  const image = parts.find((part) => part?.type === "image_url");
  assert.ok(image, "the image must map to image_url");
  assert.equal(image.image_url?.url, url);
});
