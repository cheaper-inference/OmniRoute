// A client that sends its own `anthropic-beta` list decides whether Opus asks for the 1M window.
// A combo step marked `[1m]` asks for it too, so the step keeps the window it had before.
import test from "node:test";
import assert from "node:assert/strict";
import { createChatPipelineHarness } from "./_chatPipelineHarness.ts";

const h = await createChatPipelineHarness("claude-combo-step-1m-window");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");

const CONTEXT_1M = "context-1m-2025-08-07";
const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";

test.beforeEach(() => h.resetStorage());
test.after(() => h.cleanup());

/** Sends one request through a combo with this single step and returns the betas that left. */
async function betasSentFor(step: string, clientBeta: string | null) {
  await createProviderConnection({
    provider: "claude",
    authType: "oauth",
    name: "subscription",
    accessToken: "sk-ant-oat-test",
    expiresAt: new Date(Date.now() + 3_600_000).toISOString(),
    isActive: true,
    testStatus: "active",
  });
  const { key } = await h.seedApiKey();
  await createCombo({ name: "long-context", strategy: "priority", models: [step] });
  const sent: string[] = [];
  globalThis.fetch = (async (input: unknown, init?: RequestInit) => {
    const url = String(input instanceof Request ? input.url : input);
    if (!url.includes("/v1/messages")) return Response.json({});
    sent.push(new Headers(init?.headers).get("anthropic-beta") ?? "");
    return h.buildClaudeResponse();
  }) as typeof fetch;
  const response = await h.handleChat(
    h.buildRequest({
      url: "http://localhost/v1/messages",
      authKey: key,
      headers: {
        "anthropic-version": "2023-06-01",
        ...(clientBeta === null ? {} : { "anthropic-beta": clientBeta }),
      },
      body: {
        model: "long-context",
        max_tokens: 64,
        stream: false,
        system: "You are a coding agent.",
        messages: [{ role: "user", content: "hi" }],
        tools: [{ name: "read_file", description: "x", input_schema: { type: "object" } }],
      },
    })
  );
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  return sent[0].split(",").map((beta) => beta.trim());
}

const countOf1m = (betas: string[]) => betas.filter((beta) => beta === CONTEXT_1M).length;

for (const [name, clientBeta] of [
  ["did not ask for it", CLIENT_BETA],
  ["asked for it too", `${CLIENT_BETA},${CONTEXT_1M}`],
  ["sends no list", null],
] as const) {
  test(`an Opus 4.6 step marked [1m] keeps the 1M window when the client ${name}`, async () => {
    assert.equal(countOf1m(await betasSentFor("claude/claude-opus-4-6[1m]", clientBeta)), 1);
  });
}

test("an Opus 4.6 step without the mark follows the client", async () => {
  assert.equal(countOf1m(await betasSentFor("claude/claude-opus-4-6", CLIENT_BETA)), 0);
});

// On a subscription, the 1M window of Sonnet 4.6 spends usage credits.
test("a Sonnet 4.6 step marked [1m] does not start asking for the 1M window", async () => {
  assert.equal(countOf1m(await betasSentFor("claude/claude-sonnet-4-6[1m]", CLIENT_BETA)), 0);
});
