/**
 * A `[1m]` suffix resolved by OmniRoute (a combo step, a client that types it) asks for
 * `context-1m-2025-08-07`. On the Claude Code wire path the executor rebuilds `anthropic-beta`,
 * so the suffix has to survive that rebuild even when the client sent its own list without it.
 */
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { CONTEXT_1M_BETA_HEADER } from "../../open-sse/services/claudeCodeCompatible.ts";

const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";
const TOOLS = [{ name: "Read", description: "Read", input_schema: { type: "object" } }];

interface Sent {
  model: string;
  suffix: boolean;
  tools?: boolean;
  clientBeta?: string;
  provider?: string;
  credentials?: Record<string, unknown>;
}

/** Runs one request with fetch mocked and counts the 1M beta in what went upstream. */
async function count1mBeta(t: TestContext, sent: Sent): Promise<number> {
  const fetchMock = t.mock.method(globalThis, "fetch", async (_url: string, _init: RequestInit) =>
    Response.json({ id: "msg_test", type: "message", role: "assistant", content: [] })
  );
  await new DefaultExecutor(sent.provider ?? "claude").execute({
    model: sent.model,
    body: {
      model: sent.model,
      max_tokens: 16,
      system: [{ type: "text", text: "You are terse." }],
      messages: [{ role: "user", content: "hi" }],
      ...(sent.tools ? { tools: TOOLS } : {}),
    },
    stream: false,
    credentials: sent.credentials ?? { accessToken: "sk-ant-oat-test" },
    clientHeaders: {
      "user-agent": "claude-cli/2.1.337 (external, cli)",
      "x-app": "cli",
      "anthropic-beta": sent.clientBeta ?? CLIENT_BETA,
    },
    extendedContext: sent.suffix,
  });
  // The first OAuth request of a process also looks the account up: count the messages calls only.
  const calls = fetchMock.mock.calls.map((call) => call.arguments);
  const messages = calls.filter(([url]) => String(url).includes("/messages"));
  assert.equal(messages.length, 1);
  const headers = new Headers(messages[0][1].headers);
  const betas = (headers.get("anthropic-beta") ?? "").split(",").map((beta) => beta.trim());
  return betas.filter((beta) => beta === CONTEXT_1M_BETA_HEADER).length;
}

for (const model of ["claude-opus-4-6", "claude-sonnet-4-6"]) {
  test(`${model}[1m] keeps the 1M beta when the client did not send it`, async (t) => {
    assert.equal(await count1mBeta(t, { model, suffix: true }), 1);
  });

  test(`${model} without the suffix does not gain the 1M beta`, async (t) => {
    assert.equal(await count1mBeta(t, { model, suffix: false }), 0);
  });

  test(`${model}[1m] sends the 1M beta once when the client sent it too`, async (t) => {
    const clientBeta = `${CLIENT_BETA},${CONTEXT_1M_BETA_HEADER}`;
    assert.equal(await count1mBeta(t, { model, suffix: true, clientBeta }), 1);
  });
}

test("a tool-carrying Sonnet [1m] request keeps the 1M beta", async (t) => {
  assert.equal(await count1mBeta(t, { model: "claude-sonnet-4-6", suffix: true, tools: true }), 1);
});

test("Haiku never gets the 1M beta, whatever the suffix says", async (t) => {
  assert.equal(await count1mBeta(t, { model: "claude-haiku-4-5-20251001", suffix: true }), 0);
});

for (const context1m of [true, false]) {
  test(`a relay follows its own context1m=${context1m} setting, not the suffix`, async (t) => {
    const sent = {
      model: "claude-sonnet-4-6",
      suffix: true,
      provider: "anthropic-compatible-cc-test",
      credentials: {
        apiKey: "relay-key",
        providerSpecificData: {
          ccSessionId: "session-1",
          baseUrl: "https://cc-proxy.example.test/v1",
          requestDefaults: { context1m, redactThinking: true },
        },
      },
    };
    assert.equal(await count1mBeta(t, sent), context1m ? 1 : 0);
  });
}
