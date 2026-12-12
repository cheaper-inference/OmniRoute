import assert from "node:assert/strict";
import { test } from "node:test";
import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { stripUnsupportedParams } from "../../open-sse/translator/paramSupport.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

const model = "nvidia/nemotron-3-ultra-550b-a55b";

test.after(() => resetDbInstance());

test("NVIDIA Chat Completions drops top-level text from the outbound JSON", async () => {
  const messages = [{ role: "user", content: [{ type: "text", text: "Hello" }] }];
  const body = { model, messages, text: "Unsupported top-level field" };
  const sent: { url: string; body: Record<string, unknown> }[] = [];
  const executor = new (class extends DefaultExecutor {
    protected override async dispatchRequest(url: string, init: RequestInit): Promise<Response> {
      assert.equal(typeof init.body, "string");
      sent.push({ url, body: JSON.parse(String(init.body)) });
      return Response.json({ choices: [] });
    }
  })("nvidia");

  const result = await executor.execute({
    model,
    body,
    stream: false,
    credentials: { apiKey: "test-key" },
  });

  assert.equal(result.response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(new URL(sent[0].url).pathname, "/v1/chat/completions");
  assert.equal(sent[0].body.model, model);
  assert.deepEqual(sent[0].body.messages, messages);
  assert.equal(Object.hasOwn(sent[0].body, "text"), false, "outbound JSON still contains text");
});

test("parameter filtering preserves text outside NVIDIA Chat Completions", () => {
  const responses = { input: "Hello", text: { format: { type: "text" } } };
  const otherProvider = { messages: [{ role: "user", content: "Hello" }], text: "extra" };

  assert.deepEqual(stripUnsupportedParams("nvidia", model, structuredClone(responses)), responses);
  assert.deepEqual(
    stripUnsupportedParams("openrouter", model, structuredClone(otherProvider)),
    otherProvider
  );
});
