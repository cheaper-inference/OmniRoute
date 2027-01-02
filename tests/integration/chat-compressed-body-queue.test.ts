// Compressed chat requests through the route while all decode turns are taken.
import test from "node:test";
import assert from "node:assert/strict";
import zlib from "node:zlib";

import "../_setup/isolateDataDir.ts";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

// Read once, when the admission module loads.
process.env.OMNIROUTE_CHAT_ADMISSION_QUEUE_MS = "200";
const harness = await createChatPipelineHarness("chat-compressed-body-queue");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const { getProcessStore } = await import("../../src/shared/utils/processSingleton.ts");

test.after(harness.cleanup);

const send = (content: string, signal?: AbortSignal) =>
  new Request("http://localhost/v1/chat/completions", {
    method: "POST",
    signal,
    headers: {
      "content-type": "application/json",
      "content-encoding": "gzip",
      "x-omniroute-no-cache": "true",
    },
    body: zlib.gzipSync(
      JSON.stringify({
        model: "openai/gpt-4o-mini",
        stream: true,
        messages: [{ role: "user", content }],
      })
    ),
  });

const chunk = `data: ${JSON.stringify({
  id: "chatcmpl_queue",
  object: "chat.completion.chunk",
  model: "gpt-4o-mini",
  choices: [{ index: 0, delta: { content: "from upstream" }, finish_reason: "stop" }],
})}\n\ndata: [DONE]\n\n`;

test("a small body is answered at once; a large one gets the retryable 503 after queueMs", async (t) => {
  await harness.resetStorage();
  await harness.seedConnection("openai");
  t.mock.method(
    globalThis,
    "fetch",
    async () => new Response(chunk, { headers: { "content-type": "text/event-stream" } })
  );
  const turns = getProcessStore<{ tryAcquireHeavy(): { release(): void } | null }>(
    "chatAdmission.decodeTurns",
    () => {
      throw new Error("the admission module made no decode turns");
    }
  );
  const taken = Array.from({ length: 4 }, () => turns.tryAcquireHeavy());
  t.after(() => taken.forEach((turn) => turn?.release()));
  assert.ok(taken.every(Boolean));

  const small = await POST(send("hi"));
  const smallText = await small.text();
  assert.equal(small.status, 200, smallText);
  assert.match(smallText, /from upstream[\s\S]*\[DONE\]/);

  const large = "word ".repeat(60 * 1024);
  const busy = await POST(send(large));
  assert.equal(busy.status, 503);
  assert.ok(Number(busy.headers.get("retry-after")) >= 1);
  assert.match(await busy.text(), /chat_admission_busy/);

  const client = new AbortController();
  const gone = POST(send(large, client.signal));
  setTimeout(() => client.abort(), 20);
  assert.equal((await gone).status, 499);

  taken.forEach((turn) => turn?.release());
  const served = await POST(send(large));
  const servedText = await served.text();
  assert.equal(served.status, 200, servedText.slice(0, 500));
  assert.match(servedText, /from upstream[\s\S]*\[DONE\]/);
});
