/**
 * Mistral Vibe over ACP sends the agent one text prompt. Image parts and tool
 * definitions do not fit in it, so the request answers without them. The log
 * must say so with counts alone: never a URL, a tool name, a prompt or a key.
 */
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import { MistralVibeExecutor } from "../../open-sse/executors/mistral-vibe.ts";
import {
  countVibeAcpDroppedInput,
  describeVibeAcpDroppedInput,
} from "../../open-sse/executors/mistral-vibe/shared.ts";

const IMAGE_URL = "https://images.example/private-invoice-4711.png";
const IMAGE_DATA = "data:image/png;base64,UFJJVkFURS1QSVhFTFM=";
const TOOL_NAME = "lookup_customer_ledger";
const PROMPT_TEXT = "Summarise the attached invoice for the board";
const API_KEY = "vibe-plan-key-for-the-log-test";

function writeMockAcpAgent(dir: string): string {
  const scriptPath = path.join(dir, "mock-vibe-acp.mjs");
  fs.writeFileSync(
    scriptPath,
    `
import readline from "node:readline";
import fs from "node:fs";

const recordPath = process.argv[2] || "";
const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\\n");

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  const msg = JSON.parse(trimmed);
  if (msg.method === "initialize") {
    send({ jsonrpc: "2.0", id: msg.id, result: { protocolVersion: 1 } });
  } else if (msg.method === "session/new") {
    send({ jsonrpc: "2.0", id: msg.id, result: { sessionId: "sess-1" } });
  } else if (msg.method === "session/set_config_option") {
    send({ jsonrpc: "2.0", id: msg.id, result: {} });
  } else if (msg.method === "session/prompt") {
    if (recordPath) fs.writeFileSync(recordPath, JSON.stringify(msg.params));
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: {
        sessionId: "sess-1",
        update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text: "Done." } },
      },
    });
    send({ jsonrpc: "2.0", id: msg.id, result: { stopReason: "end_turn" } });
  }
});
`,
    "utf8"
  );
  return scriptPath;
}

function captureLog() {
  const lines: Array<{ level: string; tag: string; message: string }> = [];
  const at = (level: string) => (tag: string, message: string) => {
    lines.push({ level, tag, message });
  };
  return {
    lines,
    log: { debug: at("debug"), info: at("info"), warn: at("warn"), error: at("error") },
  };
}

const multimodalBody = {
  messages: [
    { role: "system", content: "Be concise." },
    {
      role: "user",
      content: [
        { type: "text", text: PROMPT_TEXT },
        { type: "image_url", image_url: { url: IMAGE_URL } },
        { type: "image_url", image_url: { url: IMAGE_DATA } },
        { type: "input_audio", input_audio: { data: "QVVESU8=", format: "wav" } },
      ],
    },
    {
      role: "assistant",
      content: null,
      tool_calls: [
        { id: "call_1", type: "function", function: { name: TOOL_NAME, arguments: "{}" } },
      ],
    },
    { role: "tool", tool_call_id: "call_1", content: "ledger is empty" },
  ],
  tools: [
    { type: "function", function: { name: TOOL_NAME, parameters: { type: "object" } } },
    { type: "function", function: { name: "second_tool", parameters: { type: "object" } } },
  ],
  tool_choice: { type: "function", function: { name: TOOL_NAME } },
};

test("countVibeAcpDroppedInput counts what the text prompt cannot carry", () => {
  assert.deepEqual(countVibeAcpDroppedInput(multimodalBody), {
    images: 2,
    otherParts: 1,
    tools: 2,
    toolChoice: true,
    toolCalls: 1,
  });
  assert.equal(
    describeVibeAcpDroppedInput(countVibeAcpDroppedInput(multimodalBody)),
    "images=2 other_parts=1 tools=2 tool_choice=1 tool_calls=1"
  );

  const textOnly = { messages: [{ role: "user", content: [{ type: "text", text: "Hi" }] }] };
  assert.deepEqual(countVibeAcpDroppedInput(textOnly), {
    images: 0,
    otherParts: 0,
    tools: 0,
    toolChoice: false,
    toolCalls: 0,
  });
  assert.equal(describeVibeAcpDroppedInput(countVibeAcpDroppedInput(textOnly)), null);
  assert.equal(describeVibeAcpDroppedInput(countVibeAcpDroppedInput(null)), null);
  assert.equal(describeVibeAcpDroppedInput(countVibeAcpDroppedInput({ tools: [] })), null);
});

test("an ACP request with images and tools still answers and logs the drop as counts only", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-drop-"));
  const recordPath = path.join(tmpDir, "prompt.json");
  const executor = new MistralVibeExecutor({
    acpOptions: {
      binary: process.execPath,
      args: [writeMockAcpAgent(tmpDir), recordPath],
      vibeHomeParent: tmpDir,
      timeoutMs: 10_000,
    },
  });

  try {
    for (const stream of [false, true]) {
      const { lines, log } = captureLog();
      const result = await executor.execute({
        model: "mvibe/devstral-latest",
        body: multimodalBody,
        stream,
        credentials: { apiKey: API_KEY, providerSpecificData: { transportMode: "acp" } },
        log,
      });
      const response = result instanceof Response ? result : result.response;
      assert.equal(response.status, 200, "the request keeps answering");
      assert.match(await response.text(), /Done\./);

      const prompt = JSON.parse(fs.readFileSync(recordPath, "utf8")) as {
        prompt: Array<{ type: string; text: string }>;
      };
      assert.equal(prompt.prompt.length, 1);
      assert.ok(prompt.prompt[0].text.includes(PROMPT_TEXT));
      assert.ok(!prompt.prompt[0].text.includes(IMAGE_URL), "the image never reaches the agent");

      const drops = lines.filter((line) => /dropped/.test(line.message));
      assert.equal(drops.length, 1, `one line per request (stream=${stream})`);
      assert.equal(drops[0].level, "warn");
      assert.equal(drops[0].tag, "MISTRAL_VIBE");
      assert.match(drops[0].message, /images=2 other_parts=1 tools=2 tool_choice=1 tool_calls=1/);

      const everything = JSON.stringify(lines);
      for (const secret of [
        IMAGE_URL,
        "images.example",
        "UFJJVkFURS1QSVhFTFM",
        "QVVESU8",
        TOOL_NAME,
        "second_tool",
        PROMPT_TEXT,
        "ledger is empty",
        API_KEY,
      ]) {
        assert.ok(!everything.includes(secret), `the log never carries "${secret}"`);
      }
    }
  } finally {
    await new Promise((resolve) => setTimeout(resolve, 150));
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("a text-only ACP request logs no drop", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-nodrop-"));
  const executor = new MistralVibeExecutor({
    acpOptions: {
      binary: process.execPath,
      args: [writeMockAcpAgent(tmpDir)],
      vibeHomeParent: tmpDir,
      timeoutMs: 10_000,
    },
  });
  try {
    const { lines, log } = captureLog();
    const result = await executor.execute({
      model: "mvibe/devstral-latest",
      body: { messages: [{ role: "user", content: "Plain question" }] },
      stream: false,
      credentials: { apiKey: API_KEY },
      log,
    });
    const response = result instanceof Response ? result : result.response;
    assert.equal(response.status, 200);
    assert.deepEqual(
      lines.filter((line) => /dropped/.test(line.message)),
      []
    );
  } finally {
    await new Promise((resolve) => setTimeout(resolve, 150));
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});
