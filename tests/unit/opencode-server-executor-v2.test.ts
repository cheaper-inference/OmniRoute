import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import type { AddressInfo } from "node:net";
import {
  LEAKY_UPSTREAM_BODY,
  dig,
  type Captured,
  type Json,
} from "./helpers/opencodeServerShared.ts";

// The executor reads its URL setting through the settings DB; isolate it so the
// suite never opens the real ~/.omniroute database.
const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-opencode-server-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const core = await import("../../src/lib/db/core.ts");
const executorModule = await import("../../open-sse/executors/opencodeServer.ts");

// Every handle must be released or the node:test process never exits: the shared
// /event stream has a reconnect loop that otherwise keeps retrying a dead fake.
test.after(() => {
  executorModule.closeOpencodeServerEventBus();
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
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
