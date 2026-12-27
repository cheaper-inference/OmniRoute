import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dir = await mkdtemp(join(tmpdir(), "omniroute-web-compaction-"));
process.env.DATA_DIR = dir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.REQUIRE_API_KEY = "false";

const { closeDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { waitForCallLogSaves, closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { POST } = await import("../../src/app/api/v1/chat/completions/handler.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { ChatGptWebExecutor } = await import("../../open-sse/executors/chatgpt-web.ts");

test("chat completions disclose only turns compacted by ChatGPT Web", async (t) => {
  t.after(async () => {
    await waitForCallLogSaves(10_000);
    await closeCallLogSaves(2_000);
    closeDbInstance({ checkpointMode: null });
    await rm(dir, { recursive: true, force: true, maxRetries: 5 });
  });
  const provider = "chatgpt-web";
  await createProviderConnection({
    provider,
    authType: "apikey",
    name: "compaction fixture",
    apiKey: JSON.stringify({ cookies: [], origins: [] }),
    isActive: true,
    testStatus: "active",
  });
  const prompts: string[] = [];
  const fixture = new ChatGptWebExecutor({
    createSession: async () => ({
      url: () => "https://chatgpt.com/?temporary-chat=true",
      start: async () => async () => {},
      submitPrompt: async () => "",
    }),
    runTurn: async (_session, request) => {
      prompts.push(request.prompt);
      return {
        conversationId: "conversation",
        turnExchangeId: "turn",
        text: "answer",
        status: "finished_successfully",
        endTurn: true,
      };
    },
  });
  t.mock.method(await getExecutor(provider), "execute", fixture.execute.bind(fixture));

  for (const stream of [false, true]) {
    for (const compacted of [false, true]) {
      await t.test(`${stream ? "SSE" : "JSON"} / ${compacted ? "long" : "short"}`, async () => {
        const middle = compacted ? "omit-me " + "پیام 🌍 ".repeat(4000) : "keep-me";
        const messages = [
          { role: "user", content: "Remember REF-42" },
          { role: "assistant", content: middle },
          { role: "user", content: "شماره چیست؟ 🌍" },
        ];
        const response = await POST(
          new Request("http://localhost/v1/chat/completions", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ model: "chatgpt-web/gpt-5.6-luna-free", stream, messages }),
          })
        );
        const body = await response.text();
        assert.equal(response.status, 200, body.slice(0, 500));
        if (stream) assert.match(body, /data: \[DONE\]/);
        else assert.equal(JSON.parse(body).choices[0].message.content, "answer");
        assert.equal(prompts.length, 1);
        const prompt = prompts.pop()!;
        assert.ok(prompt.length <= 24_000);
        assert.match(prompt, /Remember REF-42/);
        assert.match(prompt, /شماره چیست؟ 🌍/);
        assert.doesNotMatch(prompt, /omit-me/);
        assert.equal(prompt.includes("keep-me"), !compacted);
        assert.equal(prompt.includes("[Earlier conversation compacted:"), compacted);
        assert.equal(
          response.headers.get("X-OmniRoute-Prompt-Compacted"),
          compacted ? "true" : null
        );
      });
    }
  }
});
