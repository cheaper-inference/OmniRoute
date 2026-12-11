// Public /v1/messages semantics through the real Claude→Antigravity translator,
// the ACP executor and the real response translator, against a fake agy.
import assert from "node:assert/strict";
import { once } from "node:events";
import fs from "node:fs";
import { createServer } from "node:http";
import { Writable } from "node:stream";
import { pipeline } from "node:stream/promises";
import os from "node:os";
import path from "node:path";
import { describe, test } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-messages-db-"));
const previousDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
process.env.API_KEY_SECRET = "agy-acp-local-http-test-key";
process.env.REQUIRE_API_KEY = "false";
process.env.AGY_CLI_ACCOUNTS_DIR = path.join(dataDir, "agy-homes");

const { executeViaAgyCli } = await import("../../open-sse/executors/agyCliExecutor.ts");
const { shutdownAgyPool } = await import("../../open-sse/services/agyCliAcp.ts");
const { FORMATS } = await import("../../open-sse/translator/formats.ts");
const { initTranslators, translateRequest } = await import("../../open-sse/translator/index.ts");
const { geminiToClaudeResponse } =
  await import("../../open-sse/translator/response/gemini-to-claude.ts");
const dbCore = await import("../../src/lib/db/core.ts");
const { POST } = await import("../../src/app/api/v1/messages/route.ts");
const { getCallLogs, closeCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
const { newHome } = await import("../../open-sse/services/agyCliPlatform.ts");
const { persistAgyAcpConnection } = await import("../../src/lib/oauth/utils/agyAcpAccounts.ts");

initTranslators();

test.after(async () => {
  await closeCallLogSaves();
  flushProxyLogsSync();
  dbCore.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
});

const FAKE_AGY = `import fs from "node:fs";
import readline from "node:readline";

const log = process.env.AGY_FAKE_LOG;
const sessionId = "session-1";
const write = (value) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...value }) + "\\n");
const reply = (id, result) => write({ id, result });
const chunk = (text) => write({
  method: "session/update",
  params: { sessionId, update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } } },
});

readline.createInterface({ input: process.stdin }).on("line", (line) => {
  const message = JSON.parse(line);
  const { id, method } = message;
  if (method === "initialize") {
    reply(id, { protocolVersion: 1, agentInfo: { version: "1.5.9" }, agentCapabilities: {} });
  } else if (method === "session/new") {
    reply(id, { sessionId });
  } else if (method === "session/set_model") {
    reply(id, {});
  } else if (method === "session/prompt") {
    const text = (message.params.prompt ?? []).map((part) => part.text ?? "").join("");
    fs.appendFileSync(log, JSON.stringify({ prompt: text }) + "\\n");
    const stopReason = process.env.AGY_FAKE_STOP ?? "end_turn";
    chunk("answer");
    const usage = text.includes("cache-only") ? { cachedReadTokens: 5, cachedWriteTokens: 3 }
      : text.includes("cache-zero") ? { inputTokens: 0, outputTokens: 0, cachedReadTokens: 0, cachedWriteTokens: 0 }
      : text.includes("cache-missing") ? undefined : { inputTokens: 11, outputTokens: 4 };
    reply(id, { stopReason, usage });
  } else {
    reply(id, {});
  }
});
`;

type Fake = { agyPath: string; prompts: () => string[] };

function fakeAgy(): Fake {
  const dir = fs.mkdtempSync(path.join(dataDir, "agy-messages-"));
  const file = path.join(dir, "agy.mjs");
  const log = path.join(dir, "prompts.ndjson");
  const wrapper = path.join(dir, process.platform === "win32" ? "agy.cmd" : "agy");
  fs.writeFileSync(file, FAKE_AGY, "utf8");
  if (process.platform === "win32") {
    fs.writeFileSync(wrapper, `@echo off\r\n"${process.execPath}" "${file}" %*\r\n`, "utf8");
  } else {
    fs.writeFileSync(wrapper, `#!/bin/sh\nexec "${process.execPath}" "${file}" "$@"\n`, {
      mode: 0o700,
      encoding: "utf8",
    });
  }
  process.env.AGY_FAKE_LOG = log;
  process.env.AGY_PATH = wrapper;
  return {
    agyPath: wrapper,
    prompts: () =>
      fs.existsSync(log)
        ? fs
            .readFileSync(log, "utf8")
            .trim()
            .split("\n")
            .filter(Boolean)
            .map((line) => JSON.parse(line).prompt)
        : [],
  };
}

async function startMessagesServer() {
  const server = createServer(async (incoming, outgoing) => {
    try {
      if (incoming.method !== "POST" || incoming.url !== "/v1/messages") {
        outgoing.writeHead(404).end();
        return;
      }
      const address = server.address();
      assert(address && typeof address !== "string");
      const chunks: Buffer[] = [];
      for await (const chunk of incoming) chunks.push(chunk);
      const headers = new Headers();
      for (const [name, value] of Object.entries(incoming.headers)) {
        for (const entry of Array.isArray(value) ? value : value === undefined ? [] : [value]) {
          headers.append(name, entry);
        }
      }
      const response = await POST(
        new Request(`http://127.0.0.1:${address.port}/v1/messages`, {
          method: "POST",
          headers,
          body: Buffer.concat(chunks).toString("utf8"),
        })
      );
      outgoing.writeHead(response.status, Object.fromEntries(response.headers));
      if (response.body) await pipeline(response.body, Writable.toWeb(outgoing));
      else outgoing.end();
    } catch (error) {
      if (outgoing.headersSent) outgoing.destroy(error instanceof Error ? error : undefined);
      else outgoing.writeHead(500).end("Internal test route error");
    }
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  const address = server.address();
  assert(address && typeof address !== "string");
  return { server, url: `http://127.0.0.1:${address.port}/v1/messages` };
}

const claudeBody = (extra: Record<string, unknown> = {}) => ({
  model: "gemini-3.8-flash",
  max_tokens: 64,
  system: "be brief",
  messages: [{ role: "user", content: "hello from claude" }],
  ...extra,
});

async function run(body: Record<string, unknown>, stream: boolean, fake: Fake) {
  const envelope = translateRequest(
    FORMATS.CLAUDE,
    FORMATS.ANTIGRAVITY,
    "gemini-3.8-flash",
    body,
    stream,
    null,
    "antigravity"
  );
  return {
    envelope,
    ...(await executeViaAgyCli({
      model: "gemini-3.8-flash",
      body: envelope,
      stream,
      credentials: {},
      provider: "antigravity",
      agyPath: fake.agyPath,
      conversationId: `conv-${Math.random()}`,
      workDir: os.tmpdir(),
      signal: AbortSignal.timeout(10_000),
    } as Parameters<typeof executeViaAgyCli>[0])),
  };
}

type ClaudeEvent = {
  type?: string;
  delta?: { stop_reason?: string };
  usage?: { input_tokens?: number; output_tokens?: number };
};

function claudeEvents(text: string) {
  const state: Record<string, unknown> = {};
  const events: ClaudeEvent[] = [];
  for (const line of text.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    for (const event of geminiToClaudeResponse(JSON.parse(line.slice(6)), state) ?? []) {
      events.push(event);
    }
  }
  return events;
}

test("loopback /v1/messages routes agy-acp and logs independently reported cache usage", async (t) => {
  const fake = fakeAgy();
  const account = newHome();
  const connection = await persistAgyAcpConnection({
    homeId: account.id,
    name: "Simulated ACP",
    email: "agy-test@example.test",
  });
  const { server, url } = await startMessagesServer();
  t.after(async () => {
    server.close();
    server.closeAllConnections();
    await shutdownAgyPool();
    fs.rmSync(path.dirname(fake.agyPath), { recursive: true, force: true, maxRetries: 5 });
  });
  let calls = 0;
  for (const [mode, read, write] of [
    ["cache-only", 5, 3],
    ["cache-zero", 0, 0],
    ["cache-missing", null, null],
  ] as const) {
    for (const stream of [false, true]) {
      const response = await fetch(url, {
        method: "POST",
        headers: { "content-type": "application/json", "anthropic-version": "2023-06-01" },
        body: JSON.stringify(
          claudeBody({
            model: "agy-acp/gemini-3.8-flash",
            stream,
            messages: [{ role: "user", content: `${mode} request stream=${stream}` }],
          })
        ),
        signal: AbortSignal.timeout(15_000),
      });
      const text = await response.text();
      assert.equal(response.status, 200, text);
      assert.match(text, /answer/);
      assert.match(text, /end_turn/);
      const usage = stream
        ? text
            .split("\n")
            .filter((line) => line.startsWith("data: {"))
            .map((line) => JSON.parse(line.slice(6)))
            .find((event) => event.type === "message_delta")?.usage
        : JSON.parse(text).usage;
      assert.equal(usage?.cache_read_input_tokens ?? null, read);
      assert.equal(usage?.cache_creation_input_tokens ?? null, write);
      if (mode === "cache-zero" || !stream) assert.equal(usage?.input_tokens, 0);
      else assert.equal(usage?.input_tokens, undefined);
      assert.equal(usage?.output_tokens, 0);
      calls++;
      const deadline = Date.now() + 3_000;
      let rows = await getCallLogs({ provider: "agy-acp" });
      while (rows.length < calls && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 20));
        rows = await getCallLogs({ provider: "agy-acp" });
      }
      assert.equal(rows.length, calls);
      const [row] = rows;
      assert.equal(row.connectionId, connection.id);
      assert.equal(row.tokens.cacheRead, read);
      assert.equal(row.tokens.cacheWrite, write);
      const source = mode === "cache-zero" ? "reported" : "unknown";
      assert.equal(row.usageEvidence?.input.source, source);
      assert.equal(row.usageEvidence?.output.source, source);
      assert.equal(row.usageEvidence?.cacheRead.source, read === null ? "unknown" : "reported");
      assert.equal(
        row.usageEvidence?.cacheCreation.source,
        write === null ? "unknown" : "reported"
      );
    }
  }
  assert.equal(fake.prompts().length, calls);
});

describe("/v1/messages over ACP", () => {
  test("streams the translated turn and reports a normal terminal outcome", async () => {
    const fake = fakeAgy();
    try {
      const { response } = await run(claudeBody(), true, fake);
      assert.equal(response.status, 200);
      const events = claudeEvents(await response.text());
      const delta = events.filter((event) => event.type === "message_delta");
      assert.equal(delta.length, 1);
      assert.equal(delta[0].delta.stop_reason, "end_turn");
      assert.equal(events.at(-1)?.type, "message_stop");
      const prompt = fake.prompts()[0];
      assert.match(prompt, /hello from claude/);
      assert.match(prompt, /Output limit: keep the reply under about 64 tokens/);
      assert.equal(delta[0].usage.input_tokens, 11);
      assert.equal(delta[0].usage.output_tokens, 4);
    } finally {
      await shutdownAgyPool();
    }
  });

  test("a truncation keeps max_tokens on the external stop_reason", async () => {
    process.env.AGY_FAKE_STOP = "max_tokens";
    const fake = fakeAgy();
    try {
      const { response } = await run(claudeBody(), true, fake);
      const events = claudeEvents(await response.text());
      assert.equal(
        events.find((event) => event.type === "message_delta")?.delta.stop_reason,
        "max_tokens"
      );
    } finally {
      delete process.env.AGY_FAKE_STOP;
      await shutdownAgyPool();
    }
  });

  test("tool_choice none translates to the NONE mode the executor honors", async () => {
    const fake = fakeAgy();
    try {
      const body = claudeBody({
        tools: [{ name: "Read", description: "read", input_schema: { type: "object" } }],
        tool_choice: { type: "none" },
      });
      const { response, envelope } = await run(body, false, fake);
      const mode = (
        envelope as {
          request: { toolConfig: { functionCallingConfig: { mode: string } } };
        }
      ).request.toolConfig.functionCallingConfig.mode;
      assert.equal(mode, "NONE");
      assert.equal(response.status, 200);
      const json = await response.json();
      assert.equal(json.response.candidates[0].finishReason, "STOP");
    } finally {
      await shutdownAgyPool();
    }
  });
});
