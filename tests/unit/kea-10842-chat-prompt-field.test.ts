import test from "node:test";
import assert from "node:assert/strict";

import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("kea-10842-chat-prompt-field");
const { handleChat, buildRequest, resetStorage, seedConnection, buildOpenAIResponse } = harness;

test.beforeEach(async () => {
  await resetStorage();
});

test.after(async () => {
  await harness.cleanup();
});

function captureUpstream() {
  const bodies: Record<string, unknown>[] = [];
  globalThis.fetch = async (_url, init) => {
    bodies.push(JSON.parse(String((init as RequestInit)?.body ?? "{}")));
    return buildOpenAIResponse("OK", "gpt-4o-mini");
  };
  return bodies;
}

// KEA-10842: /v1/chat/completions with only the documented `prompt` field answered 400.
test("KEA-10842: a chat request with only prompt reaches the provider as a user message", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  const bodies = captureUpstream();
  const response = await handleChat(
    buildRequest({ body: { model: "openai/gpt-4o-mini", max_tokens: 10, prompt: "Say OK." } })
  );
  assert.equal(response.status, 200, await response.clone().text());
  const sent = bodies.at(-1) as { messages?: Array<{ role: string; content: unknown }> };
  assert.equal(sent?.messages?.at(-1)?.role, "user");
  assert.match(JSON.stringify(sent?.messages?.at(-1)?.content), /Say OK\./);
});

test("KEA-10842: a prompt array reaches Bifrost as one newline-joined user message", async (t) => {
  const env = process.env;
  process.env = {
    ...env,
    OMNIROUTE_RELAY_BACKEND: "bifrost",
    BIFROST_BASE_URL: "http://bifrost.example.test",
    BIFROST_ENABLED: "1",
  };
  t.after(() => {
    process.env = env;
  });

  const { POST } = await import("../../src/app/api/v1/chat/completions/handler.ts");
  const bodies = captureUpstream();
  const response = await POST(
    buildRequest({ body: { model: "openai/gpt-4o-mini", prompt: ["Say OK.", "Then stop."] } })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(response.headers.get("X-Routed-By"), "bifrost");
  const sent = bodies.at(-1);
  assert.ok(sent);
  assert.deepEqual(sent.messages, [{ role: "user", content: "Say OK.\nThen stop." }]);
  assert.equal("prompt" in sent, false);
});

test("KEA-10842: invalid prompt-only requests return a clear 400 before dispatch", async () => {
  const bodies = captureUpstream();
  for (const prompt of [42, {}, ["Say OK.", 42], "", []]) {
    const response = await handleChat(
      buildRequest({ body: { model: "openai/gpt-4o-mini", prompt } })
    );
    assert.equal(response.status, 400, `prompt=${JSON.stringify(prompt)}`);
    const body = (await response.json()) as { error?: { message?: string } };
    assert.equal(body.error?.message, "prompt: Expected a non-empty string");
  }
  assert.equal(bodies.length, 0);
});

test("KEA-10842: existing messages take precedence and the prompt field stays intact", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  const bodies = captureUpstream();
  const messages = [{ role: "user", content: "Use this message." }];
  const prompt = "Keep this extra field.";
  const response = await handleChat(
    buildRequest({ body: { model: "openai/gpt-4o-mini", max_tokens: 10, messages, prompt } })
  );

  assert.equal(response.status, 200, await response.clone().text());
  const sent = bodies.at(-1);
  assert.deepEqual(sent?.messages, messages);
  assert.equal(sent?.prompt, prompt);
});

test("KEA-10842: legacy completions still coerce numeric prompts and return text completions", async () => {
  await seedConnection("openai", { apiKey: "sk-test" });
  const { POST } = await import("../../src/app/api/v1/completions/route.ts");
  const bodies = captureUpstream();
  const response = await POST(
    buildRequest({
      url: "http://localhost/v1/completions",
      body: { model: "openai/gpt-4o-mini", max_tokens: 10, prompt: 42 },
    })
  );

  assert.equal(response.status, 200, await response.clone().text());
  assert.deepEqual(bodies.at(-1)?.messages, [{ role: "user", content: "42" }]);
  const body = (await response.json()) as { object?: string; choices?: Array<{ text?: string }> };
  assert.equal(body.object, "text_completion");
  assert.equal(body.choices?.[0]?.text, "OK");
});
