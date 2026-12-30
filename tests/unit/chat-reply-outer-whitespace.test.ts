import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("reply-whitespace");
const { buildOpenAIResponse, buildRequest, handleChat, resetStorage, seedConnection } = harness;

test.beforeEach(async () => {
  await resetStorage();
  await seedConnection("openai", { apiKey: "sk-test-0000" });
});
test.after(async () => {
  await harness.cleanup();
});

async function reply(text: string) {
  globalThis.fetch = async () => buildOpenAIResponse(text);
  const response = await handleChat(
    buildRequest({
      body: {
        model: "openai/gpt-4o-mini",
        messages: [{ role: "user", content: "Show the line." }],
        stream: false,
      },
    })
  );
  assert.equal(response.status, 200);
  const body = (await response.json()) as { choices: Array<{ message: { content: string } }> };
  return body.choices[0].message.content;
}

test("a non-stream reply keeps its leading indent and its final newline", async () => {
  assert.equal(await reply("    return 1\n"), "    return 1\n");
});

test("a removed tool envelope still leaves no whitespace at the ends", async () => {
  const leaked = 'Done.\n\nto=functions.run  {"command":"pwd"}\n';
  assert.equal(await reply(leaked), "Done.");
});

test("a reply of whitespace only still counts as empty", async () => {
  const { sanitizeOpenAIResponse } = await import("../../open-sse/handlers/responseSanitizer.ts");
  const clean = sanitizeOpenAIResponse({
    choices: [{ index: 0, message: { role: "assistant", content: " \n\t\n" } }],
  }) as { choices: Array<{ message: { content: string } }> };
  assert.equal(clean.choices[0].message.content, "");
});
