/**
 * A2A 1.0 clients send the role as `ROLE_USER` or `ROLE_AGENT`, and A2A 0.3 clients as `user` or
 * `agent`. The skills and the providers expect the Chat roles `user` and `assistant`.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { NextRequest } from "next/server";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "a2a-role-names-"));
process.env.DATA_DIR = dataDir;
delete process.env.OMNIROUTE_API_KEY;

const core = await import("../../src/lib/db/core.ts");
const settingsDb = await import("../../src/lib/db/settings.ts");
const route = await import("../../src/app/a2a/route.ts");
await import("../../open-sse/translator/bootstrap.ts");
const { translateRequest } = await import("../../open-sse/translator/index.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");

await settingsDb.updateSettings({ a2aEnabled: true });

type Message = { role: string; content: unknown };

let sent: Message[] = [];
const originalFetch = globalThis.fetch;
// The smart-routing skill posts the task messages to the chat endpoint of this server.
globalThis.fetch = async (_url, init) => {
  sent = (JSON.parse(String(init?.body)) as { messages: Message[] }).messages;
  return Response.json({ choices: [{ message: { content: "ok" } }] });
};

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true });
});

async function send(params: Record<string, unknown>): Promise<Message[]> {
  sent = [];
  const request = new Request("http://localhost/a2a", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: "1",
      method: "message/send",
      params: { skill: "smart-routing", ...params },
    }),
  }) as unknown as NextRequest;
  const response = await route.POST(request);
  assert.equal(response.status, 200);
  return sent;
}

test("A2A 1.0 role names in messages[] are sent as user and assistant", async () => {
  const messages = await send({
    messages: [
      { role: "ROLE_USER", content: "question" },
      { role: "ROLE_AGENT", content: "answer" },
      { role: "system", content: "note" },
    ],
  });

  assert.deepEqual(
    messages.map((message) => message.role),
    ["user", "assistant", "system"]
  );
});

for (const target of [FORMATS.CLAUDE, FORMATS.GEMINI]) {
  test(`the ${target} body keeps the agent turn of an A2A 0.3 history`, async () => {
    const messages = await send({
      messages: [
        { role: "user", content: "question" },
        { role: "agent", content: "answer" },
        { role: "user", content: "follow-up" },
      ],
    });

    const body = translateRequest(FORMATS.OPENAI, target, "test-model", { messages }, false);

    assert.equal(messages[1].role, "assistant");
    assert.match(JSON.stringify(body), /"text":"answer"/);
  });

  test(`the text of an A2A 1.0 message with parts reaches a ${target} body`, async () => {
    const messages = await send({ message: { role: "ROLE_USER", parts: [{ text: "question" }] } });

    const body = translateRequest(FORMATS.OPENAI, target, "test-model", { messages }, false);

    assert.equal(messages[0].role, "user");
    assert.match(JSON.stringify(body), /"text":"question"/);
  });
}
