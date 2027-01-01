import test from "node:test";
import assert from "node:assert/strict";

const { createChatPipelineHarness } = await import("../integration/_chatPipelineHarness.ts");
const { parseSSEToOpenAIResponse } = await import("../../open-sse/handlers/sseParser.ts");
const harness = await createChatPipelineHarness("buffered-reply-whitespace");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");

const chunk = (delta: object, finish: string | null = null) =>
  `data: ${JSON.stringify({
    id: "x",
    object: "chat.completion.chunk",
    model: "gpt-4o-mini",
    choices: [{ index: 0, delta, finish_reason: finish }],
  })}\n\n`;

const sse = (...parts: string[]) => `${parts.join("")}data: [DONE]\n\n`;

test.after(async () => {
  await harness.cleanup();
});

// Chat Completions clients are not used here: the response sanitizer trims their replies.
test("a non-stream Messages request keeps the indent of a reply that arrives as a stream", async () => {
  await harness.resetStorage();
  await harness.seedConnection("openai", { apiKey: "sk-test-0000" });
  globalThis.fetch = async () =>
    new Response(
      sse(
        chunk({ role: "assistant", content: "    indented first line\n" }),
        chunk({ content: "    second line  \n" }, "stop")
      ),
      { status: 200, headers: { "Content-Type": "text/event-stream" } }
    );

  const response = await POST(
    harness.buildRequest({
      url: "http://localhost/v1/messages",
      body: {
        model: "openai/gpt-4o-mini",
        stream: false,
        max_tokens: 64,
        messages: [{ role: "user", content: "hi" }],
      },
    })
  );
  const body = await response.json();

  assert.equal(response.status, 200, JSON.stringify(body));
  assert.equal(body.content[0].text, "    indented first line\n    second line  \n");
});

test("a reply that holds only whitespace stays empty", () => {
  const parsed = parseSSEToOpenAIResponse(
    sse(chunk({ role: "assistant", content: "\n\n" }, "stop")),
    "gpt-4o-mini"
  );
  assert.equal(parsed.choices[0].message.content, "");
});
