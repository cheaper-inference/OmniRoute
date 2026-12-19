import test from "node:test";
import assert from "node:assert/strict";

import { XaiExecutor } from "../../open-sse/executors/xai.ts";
import { CodexExecutor } from "../../open-sse/executors/codex.ts";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";

type Rec = Record<string, unknown>;

// 1x1 synthetic payloads; only the media type in the data URL matters here.
const dataUrl = (mime: string) => `data:${mime};base64,AAAA`;
const PNG = dataUrl("image/png");
const GIF = dataUrl("image/gif");
const SVG = dataUrl("image/svg+xml");

const chatImage = (url: string) => ({ type: "image_url", image_url: { url } });
const chatMessages = (url: string) => [
  { role: "system", content: "synthetic" },
  {
    role: "user",
    content: [{ type: "text", text: "what is this?" }, chatImage(url), chatImage(PNG)],
  },
];

function userParts(body: Rec): Rec[] {
  const items = (body.messages ?? body.input) as Array<{ role: string; content: unknown }>;
  const user = items.filter((m) => m.role === "user").at(-1)!;
  return user.content as Rec[];
}

function assertPlaceholder(part: Rec, mime: string, target: string): void {
  assert.ok(part.type === "text" || part.type === "input_text", `placeholder type ${part.type}`);
  const text = String(part.text);
  assert.ok(text.includes(mime), `placeholder names ${mime}: ${text}`);
  assert.ok(text.includes(target), `placeholder names ${target}: ${text}`);
  assert.doesNotMatch(text, /AAAA/, "the image bytes must not be echoed");
}

const xaiChat = (messages: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.3",
    { model: "grok-4.3", messages: structuredClone(messages) },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
const xaiResponses = (input: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.3",
    { model: "grok-4.3", input: structuredClone(input) },
    false,
    { apiKey: "synthetic", requestEndpointPath: "/v1/responses" }
  ) as Rec;
const xaiChatToResponses = (messages: unknown[]) =>
  new XaiExecutor("xai").transformRequest(
    "grok-4.6",
    { model: "grok-4.6", messages: structuredClone(messages) },
    false,
    { apiKey: "synthetic" }
  ) as Rec;

// ── xAI: png, jpeg and webp only ────────────────────────────────────────────────────
for (const [label, run] of [
  ["chat", (url: string) => xaiChat(chatMessages(url))],
  ["chat converted to responses", (url: string) => xaiChatToResponses(chatMessages(url))],
  [
    "responses",
    (url: string) =>
      xaiResponses([
        {
          role: "user",
          content: [
            { type: "input_text", text: "what is this?" },
            { type: "input_image", image_url: url },
            { type: "input_image", image_url: PNG },
          ],
        },
      ]),
  ],
] as const) {
  test(`xAI ${label}: a GIF or SVG data URL becomes a text note, a PNG stays`, () => {
    for (const [url, mime] of [
      [GIF, "image/gif"],
      [SVG, "image/svg+xml"],
      [dataUrl("image/bmp"), "image/bmp"],
      [dataUrl("image/tiff"), "image/tiff"],
    ] as const) {
      const parts = userParts(run(url));
      assert.equal(parts.length, 3, mime);
      assertPlaceholder(parts[1], mime, "xai");
      const kept = JSON.stringify(parts[2]);
      assert.match(kept, /data:image\/png/, "the PNG part is untouched");
      assert.equal(JSON.stringify(parts).includes(url), false, `${mime} bytes left in the body`);
    }
  });

  test(`xAI ${label}: png, jpeg, jpg and webp data URLs pass unchanged, in any case`, () => {
    for (const mime of ["image/png", "image/jpeg", "image/jpg", "image/webp", "IMAGE/PNG"]) {
      const url = dataUrl(mime);
      const text = JSON.stringify(userParts(run(url)));
      assert.ok(text.includes(url), `${mime} was changed`);
    }
  });
}

test("xAI: an http image URL is left to the provider", () => {
  const url = "https://example.invalid/pic.gif";
  assert.ok(JSON.stringify(userParts(xaiChat(chatMessages(url)))).includes(url));
});

test("xAI: the filter preserves text-only content after Chat translation", () => {
  const messages = [{ role: "user", content: "plain text" }];
  assert.deepEqual(userParts(xaiChat(messages)), [{ type: "input_text", text: "plain text" }]);
});

test("xAI: two calls, the second with one more turn, replace the same image with the same note", () => {
  const first = xaiChat(chatMessages(GIF)) as { input: unknown[] };
  const second = xaiChat([
    ...chatMessages(GIF),
    { role: "assistant", content: "a gif" },
    { role: "user", content: "and now?" },
  ]) as { input: unknown[] };
  assert.ok(first.input[0]);
  assert.deepEqual(first.input[0], second.input[0]);
});

// ── OpenAI and Codex: png, jpeg, gif and webp ───────────────────────────────────────
const openaiChat = (url: string) =>
  new DefaultExecutor("openai").transformRequest(
    "gpt-4.1",
    { model: "gpt-4.1", messages: chatMessages(url) },
    false,
    { apiKey: "synthetic" }
  ) as Rec;
const codexResponses = (url: string) =>
  new CodexExecutor().transformRequest(
    "gpt-5.6-sol",
    {
      model: "gpt-5.6-sol",
      input: [
        {
          type: "message",
          role: "user",
          content: [
            { type: "input_text", text: "what is this?" },
            { type: "input_image", image_url: url },
            { type: "input_image", image_url: PNG },
          ],
        },
      ],
    },
    true,
    { apiKey: "synthetic", providerSpecificData: {} }
  ) as Rec;

for (const [label, run, target] of [
  ["OpenAI chat", openaiChat, "openai"],
  ["Codex responses", codexResponses, "codex"],
] as const) {
  test(`${label}: svg, bmp and tiff data URLs become a text note`, () => {
    for (const [url, mime] of [
      [SVG, "image/svg+xml"],
      [dataUrl("image/bmp"), "image/bmp"],
      [dataUrl("image/tiff"), "image/tiff"],
    ] as const) {
      const parts = userParts(run(url));
      assert.equal(parts.length, 3, mime);
      assertPlaceholder(parts[1], mime, target);
      assert.equal(JSON.stringify(parts).includes(url), false, `${mime} bytes left in the body`);
    }
  });

  test(`${label}: png, jpeg, gif and webp data URLs pass unchanged`, () => {
    for (const mime of ["image/png", "image/jpeg", "image/gif", "image/webp"]) {
      const url = dataUrl(mime);
      assert.ok(JSON.stringify(userParts(run(url))).includes(url), `${mime} was changed`);
    }
  });
}

test("Codex: a body with no images is not rewritten by the filter", () => {
  const input = [
    { type: "message", role: "user", content: [{ type: "input_text", text: "plain text" }] },
  ];
  const out = new CodexExecutor().transformRequest(
    "gpt-5.6-sol",
    { model: "gpt-5.6-sol", input: structuredClone(input) },
    true,
    { apiKey: "synthetic", providerSpecificData: {} }
  ) as { input: Array<{ role: string; content: unknown }> };
  const user = out.input.find((item) => item.role === "user");
  assert.deepEqual(user?.content, input[0].content);
});

test("other targets are not filtered: a GIF or SVG data URL reaches groq unchanged", () => {
  for (const url of [GIF, SVG]) {
    const out = new DefaultExecutor("groq").transformRequest(
      "m",
      { model: "m", messages: chatMessages(url) },
      false,
      { apiKey: "synthetic" }
    ) as Rec;
    assert.ok(JSON.stringify(userParts(out)).includes(url));
  }
});
