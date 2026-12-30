/**
 * A `[1m]` suffix on a combo step asks for `context-1m-2025-08-07`. (On a model typed by the client,
 * or behind an alias, the suffix is removed before the executor and does not get here.) On the Claude Code wire path the executor rebuilds `anthropic-beta`,
 * so the suffix has to survive that rebuild even when the client sent its own list without it.
 */
import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { DefaultExecutor } from "../../open-sse/executors/default.ts";
import { CONTEXT_1M_BETA_HEADER } from "../../open-sse/services/claudeCodeCompatible.ts";

const CLIENT_BETA = "claude-code-20250219,interleaved-thinking-2025-05-14";
const SONNET = "claude-sonnet-4-6";
const OPUS = "claude-opus-4-6";
const TOOLS = [{ name: "Read", description: "Read", input_schema: { type: "object" } }];

interface Sent {
  model: string;
  suffix: boolean;
  tools?: boolean;
  clientBeta?: string;
  provider?: string;
  credentials?: Record<string, unknown>;
  log?: { info: (tag: string, line: string) => void };
}

const subscription = (providerSpecificData: Record<string, unknown> = {}) => ({
  accessToken: "sk-ant-oat-test",
  providerSpecificData,
});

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
    credentials: sent.credentials ?? subscription({ blockExtraUsage: false }),
    clientHeaders: {
      "user-agent": "claude-cli/2.1.337 (external, cli)",
      "x-app": "cli",
      "anthropic-beta": sent.clientBeta ?? CLIENT_BETA,
    },
    extendedContext: sent.suffix,
    log: sent.log,
  });
  // The first OAuth request of a process also looks the account up: count the messages calls only.
  const calls = fetchMock.mock.calls.map((call) => call.arguments);
  const messages = calls.filter(([url]) => String(url).includes("/messages"));
  assert.equal(messages.length, 1);
  const headers = new Headers(messages[0][1].headers);
  const betas = (headers.get("anthropic-beta") ?? "").split(",").map((beta) => beta.trim());
  return betas.filter((beta) => beta === CONTEXT_1M_BETA_HEADER).length;
}

for (const model of [OPUS, SONNET]) {
  test(`${model}[1m] keeps the 1M beta when the client did not send it`, async (t) => {
    assert.equal(await count1mBeta(t, { model, suffix: true }), 1);
  });

  // With tools, Opus gets the beta from selectBetaFlags(), suffix or not.
  test(`${model} without the suffix or tools does not gain the 1M beta`, async (t) => {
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

const PRO = { organizationType: "claude_pro" };
const MAX = { organizationType: "claude_max" };
// [case, model, what the connection stores, 1M betas sent]. Extra usage is blocked by default.
const BLOCK_CASES: Array<[string, string, Record<string, unknown>, number]> = [
  ["Sonnet on Max", SONNET, MAX, 0],
  ["Sonnet on an unknown plan", SONNET, {}, 0],
  ["Sonnet on Max with extra usage allowed", SONNET, { ...MAX, blockExtraUsage: false }, 1],
  ["Opus on Pro", OPUS, PRO, 0],
  ["Opus on Pro, plan read from the login", OPUS, { plan: "pro" }, 0],
  ["Opus on Pro with extra usage allowed", OPUS, { ...PRO, blockExtraUsage: false }, 1],
  ["Opus on Max", OPUS, MAX, 1],
  ["Opus on an account that moved from Pro to Max", OPUS, { ...MAX, plan: "pro" }, 1],
  ["Opus on Team", OPUS, { organizationType: "claude_team" }, 1],
  ["Opus on Enterprise", OPUS, { organizationType: "claude_enterprise" }, 1],
  ["Opus on Max, plan from an imported file", OPUS, { subscriptionType: "max" }, 1],
  ["Opus on Max, plan only in the tier", OPUS, { rateLimitTier: "default_claude_max_5x" }, 1],
  [
    "Opus on Pro with an older Max tier",
    OPUS,
    { ...PRO, rateLimitTier: "default_claude_max_5x" },
    0,
  ],
  ["Opus on a tier that names no plan", OPUS, { rateLimitTier: "default_claude_ai" }, 0],
  ["Opus on an unknown plan", OPUS, {}, 0],
  ["Opus on an unknown plan with extra usage allowed", OPUS, { blockExtraUsage: false }, 1],
  ["Opus 4.7, 1M included, on Pro", "claude-opus-4-7", PRO, 1],
];

for (const [name, model, stored, expected] of BLOCK_CASES) {
  test(`[1m] and "Block extra Claude usage": ${name} sends ${expected}`, async (t) => {
    const credentials = subscription(stored);
    assert.equal(await count1mBeta(t, { model, suffix: true, credentials }), expected);
  });
}

test("the block leaves API keys and a beta the client sent alone", async (t) => {
  const apiKey = { apiKey: "sk-ant-api-test", providerSpecificData: {} };
  assert.equal(await count1mBeta(t, { model: SONNET, suffix: true, credentials: apiKey }), 1);
  t.mock.restoreAll();
  const clientBeta = `${CLIENT_BETA},${CONTEXT_1M_BETA_HEADER}`;
  const credentials = subscription();
  assert.equal(await count1mBeta(t, { model: SONNET, suffix: true, clientBeta, credentials }), 1);
});

test("the log says why the suffix was ignored and which option changes it", async (t) => {
  const lines: string[] = [];
  const log = { info: (_tag: string, line: string) => lines.push(line) };
  await count1mBeta(t, { model: SONNET, suffix: true, credentials: subscription(), log });
  const about1m = lines.filter((line) => line.includes("[1m]"));
  assert.equal(about1m.length, 1);
  assert.match(about1m[0], /usage credits.*"Block extra Claude usage" on/);
});
