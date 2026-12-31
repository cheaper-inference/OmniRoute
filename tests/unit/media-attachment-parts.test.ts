import assert from "node:assert/strict";
import test from "node:test";

import { inspectAttachmentPart } from "../../open-sse/utils/mediaAttachmentParts.ts";

test("Gemini inline metadata takes precedence while primitive carriers fall back to file data", () => {
  const file_data = { mime_type: "video/mp4", file_uri: "clip" };
  for (const inlineData of [null, "ignored", true, 3, {}]) {
    assert.deepEqual(inspectAttachmentPart({ inlineData, file_data }), {
      kind: "video",
      ref: "clip",
      shape: "file_part",
    });
  }
  assert.deepEqual(
    inspectAttachmentPart({ inlineData: { mimeType: "audio/wav", data: 42 }, file_data }),
    { kind: "audio", ref: "", shape: "file_part" }
  );
});

test("extracted text remains text unless the file also carries a reference", () => {
  const file = { text: "extracted", filename: "report.pdf" };
  assert.equal(inspectAttachmentPart({ type: "file", file }), null);
  assert.deepEqual(inspectAttachmentPart({ type: "file", file: { ...file, file_id: "report" } }), {
    kind: "document",
    ref: "report",
    shape: "file_part",
  });
});
