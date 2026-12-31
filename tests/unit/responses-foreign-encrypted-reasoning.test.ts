/**
 * A client that switches models mid-session (Codex CLI) sends the old model's reasoning items along.
 * Their `encrypted_content` belongs to the account that produced it, so OpenAI's API and other
 * Responses endpoints answer 400 `invalid_encrypted_content`. The request is resent once without it.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-foreign-reasoning-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { applyHistoryRecovery, reapplyDroppedHistory } =
  await import("../../open-sse/executors/base/historyRecovery.ts");

const originalFetch = globalThis.fetch;
test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Item = Record<string, unknown>;
type Reply = { status: number; error?: Record<string, unknown> };

const OTHER_ACCOUNT: Reply = {
  status: 400,
  error: {
    message:
      "The encrypted content gAAA... could not be verified. Reason: Encrypted content organization_id did not match the target organization.",
    type: "invalid_request_error",
    param: null,
    code: "invalid_encrypted_content",
  },
};
const NO_CODE: Reply = {
  status: 400,
  error: {
    message: "The encrypted content gAAA... could not be verified.",
    type: "invalid_request_error",
    param: null,
    code: null,
  },
};
const OK: Reply = { status: 200 };

const history = (reasoning: Item): Item[] => [
  { type: "message", role: "user", content: [{ type: "input_text", text: "first question" }] },
  { type: "reasoning", id: "rs_1", encrypted_content: "gAAA-other-account", ...reasoning },
  { type: "function_call", call_id: "call_1", name: "shell", arguments: "{}" },
  { type: "function_call_output", call_id: "call_1", output: "tool output" },
  { type: "message", role: "user", content: [{ type: "input_text", text: "second question" }] },
];

async function send(provider: string, replies: Reply[], reasoning: Item = { summary: [] }) {
  const sent: { input: Item[] }[] = [];
  globalThis.fetch = (async (_url: unknown, init: RequestInit = {}) => {
    sent.push(JSON.parse(String(init.body)));
    const { status, error } = replies[Math.min(sent.length - 1, replies.length - 1)];
    return Response.json(error ? { error } : { id: "resp_1", output: [] }, { status });
  }) as typeof fetch;
  try {
    const result = await new DefaultExecutor(provider).execute({
      model: "gpt-5.4",
      body: { model: "gpt-5.4", input: history(reasoning) },
      stream: false,
      credentials: {
        apiKey: "test-key",
        providerSpecificData: { baseUrl: "https://relay.example/v1", apiType: "responses" },
      },
    } as Parameters<InstanceType<typeof DefaultExecutor>["execute"]>[0]);
    return { sent, status: (result as { response: Response }).response.status };
  } finally {
    globalThis.fetch = originalFetch;
  }
}

const types = (input: Item[]) => input.map((item) => item.type);

for (const [provider, refusal] of [
  ["openai", OTHER_ACCOUNT],
  ["openai-compatible-responses-relay", NO_CODE],
] as const) {
  test(`${provider}: resends once without another account's encrypted reasoning`, async () => {
    const { sent, status } = await send(provider, [refusal, OK]);
    assert.equal(status, 200);
    assert.equal(sent.length, 2);
    assert.equal(sent[0].input[1].encrypted_content, "gAAA-other-account");
    assert.deepEqual(types(sent[1].input), [
      "message",
      "function_call",
      "function_call_output",
      "message",
    ]);
  });
}

test("a readable summary stays when only the encrypted part goes", async () => {
  const summary = [{ type: "summary_text", text: "looked at the files" }];
  const { sent } = await send("openai", [OTHER_ACCOUNT, OK], { summary });
  assert.deepEqual(sent[1].input[1], { type: "reasoning", summary });
});

test("no second resend, and no resend for another 400", async () => {
  const refusedTwice = await send("openai", [OTHER_ACCOUNT]);
  assert.deepEqual([refusedTwice.sent.length, refusedTwice.status], [2, 400]);

  const other = { status: 400, error: { message: "Invalid value: 'x'.", code: "invalid_value" } };
  const unrelated = await send("openai", [other]);
  assert.deepEqual([unrelated.sent.length, unrelated.status], [1, 400]);
});

test("a re-run stays without it, and Codex keeps its own resend", async () => {
  const body = { input: history({ summary: [] }) };
  const rerun = reapplyDroppedHistory(body, new Set(["encrypted_reasoning"])) as typeof body;
  assert.equal(types(rerun.input).includes("reasoning"), false);
  assert.equal(body.input.length, 5);

  const response = Response.json({ error: OTHER_ACCOUNT.error }, { status: 400 });
  const codex = await applyHistoryRecovery({
    response,
    url: "https://chatgpt.example/responses",
    provider: "codex",
    body,
    fetchOptions: {},
    fetchFn: async () => assert.fail("must not resend"),
    serializeBody: JSON.stringify,
    dropped: new Set(),
  });
  assert.equal(codex.response, response);
});
