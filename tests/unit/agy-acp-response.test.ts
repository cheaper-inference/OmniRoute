import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test, { type TestContext } from "node:test";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-response-db-"));
const previousDataDir = process.env.DATA_DIR;
process.env.DATA_DIR = dataDir;
process.env.DISABLE_SQLITE_AUTO_BACKUP = "true";
const { executeViaAgyCli } = await import("../../open-sse/executors/agyCliExecutor.ts");
const { shutdownAgyPool } = await import("../../open-sse/services/agyCliAcp.ts");
const { geminiToClaudeResponse } =
  await import("../../open-sse/translator/response/gemini-to-claude.ts");
const dbCore = await import("../../src/lib/db/core.ts");

test.after(() => {
  dbCore.closeDbInstance();
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5 });
});

const FAKE_AGY = `import fs from "node:fs";
import net from "node:net";
import readline from "node:readline";

const mode = process.env.AGY_FAKE_MODE;
const release = process.env.AGY_FAKE_RELEASE;
const sessionId = "session-1";
const write = (value) => process.stdout.write(JSON.stringify({ jsonrpc: "2.0", ...value }) + "\\n");
const reply = (id, result) => write({ id, result });
const chunk = (text, sessionUpdate = "agent_message_chunk") => write({
  method: "session/update",
  params: { sessionId, update: { sessionUpdate, content: { type: "text", text } } },
});
const quota = () => chunk("\\n⚠ RESOURCE_EXHAUSTED (code 429): Resource has been exhausted (e.g. check quota).\\n");
const gated = (run) => {
  const timer = setInterval(() => {
    if (!fs.existsSync(release)) return;
    clearInterval(timer);
    run();
  }, 10);
  timer.unref();
};

readline.createInterface({ input: process.stdin }).on("line", (line) => {
  const { id, method } = JSON.parse(line);
  if (method === "initialize") {
    reply(id, { protocolVersion: 1, agentInfo: { version: "1.5.9" }, agentCapabilities: { sessionCapabilities: { resume: {} } } });
  } else if (method === "session/resume") {
    reply(id, { sessionId });
  } else if (method === "session/new") {
    reply(id, { sessionId: mode === "resume-only" ? "unexpected-new-session" : sessionId });
  } else if (method === "session/set_model") {
    reply(id, {});
  } else if (method === "session/prompt") {
    if (mode === "silent-cancel") {
      reply(id, { stopReason: "cancelled" });
      return;
    }
    if (mode === "held" || mode === "late-quota" || mode === "late-cancel" || mode === "late-required") {
      chunk("first chunk");
      gated(() => {
        if (mode === "late-quota") quota();
        else if (mode === "held") {
          chunk("thinking", "agent_thought_chunk");
          chunk("second chunk");
        }
        reply(id, { stopReason: mode === "late-cancel" ? "cancelled" : "end_turn" });
      });
      return;
    }
    if (mode === "parallel") {
      const call = (name) => new Promise((resolve) => {
        const port = Number(process.env.AGY_BRIDGE_CONTROL_PORT);
        const socket = net.createConnection({ host: "127.0.0.1", port }, () => {
          const token = process.env.AGY_BRIDGE_TOKEN;
          socket.write(JSON.stringify({ token, kind: "call", name, arguments: {} }) + "\\n");
        });
        socket.once("data", () => { socket.end(); resolve(); });
      });
      Promise.all([call("read_file"), call("write_file")]).then(() => reply(id, { stopReason: "cancelled" }));
      return;
    }
    if (mode === "handoff" || mode === "outside") {
      const port = Number(process.env.AGY_BRIDGE_CONTROL_PORT);
      const token = process.env.AGY_BRIDGE_TOKEN;
      const socket = net.createConnection({ host: "127.0.0.1", port }, () => {
        const tool = mode === "outside" ? "write_file" : "read_file";
        socket.write(JSON.stringify({ token, kind: "call", name: "mcp_ide-tools_" + tool, arguments: { path: "test.txt" } }) + "\\n");
      });
      socket.once("data", () => {
        socket.end();
        reply(id, { stopReason: "cancelled" });
      });
      return;
    }
    if (mode === "preface") {
      chunk("private preface", "agent_thought_chunk");
      chunk("answer");
    } else if (mode === "oversized-thought") {
      const text = "private".repeat(100_000);
      for (let n = 0; n < 3; n++) chunk(text, "agent_thought_chunk");
      chunk("late answer");
    } else if (mode === "quota") quota();
    else if (mode === "thinking-only" || mode === "cancelled") chunk("progress only", "agent_thought_chunk");
    else chunk("answer");
    const stopReason = mode === "max_tokens" || mode === "refusal" || mode === "cancelled" ? mode : "end_turn";
    const usage = mode === "reported-zero" ? { inputTokens: 0, outputTokens: 0 }
      : mode === "cache-zero" ? { cachedReadTokens: 0, cachedWriteTokens: 0 }
      : mode === "reported-counts" ? { inputTokens: 23, outputTokens: 7, thoughtTokens: 3, cachedReadTokens: 5, cachedWriteTokens: 1, totalTokens: 33 }
      : mode === "read-only" ? { cachedReadTokens: 5 }
      : mode === "write-only" ? { cachedWriteTokens: 3 }
      : mode === "mixed-cache" ? { cachedReadTokens: 5, cachedWriteTokens: 3 }
      : mode === "empty-usage" ? {}
      : undefined;
    reply(id, { stopReason, usage });
  }
});
`;

function fakeAgy(t: TestContext, mode: string) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-response-"));
  const file = path.join(dir, "agy.mjs");
  const release = path.join(dir, "release");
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
  const env = {
    AGY_PATH: wrapper,
    AGY_FAKE_MODE: mode,
    AGY_FAKE_RELEASE: release,
    AGY_BRIDGE_TURN_TIMEOUT_MS: "3000",
  };
  const saved = Object.keys(env).map((key) => [key, process.env[key]] as const);
  Object.assign(process.env, env);
  t.after(async () => {
    try {
      await shutdownAgyPool();
    } finally {
      for (const [key, value] of saved) {
        if (value === undefined) delete process.env[key];
        else process.env[key] = value;
      }
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
  return {
    wrapper,
    dir,
    release: () => fs.writeFileSync(release, "", "utf8"),
    execute: (stream: boolean, allowedFunctionNames?: string[]) =>
      executeViaAgyCli({
        model: "gemini-3.8-flash",
        body: {
          request: {
            cwd: dir,
            contents: [{ role: "user", parts: [{ text: "hi" }] }],
            tools: [{ functionDeclarations: [{ name: "read_file" }, { name: "write_file" }] }],
            ...(allowedFunctionNames && {
              toolConfig: { functionCallingConfig: { mode: "ANY", allowedFunctionNames } },
            }),
          },
        },
        credentials: {},
        stream,
        signal: AbortSignal.timeout(8_000),
      }),
  };
}

const frame = (...parts: Record<string, unknown>[]) => ({
  response: {
    candidates: [{ content: { role: "model", parts } }],
    modelVersion: "gemini-3.8-flash",
  },
});

function payloads(sse: string): Array<Record<string, unknown> | string> {
  return sse
    .split("\n\n")
    .filter(Boolean)
    .map((line) => {
      assert.ok(line.startsWith("data: "));
      const value = line.slice(6);
      return value === "[DONE]" ? value : JSON.parse(value);
    });
}

function claudeEvents(chunks: Array<Record<string, unknown> | string>) {
  const state = {};
  return chunks.flatMap((chunk) =>
    typeof chunk === "string" ? [] : (geminiToClaudeResponse(chunk, state) ?? [])
  );
}

test("thinking opt-out suppresses only the thought and keeps the structured call", () => {
  const events = geminiToClaudeResponse(
    frame(
      { text: "not public", thought: true },
      { functionCall: { name: "list", id: "agy_call_0", args: {} } }
    ),
    { requestedThinking: false }
  );
  assert.ok(events?.some((event) => event.content_block?.type === "tool_use"));
  assert.doesNotMatch(JSON.stringify(events), /not public|thinking_delta/);
});

test("ACP sends the first text frame before agy emits its second chunk or terminal reply", async (t) => {
  const fake = fakeAgy(t, "held");
  try {
    const { response } = await fake.execute(true);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("Content-Type"), "text/event-stream");
    const reader = response.body!.getReader();
    const first = await reader.read();
    assert.equal(first.done, false);
    assert.deepEqual(payloads(new TextDecoder().decode(first.value)), [
      frame({ text: "first chunk" }),
    ]);
    fake.release();
    let rest = "";
    for (let next = await reader.read(); !next.done; next = await reader.read()) {
      rest += new TextDecoder().decode(next.value);
    }
    assert.deepEqual(payloads(rest), [
      frame({ text: "thinking", thought: true }),
      frame({ text: "second chunk" }),
      {
        response: {
          candidates: [{ content: { role: "model", parts: [] }, finishReason: "STOP" }],
          modelVersion: "gemini-3.8-flash",
          usageSource: "acp.prompt_response",
        },
      },
      "[DONE]",
    ]);
  } finally {
    fake.release();
  }
});

test("ACP returns the upstream quota status when streaming fails before the first chunk", async (t) => {
  const { response } = await fakeAgy(t, "quota").execute(true);
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("Content-Type"), "application/json");
  assert.equal((await response.json()).error.type, "rate_limit_error");
});

test("ACP sends a sanitized error and DONE if a streaming turn fails after text", async (t) => {
  const fake = fakeAgy(t, "late-quota");
  try {
    const { response } = await fake.execute(true);
    assert.equal(response.status, 200);
    fake.release();
    const chunks = payloads(await response.text());
    assert.equal(chunks.length, 3);
    const [first, failure, done] = chunks;
    assert.deepEqual(first, frame({ text: "first chunk" }));
    assert.ok(failure && typeof failure !== "string");
    assert.equal((failure.error as { type: string }).type, "rate_limit_error");
    assert.equal(done, "[DONE]");
  } finally {
    fake.release();
  }
});

for (const stream of [false, true]) {
  test(`ACP keeps a leading thought separate from the answer (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, "preface").execute(stream);
    assert.equal(response.status, 200);
    const frames = stream ? payloads(await response.text()) : [await response.json()];
    const events = claudeEvents(frames);
    const deltas = events.map((event) => event.delta).filter(Boolean);
    assert.deepEqual(
      deltas.filter((delta) => delta.type === "thinking_delta").map((delta) => delta.thinking),
      ["private preface"]
    );
    assert.deepEqual(
      deltas.filter((delta) => delta.type === "text_delta").map((delta) => delta.text),
      ["answer"]
    );
  });

  test(`ACP rejects cumulative thought overflow before a late answer (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, "oversized-thought").execute(stream);
    assert.equal(response.status, 502);
    const body = await response.text();
    assert.match(body, /thought buffer limit/i);
    assert.doesNotMatch(body, /private|late answer/);
  });

  test(`ACP rejects a thought-only turn without exposing it as an answer (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, "thinking-only").execute(stream);
    assert.equal(response.status, 502);
    const body = await response.text();
    assert.match(body, /no answer or tool call/i);
    assert.doesNotMatch(body, /progress only/);
  });
}

for (const stream of [false, true]) {
  test(`upstream cancellation before output is an error (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, stream ? "silent-cancel" : "cancelled").execute(stream);
    assert.equal(response.status, 502);
    assert.match((await response.json()).error.message, /cancelled/i);
  });

  test(`required ACP tool choice returns a permitted call (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, "handoff").execute(stream, ["write_file", "read_file"]);
    assert.equal(response.status, 200);
    const chunks = stream ? payloads(await response.text()) : [await response.json()];
    const tool = claudeEvents(chunks).find((event) => event.content_block?.type === "tool_use");
    assert.equal(tool?.content_block.name, "read_file");
  });

  test(`required ACP tool choice rejects an out-of-set call (stream=${stream})`, async (t) => {
    const { response } = await fakeAgy(t, "outside").execute(stream, ["read_file"]);
    assert.equal(response.status, 502);
    assert.match((await response.json()).error.message, /required tool choice/i);
  });
}

test("object-shaped resume capability keeps the requested ACP session", async (t) => {
  const { wrapper, dir } = fakeAgy(t, "resume-only");
  const { runAgyPrompt } = await import("../../open-sse/services/agyCliAcp.ts");
  const result = await runAgyPrompt({
    connectionId: "resume-account",
    conversationId: "conversation",
    sessionId: "session-1",
    workDir: dir,
    agyPath: wrapper,
    parts: [{ type: "text", text: "continue" }],
  });
  assert.equal(result.text, "answer");
  assert.equal(result.sessionId, "session-1");
});

test("ACP returns both calls handed off across separate MCP sockets", async (t) => {
  const { response } = await fakeAgy(t, "parallel").execute(false);
  assert.equal(response.status, 200);
  const data = await response.json();
  const calls = data.response.candidates[0].content.parts.map(
    (part: { functionCall: { name: string; id: string } }) => part.functionCall
  );
  assert.deepEqual(calls.map((call: { name: string }) => call.name).sort(), [
    "read_file",
    "write_file",
  ]);
  assert.deepEqual(
    calls.map((call: { id: string }) => call.id),
    ["agy_call_0", "agy_call_1"]
  );
});

test("generic required ACP tool choice rejects a turn with no call", async (t) => {
  const { response } = await fakeAgy(t, "normal").execute(false, []);
  assert.equal(response.status, 502);
  assert.match((await response.json()).error.message, /required tool choice/i);
});

for (const [mode, errorMessage] of [
  ["late-cancel", /cancelled/i],
  ["late-required", /required tool choice/i],
] as const) {
  test(`ACP ${mode} sends one failure after streaming text`, async (t) => {
    const fake = fakeAgy(t, mode);
    try {
      const { response } = await fake.execute(
        true,
        mode === "late-required" ? ["read_file"] : undefined
      );
      assert.equal(response.status, 200);
      fake.release();
      const chunks = payloads(await response.text());
      assert.equal(chunks.length, 3);
      assert.deepEqual(chunks[0], frame({ text: "first chunk" }));
      const failure = chunks[1];
      assert.ok(typeof failure === "object" && failure.error);
      assert.match((failure.error as { message: string }).message, errorMessage);
      assert.equal(chunks[2], "[DONE]");
    } finally {
      fake.release();
    }
  });
}

for (const [mode, reason] of [
  ["normal", "end_turn"],
  ["max_tokens", "max_tokens"],
  ["refusal", "refusal"],
  ["handoff", "tool_use"],
]) {
  test(`ACP ${mode} translates to Claude stop_reason ${reason}`, async (t) => {
    const { response } = await fakeAgy(t, mode).execute(true);
    assert.equal(response.status, 200);
    const events = claudeEvents(payloads(await response.text()));
    const delta = events.filter((event) => event.type === "message_delta");
    assert.equal(delta.length, 1);
    assert.equal(delta[0].delta.stop_reason, reason);
    if (mode === "handoff") {
      assert.ok(events.some((event) => event.content_block?.type === "tool_use"));
    }
    assert.equal(events.at(-1)?.type, "message_stop");
  });
}

for (const [mode, metadata, usage] of [
  ["normal", undefined, { output_tokens: 0 }],
  [
    "reported-zero",
    { promptTokenCount: 0, candidatesTokenCount: 0 },
    { input_tokens: 0, output_tokens: 0 },
  ],
  ["empty-usage", undefined, { output_tokens: 0 }],
  ["read-only", { cachedContentTokenCount: 5 }, { output_tokens: 0, cache_read_input_tokens: 5 }],
  [
    "write-only",
    { cache_creation_input_tokens: 3 },
    { output_tokens: 0, cache_creation_input_tokens: 3 },
  ],
  [
    "mixed-cache",
    { cachedContentTokenCount: 5, cache_creation_input_tokens: 3 },
    { output_tokens: 0, cache_read_input_tokens: 5, cache_creation_input_tokens: 3 },
  ],
  [
    "cache-zero",
    { cachedContentTokenCount: 0, cache_creation_input_tokens: 0 },
    { output_tokens: 0, cache_read_input_tokens: 0, cache_creation_input_tokens: 0 },
  ],
  [
    "reported-counts",
    {
      promptTokenCount: 23,
      candidatesTokenCount: 7,
      thoughtsTokenCount: 3,
      cachedContentTokenCount: 5,
      cache_creation_input_tokens: 1,
      totalTokenCount: 33,
    },
    {
      input_tokens: 18,
      output_tokens: 10,
      cache_read_input_tokens: 5,
      cache_creation_input_tokens: 1,
    },
  ],
] as const) {
  for (const stream of [false, true]) {
    test(`ACP preserves ${mode} usage (stream=${stream})`, async (t) => {
      const { response } = await fakeAgy(t, mode).execute(stream);
      assert.equal(response.status, 200);
      const chunks = stream ? payloads(await response.text()) : [await response.json()];
      const terminal = chunks.at(stream ? -2 : -1) as { response: { usageMetadata?: unknown } };
      assert.equal(Object.hasOwn(terminal.response, "usageMetadata"), metadata !== undefined);
      assert.deepEqual(terminal.response.usageMetadata, metadata);
      const events = claudeEvents(chunks);
      const start = events.find((event) => event.type === "message_start");
      assert.deepEqual(start?.message.usage, { input_tokens: 0, output_tokens: 0 });
      const delta = events.find((event) => event.type === "message_delta");
      assert.ok(delta);
      assert.equal(Object.hasOwn(delta, "usage"), usage !== undefined);
      assert.deepEqual(delta.usage, usage);
    });
  }
}
