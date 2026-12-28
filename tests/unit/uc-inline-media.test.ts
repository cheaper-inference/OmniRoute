import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import test from "node:test";

import { extractCurrentTurnMedia } from "../../open-sse/executors/uc/media.ts";

test("extractCurrentTurnMedia separates remote images from inline bytes despite invalid parts", () => {
  const content = [
    null,
    "caption",
    { type: "image_url", image_url: {} },
    { image_url: "data:image/png,%ZZ" },
    { image_url: "https://example.org/a.png" },
    { image_url: "data:image/svg+xml,%3Csvg%2F%3E" },
    { image_url: { url: "http://example.org/b.png" } },
  ];
  assert.deepEqual(
    extractCurrentTurnMedia([
      { role: "user", content },
      { role: "assistant", content: "ok" },
    ]),
    {
      inline: [{ contentType: "image/svg+xml", bytes: Buffer.from("<svg/>") }],
      remoteImageUrls: ["https://example.org/a.png", "http://example.org/b.png"],
    }
  );
  assert.deepEqual(extractCurrentTurnMedia([{ role: "assistant", content }]), {
    inline: [],
    remoteImageUrls: [],
  });
});

test("extractCurrentTurnMedia infers file types and preserves attachment order across formats", () => {
  const content = [
    { type: "file", file: { filename: "report.CSV", file_data: "YQ==" } },
    { type: "file", file: { file_data: "Yg==" } },
    { type: "input_file", file_data: "data:text/plain,hello%20world" },
    { type: "input_file", file_data: "Yw==" },
    { type: "document", source: { type: "base64", data: "ZA==" } },
  ];
  const { inline } = extractCurrentTurnMedia([{ role: "user", content }]);
  assert.deepEqual(
    inline.map(({ contentType, bytes }) => [contentType, bytes.toString()]),
    [
      ["text/csv", "a"],
      ["application/octet-stream", "b"],
      ["text/plain", "hello world"],
      ["application/octet-stream", "c"],
      ["application/pdf", "d"],
    ]
  );
});

test("extractCurrentTurnMedia skips empty file payloads and references without bytes", () => {
  const content = [
    { type: "file", file: { file_id: "ref" } },
    { type: "file", file: { file_data: "" } },
    { type: "input_file", file_data: "" },
    { type: "document", source: { data: "" } },
  ];
  assert.deepEqual(extractCurrentTurnMedia([{ role: "user", content }]), {
    inline: [],
    remoteImageUrls: [],
  });
});
