// @ts-nocheck
/**
 * GitHub Copilot GPT Responses targets get the system prompt as the leading developer message of
 * `input`. The Chat/Messages translator moves it there before the operator payload rules run, and
 * those rules are written against `instructions`. A rule that sets, defaults or removes
 * `instructions` must act on the client's system prompt as it did before the move: upstream gets
 * one system prompt, never the rule's text and the client's text side by side.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-developer-payload-rules-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PLUGINS_DIR = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const { handleChatCore } = await import("../../open-sse/handlers/chatCore.ts");
const { setPayloadRulesConfig, resetPayloadRulesConfigForTests } =
  await import("../../open-sse/services/payloadRules.ts");

test.after(() => {
  resetPayloadRulesConfigForTests();
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PLUGINS_DIR === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
  else process.env.OMNIROUTE_PLUGINS_DIR = ORIGINAL_PLUGINS_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const SYSTEM = "You are a terse build assistant.";
const RULE = "Operator rule: answer in French.";
const noop = { debug() {}, info() {}, warn() {}, error() {} };
const REPLY = {
  id: "resp_1",
  object: "response",
  status: "completed",
  model: "m",
  output: [
    {
      id: "msg_1",
      type: "message",
      role: "assistant",
      content: [{ type: "output_text", text: "ok", annotations: [] }],
    },
  ],
  usage: { input_tokens: 4, output_tokens: 2, total_tokens: 6 },
};
const GITHUB = {
  provider: "github",
  model: "gpt-6-astra",
  credentials: {
    accessToken: "gh-token",
    providerSpecificData: {
      copilotToken: "copilot-token",
      copilotTokenExpiresAt: Date.now() + 3600000,
    },
  },
};

function decodeBody(init) {
  const raw = init.body;
  return JSON.parse(typeof raw === "string" ? raw : Buffer.from(raw).toString("utf8"));
}

// One client request through handleChatCore (translation, payload rules, the post pass); returns
// the body the upstream received.
async function send(endpoint, body, route = GITHUB) {
  const originalFetch = globalThis.fetch;
  const seen = [];
  globalThis.fetch = async (url, init = {}) => {
    seen.push({ url: String(url), body: decodeBody(init) });
    return new Response(JSON.stringify(REPLY), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };
  try {
    await handleChatCore({
      body: structuredClone(body),
      modelInfo: { provider: route.provider, model: route.model, extendedContext: false },
      credentials: route.credentials,
      log: noop,
      clientRawRequest: {
        endpoint,
        body: structuredClone(body),
        headers: new Headers({ accept: "application/json" }),
      },
      userAgent: "unit-test",
      isCombo: false,
      reasoningTransportFallback: "drop",
    });
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.ok(seen.length >= 1, "no upstream request was made");
  assert.match(seen[0].url, /\/responses$/, "the route must reach the Responses endpoint");
  return seen[0].body;
}

async function withRules(rules, fn) {
  setPayloadRulesConfig(rules);
  try {
    return await fn();
  } finally {
    resetPayloadRulesConfigForTests();
  }
}

const chat = () => ({
  model: GITHUB.model,
  stream: false,
  messages: [
    { role: "system", content: SYSTEM },
    { role: "user", content: "list files" },
  ],
});
const forModel = (params) => [{ models: [{ name: GITHUB.model }], params }];
const developerTexts = (body) =>
  body.input.filter((item) => item.role === "developer").map((item) => item.content[0].text);

test("a Chat client with an override rule on instructions sends only the rule's text", async () => {
  const body = await withRules({ override: forModel({ instructions: RULE }) }, () =>
    send("/v1/chat/completions", chat())
  );
  assert.equal("instructions" in body, false, "no top-level instructions");
  assert.deepEqual(developerTexts(body), [RULE], "one developer message, the rule's text");
  assert.equal(body.input[0].role, "developer");
  assert.equal(body.input[1].role, "user");
  assert.equal(JSON.stringify(body).includes(SYSTEM), false, "the client's prompt is replaced");
});

test("a Messages client with an override rule on instructions sends only the rule's text", async () => {
  const body = await withRules({ override: forModel({ instructions: RULE }) }, () =>
    send("/v1/messages", {
      model: GITHUB.model,
      max_tokens: 64,
      system: SYSTEM,
      messages: [{ role: "user", content: "list files" }],
    })
  );
  assert.equal("instructions" in body, false);
  assert.deepEqual(developerTexts(body), [RULE]);
  assert.equal(JSON.stringify(body).includes(SYSTEM), false);
});

test("a native /v1/responses client with an override rule on instructions sends only the rule's text", async () => {
  const body = await withRules({ override: forModel({ instructions: RULE }) }, () =>
    send("/v1/responses", {
      model: GITHUB.model,
      stream: false,
      instructions: SYSTEM,
      input: [{ type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] }],
    })
  );
  assert.equal("instructions" in body, false);
  assert.deepEqual(developerTexts(body), [RULE]);
  assert.equal(JSON.stringify(body).includes(SYSTEM), false);
});

test("a default rule on instructions does not add a second prompt next to the client's", async () => {
  const body = await withRules({ default: forModel({ instructions: RULE }) }, () =>
    send("/v1/chat/completions", chat())
  );
  assert.equal("instructions" in body, false);
  assert.deepEqual(developerTexts(body), [SYSTEM], "the client's prompt is already there");
});

test("a filter rule on instructions removes the client's system prompt", async () => {
  const body = await withRules({ filter: forModel(["instructions"]) }, () =>
    send("/v1/chat/completions", chat())
  );
  assert.equal("instructions" in body, false);
  assert.deepEqual(developerTexts(body), []);
  assert.equal(JSON.stringify(body).includes(SYSTEM), false);
});

test("a rule on another field keeps the client's prompt as the one leading developer message", async () => {
  const plain = await send("/v1/chat/completions", chat());
  const ruled = await withRules({ override: forModel({ parallel_tool_calls: false }) }, () =>
    send("/v1/chat/completions", chat())
  );
  for (const body of [plain, ruled]) {
    assert.equal("instructions" in body, false);
    assert.deepEqual(developerTexts(body), [SYSTEM]);
    assert.equal(body.input[0].role, "developer");
  }
  assert.equal(JSON.stringify(ruled.input), JSON.stringify(plain.input), "same input bytes");
});

// The two helpers on their own. They are imported inside each test so that a missing helper is a
// failed assertion, not a file that cannot load.
const helpers = () => import("../../open-sse/utils/responsesInstructionsAsDeveloper.ts");
const userItem = { type: "message", role: "user", content: [{ type: "input_text", text: "hi" }] };

test("a prompt the rules left alone goes back as the very item that was taken out", async () => {
  const { systemPromptDeveloperItem, liftTranslatedSystemPrompt, restoreTranslatedSystemPrompt } =
    await helpers();
  assert.equal(typeof liftTranslatedSystemPrompt, "function");
  const made = systemPromptDeveloperItem(SYSTEM);
  // A later step may copy the item and add to it. The copy keeps the translator's content array.
  const kept = { ...made, id: "msg_kept" };
  const body = { model: GITHUB.model, input: [kept, userItem], stream: false };
  const { body: forRules, lifted } = liftTranslatedSystemPrompt(body, { input: [made, userItem] });
  assert.equal(forRules.instructions, SYSTEM);
  assert.deepEqual(forRules.input, [userItem]);
  const out = restoreTranslatedSystemPrompt(forRules, lifted);
  assert.equal(out.input[0], kept, "the same object, with the field the later step added");
  assert.deepEqual(Object.keys(out), Object.keys(body), "same keys in the same order");
});

test("a developer message the translator did not make is never taken for the system prompt", async () => {
  const { liftTranslatedSystemPrompt } = await helpers();
  assert.equal(typeof liftTranslatedSystemPrompt, "function");
  const own = {
    type: "message",
    role: "developer",
    content: [{ type: "input_text", text: SYSTEM }],
    status: "completed",
  };
  const body = { model: GITHUB.model, input: [own, userItem] };
  const result = liftTranslatedSystemPrompt(body, body);
  assert.equal(result.lifted, null);
  assert.equal(result.body, body, "the body is handed to the rules as it is");
});
