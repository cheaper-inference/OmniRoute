import assert from "node:assert/strict";
import test from "node:test";

import { antigravityBodyToMessages, historyKey } from "../../open-sse/services/agyPromptRender.ts";

function render(...parts: unknown[]) {
  return antigravityBodyToMessages({ request: { contents: [{ role: "user", parts }] } }).messages;
}

import { withTransport } from "./agy-acp-fake.ts";

const data = "dGVzdA==";
const uri = "https://example.com/images/photo.jpg?size=large";
const link = { type: "resource_link", uri, name: "photo.jpg", mimeType: "image/jpeg" };

for (const [mimeType, type] of [
  ["image/png", "image"],
  ["audio/wav", "audio"],
  ["application/zip", "unsupported"],
]) {
  test(`ACP renders inline ${mimeType} as ${type}`, () => {
    assert.deepEqual(render({ inlineData: { mimeType, data } }), [
      { role: "user", parts: [{ type, mimeType, ...(type !== "unsupported" ? { data } : {}) }] },
    ]);
  });
}

test("ACP retains inline documents and nested tool-result media", () => {
  const inlineData = { mimeType: "application/pdf", data };
  const response = { result: "text" };
  const parts = render({ functionResponse: { id: "doc", response, parts: [{ inlineData }] } })[0]
    .parts;
  assert.equal(parts[0].type, "text");
  const attachment = parts[1];
  assert.ok(attachment.type === "resource");
  assert.equal(attachment.resource.blob, data);
  assert.equal(attachment.resource.mimeType, inlineData.mimeType);
  assert.deepEqual(render({ image_url: { url: `data:image/png;base64,${data}` } })[0].parts, [
    { type: "image", mimeType: "image/png", data },
  ]);
});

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

for (const resumed of [false, true]) {
  test(`ACP rejects unsupported inline replay before prompting (resumed=${resumed})`, async () => {
    await withTransport("happy", async ({ run, log }) => {
      const conversationId = "attachment-replay";
      const text = (value: string) => ({ type: "text" as const, text: value });
      const initial = { role: "user" as const, parts: [text("first")] };
      const prefix = resumed
        ? [
            initial,
            {
              role: "assistant" as const,
              parts: [text((await run({ conversationId, messages: [initial] })).text)],
            },
          ]
        : [];
      const parts = [text("next")];
      const history = (attachment: typeof link | { type: "unsupported"; mimeType: string }) => [
        ...prefix,
        { role: "user" as const, parts: [text("with attachment"), attachment] },
        { role: "assistant" as const, parts: [text("prior reply")] },
        { role: "user" as const, parts },
      ];
      await assert.rejects(
        run({
          conversationId,
          parts,
          messages: history({ type: "unsupported", mimeType: "application/pdf" }),
        }),
        {
          status: 400,
          message: /inline application\/pdf/,
        }
      );
      const promptCount = () => log().filter((entry) => entry.event === "prompt-parts");
      assert.equal(promptCount().length, Number(resumed));
      assert.equal((await run({ conversationId, parts, messages: history(link) })).text, "hello");
      assert.ok(
        (promptCount().at(-1)?.parts as unknown[]).some(
          (part) => typeof part === "object" && part !== null && "uri" in part && part.uri === uri
        )
      );
    });
  });
}
