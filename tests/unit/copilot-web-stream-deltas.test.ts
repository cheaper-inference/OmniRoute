import assert from "node:assert/strict";
import test from "node:test";

import { resetDbInstance } from "../../src/lib/db/core.ts";
import { CopilotWebExecutor } from "../../open-sse/executors/copilot-web.ts";

test.after(() => resetDbInstance());

test("Copilot streams ordered deltas and exactly one terminal frame", async (t) => {
  const url = "https://example.test/asset";
  let closed = false;
  class Socket {
    onmessage?: (event: MessageEvent) => void;

    constructor() {
      queueMicrotask(() => {
        for (const event of [
          { event: "appendText", text: "" },
          { event: "appendText", text: "first" },
          { event: "chainOfThought", text: "plan" },
          { event: "replaceText", text: "last" },
          { event: "imageGenerated", url },
          { event: "citation", url },
          { event: "suggestedFollowups", suggestions: ["a", "b"] },
          { event: "done" },
        ]) {
          this.onmessage?.(new MessageEvent("message", { data: JSON.stringify(event) }));
        }
      });
    }

    close() {
      closed = true;
    }
  }

  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "WebSocket")!;
  t.after(() => {
    Object.defineProperty(globalThis, "WebSocket", descriptor);
  });
  Object.defineProperty(globalThis, "WebSocket", { configurable: true, value: Socket });
  const stream = await new CopilotWebExecutor()["wsChat"]("conversation", "hello", "chat");
  const frames = (await new Response(stream).text()).split("\n\n");
  assert.equal(closed, true);
  assert.deepEqual(frames.splice(-2), ["data: [DONE]", ""]);
  const choices = frames.map((frame) => {
    assert.ok(frame.startsWith("data: "));
    const chunk = JSON.parse(frame.slice(6));
    assert.match(chunk.id, /^chatcmpl-copilot-\d+$/);
    assert.equal(chunk.object, "chat.completion.chunk");
    assert.equal(chunk.model, "copilot");
    assert.ok(Number.isInteger(chunk.created));
    assert.equal(chunk.choices.length, 1);
    return chunk.choices[0];
  });
  const deltas = [
    { content: "first" },
    { reasoning_content: "plan" },
    { content: "last" },
    { content: [{ type: "image_url", image_url: { url, detail: "auto" } }] },
    { annotations: [{ type: "url_citation", url_citation: { url, title: url } }] },
    { content: "\n\n**Suggested follow-ups:**\n- a\n- b" },
  ];
  assert.deepEqual(choices, [
    ...deltas.map((delta) => ({ index: 0, delta, finish_reason: null })),
    { index: 0, delta: {}, finish_reason: "stop" },
  ]);
});
