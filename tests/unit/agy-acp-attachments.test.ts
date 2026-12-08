import assert from "node:assert/strict";
import test from "node:test";

import { antigravityBodyToMessages, historyKey } from "../../open-sse/services/agyPromptRender.ts";

function render(...parts: unknown[]) {
  return antigravityBodyToMessages({ request: { contents: [{ role: "user", parts }] } }).messages;
}

const data = "dGVzdA==";
const uri = "https://example.com/images/photo.jpg?size=large";
const link = { type: "resource_link", uri, name: "photo.jpg", mimeType: "image/jpeg" };

for (const [mimeType, type] of [
  ["image/png", "image"],
  ["audio/wav", "audio"],
  ["application/pdf", "unsupported"],
]) {
  test(`ACP renders inline ${mimeType} as ${type}`, () => {
    assert.deepEqual(render({ inlineData: { mimeType, data } }), [
      { role: "user", parts: [{ type, mimeType, ...(type !== "unsupported" ? { data } : {}) }] },
    ]);
  });
}

test("ACP keeps a URL image as a resource link", () => {
  assert.deepEqual(render({ fileData: { fileUri: uri, mimeType: "image/jpeg" } }), [
    { role: "user", parts: [link] },
  ]);
});

test("ACP keeps the caption with a snake-case resource link", () => {
  assert.deepEqual(
    render({ text: "Describe this" }, { file_data: { file_uri: uri, mime_type: "image/jpeg" } }),
    [{ role: "user", parts: [{ type: "text", text: "Describe this" }, link] }]
  );
});

test("ACP history detects edits to attachment bytes or metadata", () => {
  const key = (part: unknown) => historyKey(render(part));
  const audio = { mimeType: "audio/wav", data };
  assert.notEqual(key({ inlineData: audio }), key({ inlineData: { ...audio, data: "YQ==" } }));
  const file = { fileUri: uri, mimeType: "image/jpeg" };
  assert.notEqual(key({ fileData: file }), key({ fileData: { ...file, mimeType: "image/png" } }));
  assert.notEqual(
    key({ inlineData: { mimeType: "application/pdf", data } }),
    key({ inlineData: { mimeType: "application/zip", data } })
  );
});
