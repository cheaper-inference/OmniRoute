import { describe, it } from "node:test";
import assert from "node:assert/strict";

const mod = await import("../../open-sse/executors/v0-vercel-web.ts");

describe("V0VercelWebExecutor", () => {
  it("can be instantiated", () => {
    const executor = new mod.V0VercelWebExecutor();
    assert.ok(executor);
  });

  const input = {
    model: "v0-default",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: "" },
    signal: null,
    log: null,
  };

  it("returns 502 on fetch failure", async (t) => {
    t.mock.method(globalThis, "fetch", async () => {
      throw new Error("offline");
    });
    const result = await new mod.V0VercelWebExecutor().execute(input);
    assert.equal(result.response.status, 502);
    assert.ok(result.url.includes("v0.dev"));
  });

  it("keeps both delta channels across split lines and skips malformed and empty events", async (t) => {
    const body = new ReadableStream({
      start(controller) {
        const encoder = new TextEncoder();
        controller.enqueue(
          encoder.encode(
            'event: message\ndata: {broken\ndata: {"choices":[{"delta":{}}]}\ndata: {"choi'
          )
        );
        controller.enqueue(
          encoder.encode(
            'ces":[{"delta":{"reasoning_content":"notes","content":"answer","role":"assistant"}}]}\n'
          )
        );
        controller.close();
      },
    });
    t.mock.method(globalThis, "fetch", async () => new Response(body));
    const result = await new mod.V0VercelWebExecutor().execute({ ...input, stream: true });
    const frames = (await result.response.text()).trim().split("\n\n");
    assert.equal(frames.length, 2);
    assert.equal(frames[1], "data: [DONE]");
    const chunk = JSON.parse(frames[0].slice(6));
    assert.deepEqual(chunk.choices[0].delta, { reasoning_content: "notes", content: "answer" });
    assert.equal(chunk.model, input.model);
  });
});
