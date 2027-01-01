/**
 * An image sent as plain message text (`content: "data:image/png;base64,..."`) is described
 * like any other image. Text that only starts with, or goes on after, such an address is the
 * user's own text and must reach the model unchanged.
 */
import test from "node:test";
import assert from "node:assert/strict";

import type { GuardrailContext } from "../../../src/lib/guardrails/base.ts";

const { VisionBridgeGuardrail } = await import("../../../src/lib/guardrails/visionBridge.ts");
const { ensureBase64ImagesForClaudeWire, extractImageParts, replaceImageParts } =
  await import("../../../src/lib/guardrails/visionBridgeHelpers.ts");
const { resetDbInstance } = await import("../../../src/lib/db/core.ts");

test.after(() => resetDbInstance());

const PNG =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
const IMAGE = `data:image/png;base64,${PNG}`;
const DESCRIPTION = "[Image 1]: a red pixel";

type Body = { model: string; messages: Array<{ role: string; content: unknown }> };

async function runBridge(
  body: Body,
  extraDeps: Record<string, unknown> = {},
  settings: Record<string, unknown> = {},
  apiKeyInfo?: Record<string, unknown>
) {
  const described: string[] = [];
  const prompts: string[] = [];
  const guardrail = new VisionBridgeGuardrail({
    deps: {
      getSettings: async () => ({
        modalityBridgeVisionEnabled: true,
        modalityBridgeVisionMode: "describe",
        modalityBridgeVisionModel: "openai/gpt-4o-mini",
        modalityBridgeCacheEnabled: false,
        ...settings,
      }),
      hasUsableCredentials: async () => true,
      callVisionModel: async (ref: string, config: { prompt: string }) => {
        described.push(ref);
        prompts.push(config.prompt);
        return "a red pixel";
      },
      ...extraDeps,
    },
  });
  const result = await guardrail.preCall(body, {
    model: body.model,
    apiKeyInfo,
    log: { debug() {}, info() {}, warn() {} },
  } as GuardrailContext);
  const sent = (result.modifiedPayload ?? body) as Body;
  const { block, meta } = result;
  return { described, prompts, block, meta, model: sent.model, messages: sent.messages };
}

/** A combo in which no model reads images: the default mode moves its images to a vision model. */
const TEXT_COMBO = {
  resolveComboVisionDecision: async () => "no-vision",
  hasUsableCredentials: async (model: string) => model !== "text-combo",
};

for (const role of ["tool", "user"]) {
  test(`a ${role} message that is one image is described`, async () => {
    const { described, messages } = await runBridge({
      model: "glm/glm-5.3",
      messages: [
        { role: "user", content: "Read it." },
        { role, content: `${IMAGE}\n` },
      ],
    });
    assert.deepEqual(described, [IMAGE]);
    assert.equal(messages[1].content, DESCRIPTION);
  });

  for (const [name, content] of [
    ["a question after the image", `${IMAGE}\nWhat is wrong with this icon?`],
    ["a sentence about a data URI", "data:image/png is not loading on my page. Why?"],
    ["a file that starts with an SVG", "data:image/svg+xml,%3Csvg/%3E\nbuild finished"],
    ["an image quoted in a line of CSS", `background: url(${IMAGE})`],
  ]) {
    test(`${name} stays as text in a ${role} message`, async () => {
      const { described, messages } = await runBridge({
        model: "glm/glm-5.3",
        messages: [{ role, content }],
      });
      assert.deepEqual(described, []);
      assert.equal(messages[0].content, content);
    });
  }
}

test("a message that starts with 'Data:' does not stop an auto route from describing images", async () => {
  for (const content of ["Data: 31/12/2026, team meeting", "data: [DONE]"]) {
    const { described } = await runBridge(
      {
        model: "auto",
        messages: [
          { role: "user", content },
          { role: "user", content: [{ type: "image_url", image_url: { url: IMAGE } }] },
        ],
      },
      {
        planAutoRouteImages: async () => ({
          reader: "bridge",
          describers: [{ model: "openai/gpt-4o-mini" }],
        }),
      }
    );
    assert.deepEqual(described, [IMAGE], content);
  }
});

for (const settings of [
  { modalityBridgeVisionMode: "auto" },
  { modalityBridgeVisionMode: "auto", visionBridgeRerouteTextOnly: true },
]) {
  test(`a text image is described, not moved to a vision model as text: ${JSON.stringify(settings)}`, async () => {
    const { described, meta, model, messages } = await runBridge(
      { model: "text-combo", messages: [{ role: "tool", content: IMAGE }] },
      TEXT_COMBO,
      settings
    );
    assert.deepEqual(described, [IMAGE]);
    assert.equal(meta?.rerouted, undefined);
    assert.equal(model, "text-combo");
    assert.equal(messages[0].content, DESCRIPTION);
  });
}

test("reroute mode, which never describes, leaves a text image as it came", async () => {
  const body = { model: "text-combo", messages: [{ role: "tool", content: IMAGE }] };
  const { described, model, messages } = await runBridge(body, TEXT_COMBO, {
    modalityBridgeVisionMode: "reroute",
  });
  assert.deepEqual(described, []);
  assert.equal(model, "text-combo");
  assert.deepEqual(messages, body.messages);
});

test("a request that also has an image part still goes to a vision model", async () => {
  const { described, meta } = await runBridge(
    {
      model: "text-combo",
      messages: [
        { role: "user", content: [{ type: "image_url", image_url: { url: IMAGE } }] },
        { role: "tool", content: IMAGE },
      ],
    },
    TEXT_COMBO,
    { modalityBridgeVisionMode: "auto" }
  );
  assert.deepEqual(described, []);
  assert.equal(meta?.rerouted, true);
  assert.equal(meta?.imagesKept, 1);
});

test("an auto route describes a text image even when it has models that read images", async () => {
  const { described, messages } = await runBridge(
    { model: "auto", messages: [{ role: "tool", content: IMAGE }] },
    {
      planAutoRouteImages: async (_route: string, query: { alwaysDescribe?: boolean }) =>
        query.alwaysDescribe
          ? { reader: "bridge", describers: [{ model: "openai/gpt-4o-mini" }] }
          : { reader: "route" },
    },
    { modalityBridgeVisionMode: "auto", visionBridgeRerouteTextOnly: true }
  );
  assert.deepEqual(described, [IMAGE]);
  assert.equal(messages[0].content, DESCRIPTION);
});

test("a key that may not use a vision model still sends a text image as text", async () => {
  const { block, described, messages } = await runBridge(
    { model: "glm/glm-5.3", messages: [{ role: "tool", content: IMAGE }] },
    {},
    { modalityBridgeVisionMode: "auto" },
    { id: "restricted-key", allowedQuotas: ["pool-1"] }
  );
  assert.equal(block, false);
  assert.deepEqual(described, []);
  assert.equal(messages[0].content, IMAGE);
});

test("the vision model gets the user's question, not the text of the image", async () => {
  const { prompts } = await runBridge({
    model: "glm/glm-5.3",
    messages: [
      { role: "user", content: "What does the chart say?" },
      { role: "user", content: IMAGE },
    ],
  });
  assert.equal(prompts.length, 1);
  assert.match(prompts[0], /What does the chart say\?/);
  assert.doesNotMatch(prompts[0], /base64/);
});

test("a remote image after a text image is still inlined for Claude-format targets", async () => {
  const body = {
    messages: [
      { role: "tool", content: IMAGE },
      {
        role: "user",
        content: [
          { type: "image_url" as const, image_url: { url: "https://93.184.216.34/remote.png" } },
        ],
      },
    ],
  };
  const result = await ensureBase64ImagesForClaudeWire(
    body,
    "zai/glm-5",
    async () =>
      new Response(new Uint8Array(Buffer.from(PNG, "base64")), {
        headers: { "content-type": "image/png" },
      })
  );
  assert.equal(result.messages?.[0].content, IMAGE);
  assert.deepEqual(result.messages?.[1].content, [
    { type: "image_url", image_url: { url: IMAGE } },
  ]);
});

test("a Responses body without messages passes through for Claude-format targets", async () => {
  const body = { input: [{ role: "user", content: IMAGE }] };
  assert.equal(await ensureBase64ImagesForClaudeWire(body, "zai/glm-5"), body);
});

test("a list of plain strings follows the same rule", () => {
  const messages = [{ role: "user", content: [IMAGE, `${IMAGE} and a question`] as never }];
  assert.deepEqual(
    extractImageParts(messages).map((part) => part.partIndex),
    [0]
  );
  const replaced = replaceImageParts({ messages }, [DESCRIPTION]);
  assert.deepEqual(replaced.messages?.[0].content, [
    { type: "text", text: DESCRIPTION },
    `${IMAGE} and a question`,
  ]);
});
