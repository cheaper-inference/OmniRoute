import test from "node:test";
import assert from "node:assert/strict";

import { FORMATS } from "../../open-sse/translator/formats.ts";
import { initTranslators } from "../../open-sse/translator/index.ts";
import { createSSEStream } from "../../open-sse/utils/stream.ts";
import { createStreamController, pipeWithDisconnect } from "../../open-sse/utils/streamHandler.ts";

initTranslators();

const encoder = new TextEncoder();

// CLOVA Studio v3 names each frame on its own `event:` line; the JSON on the
// `data:` line does not repeat the event name.
const clovaFrame = (event: string, payload: unknown) =>
  `id: clova-req-1\nevent: ${event}\ndata: ${JSON.stringify(payload)}\n\n`;

const token = (content: string) =>
  clovaFrame("token", {
    message: { role: "assistant", content },
    finishReason: null,
    created: 1766188800,
    seed: 7,
    usage: null,
  });

const result = (content: string) =>
  clovaFrame("result", {
    message: { role: "assistant", content },
    finishReason: "stop",
    created: 1766188800,
    seed: 7,
    usage: { promptTokens: 9, completionTokens: 2, totalTokens: 11 },
  });

async function clientSees(frames: string[]): Promise<string> {
  const upstream = new Response(
    new ReadableStream({
      start(controller) {
        for (const frame of frames) controller.enqueue(encoder.encode(frame));
        controller.close();
      },
    }),
    { status: 200, headers: { "content-type": "text/event-stream" } }
  );
  const body = { model: "HCX-005", messages: [{ role: "user", content: "hi" }], stream: true };
  const transform = createSSEStream({
    mode: "translate",
    targetFormat: FORMATS.CLOVA,
    sourceFormat: FORMATS.OPENAI,
    clientResponseFormat: FORMATS.OPENAI,
    provider: "clova-studio",
    model: "HCX-005",
    connectionId: "conn-clova-stream",
    body,
  });
  const controller = createStreamController({
    provider: "clova-studio",
    model: "HCX-005",
    clientResponseFormat: FORMATS.OPENAI,
  });
  return new Response(pipeWithDisconnect(upstream, transform, controller)).text();
}

function deltasIn(text: string): string {
  let out = "";
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    const chunk = JSON.parse(line.slice(6));
    out += chunk.choices?.[0]?.delta?.content ?? "";
  }
  return out;
}

test("clova stream: token frames reach an OpenAI client as text", async () => {
  const text = await clientSees([token("Hel"), token("lo"), result("Hello")]);
  assert.equal(deltasIn(text), "Hello", `client stream:\n${text}`);
});

test("clova stream: the result frame ends the stream with stop, usage and [DONE]", async () => {
  const text = await clientSees([token("Hel"), token("lo"), result("Hello")]);
  assert.match(text, /"finish_reason":"stop"/, `client stream:\n${text}`);
  assert.match(text, /"total_tokens":11/, `client stream:\n${text}`);
  assert.match(text, /\[DONE\]/);
  assert.doesNotMatch(text, /"error"/, `client stream:\n${text}`);
});
