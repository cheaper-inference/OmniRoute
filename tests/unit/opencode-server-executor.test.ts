import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import type { AddressInfo } from "node:net";

// The executor reads its URL setting through the settings DB; isolate it so the
// suite never opens the real ~/.omniroute database.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-opencode-server-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const executorModule = await import("../../open-sse/executors/opencodeServer.ts");
const { buildServerEnv, isForwardableFileUrl } =
  await import("../../open-sse/services/opencodeServerSafety.ts");

// Every handle must be released or the node:test process never exits: the shared
// /event stream has a reconnect loop that otherwise keeps retrying a dead fake.
test.after(() => {
  executorModule.closeOpencodeServerEventBus();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Json = Record<string, unknown>;

// Walks a parsed JSON value without `any`: returns undefined on any missing hop.
function dig(value: unknown, ...path: Array<string | number>): unknown {
  let current = value;
  for (const key of path) {
    if (current === null || typeof current !== "object") return undefined;
    current = (current as Record<string | number, unknown>)[key];
  }
  return current;
}

type Captured = { method: string; url: string; body: Json | null };

/**
 * Minimal stand-in for `opencode serve`.
 *
 * The executor must never be unit-tested against a real opencode binary: the
 * whole point of this suite is the wire translation (OpenAI chat/Responses in,
 * session/parts out) and that is fully described by these four endpoints.
 */
async function startFakeServer(options: { eventDelayMs?: number } = {}): Promise<{
  url: string;
  close: () => Promise<void>;
  calls: Captured[];
  lastPrompt: () => Captured | undefined;
  setAssistantText: (text: string) => void;
  failWith: (route: "session" | "prompt_async", status: number, body: string) => void;
  failTurn: (error: Json) => void;
}> {
  const calls: Captured[] = [];
  let assistantText = "OK";
  let turnError: Json | null = null;
  let sessionSeq = 0;
  const failures = new Map<string, { status: number; body: string }>();

  const server = http.createServer((req, res) => {
    const url = req.url || "/";

    // The shared /event stream is long-lived and must be claimed before any
    // body/route handling, otherwise the catch-all below would 404 it.
    // Like the real server, events are never replayed: a client only sees what
    // is published after it connected (announced by `server.connected`).
    if (url.startsWith("/event")) {
      const connect = () => {
        if (res.destroyed) return;
        res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
        res.write(`data: ${JSON.stringify({ type: "server.connected", properties: {} })}\n\n`);
        eventClients.add(res);
      };
      if (options.eventDelayMs) setTimeout(connect, options.eventDelayMs);
      else connect();
      req.on("close", () => eventClients.delete(res));
      return;
    }

    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      let body: Json | null = null;
      try {
        body = raw ? JSON.parse(raw) : null;
      } catch {
        body = null;
      }
      calls.push({ method: req.method || "GET", url, body });

      const json = (status: number, payload: unknown) => {
        res.writeHead(status, { "content-type": "application/json" });
        res.end(JSON.stringify(payload));
      };

      if (url === "/global/health") return json(200, { healthy: true, version: "0.0.0-test" });

      if (url === "/config/providers") {
        return json(200, {
          default: { opencode: "test-model" },
          providers: [
            {
              id: "opencode",
              name: "OpenCode",
              models: {
                "test-model": {
                  id: "test-model",
                  name: "Test Model",
                  cost: { input: 0, output: 0 },
                  limit: { context: 200000, output: 8192 },
                  capabilities: { toolcall: true, reasoning: true },
                },
                "paid-model": {
                  id: "paid-model",
                  name: "Paid Model",
                  cost: { input: 2.5, output: 15 },
                  limit: { context: 100000 },
                  capabilities: { toolcall: false, reasoning: false },
                },
              },
            },
          ],
        });
      }

      if (url === "/session" && req.method === "POST") {
        const failure = failures.get("session");
        if (failure) {
          res.writeHead(failure.status, { "content-type": "text/plain" });
          return res.end(failure.body);
        }
        sessionSeq += 1;
        return json(200, { id: `ses_test_${sessionSeq}`, title: body?.title });
      }

      const messageMatch = /^\/session\/([^/]+)\/message$/.exec(url);
      if (messageMatch && req.method === "POST") {
        if (turnError) {
          return json(200, {
            info: {
              id: "msg_assistant",
              role: "assistant",
              sessionID: messageMatch[1],
              error: turnError,
            },
            parts: [{ type: "step-start", id: "prt_1", messageID: "msg_assistant" }],
          });
        }
        return json(200, {
          info: {
            id: "msg_assistant",
            role: "assistant",
            sessionID: messageMatch[1],
            finish: "stop",
            tokens: { input: 12, output: 3, reasoning: 1, cache: { read: 8, write: 0 } },
          },
          parts: [
            { type: "step-start", id: "prt_1", messageID: "msg_assistant" },
            { type: "text", id: "prt_2", messageID: "msg_assistant", text: assistantText },
            { type: "step-finish", id: "prt_3", messageID: "msg_assistant" },
          ],
        });
      }

      const asyncMatch = /^\/session\/([^/]+)\/prompt_async$/.exec(url);
      if (asyncMatch && req.method === "POST") {
        const failure = failures.get("prompt_async");
        if (failure) {
          res.writeHead(failure.status, { "content-type": "text/plain" });
          return res.end(failure.body);
        }
        res.writeHead(204);
        res.end();
        // Deliver the same shape the real server emits on /event.
        setTimeout(() => {
          broadcast(asyncMatch[1]);
        }, 10);
        return;
      }

      if (/^\/session\/[^/]+$/.test(url) && req.method === "DELETE") return json(200, true);

      return json(404, { name: "NotFound", data: { message: `no route for ${url}` } });
    });
  });

  const eventClients = new Set<http.ServerResponse>();
  function broadcast(sessionID: string): void {
    const failed = [
      {
        type: "message.updated",
        properties: { info: { id: "msg_assistant", role: "assistant", sessionID } },
      },
      { type: "session.error", properties: { sessionID, error: turnError } },
      { type: "session.idle", properties: { sessionID } },
    ];
    const frames = turnError
      ? failed
      : [
          {
            type: "message.updated",
            properties: { info: { id: "msg_assistant", role: "assistant", sessionID } },
          },
          {
            type: "message.part.delta",
            properties: {
              sessionID,
              messageID: "msg_assistant",
              partID: "prt_2",
              field: "text",
              delta: assistantText,
            },
          },
          { type: "session.idle", properties: { sessionID } },
        ];
    for (const client of eventClients) {
      for (const frame of frames) client.write(`data: ${JSON.stringify(frame)}\n\n`);
    }
  }

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;

  return {
    url: `http://127.0.0.1:${address.port}`,
    calls,
    lastPrompt: () => [...calls].reverse().find((call) => call.url.endsWith("/message")),
    setAssistantText: (text: string) => {
      assistantText = text;
    },
    failWith: (route, status, body) => {
      failures.set(route, { status, body });
    },
    failTurn: (error: Json) => {
      turnError = error;
    },
    close: () =>
      new Promise<void>((resolve) => {
        for (const client of eventClients) client.end();
        server.close(() => resolve());
      }),
  };
}

test("opencode-server: maps a chat request onto an opencode session turn", async () => {
  const fake = await startFakeServer();
  process.env.OPENCODE_SERVER_URL = fake.url;
  const { OpencodeServerExecutor } = await import("../../open-sse/executors/opencodeServer.ts");
  const { clearOpencodeServerSettingsCache } =
    await import("../../open-sse/executors/opencodeServer.ts");
  clearOpencodeServerSettingsCache();

  try {
    const executor = new OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [
          { role: "system", content: "be terse" },
          { role: "user", content: "hi" },
        ],
      },
      stream: false,
      credentials: {},
    });

    assert.equal(result.response.status, 200);
    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "object"), "chat.completion");
    assert.equal(dig(payload, "choices", 0, "message", "content"), "OK");
    assert.equal(dig(payload, "choices", 0, "finish_reason"), "stop");
    // input 12 + cache.read 8
    assert.equal(dig(payload, "usage", "prompt_tokens"), 20);
    assert.equal(dig(payload, "usage", "completion_tokens_details", "reasoning_tokens"), 1);

    const prompt = fake.lastPrompt();
    assert.ok(prompt, "expected a POST to /session/:id/message");
    // `system` is a STRING on purpose: on the server it replaces the agent
    // system prompt (~6.8k tokens) instead of appending to it.
    assert.equal(typeof dig(prompt, "body", "system"), "string");
    assert.match(String(dig(prompt, "body", "system")), /be terse/);
    // Tools must be disabled, otherwise the agent toolset is injected again.
    assert.deepEqual(dig(prompt, "body", "tools"), {});
    assert.equal(dig(prompt, "body", "model", "providerID"), "opencode");
    assert.equal(dig(prompt, "body", "model", "modelID"), "test-model");
    assert.equal(dig(prompt, "body", "parts", 0, "type"), "text");
    assert.match(String(dig(prompt, "body", "parts", 0, "text")), /\[user\] hi/);
  } finally {
    await fake.close();
  }
});

test("opencode-server: unknown model fails loudly instead of hitting the upstream", async () => {
  const fake = await startFakeServer();
  process.env.OPENCODE_SERVER_URL = fake.url;
  const { OpencodeServerExecutor, clearOpencodeServerSettingsCache } =
    await import("../../open-sse/executors/opencodeServer.ts");
  clearOpencodeServerSettingsCache();

  try {
    const executor = new OpencodeServerExecutor();
    await assert.rejects(
      executor.execute({
        model: "opencode-server/does-not-exist",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: {},
      }),
      /unknown model/
    );
  } finally {
    await fake.close();
  }
});

test("opencode-server: streaming forwards deltas and terminates with [DONE]", async () => {
  const fake = await startFakeServer();
  fake.setAssistantText("streamed-text");
  process.env.OPENCODE_SERVER_URL = fake.url;
  const { OpencodeServerExecutor, clearOpencodeServerSettingsCache } =
    await import("../../open-sse/executors/opencodeServer.ts");
  clearOpencodeServerSettingsCache();

  try {
    const executor = new OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });

    assert.equal(result.response.status, 200);
    const raw = await result.response.text();
    assert.match(raw, /"content":"streamed-text"/);
    assert.match(raw, /"finish_reason":"stop"/);
    assert.match(raw, /data: \[DONE\]/);
    // The async prompt path must be used, never the blocking one.
    assert.ok(fake.calls.some((call) => call.url.endsWith("/prompt_async")));
  } finally {
    await fake.close();
  }
});

test("opencode-server: tool envelope becomes OpenAI tool_calls", async () => {
  const fake = await startFakeServer();
  fake.setAssistantText('{"tool_calls":[{"name":"get_weather","arguments":{"city":"Lisboa"}}]}');
  process.env.OPENCODE_SERVER_URL = fake.url;
  const { OpencodeServerExecutor, clearOpencodeServerSettingsCache } =
    await import("../../open-sse/executors/opencodeServer.ts");
  clearOpencodeServerSettingsCache();

  try {
    const executor = new OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [{ role: "user", content: "weather in Lisboa?" }],
        tools: [
          {
            type: "function",
            function: {
              name: "get_weather",
              description: "weather",
              parameters: { type: "object" },
            },
          },
        ],
        tool_choice: "required",
      },
      stream: false,
      credentials: {},
    });

    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "choices", 0, "finish_reason"), "tool_calls");
    assert.equal(dig(payload, "choices", 0, "message", "content"), null);
    assert.equal(
      dig(payload, "choices", 0, "message", "tool_calls", 0, "function", "name"),
      "get_weather"
    );
    assert.deepEqual(
      JSON.parse(
        String(dig(payload, "choices", 0, "message", "tool_calls", 0, "function", "arguments"))
      ),
      {
        city: "Lisboa",
      }
    );
  } finally {
    await fake.close();
  }
});

test("opencode-server: Responses input produces a Responses payload", async () => {
  const fake = await startFakeServer();
  process.env.OPENCODE_SERVER_URL = fake.url;
  const { OpencodeServerExecutor, clearOpencodeServerSettingsCache } =
    await import("../../open-sse/executors/opencodeServer.ts");
  clearOpencodeServerSettingsCache();

  try {
    const executor = new OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { input: "just say OK" },
      stream: false,
      credentials: {},
    });

    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "object"), "response");
    assert.equal(dig(payload, "status"), "completed");
    assert.equal(dig(payload, "output_text"), "OK");
    assert.equal(dig(payload, "usage", "input_tokens"), 20);
  } finally {
    await fake.close();
  }
});
const LEAKY_UPSTREAM_BODY =
  "Error: boom at /home/operator/.local/share/opencode/auth.json sk-live-SECRETSECRETSECRET12345 (stack: at Object.<anonymous> /srv/app.js:1:1)";

test("opencode-server: upstream error text is never echoed to the client (non-stream)", async () => {
  const fake = await startFakeServer();
  fake.failWith("session", 500, LEAKY_UPSTREAM_BODY);
  process.env.OPENCODE_SERVER_URL = fake.url;
  executorModule.clearOpencodeServerSettingsCache();

  try {
    const executor = new executorModule.OpencodeServerExecutor();
    await assert.rejects(
      executor.execute({
        model: "opencode-server/test-model",
        body: { messages: [{ role: "user", content: "hi" }] },
        stream: false,
        credentials: {},
      }),
      (error: Error) => {
        assert.match(error.message, /\[opencode-server\] \/session -> 500/);
        assert.doesNotMatch(error.message, /SECRET|auth\.json|stack|\/srv\/app/);
        return true;
      }
    );
  } finally {
    await fake.close();
  }
});

test("opencode-server: streaming errors use the sanitized error envelope", async () => {
  const fake = await startFakeServer();
  fake.failWith("prompt_async", 500, LEAKY_UPSTREAM_BODY);
  process.env.OPENCODE_SERVER_URL = fake.url;
  executorModule.clearOpencodeServerSettingsCache();

  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });
    const raw = await result.response.text();
    assert.match(raw, /"error":/);
    assert.match(raw, /"code":"bad_gateway"/);
    assert.match(raw, /\[opencode-server\]/);
    assert.doesNotMatch(raw, /SECRET|auth\.json|stack|\/srv\/app/);
  } finally {
    await fake.close();
  }
});

test("opencode-server: only https and data URLs are forwarded as file parts", async () => {
  const fake = await startFakeServer();
  process.env.OPENCODE_SERVER_URL = fake.url;
  executorModule.clearOpencodeServerSettingsCache();

  try {
    const executor = new executorModule.OpencodeServerExecutor();
    await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "look" },
              { type: "image_url", image_url: { url: "file:///etc/passwd" } },
              { type: "image_url", image_url: { url: "http://127.0.0.1:8080/secret.png" } },
              { type: "image_url", image_url: { url: "https://localhost/secret.png" } },
              { type: "image_url", image_url: { url: "https://192.168.1.10/secret.png" } },
              { type: "input_file", file_url: "/etc/shadow" },
              { type: "image_url", image_url: { url: "https://example.com/ok.png" } },
              { type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } },
            ],
          },
        ],
      },
      stream: false,
      credentials: {},
    });
    const prompt = fake.lastPrompt();
    assert.ok(prompt);
    const urls = (dig(prompt, "body", "parts") as Json[])
      .filter((part) => part.type === "file")
      .map((part) => part.url);
    assert.deepEqual(urls, ["https://example.com/ok.png", "data:image/png;base64,AAAA"]);
  } finally {
    await fake.close();
  }
});

test("opencode-server: the spawned server gets a minimal environment, not process.env", () => {
  const env = buildServerEnv({
    PATH: "/usr/bin",
    HOME: "/home/op",
    JWT_SECRET: "jwt-secret-value",
    API_KEY_SECRET: "api-key-secret-value",
    STORAGE_ENCRYPTION_KEY: "storage-key",
    OPENAI_API_KEY: "sk-provider",
    OPENCODE_CONFIG: "/home/op/opencode.json",
  });
  assert.deepEqual(env, {
    PATH: "/usr/bin",
    HOME: "/home/op",
    OPENCODE_CONFIG: "/home/op/opencode.json",
  });
});

test("opencode-server: the CLI binary is not a settings key", async () => {
  const { updateSettingsSchema } = await import("../../src/shared/validation/settingsSchemas.ts");
  const parsed = updateSettingsSchema.safeParse({
    opencode_server_url: "http://127.0.0.1:4096",
    opencode_server_bin: "/tmp/evil",
  });
  assert.equal(parsed.success, true);
  assert.equal(parsed.data?.opencode_server_url, "http://127.0.0.1:4096");
  assert.equal("opencode_server_bin" in (parsed.data ?? {}), false);
});

// A loopback port with nothing listening (bound, then released).
async function deadLoopbackUrl(): Promise<string> {
  const probe = http.createServer();
  await new Promise<void>((resolve) => probe.listen(0, "127.0.0.1", resolve));
  const { port } = probe.address() as AddressInfo;
  await new Promise<void>((resolve) => probe.close(() => resolve()));
  return `http://127.0.0.1:${port}`;
}

test("opencode-server: a request never spawns the server; a dead server is a clean 503", async () => {
  // OPENCODE_SERVER_BIN points at a script that leaves a marker when executed. The
  // old executor autostarted `opencode serve` from the request path (Hard Rules
  // #15/#17); now only the local-only /api/services/opencode-server/start does.
  const marker = path.join(TEST_DATA_DIR, "spawned.marker");
  const fakeBin = path.join(TEST_DATA_DIR, "fake-opencode.sh");
  fs.writeFileSync(fakeBin, `#!/bin/sh\necho spawned > "${marker}"\nsleep 5\n`, { mode: 0o755 });
  process.env.OPENCODE_SERVER_URL = await deadLoopbackUrl();
  process.env.OPENCODE_SERVER_BIN = fakeBin;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 503);
    const payload = (await result.response.json()) as Json;
    const message = String(dig(payload, "error", "message"));
    assert.match(message, /opencode server not running/);
    assert.match(message, /opencode serve/);
    assert.doesNotMatch(JSON.stringify(payload), /\bat \S+:\d+:\d+|node:internal|Error:/);
    await new Promise((resolve) => setTimeout(resolve, 300));
    assert.equal(fs.existsSync(marker), false, "the executor must not spawn anything");
  } finally {
    delete process.env.OPENCODE_SERVER_BIN;
  }
});

test("opencode-server: the executor's import graph carries no process API", () => {
  // Static half of the guarantee above, mirroring check:route-guard-membership:
  // none of the executor's own modules may load child_process / worker_threads,
  // and the launcher (which does) is not imported by the executor.
  const root = path.resolve(import.meta.dirname, "../..");
  const executorSource = fs.readFileSync(
    path.join(root, "open-sse/executors/opencodeServer.ts"),
    "utf8"
  );
  assert.doesNotMatch(executorSource, /(?:from\s*|import\s*\(\s*)["'][^"']*opencodeServerLauncher/);
  for (const rel of [
    "open-sse/executors/opencodeServer.ts",
    "open-sse/services/opencodeServerEndpoint.ts",
    "open-sse/services/opencodeServerEventBus.ts",
    "open-sse/services/opencodeServerSafety.ts",
    "open-sse/services/opencodeServerSettings.ts",
    "open-sse/services/opencodeServerWire.ts",
  ]) {
    const source = fs.readFileSync(path.join(root, rel), "utf8");
    assert.doesNotMatch(source, /["'](?:node:)?(?:child_process|worker_threads)["']/, rel);
  }
});

test("opencode-server: closing the event bus stops its reconnect loop", async () => {
  const fake = await startFakeServer();
  process.env.OPENCODE_SERVER_URL = fake.url;
  executorModule.clearOpencodeServerSettingsCache();

  const executor = new executorModule.OpencodeServerExecutor();
  const result = await executor.execute({
    model: "opencode-server/test-model",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: true,
    credentials: {},
  });
  await result.response.text();
  // Kill the server first: with the old bus this left a retry loop (and its
  // timers) running forever against a dead port.
  await fake.close();
  executorModule.closeOpencodeServerEventBus();
  executorModule.closeOpencodeServerEventBus(); // idempotent
});

test("opencode-server: the URL setting is pushed by the runtime-settings applier, never read from src/", async () => {
  // open-sse must not gain an import edge into src/ (boundary ratchet): the dashboard
  // URL setting reaches the executor through applyRuntimeSettings(), like every other
  // runtime-tunable open-sse knob, and lives on globalThis so every bundle sees it.
  const root = path.resolve(import.meta.dirname, "../..");
  const settingsSource = fs.readFileSync(
    path.join(root, "open-sse/services/opencodeServerSettings.ts"),
    "utf8"
  );
  assert.doesNotMatch(settingsSource, /["']@\/|["'](?:\.\.\/)+src\//);

  const settingsModule = await import("../../open-sse/services/opencodeServerSettings.ts");
  const { applyRuntimeSettings, resetRuntimeSettingsStateForTests } =
    await import("../../src/lib/config/runtimeSettings.ts");
  try {
    resetRuntimeSettingsStateForTests();
    settingsModule.clearOpencodeServerSettingsCache();
    await applyRuntimeSettings(
      { opencode_server_url: "http://127.0.0.1:5123" },
      { force: true, source: "test" }
    );
    assert.deepEqual(await settingsModule.readOpencodeServerSettings(), {
      url: "http://127.0.0.1:5123",
    });

    // A later save that clears the URL falls back to the default (empty setting).
    await applyRuntimeSettings({ opencode_server_url: "" }, { source: "test" });
    assert.deepEqual(await settingsModule.readOpencodeServerSettings(), {});
  } finally {
    resetRuntimeSettingsStateForTests();
    settingsModule.clearOpencodeServerSettingsCache();
  }
});

// OpenCode 2.x moved every route under /api/ (Basic auth) and serves the web app's
// index.html on the legacy paths, so a v1-only executor must recognize it instead of
// treating that HTML 200 as a healthy server (field test on PR #16995, v2.2.5).
type FakeRoute = { status: number; type: "json" | "html"; body?: unknown };

async function startStaticServer(
  routes: Record<string, FakeRoute>
): Promise<{ url: string; hits: string[]; close: () => Promise<void> }> {
  const hits: string[] = [];
  const spa: FakeRoute = { status: 200, type: "html" };
  const server = http.createServer((req, res) => {
    const url = (req.url || "/").split("?")[0];
    hits.push(`${req.method} ${url}`);
    const route = routes[url] ?? spa;
    if (route.type === "json") {
      res.writeHead(route.status, { "content-type": "application/json" });
      res.end(JSON.stringify(route.body ?? {}));
    } else {
      res.writeHead(route.status, { "content-type": "text/html; charset=utf-8" });
      res.end("<!doctype html><html><body><div id=root></div></body></html>");
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${address.port}`,
    hits,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

const V2_API_PROVIDER: Record<string, FakeRoute> = {
  "/api/provider": {
    status: 401,
    type: "json",
    body: { error: "Unauthorized" },
  },
};

test("opencode-server: the health probe tells a v1 server from a v2 one", async () => {
  const { probeOpencodeServerHealth } =
    await import("../../open-sse/services/opencodeServerEndpoint.ts");
  const cases: Array<[string, Record<string, FakeRoute>, unknown]> = [
    [
      "v1 JSON health",
      {
        "/global/health": { status: 200, type: "json", body: { healthy: true, version: "1.19.2" } },
      },
      { healthy: true, version: "1.19.2", apiMajor: 1 },
    ],
    [
      "v2 JSON health",
      {
        "/global/health": { status: 200, type: "json", body: { healthy: true, version: "2.2.5" } },
      },
      { healthy: true, version: "2.2.5", apiMajor: 2 },
    ],
    [
      "v2 web app on the legacy path, JSON under /api/",
      V2_API_PROVIDER,
      { healthy: true, apiMajor: 2 },
    ],
    ["a web app that is not an opencode server", {}, null],
  ];
  for (const [label, routes, expected] of cases) {
    const fake = await startStaticServer(routes);
    try {
      assert.deepEqual(await probeOpencodeServerHealth(fake.url), expected, label);
    } finally {
      await fake.close();
    }
  }
});

// ── Fake opencode v2 server: `/api/*` behind Basic auth, `/api/event` stream ──

const V2_PASSWORD = "v2-secret";
const V2_AUTHORIZATION = `Basic ${Buffer.from(`opencode:${V2_PASSWORD}`, "utf8").toString("base64")}`;

const V2_MODELS = [
  {
    id: "test-model",
    modelID: "upstream-test",
    providerID: "opencode",
    name: "Test Model",
    type: "chat",
    enabled: true,
    capabilities: { tools: true, input: ["text"], output: ["text"] },
    cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
    limit: { context: 200000, output: 8192 },
  },
  {
    id: "paid-model",
    modelID: "paid-model",
    providerID: "opencode",
    name: "Paid Model",
    type: "chat",
    enabled: true,
    capabilities: { tools: false, input: ["text"], output: ["text"] },
    cost: [{ input: 2.5, output: 15, cache: { read: 0, write: 0 } }],
    limit: { context: 100000, output: 4096 },
  },
  {
    id: "disabled-model",
    modelID: "disabled-model",
    providerID: "opencode",
    name: "Disabled Model",
    type: "chat",
    enabled: false,
    capabilities: { tools: false, input: ["text"], output: ["text"] },
    cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
    limit: { context: 100000, output: 4096 },
  },
  {
    id: "embed-model",
    modelID: "embed-model",
    providerID: "opencode",
    name: "Embed Model",
    type: "embedding",
    enabled: true,
    capabilities: { tools: false, input: ["text"], output: ["text"] },
    cost: [{ input: 0, output: 0, cache: { read: 0, write: 0 } }],
    limit: { context: 100000, output: 4096 },
  },
];

type V2Call = Captured & { authorization?: string };

async function startFakeV2Server(
  options: {
    password?: string;
    assistantText?: string;
    error?: { type: string; message: string; status?: number };
    errorText?: string;
    errorOnlyOnIdle?: boolean;
    deferBroadcast?: boolean;
    onPrompt?: (sessionID: string) => void;
  } = {}
): Promise<{
  url: string;
  calls: V2Call[];
  eventConnections: () => number;
  dropEventStreams: () => void;
  broadcastTo: (sessionID: string) => void;
  close: () => Promise<void>;
}> {
  const password = options.password ?? V2_PASSWORD;
  const expectedAuthorization = `Basic ${Buffer.from(`opencode:${password}`, "utf8").toString("base64")}`;
  const assistantText = options.assistantText ?? "OK V2";
  const errorText = options.errorText ?? "";
  const turnError = options.error ?? null;
  const calls: V2Call[] = [];
  const eventClients = new Set<http.ServerResponse>();
  let sessionSeq = 0;
  let eventConnectionCount = 0;

  const splitText = (text: string): string[] =>
    text.length > 1 ? [text.slice(0, -1), text.slice(-1)] : [text];

  const errorPayload = (): Json | null =>
    turnError
      ? {
          type: turnError.type,
          message: turnError.message,
          ...(turnError.status !== undefined ? { status: turnError.status } : {}),
        }
      : null;

  function broadcast(sessionID: string): void {
    const error = errorPayload();
    const frames: Json[] = error
      ? [
          ...(errorText
            ? [
                {
                  type: "session.text.delta",
                  data: {
                    sessionID,
                    assistantMessageID: "msg_v2_assistant",
                    ordinal: 0,
                    delta: errorText,
                  },
                },
                {
                  type: "session.text.ended",
                  data: {
                    sessionID,
                    assistantMessageID: "msg_v2_assistant",
                    ordinal: 0,
                    text: errorText,
                    native: {},
                  },
                },
              ]
            : []),
          {
            type: "session.step.failed",
            data: { sessionID, assistantMessageID: "msg_v2_assistant", error },
          },
          { type: "session.execution.failed", data: { sessionID, error } },
        ]
      : [
          {
            type: "session.step.started",
            data: {
              sessionID,
              assistantMessageID: "msg_v2_assistant",
              agent: "build",
              model: { id: "test-model", providerID: "opencode" },
              started: Date.now(),
            },
          },
          {
            type: "session.reasoning.delta",
            data: {
              sessionID,
              assistantMessageID: "msg_v2_assistant",
              ordinal: 1,
              delta: "thinking-v2",
            },
          },
          {
            type: "session.reasoning.ended",
            data: {
              sessionID,
              assistantMessageID: "msg_v2_assistant",
              ordinal: 1,
              text: "thinking-v2",
              native: {},
            },
          },
          ...splitText(assistantText).map((delta) => ({
            type: "session.text.delta",
            data: { sessionID, assistantMessageID: "msg_v2_assistant", ordinal: 0, delta },
          })),
          {
            type: "session.text.ended",
            data: {
              sessionID,
              assistantMessageID: "msg_v2_assistant",
              ordinal: 0,
              text: assistantText,
              native: {},
            },
          },
          {
            type: "session.step.ended",
            data: {
              sessionID,
              assistantMessageID: "msg_v2_assistant",
              finish: "stop",
              rawFinish: "stop",
              cost: 0,
              tokens: { input: 12, output: 3, reasoning: 1, cache: { read: 8, write: 0 } },
            },
          },
          { type: "session.execution.succeeded", data: { sessionID } },
        ];
    for (const client of eventClients) {
      for (const frame of frames) client.write(`data: ${JSON.stringify(frame)}\n\n`);
    }
  }

  const server = http.createServer((req, res) => {
    const url = (req.url || "/").split("?")[0];
    if (url === "/api/event") {
      const authorization = req.headers.authorization;
      calls.push({ method: "GET", url, body: null, authorization });
      if (authorization !== expectedAuthorization) {
        res.writeHead(401, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: "Unauthorized" }));
        return;
      }
      res.writeHead(200, { "content-type": "text/event-stream", "cache-control": "no-cache" });
      eventConnectionCount += 1;
      res.write(
        `data: ${JSON.stringify({ type: "server.connected", data: { stream: "v2" } })}\n\n`
      );
      eventClients.add(res);
      req.on("close", () => eventClients.delete(res));
      return;
    }

    if (url === "/global/health") {
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end("<!doctype html><html><body>opencode web app</body></html>");
      return;
    }

    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      let body: Json | null = null;
      try {
        body = raw ? (JSON.parse(raw) as Json) : null;
      } catch {
        body = null;
      }
      const authorization = req.headers.authorization;
      calls.push({ method: req.method || "GET", url, body, authorization });
      const json = (status: number, payload: unknown) => {
        res.writeHead(status, { "content-type": "application/json" });
        res.end(JSON.stringify(payload));
      };

      if (!url.startsWith("/api/")) return json(404, { error: "NotFound" });
      if (authorization !== expectedAuthorization) return json(401, { error: "Unauthorized" });

      if (url === "/api/provider") return json(200, { data: [] });
      if (url === "/api/model") return json(200, { data: V2_MODELS });

      if (url === "/api/session" && req.method === "POST") {
        sessionSeq += 1;
        return json(200, { data: { id: `ses_v2_${sessionSeq}` } });
      }

      const promptMatch = /^\/api\/session\/([^/]+)\/prompt$/.exec(url);
      if (promptMatch && req.method === "POST") {
        options.onPrompt?.(promptMatch[1]);
        json(200, { data: { id: "msg_user", sessionID: promptMatch[1], type: "user" } });
        if (!options.deferBroadcast && eventClients.size > 0) {
          setTimeout(() => broadcast(promptMatch[1]), 10);
        }
        return;
      }

      const waitMatch = /^\/api\/experimental\/session\/([^/]+)\/wait$/.exec(url);
      if (waitMatch && req.method === "POST") {
        res.writeHead(204);
        res.end();
        return;
      }

      const messagesMatch = /^\/api\/session\/([^/]+)\/message$/.exec(url);
      if (messagesMatch && req.method === "GET") {
        const error = errorPayload();
        const data: Json[] = error
          ? [
              { type: "idle", id: "msg_v2_idle", outcome: "failed", error },
              {
                type: "assistant",
                id: "msg_v2_assistant",
                finish: "error",
                ...(options.errorOnlyOnIdle ? {} : { error }),
                content: errorText ? [{ type: "text", text: errorText }] : [],
              },
              { type: "user", id: "msg_user", text: "hi" },
            ]
          : [
              { type: "user", id: "msg_user", text: "hi" },
              {
                type: "assistant",
                id: "msg_v2_assistant",
                finish: "stop",
                tokens: { input: 12, output: 3, reasoning: 1, cache: { read: 8, write: 0 } },
                content: [
                  { type: "reasoning", text: "thinking-v2" },
                  { type: "text", text: assistantText },
                ],
              },
            ];
        return json(200, { data, cursor: { previous: null, next: null } });
      }

      const deleteMatch = /^\/api\/session\/([^/]+)$/.exec(url);
      if (deleteMatch && req.method === "DELETE") {
        res.writeHead(204);
        res.end();
        return;
      }

      const interruptMatch = /^\/api\/session\/([^/]+)\/interrupt$/.exec(url);
      if (interruptMatch && req.method === "POST") return json(200, { interrupted: false });

      return json(404, { error: "NotFound" });
    });
  });

  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${address.port}`,
    calls,
    eventConnections: () => eventConnectionCount,
    dropEventStreams: () => {
      for (const client of eventClients) client.end();
      eventClients.clear();
    },
    broadcastTo: (sessionID: string) => broadcast(sessionID),
    close: () =>
      new Promise<void>((resolve) => {
        for (const client of eventClients) client.end();
        server.close(() => resolve());
      }),
  };
}

function restoreEnvValue(key: string, value: string | undefined): void {
  if (value === undefined) delete process.env[key];
  else process.env[key] = value;
}

function streamedField(raw: string, field: "content" | "reasoning_content"): string {
  let out = "";
  for (const line of raw.split("\n")) {
    if (!line.startsWith("data: ") || line === "data: [DONE]") continue;
    try {
      const chunk = JSON.parse(line.slice("data: ".length)) as {
        choices?: Array<{ delta?: Record<string, unknown> }>;
      };
      const value = chunk.choices?.[0]?.delta?.[field];
      if (typeof value === "string") out += value;
    } catch {
      /* non-JSON SSE line */
    }
  }
  return out;
}

test("opencode-server: v2 Basic auth password precedence is OPENCODE_PASSWORD then OPENCODE_SERVER_PASSWORD", async () => {
  const { opencodeServerV2AuthHeaders, opencodeServerV2Password } =
    await import("../../open-sse/services/opencodeServerEndpoint.ts");
  assert.equal(
    opencodeServerV2Password({ OPENCODE_PASSWORD: "primary", OPENCODE_SERVER_PASSWORD: "legacy" }),
    "primary"
  );
  assert.equal(
    opencodeServerV2Password({ OPENCODE_PASSWORD: "", OPENCODE_SERVER_PASSWORD: "legacy" }),
    "legacy"
  );
  assert.equal(opencodeServerV2Password({ OPENCODE_SERVER_PASSWORD: "legacy" }), "legacy");
  assert.equal(opencodeServerV2Password({}), "");
  const expected = `Basic ${Buffer.from("opencode:primary", "utf8").toString("base64")}`;
  assert.deepEqual(opencodeServerV2AuthHeaders({ OPENCODE_PASSWORD: "primary" }), {
    Authorization: expected,
  });
  assert.deepEqual(opencodeServerV2AuthHeaders({}), {});
});

test("opencode-server: v2 blocking turn uses /api/* with Basic auth and deny-all permissions", async () => {
  const fake = await startFakeV2Server({ assistantText: "OK V2" });
  const previous = {
    url: process.env.OPENCODE_SERVER_URL,
    password: process.env.OPENCODE_PASSWORD,
    legacy: process.env.OPENCODE_SERVER_PASSWORD,
  };
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  delete process.env.OPENCODE_SERVER_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [
          { role: "system", content: "be terse" },
          { role: "user", content: "hi" },
        ],
      },
      stream: false,
      credentials: {},
    });

    assert.equal(result.response.status, 200);
    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "choices", 0, "message", "content"), "OK V2");
    assert.equal(dig(payload, "choices", 0, "message", "reasoning_content"), "thinking-v2");
    assert.equal(dig(payload, "choices", 0, "finish_reason"), "stop");
    assert.equal(dig(payload, "usage", "prompt_tokens"), 20);

    const created = fake.calls.find(
      (call) => call.method === "POST" && call.url === "/api/session"
    );
    assert.ok(created, "expected POST /api/session");
    assert.equal(created.authorization, V2_AUTHORIZATION);
    assert.deepEqual(dig(created, "body", "model"), {
      id: "test-model",
      providerID: "opencode",
    });
    assert.deepEqual(dig(created, "body", "permissions"), [
      { action: "*", resource: "*", effect: "deny" },
    ]);

    const prompt = fake.calls.find((call) => call.url.endsWith("/prompt"));
    assert.ok(prompt, "expected POST /api/session/:id/prompt");
    assert.match(String(dig(prompt, "body", "text")), /\[system\] be terse/);
    assert.match(String(dig(prompt, "body", "text")), /\[user\] hi/);
    assert.notEqual(dig(prompt, "body", "system"), "be terse");

    assert.ok(
      fake.calls.some((call) => call.url === "/api/experimental/session/ses_v2_1/wait"),
      "expected POST /api/experimental/session/:id/wait"
    );
    assert.ok(
      fake.calls.some(
        (call) => call.method === "GET" && call.url === "/api/session/ses_v2_1/message"
      ),
      "expected GET /api/session/:id/message"
    );
    assert.ok(
      fake.calls.some((call) => call.method === "DELETE" && call.url === "/api/session/ses_v2_1"),
      "expected DELETE /api/session/:id"
    );
    assert.deepEqual(
      fake.calls.filter(
        (call) => call.url.startsWith("/api/") && call.authorization !== V2_AUTHORIZATION
      ),
      [],
      "every v2 API call must carry Basic auth"
    );
    assert.deepEqual(
      fake.calls.filter(
        (call) =>
          call.url === "/session" || call.url === "/config/providers" || call.url === "/event"
      ),
      [],
      "a v2 turn must never call v1 routes"
    );
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previous.url);
    restoreEnvValue("OPENCODE_PASSWORD", previous.password);
    restoreEnvValue("OPENCODE_SERVER_PASSWORD", previous.legacy);
  }
});

test("opencode-server: v2 unknown, disabled and non-chat models fail loudly", async () => {
  const fake = await startFakeV2Server();
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    for (const name of ["disabled-model", "embed-model", "does-not-exist"]) {
      await assert.rejects(
        executor.execute({
          model: `opencode-server/${name}`,
          body: { messages: [{ role: "user", content: "hi" }] },
          stream: false,
          credentials: {},
        }),
        /unknown model.*\/api\/model/
      );
    }
    assert.equal(
      fake.calls.some((call) => call.url === "/api/session"),
      false,
      "unknown models must not create a session"
    );
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: v2 streaming forwards deltas and uses /api/event", async () => {
  const fake = await startFakeV2Server({ assistantText: "streamed-v2" });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });

    assert.equal(result.response.status, 200);
    const raw = await result.response.text();
    assert.equal(streamedField(raw, "content"), "streamed-v2");
    assert.equal(streamedField(raw, "reasoning_content"), "thinking-v2");
    assert.match(raw, /"finish_reason":"stop"/);
    assert.match(raw, /"prompt_tokens":20/);
    assert.match(raw, /data: \[DONE\]/);

    const eventCall = fake.calls.find((call) => call.url === "/api/event");
    assert.ok(eventCall, "expected GET /api/event");
    assert.equal(eventCall.authorization, V2_AUTHORIZATION);
    assert.ok(
      fake.calls.some((call) => call.method === "POST" && call.url.endsWith("/prompt")),
      "expected POST /api/session/:id/prompt"
    );
    assert.equal(
      fake.calls.some((call) => call.url === "/event" || call.url.endsWith("/prompt_async")),
      false,
      "v2 streaming must not call v1 event/prompt routes"
    );
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: v2 errors are sanitized and preserve the upstream status", async () => {
  const fake = await startFakeV2Server({
    error: { type: "provider.free-limit", message: LEAKY_UPSTREAM_BODY, status: 429 },
    errorOnlyOnIdle: true,
  });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 429);
    const payload = (await result.response.json()) as Json;
    const message = String(dig(payload, "error", "message"));
    assert.match(message, /provider\.free-limit/);
    assert.doesNotMatch(JSON.stringify(payload), /SECRET|auth\.json|stack|\/srv\/app/);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: v2 forwards data URLs only as prompt files", async () => {
  const fake = await startFakeV2Server();
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: "look" },
              { type: "image_url", image_url: { url: "file:///etc/passwd" } },
              { type: "image_url", image_url: { url: "http://127.0.0.1:8080/secret.png" } },
              { type: "image_url", image_url: { url: "https://example.com/ok.png" } },
              { type: "image_url", image_url: { url: "data:image/png;base64,AAAA" } },
            ],
          },
        ],
      },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 200);
    const prompt = fake.calls.find((call) => call.url.endsWith("/prompt"));
    assert.ok(prompt);
    assert.deepEqual(dig(prompt, "body", "files"), [
      { uri: "data:image/png;base64,AAAA", name: "attachment.png" },
    ]);
    assert.doesNotMatch(String(dig(prompt, "body", "text")), /ok\.png|secret\.png|passwd/);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: v2 tool envelope becomes OpenAI tool_calls", async () => {
  const fake = await startFakeV2Server({
    assistantText: '{"tool_calls":[{"name":"get_weather","arguments":{"city":"Porto"}}]}',
  });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [{ role: "user", content: "weather in Porto?" }],
        tools: [
          {
            type: "function",
            function: {
              name: "get_weather",
              description: "weather",
              parameters: { type: "object" },
            },
          },
        ],
        tool_choice: "required",
      },
      stream: false,
      credentials: {},
    });
    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "choices", 0, "finish_reason"), "tool_calls");
    assert.equal(dig(payload, "choices", 0, "message", "content"), null);
    assert.equal(
      dig(payload, "choices", 0, "message", "tool_calls", 0, "function", "name"),
      "get_weather"
    );
    assert.deepEqual(
      JSON.parse(
        String(dig(payload, "choices", 0, "message", "tool_calls", 0, "function", "arguments"))
      ),
      { city: "Porto" }
    );
    const prompt = fake.calls.find((call) => call.url.endsWith("/prompt"));
    assert.ok(prompt);
    assert.match(String(dig(prompt, "body", "text")), /Available functions:\n- get_weather/);
    assert.match(String(dig(prompt, "body", "text")), /MUST reply with the tool_calls JSON object/);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: file URLs on reserved or disguised internal hosts are not forwarded", () => {
  for (const url of [
    "https://localhost./secret.png",
    "https://LOCALHOST../secret.png",
    "https://[::ffff:127.0.0.1]/secret.png",
    "https://[::ffff:10.0.0.1]/secret.png",
    "https://[::]/secret.png",
    "https://100.64.0.1/secret.png",
    "https://100.127.255.254/secret.png",
    "https://metadata.google.internal/computeMetadata/v1/",
  ]) {
    assert.equal(isForwardableFileUrl(url), false, url);
  }
  for (const url of ["https://example.com/ok.png", "https://100.128.0.1/ok.png"]) {
    assert.equal(isForwardableFileUrl(url), true, url);
  }
});

test("opencode-server: a streamed turn waits for the /event stream before prompting", async () => {
  // A fresh bus against a server whose /event answers late: opencode does not
  // replay events, so a prompt sent before the stream is live loses the turn.
  executorModule.closeOpencodeServerEventBus();
  const fake = await startFakeServer({ eventDelayMs: 400 });
  fake.setAssistantText("after-connect");
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_SERVER_TIMEOUT_MS = "4000";
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });
    const raw = await result.response.text();
    assert.match(raw, /"content":"after-connect"/);
    assert.doesNotMatch(raw, /streaming timeout/);
  } finally {
    delete process.env.OPENCODE_SERVER_TIMEOUT_MS;
    await fake.close();
  }
});

const UPSTREAM_TURN_ERROR = {
  name: "APIError",
  data: { message: "free limit for key SECRET at /srv/app/auth.json", statusCode: 429 },
};

test("opencode-server: a failed blocking turn is an error, not an empty completion", async () => {
  const fake = await startFakeServer();
  fake.failTurn(UPSTREAM_TURN_ERROR);
  process.env.OPENCODE_SERVER_URL = fake.url;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 429);
    const raw = await result.response.text();
    assert.match(raw, /turn failed \(APIError\)/);
    assert.doesNotMatch(raw, /SECRET|auth\.json|\/srv\/app|chat\.completion/);
  } finally {
    await fake.close();
  }
});

test("opencode-server: a session.error during a streamed turn ends in an SSE error", async () => {
  const fake = await startFakeServer();
  fake.failTurn(UPSTREAM_TURN_ERROR);
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_SERVER_TIMEOUT_MS = "4000";
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });
    const raw = await result.response.text();
    assert.match(raw, /"error":/);
    assert.match(raw, /turn failed \(APIError\)/);
    assert.doesNotMatch(raw, /"finish_reason":"stop"/);
    assert.doesNotMatch(raw, /SECRET|auth\.json|\/srv\/app/);
  } finally {
    delete process.env.OPENCODE_SERVER_TIMEOUT_MS;
    await fake.close();
  }
});

async function waitForCondition(predicate: () => boolean, timeoutMs = 4000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (!predicate()) {
    if (Date.now() > deadline) throw new Error("timed out waiting for condition");
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

test("opencode-server: v2 blocking failure after partial text remains an error", async () => {
  const fake = await startFakeV2Server({
    error: { type: "provider.free-limit", message: LEAKY_UPSTREAM_BODY, status: 429 },
    errorText: "partial answer",
  });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 429);
    const raw = await result.response.text();
    assert.match(raw, /turn failed \(provider\.free-limit\)/);
    assert.doesNotMatch(raw, /chat\.completion|partial answer/);
    assert.doesNotMatch(raw, /SECRET|auth\.json|\/srv\/app/);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: v2 streamed failure after partial tool text is an error, not a completion", async () => {
  const fake = await startFakeV2Server({
    error: { type: "provider.free-limit", message: LEAKY_UPSTREAM_BODY, status: 429 },
    errorText: '{"tool_calls":[{"name":"get_weather","arguments":{"city":"Lisboa"}}]}',
  });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  const previousTimeout = process.env.OPENCODE_SERVER_TIMEOUT_MS;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  process.env.OPENCODE_SERVER_TIMEOUT_MS = "4000";
  executorModule.clearOpencodeServerSettingsCache();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: {
        messages: [{ role: "user", content: "weather in Lisboa?" }],
        tools: [
          {
            type: "function",
            function: {
              name: "get_weather",
              description: "weather",
              parameters: { type: "object" },
            },
          },
        ],
        tool_choice: "required",
      },
      stream: true,
      credentials: {},
    });
    const raw = await result.response.text();
    assert.match(raw, /"error":/);
    assert.match(raw, /turn failed \(provider\.free-limit\)/);
    assert.doesNotMatch(raw, /"tool_calls"|data: \[DONE\]|response\.completed/);
    assert.doesNotMatch(raw, /SECRET|auth\.json|\/srv\/app/);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
    restoreEnvValue("OPENCODE_SERVER_TIMEOUT_MS", previousTimeout);
  }
});

test("opencode-server: v2 credentials are refused on plaintext off-host URLs and dashboard-selected remote origins", async () => {
  const {
    OpencodeServerCredentialDestinationError,
    assertOpencodeServerV2CredentialDestination,
    opencodeServerV2AuthHeadersFor,
    probeOpencodeServerHealth,
  } = await import("../../open-sse/services/opencodeServerEndpoint.ts");
  const passwordEnv = { OPENCODE_PASSWORD: "secret" };
  for (const loopback of ["http://127.0.0.1:4096", "http://localhost:4096", "http://[::1]:4096"]) {
    assert.doesNotThrow(
      () => assertOpencodeServerV2CredentialDestination(loopback, passwordEnv),
      loopback
    );
    assert.match(
      opencodeServerV2AuthHeadersFor(loopback, passwordEnv).Authorization ?? "",
      /^Basic /
    );
  }
  assert.throws(
    () => opencodeServerV2AuthHeadersFor("http://remote.example:4096", passwordEnv),
    OpencodeServerCredentialDestinationError
  );
  assert.throws(
    () => opencodeServerV2AuthHeadersFor("https://remote.example:4096", passwordEnv),
    OpencodeServerCredentialDestinationError
  );
  const approved = { ...passwordEnv, OPENCODE_SERVER_URL: "https://remote.example:4096/path" };
  assert.throws(
    () => opencodeServerV2AuthHeadersFor("https://other.example:4096", approved),
    OpencodeServerCredentialDestinationError
  );
  assert.match(
    opencodeServerV2AuthHeadersFor("https://remote.example:4096", approved).Authorization ?? "",
    /^Basic /
  );
  assert.deepEqual(opencodeServerV2AuthHeadersFor("http://remote.example:4096", {}), {});

  const originalFetch = globalThis.fetch;
  const fetched: string[] = [];
  globalThis.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
    fetched.push(String(input));
    assert.equal(new Headers(init?.headers).get("authorization"), null);
    return new Response("<!doctype html><html></html>", {
      status: 200,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  };
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  delete process.env.OPENCODE_SERVER_URL;
  process.env.OPENCODE_PASSWORD = "secret";
  try {
    await assert.rejects(
      probeOpencodeServerHealth("http://remote.example:4096", 50),
      OpencodeServerCredentialDestinationError
    );
    assert.deepEqual(fetched, ["http://remote.example:4096/global/health"]);

    fetched.length = 0;
    process.env.OPENCODE_SERVER_URL = "http://remote.example:4096";
    globalThis.fetch = async (input: RequestInfo | URL) => {
      fetched.push(String(input));
      return new Response(JSON.stringify({ healthy: true, version: "2.2.5" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 400);
    const raw = await result.response.text();
    assert.match(raw, /refusing to send v2 credentials over plaintext http/);
    assert.deepEqual(fetched, ["http://remote.example:4096/global/health"]);
  } finally {
    globalThis.fetch = originalFetch;
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
  }
});

test("opencode-server: a v2 blocking turn keeps its origin after the dashboard URL changes", async () => {
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  const previousLegacy = process.env.OPENCODE_SERVER_PASSWORD;
  delete process.env.OPENCODE_SERVER_URL;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  delete process.env.OPENCODE_SERVER_PASSWORD;
  executorModule.closeOpencodeServerEventBus();
  const settings = await import("../../open-sse/services/opencodeServerSettings.ts");
  const serverB = await startFakeV2Server({ assistantText: "from B" });
  let serverA: Awaited<ReturnType<typeof startFakeV2Server>> | null = null;
  try {
    serverA = await startFakeV2Server({
      assistantText: "from A",
      onPrompt: () => settings.setOpencodeServerSettings({ url: serverB.url }),
    });
    settings.setOpencodeServerSettings({ url: serverA.url });
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal(result.response.status, 200);
    const payload = (await result.response.json()) as Json;
    assert.equal(dig(payload, "choices", 0, "message", "content"), "from A");
    assert.ok(serverA.calls.some((call) => call.method === "POST" && call.url.endsWith("/wait")));
    assert.ok(serverA.calls.some((call) => call.method === "GET" && call.url.endsWith("/message")));
    assert.ok(
      serverA.calls.some((call) => call.method === "DELETE" && call.url === "/api/session/ses_v2_1")
    );
    assert.deepEqual(serverB.calls, []);
  } finally {
    executorModule.closeOpencodeServerEventBus();
    settings.clearOpencodeServerSettingsCache();
    if (serverA) await serverA.close();
    await serverB.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
    restoreEnvValue("OPENCODE_SERVER_PASSWORD", previousLegacy);
  }
});

test("opencode-server: v2 streaming keeps its event bus origin across reconnects and opens a new bus for another origin", async () => {
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  const previousLegacy = process.env.OPENCODE_SERVER_PASSWORD;
  const previousTimeout = process.env.OPENCODE_SERVER_TIMEOUT_MS;
  delete process.env.OPENCODE_SERVER_URL;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  delete process.env.OPENCODE_SERVER_PASSWORD;
  process.env.OPENCODE_SERVER_TIMEOUT_MS = "4000";
  executorModule.closeOpencodeServerEventBus();
  const settings = await import("../../open-sse/services/opencodeServerSettings.ts");
  const serverB = await startFakeV2Server({ assistantText: "from B" });
  let serverA: Awaited<ReturnType<typeof startFakeV2Server>> | null = null;
  try {
    let promptSessionID = "";
    let dropAEventStreams = () => {};
    serverA = await startFakeV2Server({
      assistantText: "from A",
      deferBroadcast: true,
      onPrompt: (sessionID) => {
        promptSessionID = sessionID;
        settings.setOpencodeServerSettings({ url: serverB.url });
        dropAEventStreams();
      },
    });
    dropAEventStreams = serverA.dropEventStreams;
    settings.setOpencodeServerSettings({ url: serverA.url });
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });
    await waitForCondition(() => serverA!.eventConnections() >= 2);
    serverA.broadcastTo(promptSessionID);
    const rawA = await result.response.text();
    assert.equal(streamedField(rawA, "content"), "from A");
    assert.match(rawA, /data: \[DONE\]/);
    assert.ok(
      serverA.calls.filter((call) => call.url === "/api/event").length >= 2,
      "event stream and its reconnect stay on A"
    );
    assert.ok(
      serverA.calls.some((call) => call.method === "DELETE" && call.url === "/api/session/ses_v2_1")
    );
    assert.deepEqual(serverB.calls, [], "A's turn never contacts B");

    const resultB = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
    });
    const rawB = await resultB.response.text();
    assert.equal(streamedField(rawB, "content"), "from B");
    assert.ok(
      serverB.calls.some((call) => call.method === "GET" && call.url === "/api/event"),
      "B opens its own event stream instead of reusing A's"
    );
  } finally {
    executorModule.closeOpencodeServerEventBus();
    settings.clearOpencodeServerSettingsCache();
    if (serverA) await serverA.close();
    await serverB.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
    restoreEnvValue("OPENCODE_SERVER_PASSWORD", previousLegacy);
    restoreEnvValue("OPENCODE_SERVER_TIMEOUT_MS", previousTimeout);
  }
});

test("opencode-server: an aborted v2 streaming turn settles without an unhandled finished rejection", async () => {
  const fake = await startFakeV2Server({ assistantText: "unused" });
  const previousUrl = process.env.OPENCODE_SERVER_URL;
  const previousPassword = process.env.OPENCODE_PASSWORD;
  const previousTimeout = process.env.OPENCODE_SERVER_TIMEOUT_MS;
  process.env.OPENCODE_SERVER_URL = fake.url;
  process.env.OPENCODE_PASSWORD = V2_PASSWORD;
  process.env.OPENCODE_SERVER_TIMEOUT_MS = "4000";
  executorModule.clearOpencodeServerSettingsCache();
  const controller = new AbortController();
  controller.abort();
  try {
    const executor = new executorModule.OpencodeServerExecutor();
    const result = await executor.execute({
      model: "opencode-server/test-model",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: true,
      credentials: {},
      signal: controller.signal,
    });
    const raw = await result.response.text();
    assert.match(raw, /"error":/);
    assert.match(raw, /aborted/);
    assert.doesNotMatch(raw, /data: \[DONE\]/);
    await new Promise((resolve) => setTimeout(resolve, 25));
  } finally {
    executorModule.closeOpencodeServerEventBus();
    await fake.close();
    restoreEnvValue("OPENCODE_SERVER_URL", previousUrl);
    restoreEnvValue("OPENCODE_PASSWORD", previousPassword);
    restoreEnvValue("OPENCODE_SERVER_TIMEOUT_MS", previousTimeout);
  }
});
