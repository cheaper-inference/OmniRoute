import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import {
  isAllowedVibeAcpBinaryName,
  isMistralVibeTransportMode,
  isTrustedVibeConsoleUrl,
  isUrlUnder,
  normalizeVibePlanType,
} from "../../open-sse/config/mistralVibe.ts";
import {
  buildVibePromptText,
  resolveVibeAcpBinary,
  resolveVibeApiKey,
  resolveVibeThinkingLevel,
  resolveVibeTransportMode,
} from "../../open-sse/executors/mistral-vibe/shared.ts";
import {
  clearVibeWhoamiCache,
  isVibeApiBudgetExhausted,
  MISTRAL_VIBE_CALL_SOURCE_FLAG,
  readVibeHttpOptions,
  resolveVibePlanType,
  shouldStampVibeCallSource,
  withVibeCallSource,
} from "../../open-sse/executors/mistral-vibe/httpTransport.ts";
import { MistralVibeExecutor } from "../../open-sse/executors/mistral-vibe.ts";
import { getExecutor, hasSpecializedExecutor } from "../../open-sse/executors/index.ts";

const FEATURE_FLAG_RESOLVER_KEY = Symbol.for("omniroute.featureFlagResolver");

function writeMockAcpAgent(dir: string): string {
  const scriptPath = path.join(dir, "mock-vibe-acp.mjs");
  const script = `
import readline from "node:readline";
import fs from "node:fs";
import path from "node:path";

const vibeHome = process.env.VIBE_HOME || "";
const recordPath = process.env.VIBE_MOCK_RECORD || "";
const recorded = {
  vibeHome,
  hasVibeApiKey: Object.prototype.hasOwnProperty.call(process.env, "VIBE_API_KEY"),
  mistralApiKey: process.env.MISTRAL_API_KEY || "",
  requests: [],
  permissionOutcome: null,
};

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
function send(msg) {
  process.stdout.write(JSON.stringify(msg) + "\\n");
}

rl.on("line", (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  const msg = JSON.parse(trimmed);

  // Response to our server-initiated session/request_permission
  if (msg.id === 999 && msg.result) {
    recorded.permissionOutcome = msg.result?.outcome?.outcome ?? null;
    if (recordPath) fs.writeFileSync(recordPath, JSON.stringify(recorded));
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: {
        sessionId: "sess-1",
        update: { sessionUpdate: "agent_thought_chunk", content: { type: "text", text: "thinking..." } },
      },
    });
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: {
        sessionId: "sess-1",
        update: { sessionUpdate: "agent_message_chunk", content: { type: "text", text: "Hello " } },
      },
    });
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: {
        sessionId: "sess-1",
        update: { sessionUpdate: "agent_message_chunk", content: [{ type: "text", text: "Vibe!" }] },
      },
    });
    send({
      jsonrpc: "2.0",
      method: "session/update",
      params: {
        sessionId: "sess-1",
        update: { sessionUpdate: "usage_update", used: 42 },
      },
    });
    send({
      jsonrpc: "2.0",
      id: recorded.promptId,
      result: {
        stopReason: "end_turn",
        usage: { input_tokens: 12, output_tokens: 30 },
      },
    });
    return;
  }

  if (msg.method === "initialize") {
    recorded.requests.push(msg.method);
    send({ jsonrpc: "2.0", id: msg.id, result: { protocolVersion: 1 } });
  } else if (msg.method === "session/new") {
    recorded.requests.push(msg.method);
    send({ jsonrpc: "2.0", id: msg.id, result: { sessionId: "sess-1" } });
  } else if (msg.method === "session/set_config_option") {
    recorded.requests.push(msg.method + ":" + msg.params?.configId + "=" + msg.params?.value);
    send({ jsonrpc: "2.0", id: msg.id, result: {} });
  } else if (msg.method === "session/prompt") {
    recorded.requests.push(msg.method);
    recorded.promptText = msg.params?.prompt?.[0]?.text ?? "";
    recorded.promptId = msg.id;
    if (vibeHome) {
      fs.writeFileSync(path.join(vibeHome, "config.toml"), "active_model = 'devstral-2'");
    }
    if (process.env.VIBE_MOCK_FAIL === "1") {
      send({ jsonrpc: "2.0", id: msg.id, error: { code: -32000, message: "acp boom" } });
      return;
    }
    // Ask permission to verify proxy cancels tool permission requests automatically
    send({
      jsonrpc: "2.0",
      id: 999,
      method: "session/request_permission",
      params: { sessionId: "sess-1", toolCall: { title: "bash" } },
    });
  }
});
`;
  fs.writeFileSync(scriptPath, script, "utf8");
  return scriptPath;
}

test("mistralVibe config guards validate transport modes, URLs, and acpBinary names", () => {
  assert.equal(isMistralVibeTransportMode("acp"), true);
  assert.equal(isMistralVibeTransportMode("http"), true);
  assert.equal(isMistralVibeTransportMode("ssh"), false);

  assert.equal(normalizeVibePlanType("chat"), "chat");
  assert.equal(normalizeVibePlanType(" API "), "api");
  assert.equal(normalizeVibePlanType("enterprise"), "unknown");
  assert.equal(normalizeVibePlanType(null), "unknown");

  assert.equal(isTrustedVibeConsoleUrl("https://console.mistral.ai/api/vibe/sign-in"), true);
  assert.equal(isTrustedVibeConsoleUrl("https://console.mistral.ai/api/vibe/poll/123"), true);
  assert.equal(isTrustedVibeConsoleUrl("http://console.mistral.ai/api/vibe/sign-in"), false);
  assert.equal(
    isTrustedVibeConsoleUrl("https://console.mistral.ai@evil.test/api/vibe/sign-in"),
    false
  );
  assert.equal(isTrustedVibeConsoleUrl("https://evil.test/api/vibe/sign-in"), false);
  assert.equal(
    isUrlUnder("https://console.mistral.ai/other", "https://console.mistral.ai", "/api"),
    false
  );

  assert.equal(isAllowedVibeAcpBinaryName("vibe-acp"), true);
  assert.equal(isAllowedVibeAcpBinaryName("vibe-acp.exe"), true);
  assert.equal(isAllowedVibeAcpBinaryName("/usr/local/bin/vibe-acp"), true);
  assert.equal(isAllowedVibeAcpBinaryName("C:\\Users\\test\\.local\\bin\\vibe-acp.exe"), true);
  assert.equal(isAllowedVibeAcpBinaryName("bash"), false);
  assert.equal(isAllowedVibeAcpBinaryName("/bin/sh"), false);
  assert.equal(isAllowedVibeAcpBinaryName("vibe-acp --evil"), false);
  assert.equal(isAllowedVibeAcpBinaryName("vibe-acp\nrm -rf"), false);
  assert.equal(isAllowedVibeAcpBinaryName(""), false);
});

test("shared helpers resolve transport, allowed acpBinary, prompts, and thinking level", () => {
  assert.equal(resolveVibeTransportMode(undefined), "acp");
  assert.equal(
    resolveVibeTransportMode({ providerSpecificData: { transportMode: "http" } }),
    "http"
  );
  assert.equal(
    resolveVibeTransportMode({ providerSpecificData: { transportMode: "other" } }),
    "acp"
  );

  assert.equal(
    resolveVibeAcpBinary({ providerSpecificData: { acpBinary: "/opt/bin/vibe-acp" } }, {}),
    "/opt/bin/vibe-acp"
  );
  // Disallowed binary is ignored
  assert.notEqual(
    resolveVibeAcpBinary(
      { providerSpecificData: { acpBinary: "/bin/bash" } },
      { VIBE_ACP_BIN: "sh" }
    ),
    "/bin/bash"
  );
  assert.equal(
    resolveVibeAcpBinary(undefined, { VIBE_ACP_BIN: "C:\\tools\\vibe-acp.exe" }),
    "C:\\tools\\vibe-acp.exe"
  );

  assert.equal(resolveVibeApiKey({ apiKey: "  vk-123  " }), "vk-123");
  assert.equal(resolveVibeApiKey({ accessToken: "vk-456" }), "vk-456");

  assert.equal(resolveVibeThinkingLevel({ reasoning_effort: " High " }), "high");
  assert.equal(resolveVibeThinkingLevel({}), undefined);

  const prompt = buildVibePromptText({
    messages: [
      { role: "system", content: "Be concise." },
      {
        role: "user",
        content: [
          { type: "text", text: "Hi" },
          { type: "image_url", url: "x" },
        ],
      },
      { role: "assistant", content: "Hello" },
    ],
  });
  assert.equal(prompt, "[System]\nBe concise.\n\n[User]\nHi\n\n[Assistant]\nHello");
  assert.equal(buildVibePromptText({ messages: [] }), "(empty)");
});

test("executor index registers MistralVibeExecutor for mistral-vibe and mvibe", async () => {
  assert.equal(hasSpecializedExecutor("mistral-vibe"), true);
  assert.equal(hasSpecializedExecutor("mvibe"), true);
  assert.equal((await getExecutor("mistral-vibe")) instanceof MistralVibeExecutor, true);
  assert.equal((await getExecutor("mvibe")) instanceof MistralVibeExecutor, true);
});

test("httpTransport call_source attribution requires feature flag, connection opt-in, and chat plan_type", async () => {
  clearVibeWhoamiCache();
  const originalFetch = globalThis.fetch;
  const originalResolver = (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY];

  let whoamiCalls = 0;
  let currentPlan = "chat";

  globalThis.fetch = (async () => {
    whoamiCalls++;
    return new Response(JSON.stringify({ plan_type: currentPlan }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  }) as typeof fetch;

  try {
    // 1. Flag off -> false without hitting whoami
    (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY] = () => false;
    assert.equal(
      await shouldStampVibeCallSource({
        apiKey: "vibe-key-1",
        providerSpecificData: { httpCallSourceAttribution: true },
      }),
      false
    );
    assert.equal(whoamiCalls, 0);

    // 2. Flag on + opt-in + plan_type=chat -> true (and cached on repeat)
    (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY] = (flag: string) =>
      flag === MISTRAL_VIBE_CALL_SOURCE_FLAG;
    assert.equal(
      await shouldStampVibeCallSource({
        apiKey: "vibe-key-1",
        providerSpecificData: { httpCallSourceAttribution: true },
      }),
      true
    );
    assert.equal(
      await shouldStampVibeCallSource({
        apiKey: "vibe-key-1",
        providerSpecificData: { httpCallSourceAttribution: true },
      }),
      true
    );
    assert.equal(whoamiCalls, 1);

    // 3. Opt-in false -> false
    assert.equal(
      await shouldStampVibeCallSource({
        apiKey: "vibe-key-1",
        providerSpecificData: { httpCallSourceAttribution: false },
      }),
      false
    );

    // 4. Studio key (plan_type=api) -> false
    currentPlan = "api";
    assert.equal(
      await shouldStampVibeCallSource({
        apiKey: "vibe-key-2",
        providerSpecificData: { httpCallSourceAttribution: true },
      }),
      false
    );
    assert.equal(await resolveVibePlanType("vibe-key-2"), "api");

    // 5. withVibeCallSource preserves existing metadata and skips malformed bodies
    const stamped = withVibeCallSource({ model: "devstral-2", metadata: { trace: "abc" } });
    assert.deepEqual(stamped, {
      model: "devstral-2",
      metadata: { trace: "abc", call_source: "vibe_code" },
    });
    assert.equal(withVibeCallSource({ metadata: "bad" }), null);
    assert.equal(withVibeCallSource(["bad"]), null);

    // 6. readVibeHttpOptions & 2303 budget detection
    assert.deepEqual(
      readVibeHttpOptions({
        accessToken: "tok",
        providerSpecificData: { httpCallSourceAttribution: true },
      }),
      { attributionEnabled: true, apiKey: "tok" }
    );
    assert.equal(isVibeApiBudgetExhausted({ error: { code: 2303 } }), true);
    assert.equal(isVibeApiBudgetExhausted({ error_code: "2303" }), true);
    assert.equal(isVibeApiBudgetExhausted({ error: { code: 9999 } }), false);
  } finally {
    clearVibeWhoamiCache();
    globalThis.fetch = originalFetch;
    if (originalResolver === undefined) {
      delete (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY];
    } else {
      (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY] = originalResolver;
    }
  }
});

test("MistralVibeExecutor ACP mode executes JSON-RPC handshake, streams/completes, and cleans up isolated VIBE_HOME", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-mvibe-exec-"));
  const mockScript = writeMockAcpAgent(tmpDir);
  const recordPath = path.join(tmpDir, "recorded.json");
  const prevRecord = process.env.VIBE_MOCK_RECORD;
  const prevVibeApiKey = process.env.VIBE_API_KEY;
  process.env.VIBE_MOCK_RECORD = recordPath;
  process.env.VIBE_API_KEY = "should-be-stripped";

  const executor = new MistralVibeExecutor({
    acpOptions: {
      binary: process.execPath,
      args: [mockScript],
      vibeHomeParent: tmpDir,
      timeoutMs: 10_000,
    },
  });

  try {
    // Missing key returns 401
    const missing = await executor.execute({
      model: "mistral-vibe/devstral-2",
      body: { messages: [{ role: "user", content: "hi" }] },
      stream: false,
      credentials: {},
    });
    assert.equal((missing instanceof Response ? missing : missing.response).status, 401);

    // Non-streaming ACP turn
    const res = await executor.execute({
      model: "mistral-vibe/devstral-2",
      body: {
        messages: [{ role: "user", content: "Explain ACP" }],
        reasoning_effort: "medium",
        max_turns: 3,
      },
      stream: false,
      credentials: { apiKey: "vk-secret-123", providerSpecificData: { transportMode: "acp" } },
    });
    const nonStreamResp = res instanceof Response ? res : res.response;
    assert.equal(nonStreamResp.status, 200);
    const json = (await nonStreamResp.json()) as Record<string, unknown>;
    assert.equal(json.object, "chat.completion");
    assert.equal(json.model, "devstral-2");
    assert.deepEqual((json.choices as Array<Record<string, unknown>>)[0], {
      index: 0,
      message: { role: "assistant", content: "Hello Vibe!", reasoning_content: "thinking..." },
      finish_reason: "stop",
    });
    assert.deepEqual(json.usage, { prompt_tokens: 12, completion_tokens: 30, total_tokens: 42 });

    // Wait briefly for child close cleanup
    await new Promise((r) => setTimeout(r, 150));

    const recorded = JSON.parse(fs.readFileSync(recordPath, "utf8")) as {
      vibeHome: string;
      hasVibeApiKey: boolean;
      mistralApiKey: string;
      requests: string[];
      permissionOutcome: string;
    };
    assert.equal(recorded.hasVibeApiKey, false);
    assert.equal(recorded.mistralApiKey, "vk-secret-123");
    assert.equal(recorded.permissionOutcome, "cancelled");
    assert.deepEqual(recorded.requests, [
      "initialize",
      "session/new",
      "session/set_config_option:model=devstral-2",
      "session/set_config_option:thinking=medium",
      "session/set_config_option:max_turns=3",
      "session/prompt",
    ]);
    assert.equal(fs.existsSync(recorded.vibeHome), false, "isolated VIBE_HOME must be removed");

    // Streaming ACP turn
    const streamRes = await executor.execute({
      model: "mvibe/devstral-2",
      body: { messages: [{ role: "user", content: "Stream test" }] },
      stream: true,
      credentials: { apiKey: "vk-secret-123" },
    });
    const sseResp = streamRes instanceof Response ? streamRes : streamRes.response;
    assert.equal(sseResp.status, 200);
    const sseText = await sseResp.text();
    assert.ok(sseText.includes('"delta":{"role":"assistant","content":""}'));
    assert.ok(sseText.includes('"delta":{"reasoning_content":"thinking..."}'));
    assert.ok(sseText.includes('"delta":{"content":"Hello "}'));
    assert.ok(sseText.includes('"delta":{"content":"Vibe!"}'));
    assert.ok(sseText.includes('"finish_reason":"stop"'));
    assert.ok(sseText.includes("data: [DONE]"));
  } finally {
    if (prevRecord === undefined) delete process.env.VIBE_MOCK_RECORD;
    else process.env.VIBE_MOCK_RECORD = prevRecord;
    if (prevVibeApiKey === undefined) delete process.env.VIBE_API_KEY;
    else process.env.VIBE_API_KEY = prevVibeApiKey;
    fs.rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
});

test("MistralVibeExecutor HTTP mode delegates to DefaultExecutor, stamps call_source when opted in, and surfaces 402 budget hint", async () => {
  clearVibeWhoamiCache();
  const originalFetch = globalThis.fetch;
  const originalResolver = (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY];
  const executor = new MistralVibeExecutor();

  let capturedCompletionBody: Record<string, unknown> | null = null;
  let capturedHeaders: Record<string, string> | null = null;
  let returnBudget402 = false;

  globalThis.fetch = (async (input: string | URL | Request, init?: RequestInit) => {
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.toString() : input.url;
    if (url.includes("/api/vibe/whoami")) {
      return new Response(JSON.stringify({ plan_type: "chat" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    if (url.includes("/v1/chat/completions")) {
      capturedCompletionBody = init?.body ? JSON.parse(String(init.body)) : null;
      capturedHeaders = (init?.headers || {}) as Record<string, string>;
      if (returnBudget402) {
        return new Response(
          JSON.stringify({ error: { code: 2303, message: "api_budget exhausted" } }),
          {
            status: 402,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
      return new Response(
        JSON.stringify({
          id: "cmpl-http-1",
          object: "chat.completion",
          choices: [
            { index: 0, message: { role: "assistant", content: "ok" }, finish_reason: "stop" },
          ],
        }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    }
    throw new Error(`Unexpected fetch: ${url}`);
  }) as typeof fetch;

  try {
    (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY] = (flag: string) =>
      flag === MISTRAL_VIBE_CALL_SOURCE_FLAG;

    assert.equal(
      executor.buildUrl("devstral-2", false, 0, {
        providerSpecificData: { transportMode: "http" },
      }),
      "https://api.mistral.ai/v1/chat/completions"
    );
    assert.equal(executor.buildUrl("devstral-2", false, 0, null), "vibe://acp/stdio");

    const okResult = await executor.execute({
      model: "devstral-2",
      body: { model: "devstral-2", messages: [{ role: "user", content: "hi" }], stream: false },
      stream: false,
      credentials: {
        apiKey: "vk-http-1",
        providerSpecificData: { transportMode: "http", httpCallSourceAttribution: true },
      },
    });
    const okResp = okResult instanceof Response ? okResult : okResult.response;
    assert.equal(okResp.status, 200);
    assert.equal(
      (capturedCompletionBody?.metadata as Record<string, unknown> | undefined)?.call_source,
      "vibe_code"
    );
    assert.equal(
      capturedHeaders?.["User-Agent"] || capturedHeaders?.["user-agent"],
      "Mistral-Vibe/2.4.0"
    );

    // 402 + code 2303 triggers helpful billing_api_budget_exhausted guidance
    returnBudget402 = true;
    const budgetResult = await executor.execute({
      model: "devstral-2",
      body: { model: "devstral-2", messages: [{ role: "user", content: "hi" }], stream: false },
      stream: false,
      credentials: {
        apiKey: "vk-http-1",
        providerSpecificData: { transportMode: "http", httpCallSourceAttribution: false },
      },
    });
    const budgetResp = budgetResult instanceof Response ? budgetResult : budgetResult.response;
    assert.equal(budgetResp.status, 402);
    const budgetJson = (await budgetResp.json()) as { error?: { code?: string; message?: string } };
    assert.equal(budgetJson.error?.code, "billing_api_budget_exhausted");
    assert.match(budgetJson.error?.message || "", /acp/i);
  } finally {
    clearVibeWhoamiCache();
    globalThis.fetch = originalFetch;
    if (originalResolver === undefined) {
      delete (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY];
    } else {
      (globalThis as Record<symbol, unknown>)[FEATURE_FLAG_RESOLVER_KEY] = originalResolver;
    }
  }
});
