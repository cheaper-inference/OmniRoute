import assert from "node:assert/strict";
import test from "node:test";

import {
  buildWsPromptFrame,
  parseProtoFields,
  writeU24Le,
} from "../../open-sse/executors/muse-spark-web/ws-frame.ts";

test("Muse protobuf reads unsigned little-endian fields from a nonzero view offset", () => {
  const bytes = Uint8Array.of(
    0xff,
    0x09,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    0x88,
    0x15,
    0x78,
    0x56,
    0x34,
    0xf2,
    0x18,
    0xac,
    0x02,
    0x22,
    0,
    0xff
  );
  assert.deepEqual(parseProtoFields(bytes.subarray(1, -1)), [
    { number: 1, wireType: 1, value: 0x8807060504030201n },
    { number: 2, wireType: 5, value: 0xf2345678 },
    { number: 3, wireType: 0, value: 300 },
    { number: 4, wireType: 2, value: new Uint8Array() },
  ]);
});

test("Muse protobuf rejects unsupported wire types and overlong varints", () => {
  assert.throws(() => parseProtoFields(Uint8Array.of(0x0e)), /Unsupported wire type: 6/);
  assert.throws(() => parseProtoFields(new Uint8Array(10).fill(0x80)), /Varint too long/);
});

test("Muse protobuf frame length occupies exactly three bytes at the requested offset", () => {
  const buffer = new Uint8Array(5).fill(0xff);
  writeU24Le(0x123456, buffer, 1);
  assert.deepEqual(buffer, Uint8Array.of(0xff, 0x56, 0x34, 0x12, 0xff));
});

test("Muse protobuf preserves unknown fixed-width fields while updating prompt text", () => {
  const siblings = [0x19, 1, 2, 3, 4, 5, 6, 7, 0x88, 0x25, 0x78, 0x56, 0x34, 0xf2];
  const template = Buffer.from([0x12, siblings.length + 3, 0x12, 1, 65, ...siblings]);
  const frame = buildWsPromptFrame("BC", "conversation", {
    templateB64: template.toString("base64"),
    requestId: "request",
    userMessageId: "message",
    submittedMs: 1000,
    uniqueMessageId: 123,
  });
  const envelope = JSON.parse(new TextDecoder().decode(frame.subarray(8)));
  assert.deepEqual(
    Buffer.from(envelope.payload, "base64"),
    Buffer.from([0x12, siblings.length + 4, 0x12, 2, 66, 67, ...siblings])
  );
});
