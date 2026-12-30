import assert from "node:assert/strict";
import { test } from "node:test";

import { encodeSelectedImageBody } from "../../open-sse/utils/cursorAgentProtobuf/imageEncoding";
import {
  decodeFields,
  decodeStringField,
  findField,
} from "../../open-sse/utils/cursorAgentProtobuf/wire";

const image = { uuid: "sample", data: Buffer.from([1, 2, 3]) };

test("encodeSelectedImageBody normalizes the attachment extension and preserves the MIME field", () => {
  for (const [mimeType, extension] of [
    ["image/jpeg", "jpg"],
    ["IMAGE/JPG", "jpg"],
    ["image/gif", "gif"],
    ["image/WebP", "webp"],
    ["image/unknown", "png"],
  ]) {
    const body = encodeSelectedImageBody({ ...image, mimeType });
    assert.equal(decodeStringField(body, 3), "attachment-sample." + extension, mimeType);
    assert.equal(decodeStringField(body, 7), mimeType);
  }
});

test("encodeSelectedImageBody omits the entire dimension field when either side is unusable", () => {
  for (const dimensions of [
    { width: 32 },
    { height: 24 },
    { width: Number.NaN, height: 24 },
    { width: 32, height: Number.POSITIVE_INFINITY },
    { width: 32, height: -1 },
  ]) {
    const body = encodeSelectedImageBody({ ...image, ...dimensions });
    assert.equal(findField(decodeFields(body), 4), undefined);
    assert.equal(decodeStringField(body, 3), "attachment-sample.png");
  }
});
