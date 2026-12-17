// Shared fake-agy harness for the ACP suite: a scripted child process over
// real pipes, pooled exactly as production pools it.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

// ── A fake agy, driven over its real pipes ─────────────────────────────────

/**
 * A stand-in for `agy acp`. The scenario comes from AGY_FAKE_MODE, so one script
 * serves every case, and it writes what it was asked to do to AGY_FAKE_LOG so a
 * test can assert on the request agy received.
 */
const FAKE_AGY = `import fs from "node:fs";
import net from "node:net";
import readline from "node:readline";

const mode = process.env.AGY_FAKE_MODE || "happy";
const log = process.env.AGY_FAKE_LOG;
const record = (entry) => { if (log) fs.appendFileSync(log, JSON.stringify(entry) + "\\n"); };

const write = (message) => process.stdout.write(JSON.stringify(message) + "\\n");
const reply = (id, result) => write({ jsonrpc: "2.0", id, result });
const fail = (id, code, message) => write({ jsonrpc: "2.0", id, error: { code, message } });

record({ event: "argv", argv: process.argv.slice(2) });
record({ event: "cwd", cwd: process.cwd() });
record({ event: "env", control: process.env.AGY_BRIDGE_CONTROL_PORT ? "set" : "unset", token: process.env.AGY_BRIDGE_TOKEN ? "set" : "unset", pathHasShim: (process.env.PATH || "").includes("agy-bridge-bin") });

if (mode === "slow-start") {
  // Never answers: the start timeout is what is under test.
  setInterval(() => {}, 1000);
} else {
  let sessionId = "session-1";
  let sessionCount = 0;
  const ordinaryModels = mode === "effort-variants"
    ? [{ value: "gemini-4-neon-low" }, { value: "gemini-4-neon-high" }]
    : [{ value: "gemini-3.8-flash" }, { value: "gemini-4-argon" },
       ...(mode === "turn-config" ? [{ value: "claude-opus-5-5" }] : [])];
  let promptCount = 0;
  let nextClientId = 1000;
  const thoughtDefault = mode === "turn-config" ? "low" : "medium";
  const thoughtOptions = mode === "turn-config" ? ["low", "high"] : ["low", "medium", "high"];
  let currentModel = "gemini-3.8-flash";
  const nativeScenario = mode.startsWith("native-");
  const nativeValue = mode === "native-enterprise" ? "gemini-pro-orchestrator" : "opaque/native-v2";
  const offersNative = nativeScenario && mode !== "native-unavailable";
  const nativeOption = { value: nativeValue, name: "Orchestrator (Pro) (High)" };
  const modelOptions = [
    ...ordinaryModels,
    ...(offersNative ? [{ group: "custom", name: "Agent modes", options: [nativeOption] }] : []),
  ];
  const modelSelector = nativeScenario ? "account-model-option" : "model";
  const currentModelOption = () => ({
    id: modelSelector, type: "select", category: "model", currentValue: currentModel,
    options: modelOptions,
  });
  const legacyModels = mode === "native-legacy" || mode === "native-denied"
    ? [{ modelId: nativeValue, name: nativeOption.name }]
    : [];
  let outputLimit = "512";
  const outputConfig = () => mode === "turn-config"
    ? [{ id: "max_output_tokens", type: "select", currentValue: outputLimit, options: [{ value: "16" }, { value: "512" }, { value: "1024" }] }]
    : [];
  const permissionWaiters = new Map();

  const chunk = (text) => write({
    jsonrpc: "2.0",
    method: "session/update",
    params: { sessionId, update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text } } },
  });

  // agy asks the client for permission: one request, answered later by id.
  const ask = (toolCall) => {
    const id = nextClientId++;
    write({
      jsonrpc: "2.0", id, method: "session/request_permission",
      params: {
        sessionId,
        toolCall,
        options: [
          { optionId: "allow", kind: "allow_once" },
          { optionId: "reject", kind: "reject_once" },
        ],
      },
    });
    return new Promise((resolve) => permissionWaiters.set(id, resolve));
  };

  // agy runs a client tool by dialing the loopback control port, the same way
  // its MCP shim does: one JSON line, one JSON line back.
  const controlCall = (name, args) =>
    new Promise((resolve) => {
      const port = Number(process.env.AGY_BRIDGE_CONTROL_PORT);
      const token = process.env.AGY_BRIDGE_TOKEN;
      if (!port || !token) { resolve({ error: "no control port" }); return; }
      const socket = net.createConnection({ host: "127.0.0.1", port }, () => {
        socket.write(JSON.stringify({ token, kind: "call", name, arguments: args }) + "\\n");
      });
      let buffer = "";
      socket.setEncoding("utf8");
      socket.on("data", (data) => {
        buffer += data;
        const newline = buffer.indexOf("\\n");
        if (newline < 0) return;
        socket.end();
        try { resolve(JSON.parse(buffer.slice(0, newline))); }
        catch { resolve({ error: "bad control reply" }); }
      });
      socket.on("error", () => resolve({ error: "control socket" }));
    });

  const rl = readline.createInterface({ input: process.stdin });
  rl.on("line", (line) => {
    let message;
    try { message = JSON.parse(line); } catch { return; }

    // The client's reply to agy's own request: no method, an id we assigned.
    if (!message.method) {
      const waiter = permissionWaiters.get(message.id);
      if (waiter) {
        permissionWaiters.delete(message.id);
        waiter(message.result);
      }
      return;
    }

    record({ event: "request", method: message.method, params: message.params });

    if (message.method === "initialize") {
      if (mode === "too-old") {
        reply(message.id, { agentInfo: { version: "1.4.0" }, agentCapabilities: {} });
        return;
      }
      if (mode === "no-version") {
        reply(message.id, { agentCapabilities: {} });
        return;
      }
      reply(message.id, {
        agentInfo: { version: "1.5.9" },
        agentCapabilities: {
          promptCapabilities: { image: mode === "images", audio: mode === "audio" },
          _meta: { antigravity: { systemPrompt: { append: true } } },
          sessionCapabilities: { resume: true },
        },
      });
      return;
    }

    if (message.method === "session/new") {
      record({ event: "session-new", meta: message.params._meta ?? null });
      if (mode === "no-session") { reply(message.id, {}); return; }
      // Never answers: the session setup deadline is what is under test.
      if (mode === "hang-session") return;
      // Answers late, so a caller can act while the session is being set up.
      const answer = mode === "slow-session" || mode === "slow-setup"
        ? (result) => setTimeout(() => reply(message.id, result), mode === "slow-setup" ? 300 : 400)
        : (result) => reply(message.id, result);
      // A reopen must not answer with the id it just retired, or the client
      // cannot tell rotation from reuse.
      sessionId = "session-" + ++sessionCount;
      currentModel = "gemini-3.8-flash";
      outputLimit = "512";
      answer({
        sessionId,
        ...(mode === "account-tier" ? { _meta: { antigravity: { tier: { name: "Paid Pro", id: "pro" } } } } : {}),
        models: { currentModelId: currentModel, availableModels: legacyModels },
        configOptions: [
          currentModelOption(),
          {
            id: "thought_level", type: "select", category: "thought_level", currentValue: thoughtDefault,
            options: thoughtOptions.map((value) => ({ value })),
          },
          ...outputConfig(),
        ],
      });
      return;
    }

    if (message.method === "session/resume") {
      if (mode === "no-resume") { fail(message.id, -32602, "unknown session"); return; }
      sessionId = message.params.sessionId;
      reply(message.id, {
        sessionId, models: { currentModelId: "gemini-3.8-flash" }, configOptions: [],
        ...(mode === "resume-tier" ? { _meta: { antigravity: { tier: { name: "Ultra", id: "ultra" } } } } : {}),
      });
      return;
    }

    if (message.method === "session/set_config_option") {
      if (mode === "no-config-method" || mode === "native-legacy") {
        fail(message.id, -32601, "Method not found");
        return;
      }
      if (mode === "native-denied") {
        fail(message.id, -32001, "Model selection refused");
        return;
      }
      record({ event: "config", id: message.params.configId, value: message.params.value });
      const chosen = message.params.value;
      if (message.params.configId === modelSelector && currentModel !== chosen) {
        currentModel = chosen;
        outputLimit = chosen === "gemini-4-argon" ? "1024" : "512";
      }
      if (message.params.configId === "max_output_tokens") outputLimit = chosen;
      reply(message.id, {
        configOptions: [
          ...(mode === "native-no-ack" ? [] : [currentModelOption()]),
          {
            id: "thought_level", type: "select", category: "thought_level",
            currentValue: message.params.configId === "thought_level" ? chosen : thoughtDefault,
            options: thoughtOptions.map((value) => ({ value })),
          },
          ...outputConfig(),
        ],
      });
      return;
    }

    if (message.method === "session/set_model") {
      record({ event: "set-model", modelId: message.params.modelId });
      currentModel = message.params.modelId;
      reply(message.id, {});
      return;
    }

    if (message.method === "session/cancel") {
      record({ event: "cancel" });
      return;
    }

    if (message.method === "session/prompt") {
      const text = (message.params.prompt || [])
        .filter((part) => part.type === "text")
        .map((part) => part.text)
        .join("");
      record({ event: "prompt-parts", parts: message.params.prompt, pid: process.pid });
      promptCount++;

      (async () => {
        if (mode === "permission-tool") {
          const outcome = await ask({ title: "mcp(ide-tools/read_file)" });
          record({ event: "permission", outcome });
          if (outcome?.outcome?.optionId === "allow") {
            const result = await controlCall("mcp_ide-tools_read_file", { path: "a.txt" });
            record({ event: "tool-result", result });
            chunk("read_file ran");
          } else chunk("refused");
        } else if (mode === "empty-tool" && promptCount === 1) {
          const result = await controlCall("mcp_ide-tools_list", { reason: "inspect" });
          record({ event: "tool-result", result });
          chunk("received " + result.result?.content?.[0]?.text);
        } else if (mode === "paired-tools" && promptCount === 1) {
          const results = await Promise.all([controlCall("read", {}), controlCall("list", {})]);
          record({ event: "paired-results", results });
          chunk("both results arrived");
        } else if (mode === "handoff" && promptCount === 1) {
          // A Codex CodeMode request: the client declared a tool and runs it
          // itself. The bridge has no handler, so the call has to come back as
          // the client's tool call rather than as a bridge failure.
          chunk("calling the tool");
          const outcome = await ask({ title: "mcp(ide-tools/read_file)" });
          record({ event: "permission", outcome });
          if (outcome?.outcome?.optionId !== "allow") return fail(message.id, -32602, "denied");
          const result = await controlCall("mcp_ide-tools_read_file", { path: "a.txt" });
          record({ event: "tool-result", result });
          chunk(result.result?.content?.[0]?.text + " received");
        } else if (mode === "permission-other") {
          const outcome = await ask({ title: "run_command" });
          record({ event: "permission", outcome });
          chunk("refused");
        } else if (mode === "banner-credits") {
          chunk("\\n⚠ Your AI credits balance is too low to continue.\\n");
        } else if (mode === "banner-quota") {
          chunk("\\n⚠ RESOURCE_EXHAUSTED (code 429): Resource has been exhausted (e.g. check quota).\\n");
        } else if (mode === "retry-banner") {
          chunk("a\\n⚠ Model produced invalid output.\\nb");
        } else if (mode === "echo") {
          chunk("echo:" + text);
        } else if (mode === "native-completed-tool") {
          write({
            jsonrpc: "2.0",
            method: "session/update",
            params: { sessionId, update: { sessionUpdate: "tool_call", toolCallId: "native-tool", title: "Native check", kind: "read", status: "completed" } },
          });
          chunk("Finished");
        } else if (mode === "thinking" || mode === "thinking-only") {
          write({
            jsonrpc: "2.0", method: "session/update",
            params: { sessionId, update: { sessionUpdate: "agent_thought_chunk", content: { type: "text", text: "considering" } } },
          });
          if (mode === "thinking") chunk("answer");
        } else if (mode === "late" && text === "A") {
          setTimeout(() => chunk("LATE-A "), 350);
          setTimeout(() => reply(message.id, { stopReason: "end_turn" }), 700);
          return;
        } else if (mode === "slow-turn" && text === "A") {
          setTimeout(() => {
            chunk("LATE-A ");
            reply(message.id, { stopReason: "cancelled" });
          }, 400);
          return;
        } else if (mode === "pool" && text === "SLOW") {
          const release = process.env.AGY_FAKE_LOG + ".release";
          const startedAt = Date.now();
          const timer = setInterval(() => {
            if (!fs.existsSync(release) && Date.now() - startedAt < 20000) return;
            clearInterval(timer);
            chunk("done");
            reply(message.id, { stopReason: "end_turn" });
          }, 25);
          return;
        } else if (mode === "late" && promptCount > 1) {
          setTimeout(() => {
            chunk("B");
            reply(message.id, { stopReason: "end_turn" });
          }, 400);
          return;
        } else if (mode === "late" || mode === "slow-turn") {
          chunk("B");
        } else if (mode === "usage" && promptCount === 1) {
          chunk("counted");
          reply(message.id, {
            stopReason: "max_tokens",
            usage: { inputTokens: 7, outputTokens: 0, thoughtTokens: 3, cachedWriteTokens: "4", totalTokens: 10, extra: 1 },
          });
          return;
        } else if (mode === "exit-mid-turn") {
          process.exit(1);
        } else if (mode === "slow") {
          // Let a cancel arrive before the reply.
          setTimeout(() => reply(message.id, { stopReason: "end_turn" }), 400);
          return;
        } else {
          chunk("hello");
        }
        reply(message.id, { stopReason: "end_turn" });
      })();
      return;
    }

    fail(message.id, -32601, "Method not found");
  });
}
`;

export type FakeAgy = { path: string; log: string; cleanup: () => void };

export function installFakeAgy(): FakeAgy {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-fake-"));
  const file = path.join(dir, "agy.mjs");
  fs.writeFileSync(file, FAKE_AGY);
  const log = path.join(dir, "log.ndjson");
  const wrapper = path.join(dir, process.platform === "win32" ? "agy.cmd" : "agy");
  if (process.platform === "win32") {
    fs.writeFileSync(wrapper, `@echo off\r\n"${process.execPath}" "${file}" %*\r\n`);
  } else {
    fs.writeFileSync(wrapper, `#!/bin/sh\nexec "${process.execPath}" "${file}" "$@"\n`, {
      mode: 0o700,
    });
  }
  return {
    path: wrapper,
    log,
    cleanup: () => fs.rmSync(dir, { recursive: true, force: true }),
  };
}

export function readLog(log: string): Array<Record<string, unknown>> {
  if (!fs.existsSync(log)) return [];
  return fs
    .readFileSync(log, "utf8")
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line) as Record<string, unknown>);
}

/** What a test needs to drive one pooled process against the fake agy. */
export async function withTransport<T>(
  mode: string,
  body: (helpers: {
    run: (
      overrides?: Partial<
        Parameters<typeof import("../../open-sse/services/agyCliAcp.ts").runAgyPrompt>[0]
      >
    ) => Promise<import("../../open-sse/services/agyCliAcp.ts").AgyTurnResult>;
    fake: FakeAgy;
    log: () => Array<Record<string, unknown>>;
  }) => Promise<T>
): Promise<T> {
  const fake = installFakeAgy();
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), "agy-work-"));
  const saved = {
    mode: process.env.AGY_FAKE_MODE,
    log: process.env.AGY_FAKE_LOG,
    startTimeout: process.env.AGY_BRIDGE_START_TIMEOUT_MS,
  };
  process.env.AGY_FAKE_MODE = mode;
  process.env.AGY_FAKE_LOG = fake.log;
  const acp = await import("../../open-sse/services/agyCliAcp.ts");
  try {
    let counter = 0;
    return await body({
      fake,
      log: () => readLog(fake.log),
      run: (overrides = {}) =>
        acp.runAgyPrompt({
          connectionId: "conn-test",
          conversationId: `conv-${mode}-${counter++}`,
          workDir,
          agyPath: fake.path,
          parts: [{ type: "text", text: "hi" }],
          ...overrides,
        } as Parameters<typeof acp.runAgyPrompt>[0]),
    });
  } finally {
    await acp.shutdownAgyPool();
    const restore = (key: string, value: string | undefined) => {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    };
    restore("AGY_FAKE_MODE", saved.mode);
    restore("AGY_FAKE_LOG", saved.log);
    restore("AGY_BRIDGE_START_TIMEOUT_MS", saved.startTimeout);
    fs.rmSync(workDir, { recursive: true, force: true });
    fake.cleanup();
  }
}
