/**
 * An image description asked of Claude Haiku 5.5 must come back in one call.
 *
 * Haiku 5.5 reasons by default and its reasoning counts toward `max_tokens`. When it used the whole
 * limit the text came back empty, and the bridge paid Haiku 4.5, ten times the price, for a second
 * call. This runs the bridge against the real chat route: only the Anthropic API is a stand-in.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

for (const name of ["OPENAI_API_KEY", "ANTHROPIC_API_KEY", "ANTHROPIC_API_URL"]) {
  delete process.env[name];
}

const harness = await createChatPipelineHarness("vision-bridge-haiku");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { callVisionModel } = await import("../../src/lib/guardrails/visionBridgeHelpers.ts");

const HAIKU = "anthropic/claude-haiku-5-5";
const IMAGE = "data:image/png;base64,iVBORw0KGgo=";

type AnthropicBody = { model: string; max_tokens?: number; thinking?: { type?: string } };

test.after(async () => {
  await harness.cleanup();
});

test("Haiku 5.5 describes an image through the chat route without spending the limit on reasoning", async () => {
  await harness.resetStorage();
  await harness.seedConnection("anthropic", { apiKey: "stub-dashboard-anthropic" });

  const sent: AnthropicBody[] = [];
  globalThis.fetch = (async (_url: string | URL | Request, init?: RequestInit) => {
    const body = JSON.parse(String(init?.body)) as AnthropicBody;
    sent.push(body);
    const reasons = body.model === "claude-haiku-5-5" && body.thinking?.type !== "disabled";
    return Response.json({
      id: "msg_1",
      type: "message",
      role: "assistant",
      model: body.model,
      content: reasons
        ? [{ type: "thinking", thinking: "", signature: "c3R1Yg==" }]
        : [{ type: "text", text: `described by ${body.model}` }],
      stop_reason: reasons ? "max_tokens" : "end_turn",
      usage: { input_tokens: 1000, output_tokens: reasons ? 300 : 20 },
    });
  }) as typeof fetch;

  const description = await callVisionModel(IMAGE, {
    model: HAIKU,
    prompt: "Describe this image",
    timeoutMs: 30_000,
    maxImages: 1,
    fetchImpl: ((url: string | URL | Request, init?: RequestInit) =>
      POST(new Request(url, init))) as typeof fetch,
  });

  assert.equal(description, "described by claude-haiku-5-5");
  assert.deepEqual(
    sent.map(({ model, max_tokens, thinking }) => ({ model, max_tokens, thinking })),
    [{ model: "claude-haiku-5-5", max_tokens: 300, thinking: { type: "disabled" } }]
  );
});
