import assert from "node:assert/strict";
import test from "node:test";

import { CodexCloudAgent } from "@/lib/cloudAgent/agents/codex";
import { CursorCloudAgent } from "@/lib/cloudAgent/agents/cursor";
import { DevinAgent } from "@/lib/cloudAgent/agents/devin";
import { JulesAgent } from "@/lib/cloudAgent/agents/jules";

const message = "  Keep\nformatting  ";
for (const [agent, payload] of [
  [new CodexCloudAgent(), { message }],
  [new CursorCloudAgent(), { prompt: { text: message } }],
  [new DevinAgent(), { content: message }],
  [new JulesAgent(), { prompt: message }],
] as const) {
  test(`${agent.providerId} returns a message activity only after a successful follow-up`, async (t) => {
    const credentials = { apiKey: "test" };
    let status = 204;
    t.mock.method(globalThis, "fetch", async (_url: unknown, init: RequestInit) => {
      assert.equal(init.method, "POST");
      assert.deepEqual(JSON.parse(String(init.body)), payload);
      return new Response(null, { status });
    });
    const activity = await agent.sendMessage("session-1", message, credentials);
    assert.equal(activity.type, "message");
    assert.equal(activity.content, message);
    assert.match(activity.id, /^act_/);
    assert.equal(new Date(activity.timestamp).toISOString(), activity.timestamp);
    status = 503;
    await assert.rejects(agent.sendMessage("session-1", message, credentials), /503/);
  });
}
