// @ts-nocheck
/**
 * Two-call prefix tests: call N and call N+1 (N plus one assistant tool turn and its result) go
 * through handleChatCore, and the bytes the upstream cache keys on must not change.
 * Add a case per translator/executor pair with chatCoreSender + sendTwoCalls + an assert*PrefixStable.
 *
 * A case that fails on this base stays as a skipped test that names the open defect. Run them with
 * TWO_CALL_RUN_KNOWN_DEFECTS=1 to see them fail.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_ROOT = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-two-call-prefix-"));
const ORIGINAL_DATA_DIR = process.env.DATA_DIR;
const ORIGINAL_PLUGINS_DIR = process.env.OMNIROUTE_PLUGINS_DIR;
process.env.DATA_DIR = path.join(TEST_ROOT, "data");
process.env.OMNIROUTE_PLUGINS_DIR = path.join(TEST_ROOT, "plugins");
fs.mkdirSync(process.env.DATA_DIR, { recursive: true });
fs.mkdirSync(process.env.OMNIROUTE_PLUGINS_DIR, { recursive: true });

const core = await import("../../src/lib/db/core.ts");
const {
  chatCoreSender,
  appendToolTurn,
  sendTwoCalls,
  assertClaudePrefixStable,
  assertResponsesPrefixStable,
  assertChatPrefixStable,
} = await import("../helpers/twoCallPrefix.ts");

test.after(() => {
  core.resetDbInstance();
  if (ORIGINAL_DATA_DIR === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = ORIGINAL_DATA_DIR;
  if (ORIGINAL_PLUGINS_DIR === undefined) delete process.env.OMNIROUTE_PLUGINS_DIR;
  else process.env.OMNIROUTE_PLUGINS_DIR = ORIGINAL_PLUGINS_DIR;
  fs.rmSync(TEST_ROOT, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const knownDefect = (what: string) =>
  process.env.TWO_CALL_RUN_KNOWN_DEFECTS ? false : `open defect: ${what}`;

const schema = { type: "object", properties: { command: { type: "string" } } };
const openaiTool = (name: string) => ({
  type: "function",
  function: { name, description: `tool ${name}`, parameters: schema },
});
const claudeTool = (name: string) => ({ name, description: `tool ${name}`, input_schema: schema });

// OpenAI chat history: one tool call already answered. `calledName` is the name the client wrote
// into the history; it can differ from the declared tool (a model that says `bash` for `terminal`).
function openaiConversation(prompt: string, calledName: string) {
  return {
    model: "claude-sonnet-4-6",
    messages: [
      { role: "system", content: "You are terse." },
      { role: "user", content: prompt },
      {
        role: "assistant",
        content: null,
        tool_calls: [
          {
            id: "call_1",
            type: "function",
            function: { name: calledName, arguments: '{"command":"ls"}' },
          },
        ],
      },
      { role: "tool", tool_call_id: "call_1", content: "a.ts" },
    ],
    tools: [openaiTool("terminal"), openaiTool("read_file")],
  };
}

const claudeOAuth = {
  provider: "claude",
  model: "claude-sonnet-4-6",
  credentials: { accessToken: "sk-ant-oat-fixture", providerSpecificData: {} },
  reply: "claude" as const,
};

test("OpenAI chat client -> Claude OAuth: appending a turn that reuses the declared tool keeps the prefix", async () => {
  const send = chatCoreSender({ ...claudeOAuth, endpoint: "/v1/chat/completions" });
  const { first, second } = await sendTwoCalls(
    send,
    openaiConversation("list files, same name", "terminal"),
    (body) =>
      appendToolTurn("openai", body, {
        id: "call_2",
        name: "terminal",
        args: { command: "pwd" },
        result: "/",
      })
  );
  assertClaudePrefixStable(first, second);
});

test(
  "OpenAI chat client -> Claude OAuth: a history call named differently from the declared tool keeps tools[] stable",
  {
    skip: knownDefect(
      "remapToolNamesInRequest records history renames, so the cloak turns the declared `terminal` into `Bash2` on the call that adds a `bash` turn"
    ),
  },
  async () => {
    const send = chatCoreSender({ ...claudeOAuth, endpoint: "/v1/chat/completions" });
    const { first, second } = await sendTwoCalls(
      send,
      openaiConversation("list files, other name", "terminal"),
      (body) =>
        appendToolTurn("openai", body, {
          id: "call_2",
          name: "bash",
          args: { command: "pwd" },
          result: "/",
        })
    );
    assertClaudePrefixStable(first, second);
  }
);

test("Claude passthrough (Claude Code client): appending a tool turn keeps tools, system and the cached messages", async () => {
  const send = chatCoreSender({
    ...claudeOAuth,
    endpoint: "/v1/messages",
    requestHeaders: { "x-app": "cli", "x-claude-code-session-id": "session-two-call" },
    userAgent: "claude-cli/2.1.137",
  });
  const first = {
    model: "claude-sonnet-4-6",
    max_tokens: 64,
    system: [{ type: "text", text: "You are terse." }],
    tools: [claudeTool("Bash"), claudeTool("Read")],
    messages: [
      { role: "user", content: [{ type: "text", text: "list files, passthrough" }] },
      {
        role: "assistant",
        content: [{ type: "tool_use", id: "toolu_1", name: "Bash", input: { command: "ls" } }],
      },
      {
        role: "user",
        content: [{ type: "tool_result", tool_use_id: "toolu_1", content: "a.ts" }],
      },
    ],
  };
  const calls = await sendTwoCalls(send, first, (body) =>
    appendToolTurn("claude", body, {
      id: "toolu_2",
      name: "Read",
      args: { file_path: "a.ts" },
      result: "export {}",
    })
  );
  assertClaudePrefixStable(calls.first, calls.second);
});

test("Codex Responses passthrough: appending a tool turn keeps every field and the earlier input items", async () => {
  const send = chatCoreSender({
    provider: "codex",
    model: "gpt-5.6-sol",
    endpoint: "/v1/responses",
    credentials: { accessToken: "codex-token", providerSpecificData: {} },
    reply: "responses",
  });
  const first = {
    model: "gpt-5.6-sol",
    stream: false,
    instructions: "be terse",
    tools: [
      { type: "function", name: "shell", description: "run", parameters: schema },
      { type: "function", name: "read_file", description: "read", parameters: schema },
    ],
    input: [
      { type: "message", role: "user", content: [{ type: "input_text", text: "list files" }] },
      { type: "function_call", call_id: "call_1", name: "shell", arguments: '{"command":"ls"}' },
      { type: "function_call_output", call_id: "call_1", output: "a.ts" },
    ],
  };
  const { first: a, second: b } = await sendTwoCalls(send, first, (body) =>
    appendToolTurn("responses", body, {
      id: "call_2",
      name: "shell",
      args: { command: "pwd" },
      result: "/",
    })
  );
  assertResponsesPrefixStable(a, b);
});

test("OpenAI chat -> OpenAI: appending a tool turn keeps every field and the earlier messages", async () => {
  const send = chatCoreSender({
    provider: "openai",
    model: "gpt-4o-mini",
    endpoint: "/v1/chat/completions",
    credentials: { apiKey: "sk-test", providerSpecificData: {} },
    reply: "openai",
  });
  const { first, second } = await sendTwoCalls(
    send,
    { ...openaiConversation("list files, openai", "terminal"), model: "gpt-4o-mini" },
    (body) =>
      appendToolTurn("openai", body, {
        id: "call_2",
        name: "terminal",
        args: { command: "pwd" },
        result: "/",
      })
  );
  assertChatPrefixStable(first, second);
});

// The helper must be able to fail: each assert* throws when the prefix moves, and ignores what may move.
test("prefix assertions detect a changed prefix and ignore moving markers and signatures", () => {
  const msg = (text: string, marked = false) => ({
    role: "user",
    content: [{ type: "text", text, ...(marked ? { cache_control: { type: "ephemeral" } } : {}) }],
  });
  const claude = (tool: string, sig: string, marked: boolean) => ({
    url: "",
    headers: {},
    body: {
      tools: [{ name: tool }],
      system: [{ type: "text", text: `billing cch=${sig};` }],
      messages: [msg("one", marked), msg("two")],
    },
  });
  assertClaudePrefixStable(claude("Bash", "aaaaa", true), claude("Bash", "bbbbb", false));
  assert.throws(() =>
    assertClaudePrefixStable(claude("Bash", "aaaaa", true), claude("Bash2", "aaaaa", true))
  );
  const upstream = (key: "input" | "messages", extra: object, items: string[]) => ({
    url: "",
    headers: {},
    body: { model: "m", [key]: items, ...extra },
  });
  const responses = (extra: object, items: string[]) => upstream("input", extra, items);
  const chat = (extra: object, items: string[]) => upstream("messages", extra, items);
  assertResponsesPrefixStable(responses({}, ["a"]), responses({}, ["a", "b"]));
  assert.throws(() => assertResponsesPrefixStable(responses({}, ["a"]), responses({}, ["x", "b"])));
  assert.throws(() =>
    assertResponsesPrefixStable(responses({}, ["a"]), responses({ k: 1 }, ["a", "b"]))
  );
  assertChatPrefixStable(chat({}, ["a"]), chat({}, ["a", "b"]));
  assert.throws(() => assertChatPrefixStable(chat({}, ["a"]), chat({}, ["x", "b"])));
});
