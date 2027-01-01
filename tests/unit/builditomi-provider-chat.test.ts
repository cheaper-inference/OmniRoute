// A Messages request and an upstream refusal, through handleChatCore with a mocked fetch.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-builditomi-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

interface Sent {
  url: string;
  authorization: string | null;
  body: Record<string, unknown>;
}

async function ask(status: number, reply: unknown) {
  const sent: Sent[] = [];
  globalThis.fetch = (async (url: string | URL | Request, init?: RequestInit) => {
    sent.push({
      url: String(url),
      authorization: new Headers(init?.headers).get("authorization"),
      body: JSON.parse(String(init?.body)),
    });
    return Response.json(reply, { status });
  }) as typeof fetch;

  const body = {
    model: "arka-1.3-max",
    max_tokens: 300,
    stream: false,
    system: "Be brief.",
    messages: [{ role: "user", content: "Read notes.txt." }],
    tools: [
      {
        name: "read_file",
        description: "Read a file",
        input_schema: { type: "object", properties: { path: { type: "string" } } },
      },
    ],
  };
  const silent = { debug() {}, info() {}, warn() {}, error() {} };
  const result = await handleChatCore({
    body: structuredClone(body),
    modelInfo: { provider: "builditomi", model: "arka-1.3-max", extendedContext: false },
    credentials: { apiKey: "test-key", providerSpecificData: {} },
    log: silent,
    clientRawRequest: {
      endpoint: "/v1/messages",
      body: structuredClone(body),
      headers: new Headers({ accept: "application/json" }),
    },
    connectionId: "builditomi-conn",
  } as unknown as Parameters<typeof handleChatCore>[0]);
  return { sent, result };
}

test("a Messages request reaches BuildItOmi as chat completions and comes back as Messages", async () => {
  const { sent, result } = await ask(200, {
    id: "chatcmpl-1",
    object: "chat.completion",
    created: 1,
    model: "arka-1.3-max",
    choices: [
      {
        index: 0,
        message: {
          role: "assistant",
          content: null,
          tool_calls: [
            {
              id: "call_1",
              type: "function",
              function: { name: "read_file", arguments: '{"path":"notes.txt"}' },
            },
          ],
        },
        finish_reason: "tool_calls",
      },
    ],
    usage: { prompt_tokens: 20, completion_tokens: 5, total_tokens: 25 },
  });

  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, "https://api.builditomi.com/v1/chat/completions");
  assert.equal(sent[0].authorization, "Bearer test-key");
  assert.equal(sent[0].body.model, "arka-1.3-max");
  assert.deepEqual(
    (sent[0].body.messages as Array<{ role: string }>).map((m) => m.role),
    ["system", "user"]
  );

  assert.equal(result.success, true);
  const message = await (result as { response: Response }).response.json();
  assert.equal(message.type, "message");
  assert.equal(message.stop_reason, "tool_use");
  const call = message.content.find((block: { type: string }) => block.type === "tool_use");
  assert.equal(call.name, "read_file");
  assert.deepEqual(call.input, { path: "notes.txt" });
});

test("a key that BuildItOmi rejects is reported as 401", async () => {
  const { sent, result } = await ask(401, {
    error: {
      message: "Missing or invalid API key.",
      type: "authentication_error",
      code: "invalid_api_key",
    },
  });

  assert.equal(sent.length, 1);
  assert.equal(result.success, false);
  assert.equal((result as { status: number }).status, 401);
  assert.match(String((result as { error: unknown }).error), /invalid API key/i);
});
