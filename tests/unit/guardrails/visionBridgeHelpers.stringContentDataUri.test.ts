import test from "node:test";
import assert from "node:assert/strict";
import {
  extractImageParts,
  replaceImageParts,
  type RequestBody,
  type RequestMessage,
} from "@/lib/guardrails/visionBridgeHelpers";
import { detectMediaParts } from "../../../open-sse/utils/mediaParts.ts";
import { deriveRequestCompatibilityRequirements } from "../../../open-sse/services/combo/comboStructure.ts";

const RED_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const BLUE_PIXEL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNgYAAAAAMAASsJTYQAAAAASUVORK5CYII=";
const REMOTE_IMAGE = "https://example.com/remote.png";

function buildBody(messages: RequestMessage[]): RequestBody {
  return { model: "opencode-go/deepseek-v4.1-flash", messages };
}

test("detectMediaParts reports image data URI held in tool string content", () => {
  assert.deepStrictEqual(detectMediaParts([{ role: "tool", content: RED_PIXEL }]), [
    {
      kind: "image",
      ref: RED_PIXEL,
      messageIndex: 0,
      partIndex: 0,
      nested: false,
      path: [],
      shape: "data_uri_string",
    },
  ]);
});

test("extractImageParts extracts tool string content image data URI", () => {
  assert.deepStrictEqual(
    extractImageParts([{ role: "tool", content: RED_PIXEL }]),
    [{ messageIndex: 0, partIndex: 0, imageUrl: RED_PIXEL, imageType: "image_url" }]
  );
});

test("extractImageParts extracts user string content image data URI", () => {
  assert.deepStrictEqual(extractImageParts([{ role: "user", content: BLUE_PIXEL }]), [
    { messageIndex: 0, partIndex: 0, imageUrl: BLUE_PIXEL, imageType: "image_url" },
  ]);
});

test("replaceImageParts replaces tool string content image data URI with its description", () => {
  const body = buildBody([{ role: "tool", content: RED_PIXEL }]);
  const replaced = replaceImageParts(body, ["[Image 1]: a red pixel"]);
  assert.strictEqual(replaced.messages?.[0]?.content, "[Image 1]: a red pixel");
  assert.strictEqual(body.messages?.[0]?.content, RED_PIXEL);
});

test("replaceImageParts keeps tool string content for a null description", () => {
  const body = buildBody([{ role: "tool", content: RED_PIXEL }]);
  const replaced = replaceImageParts(body, [null]);
  assert.strictEqual(replaced.messages?.[0]?.content, RED_PIXEL);
});

test("extractImageParts ignores non-image tool string data URI", () => {
  assert.deepStrictEqual(
    extractImageParts([{ role: "tool", content: "data:audio/mpeg;base64,QUJD" }]),
    []
  );
});

test("mixed array images and tool string data URI keep document order and clear vision requirement", () => {
  const messages: RequestMessage[] = [
    {
      role: "user",
      content: [
        { type: "text", text: "Compare" },
        { type: "image_url", image_url: { url: BLUE_PIXEL } },
      ],
    },
    { role: "tool", content: RED_PIXEL },
    {
      role: "user",
      content: [{ type: "image_url", image_url: { url: REMOTE_IMAGE } }],
    },
  ];
  assert.deepStrictEqual(
    extractImageParts(messages).map(({ messageIndex, partIndex, imageUrl }) => ({
      messageIndex,
      partIndex,
      imageUrl,
    })),
    [
      { messageIndex: 0, partIndex: 1, imageUrl: BLUE_PIXEL },
      { messageIndex: 1, partIndex: 0, imageUrl: RED_PIXEL },
      { messageIndex: 2, partIndex: 0, imageUrl: REMOTE_IMAGE },
    ]
  );
  const body = buildBody(messages);
  assert.strictEqual(deriveRequestCompatibilityRequirements(body).requiresVision, true);
  const replaced = replaceImageParts(body, [
    "[Image 1]: a blue pixel",
    "[Image 2]: a red pixel",
    "[Image 3]: a remote image",
  ]);
  assert.deepStrictEqual(replaced.messages?.[0]?.content, [
    { type: "text", text: "Compare" },
    { type: "text", text: "[Image 1]: a blue pixel" },
  ]);
  assert.strictEqual(replaced.messages?.[1]?.content, "[Image 2]: a red pixel");
  assert.deepStrictEqual(replaced.messages?.[2]?.content, [
    { type: "text", text: "[Image 3]: a remote image" },
  ]);
  assert.strictEqual(deriveRequestCompatibilityRequirements(replaced).requiresVision, false);
});
