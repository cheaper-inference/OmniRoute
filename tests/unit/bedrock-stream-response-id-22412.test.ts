import test from "node:test";
import assert from "node:assert/strict";

import { BedrockExecutor } from "../../open-sse/executors/bedrock.ts";

const credentials = {
  apiKey: "bedrock-test-key",
  providerSpecificData: { region: "us-east-1" },
};

function parseSseChunks(text: string): Array<Record<string, unknown>> {
  const chunks: Array<Record<string, unknown>> = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("data:")) continue;
    const payload = trimmed.slice(5).trim();
    if (!payload || payload === "[DONE]") continue;
    chunks.push(JSON.parse(payload) as Record<string, unknown>);
  }
  return chunks;
}

function makeExecutor() {
  return new BedrockExecutor(() => ({
    send: async () => ({
      stream: (async function* bedrockStream() {
        yield {
          contentBlockStart: {
            contentBlockIndex: 0,
            start: { toolUse: { toolUseId: "toolu_1", name: "lookup" } },
          },
        };
        yield {
          contentBlockDelta: {
            contentBlockIndex: 0,
            delta: { toolUse: { input: '{"city":"' } },
          },
        };
        yield {
          contentBlockDelta: {
            contentBlockIndex: 0,
            delta: { toolUse: { input: 'Paris"}' } },
          },
        };
        yield { contentBlockDelta: { contentBlockIndex: 1, delta: { text: "hello" } } };
        yield { messageStop: { stopReason: "end_turn" } };
        yield { metadata: { usage: { inputTokens: 1, outputTokens: 2, totalTokens: 3 } } };
      })(),
    }),
  }));
}

async function runStream(): Promise<string[]> {
  const executor = makeExecutor();
  const result = await executor.execute({
    model: "global.amazon.ergo-1.0",
    body: { messages: [{ role: "user", content: "Hi" }], stream: true, tools: [] },
    stream: true,
    credentials,
  });
  assert.equal(result.response.status, 200);
  const chunks = parseSseChunks(await result.response.text());
  assert.ok(chunks.length > 1);
  return chunks.map((chunk) => String(chunk.id));
}

test("Bedrock streaming uses one unique chat completion id per response (#22412)", async () => {
  const first = await runStream();
  const second = await runStream();

  assert.equal(new Set(first).size, 1, "all chunks in one stream must share one id");
  assert.equal(new Set(second).size, 1, "all chunks in one stream must share one id");
  assert.match(first[0], /^chatcmpl-bedrock-[0-9a-f-]{36}$/i);
  assert.notEqual(first[0], `chatcmpl-bedrock-global.amazon.ergo-1.0`);
  assert.notEqual(first[0], second[0], "separate responses must have distinct ids");
});
