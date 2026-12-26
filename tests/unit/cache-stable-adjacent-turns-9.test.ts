import { after, before, test, type TestContext } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// #21057 review: send two adjacent turns through handleChatCore and the executor, with the
// hard-ceiling compaction active, and compare the bytes of the retained prefix on the wire.

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omni-cache-stable-turns-"));
process.env.DATA_DIR = dataDir;

const { ensureDbInitialized, resetDbInstance } = await import("../../src/lib/db/core.ts");
const { updateCompressionSettings } = await import("../../src/lib/db/compression.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { DefaultExecutor } = await import("../../open-sse/executors/default.ts");
const { estimateTokens } = await import("../../open-sse/services/contextManager.ts");

const provider = "openai";
const model = "gpt-4o";
const ceiling = 8192;

type Message = Record<string, unknown>;

const stablePrefix: Message[] = [
  { role: "system", content: "You are a careful refactoring assistant. Keep answers short." },
  {
    role: "user",
    content: `Initial task: refactor the parser module. ${"Context for the task. ".repeat(120)}`,
  },
];

// Long text answers: trimming tool outputs cannot shrink them, so a generic pass has to drop
// or rewrite whole turns, and its cut point moves as the conversation grows.
function exchange(index: number): Message[] {
  return [
    { role: "user", content: `Question ${index}: explain the next parser step.` },
    { role: "assistant", content: `Answer ${index}: ${"the parser step in detail ".repeat(260)}` },
  ];
}

const firstTurn: Message[] = [
  ...stablePrefix,
  { role: "assistant", content: "Understood. Starting with the tokenizer." },
  ...[1, 2, 3, 4, 5].flatMap(exchange),
  { role: "user", content: "Fix the problem." },
];
// The next turn is the first one plus one new exchange (append-only client history). Its
// long answer pushes the request further over the ceiling, so a budget-driven cut point moves.
const secondTurn: Message[] = [
  ...firstTurn,
  { role: "assistant", content: `Fixed: ${"the parser step in detail ".repeat(260)}` },
  { role: "user", content: "Check it again." },
];

const tools = [
  { type: "function", function: { name: "read_file", parameters: { type: "object" } } },
];

before(async () => {
  await ensureDbInitialized();
});

after(() => {
  resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

function setFixtureEnv(t: TestContext, key: string, value: string) {
  const previous = process.env[key];
  process.env[key] = value;
  t.after(() => {
    if (previous === undefined) delete process.env[key];
    else process.env[key] = previous;
  });
}

function captureExecutor(t: TestContext) {
  const sent: Array<{ messages: Message[] }> = [];
  t.mock.method(globalThis, "fetch", async () => {
    throw new Error("unexpected network access");
  });
  t.mock.method(
    DefaultExecutor.prototype,
    "execute",
    async ({ body }: Parameters<DefaultExecutor["execute"]>[0]) => {
      sent.push(JSON.parse(JSON.stringify(body)));
      return {
        response: Response.json({
          id: "chatcmpl-fixture",
          object: "chat.completion",
          model,
          choices: [
            { index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" },
          ],
          usage: { prompt_tokens: 4000, completion_tokens: 2, total_tokens: 4002 },
        }),
        url: "https://example.invalid/openai-fixture",
        headers: {},
        transformedBody: body,
      };
    }
  );
  return sent;
}

async function dispatch(session: string, messages: Message[]) {
  const body = { model, messages, tools, max_tokens: 128, stream: false };
  const logs: string[] = [];
  const result = await handleChatCore({
    body,
    modelInfo: { provider, model },
    credentials: { apiKey: "fixture-credential", providerSpecificData: {} },
    correlationId: session,
    log: {
      debug() {},
      info(_area: string, message: string) {
        logs.push(message);
      },
      warn() {},
      error() {},
    },
    clientRawRequest: {
      endpoint: "/v1/chat/completions",
      body: structuredClone(body),
      headers: new Headers({ "x-omniroute-session-id": session, accept: "application/json" }),
    },
  } as Parameters<typeof handleChatCore>[0]);
  assert.equal(result.response.status, 200, await result.response.text());
  return logs;
}

test("#9: adjacent turns over the hard ceiling send byte-identical retained prefixes", async (t) => {
  const sent = captureExecutor(t);
  setFixtureEnv(t, "CONTEXT_LENGTH_OPENAI", String(ceiling));
  // Prompt compression off: the reactive and last-resort passes still run.
  await updateCompressionSettings({ enabled: true, defaultMode: "off", autoTriggerTokens: 0 });
  assert.ok(estimateTokens(firstTurn) > ceiling, "turn 1 must reach the last-resort pass");

  const logs = [
    ...(await dispatch("adjacent-turns", firstTurn)),
    ...(await dispatch("adjacent-turns", secondTurn)),
  ];
  assert.equal(sent.length, 2);
  const [first, second] = sent;
  assert.ok(first.messages.length < firstTurn.length, "turn 1 must be compacted");
  assert.ok(second.messages.length < secondTurn.length, "turn 2 must be compacted");

  // Retained prefix: the leading wire messages of turn 1 that turn 2 also starts with.
  const wire = (messages: Message[]) => messages.map((message) => JSON.stringify(message));
  const firstWire = wire(first.messages);
  const secondWire = wire(second.messages);
  let common = 0;
  while (
    common < firstWire.length &&
    common < secondWire.length &&
    firstWire[common] === secondWire[common]
  ) {
    common++;
  }
  assert.ok(common >= stablePrefix.length, `only ${common} leading messages match`);
  const prefixBytes = (lines: string[]) => Buffer.from(`[${lines.slice(0, common).join(",")}]`);
  assert.ok(prefixBytes(firstWire).equals(prefixBytes(secondWire)));
  // The retained prefix is the client's own prefix, unedited.
  assert.deepEqual(first.messages.slice(0, stablePrefix.length), stablePrefix);
  // Both turns went through the hard-ceiling compaction.
  assert.equal(
    logs.filter((line) => line.startsWith("Last-resort context compaction:")).length,
    2,
    logs.join("\n")
  );
  // The newest interaction survives in both turns.
  assert.deepEqual(first.messages.at(-1), firstTurn.at(-1));
  assert.deepEqual(second.messages.at(-1), secondTurn.at(-1));
});
