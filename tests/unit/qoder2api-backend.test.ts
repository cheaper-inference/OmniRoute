// A Qoder PAT connection can opt into a local qoder2api gateway
// (providerSpecificData.qoder2apiMode === "passthrough"). The opted-in connection is
// routed to the Qoder2apiExecutor, stays selectable for requests that carry caller tools
// or images, and never forwards its own PAT. Connections without the flag keep the
// qodercli transport and its tool/image refusals exactly as before.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import http from "node:http";
import type { AddressInfo } from "node:net";

const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "qoder2api-backend-"));
process.env.DATA_DIR = dataDir;
process.env.REQUIRE_API_KEY = "false";

const core = await import("../../src/lib/db/core.ts");
const { getProviderCredentials } = await import("../../src/sse/services/auth.ts");
const { createProviderConnection, deleteProviderConnectionsByProvider } =
  await import("../../src/lib/db/providers.ts");
const { resolveExecutorWithProxy } =
  await import("../../open-sse/handlers/chatCore/executorProxy.ts");
const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { clearUpstreamProxyConfigCache } =
  await import("../../open-sse/handlers/chatCore/comboContextCache.ts");
const { Qoder2apiExecutor, resolveQoder2apiBaseUrl } =
  await import("../../open-sse/executors/qoder2api.ts");
const { qoderSupportsCallerTools, isQoder2apiModeEnabled } =
  await import("../../open-sse/services/qoderCapabilities.ts");
const { validateProviderSpecificData } =
  await import("../../src/shared/validation/providerSpecificData.ts");
const { z } = await import("zod");

const PAT = "pt-qoder2api-fixture";
const ON = { qoder2apiMode: "passthrough" };

type Captured = { url: string; headers: http.IncomingHttpHeaders; body: Record<string, unknown> };
const captured: Captured[] = [];
const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (chunk) => (raw += chunk));
  req.on("end", () => {
    captured.push({ url: req.url || "", headers: req.headers, body: JSON.parse(raw || "{}") });
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(
      JSON.stringify({
        id: "chatcmpl-q2a",
        object: "chat.completion",
        choices: [
          {
            index: 0,
            message: {
              role: "assistant",
              content: null,
              tool_calls: [
                { id: "call-1", type: "function", function: { name: "lookup", arguments: "{}" } },
              ],
            },
            finish_reason: "tool_calls",
          },
        ],
      })
    );
  });
});
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
const origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;

const savedEnv = { ...process.env };
test.afterEach(() => {
  for (const key of ["QODER2API_URL", "QODER2API_KEY", "QODER2API_REALM"]) {
    if (savedEnv[key] === undefined) delete process.env[key];
    else process.env[key] = savedEnv[key];
  }
  captured.length = 0;
});

test.after(() => {
  server.close();
  server.closeAllConnections();
  core.resetDbInstance();
  fs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

const toolBody = {
  model: "kimi-k3",
  stream: false,
  messages: [{ role: "user", content: "Call lookup" }],
  tools: [{ type: "function", function: { name: "lookup", parameters: { type: "object" } } }],
};

test("the mode flag is recognised only for the exact value", () => {
  assert.equal(isQoder2apiModeEnabled(ON), true);
  assert.equal(isQoder2apiModeEnabled({ qoder2apiMode: "on" }), false);
  assert.equal(isQoder2apiModeEnabled({ qoder2apiMode: true }), false);
  assert.equal(isQoder2apiModeEnabled({}), false);
  assert.equal(isQoder2apiModeEnabled(null), false);
});

test("an opted-in qoder connection resolves to the qoder2api executor", async () => {
  clearUpstreamProxyConfigCache("qoder");
  const exec = await resolveExecutorWithProxy("qoder", null, ON);
  assert.equal(exec, await getExecutor("qoder2api"));
  assert.ok(exec instanceof Qoder2apiExecutor);
});

test("without the flag a qoder connection keeps its native executor", async () => {
  clearUpstreamProxyConfigCache("qoder");
  assert.equal(await resolveExecutorWithProxy("qoder", null, {}), await getExecutor("qoder"));
  assert.equal(
    await resolveExecutorWithProxy("qoder", null, { authMode: "pat", transport: "qodercli" }),
    await getExecutor("qoder")
  );
});

test("the flag is ignored on providers other than qoder", async () => {
  clearUpstreamProxyConfigCache("openai");
  assert.equal(await resolveExecutorWithProxy("openai", null, ON), await getExecutor("openai"));
});

test("an opted-in PAT counts as tool-capable; a plain PAT still does not", () => {
  assert.equal(qoderSupportsCallerTools({ apiKey: PAT, providerSpecificData: ON }), true);
  assert.equal(qoderSupportsCallerTools({ apiKey: PAT }), false);
  assert.equal(qoderSupportsCallerTools({ apiKey: PAT, providerSpecificData: {} }), false);
});

test("tool-requiring selection keeps an opted-in PAT and still drops a plain PAT", async () => {
  await deleteProviderConnectionsByProvider("qoder");
  const opted = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
  const plain = await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qodercli",
    apiKey: "pt-plain-fixture",
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli" },
  });
  const options = { requireToolCalling: true };
  const viaOpted = await getProviderCredentials("qoder", null, [opted.id], "kimi-k3", options);
  assert.equal(viaOpted?.connectionId, opted.id);
  const viaPlain = await getProviderCredentials("qoder", null, [plain.id], "kimi-k3", options);
  assert.equal(viaPlain, null);
});

test("execute posts the OpenAI body to <QODER2API_URL>/v1/chat/completions with the gateway key", async () => {
  process.env.QODER2API_URL = `${origin}/v1/`;
  process.env.QODER2API_KEY = "gateway-key-fixture";
  process.env.QODER2API_REALM = "INTL";
  const { response, url, headers } = await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: { ...toolBody, _omnirouteSkipContextRelay: true },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.equal(response.status, 200);
  assert.equal(url, `${origin}/v1/chat/completions`);
  assert.equal(captured.length, 1);
  const [req] = captured;
  assert.equal(req.url, "/v1/chat/completions");
  assert.equal(req.headers.authorization, "Bearer gateway-key-fixture");
  assert.equal(req.headers["x-realm"], "intl");
  assert.equal(req.body.model, "kimi-k3");
  assert.deepEqual(req.body.tools, toolBody.tools);
  assert.equal("_omnirouteSkipContextRelay" in req.body, false);
  // The connection's own PAT never leaves OmniRoute on this path.
  assert.doesNotMatch(JSON.stringify({ h: req.headers, b: req.body, headers }), /pt-qoder2api/);
  const payload = await response.json();
  assert.equal(payload.choices[0].message.tool_calls[0].function.name, "lookup");
});

test("without a key or realm no Authorization or X-Realm header is sent", async () => {
  process.env.QODER2API_URL = origin;
  delete process.env.QODER2API_KEY;
  process.env.QODER2API_REALM = "mars";
  await new Qoder2apiExecutor().execute({
    model: "glm-5.2",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: true,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  const [req] = captured;
  assert.equal(req.headers.authorization, undefined);
  assert.equal(req.headers["x-realm"], undefined);
  assert.equal(req.headers.accept, "text/event-stream");
});

test("base URL: default loopback, trailing /v1 dropped, bad schemes and metadata refused", () => {
  assert.equal(resolveQoder2apiBaseUrl(""), "http://127.0.0.1:8790");
  assert.equal(resolveQoder2apiBaseUrl("http://gw.local:8790/v1"), "http://gw.local:8790");
  assert.throws(() => resolveQoder2apiBaseUrl("file:///etc/passwd"), /http or https/);
  assert.throws(() => resolveQoder2apiBaseUrl("not a url"), /valid URL/);
  assert.throws(() => resolveQoder2apiBaseUrl("http://169.254.169.254/"), /metadata/);
});

test("a misconfigured URL returns a sanitized 500 without dispatching", async () => {
  process.env.QODER2API_URL = "http://169.254.169.254:8790";
  const { response } = await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: toolBody,
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.equal(response.status, 500);
  const payload = await response.json();
  assert.equal(payload.error.code, "qoder2api_config_invalid");
  assert.equal(captured.length, 0);
});

test('providerSpecificData.qoder2apiMode accepts only "passthrough"', () => {
  const schema = z
    .record(z.string(), z.unknown())
    .superRefine((data, ctx) => validateProviderSpecificData(data, ctx));
  assert.equal(schema.safeParse(ON).success, true);
  assert.equal(schema.safeParse({ qoder2apiMode: null }).success, true);
  assert.equal(schema.safeParse({}).success, true);
  assert.equal(schema.safeParse({ qoder2apiMode: "on" }).success, false);
  assert.equal(schema.safeParse({ qoder2apiMode: true }).success, false);
});

// Real chat path: a tool request for a Qoder model with only an opted-in PAT connection
// reaches qoder2api (no qodercli spawn) for both an OpenAI and an Anthropic client.
async function chatThroughHandleChat(url: string, body: Record<string, unknown>) {
  const { handleChat } = await import("../../src/sse/handlers/chat.ts");
  const { flushProxyLogsSync } = await import("../../src/lib/proxyLogger.ts");
  try {
    return await handleChat(
      new Request(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "anthropic-version": "2023-06-01" },
        body: JSON.stringify(body),
      })
    );
  } finally {
    flushProxyLogsSync();
  }
}

async function onlyOptedInPat() {
  await deleteProviderConnectionsByProvider("qoder");
  await createProviderConnection({
    provider: "qoder",
    authType: "apikey",
    name: "PAT via qoder2api",
    apiKey: PAT,
    isActive: true,
    providerSpecificData: { authMode: "pat", transport: "qodercli", ...ON },
  });
}

test("handleChat: OpenAI client with tools is served by qoder2api, not qodercli", async () => {
  await onlyOptedInPat();
  process.env.QODER2API_URL = origin;
  const previousBin = process.env.CLI_QODER_BIN;
  process.env.CLI_QODER_BIN = path.join(dataDir, "missing-qodercli");
  try {
    const response = await chatThroughHandleChat("http://localhost/v1/chat/completions", {
      ...toolBody,
      model: "qoder/kimi-k3",
    });
    const payload = await response.json();
    assert.equal(response.status, 200, JSON.stringify(payload));
    assert.equal(payload.choices[0].message.tool_calls[0].function.name, "lookup");
    assert.equal(captured.length, 1);
    assert.equal(captured[0].body.model, "kimi-k3");
    assert.equal(Array.isArray(captured[0].body.tools), true);
  } finally {
    if (previousBin === undefined) delete process.env.CLI_QODER_BIN;
    else process.env.CLI_QODER_BIN = previousBin;
  }
});

test("handleChat: Anthropic client with tools is translated and served by qoder2api", async () => {
  await onlyOptedInPat();
  process.env.QODER2API_URL = origin;
  const response = await chatThroughHandleChat("http://localhost/v1/messages", {
    model: "qoder/kimi-k3",
    max_tokens: 256,
    stream: false,
    messages: [{ role: "user", content: [{ type: "text", text: "Call lookup" }] }],
    tools: [{ name: "lookup", input_schema: { type: "object" } }],
  });
  const text = await response.text();
  assert.equal(response.status, 200, text);
  assert.equal(captured.length, 1);
  assert.equal(captured[0].url, "/v1/chat/completions");
  const sent = captured[0].body as { tools?: Array<{ function?: { name?: string } }> };
  assert.equal(sent.tools?.[0]?.function?.name, "lookup");
  const payload = JSON.parse(text);
  const toolUse = (payload.content as Array<{ type: string; name?: string }>).find(
    (block) => block.type === "tool_use"
  );
  assert.equal(toolUse?.name, "lookup");
});

test("a legacy `functions` request is refused with a sanitized 400 before dispatch", async () => {
  process.env.QODER2API_URL = origin;
  const { response } = await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: {
      messages: [{ role: "user", content: "Call lookup" }],
      functions: [{ name: "lookup", parameters: { type: "object", properties: {} } }],
      function_call: { name: "lookup" },
    },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.equal(response.status, 400);
  const payload = await response.json();
  assert.equal(payload.error.code, "legacy_functions_unsupported");
  assert.match(payload.error.message, /tools/);
  assert.equal(captured.length, 0);
});

test("a stray legacy function_call without functions is dropped; tools are sent unchanged", async () => {
  process.env.QODER2API_URL = origin;
  await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: { messages: [], tools: toolBody.tools, function_call: "auto", functions: [] },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.deepEqual(captured[0].body.tools, toolBody.tools);
  assert.equal("function_call" in captured[0].body, false);
  assert.equal("functions" in captured[0].body, false);
});

test("a legacy function_call / function-result history is sent as paired tool_calls / tool messages", async () => {
  process.env.QODER2API_URL = origin;
  await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: {
      tools: toolBody.tools,
      messages: [
        { role: "user", content: "Look it up" },
        { role: "assistant", content: null, function_call: { name: "lookup", arguments: "{}" } },
        { role: "function", name: "lookup", content: "42" },
        { role: "user", content: "Thanks" },
      ],
    },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  const messages = captured[0].body.messages as Array<Record<string, unknown>>;
  const call = (messages[1].tool_calls as Array<Record<string, unknown>>)[0];
  assert.equal("function_call" in messages[1], false);
  assert.deepEqual(call.function, { name: "lookup", arguments: "{}" });
  assert.equal(call.type, "function");
  assert.equal(messages[2].role, "tool");
  assert.ok(typeof call.id === "string" && call.id.length > 0, "the call has a generated id");
  assert.equal(messages[2].tool_call_id, call.id);
  assert.equal(messages[2].content, "42");
  assert.deepEqual(messages[0], { role: "user", content: "Look it up" });
  assert.deepEqual(messages[3], { role: "user", content: "Thanks" });
});

test("a payload-rule rewrite of body.model is kept; the routed model fills an empty one", async () => {
  process.env.QODER2API_URL = origin;
  const exec = new Qoder2apiExecutor();
  await exec.execute({
    model: "kimi-k3",
    body: { model: "Kimi-K3.1-Pro", messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.equal(captured[0].body.model, "Kimi-K3.1-Pro");
  await exec.execute({
    model: "kimi-k3",
    body: { messages: [{ role: "user", content: "hi" }] },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.equal(captured[1].body.model, "kimi-k3");
});

test("legacy history without top-level functions is still paired; a modern body is sent unchanged", async () => {
  process.env.QODER2API_URL = origin;
  const exec = new Qoder2apiExecutor();
  await exec.execute({
    model: "kimi-k3",
    body: {
      tools: toolBody.tools,
      messages: [
        { role: "assistant", content: null, function_call: { name: "lookup", arguments: "{}" } },
        { role: "function", name: "lookup", content: "42" },
      ],
    },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  const legacy = captured[0].body.messages as Array<Record<string, unknown>>;
  assert.equal(legacy[1].role, "tool");
  const legacyId = (legacy[0].tool_calls as Array<{ id: unknown }>)[0].id;
  assert.ok(typeof legacyId === "string" && legacyId.length > 0, "the call has a generated id");
  assert.equal(legacy[1].tool_call_id, legacyId);
  const modern = {
    model: "kimi-k3",
    stream: false,
    tools: toolBody.tools,
    tool_choice: "auto",
    messages: [
      {
        role: "assistant",
        content: null,
        tool_calls: [{ id: "c1", type: "function", function: { name: "lookup", arguments: "{}" } }],
      },
      { role: "tool", tool_call_id: "c1", content: "42" },
    ],
  };
  await exec.execute({
    model: "kimi-k3",
    body: structuredClone(modern),
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  assert.deepEqual(captured[1].body, modern);
});

test("base URL keeps only origin + path: query dropped, /V1 case-insensitive, embedded login refused", () => {
  assert.equal(resolveQoder2apiBaseUrl("http://gw.local:8790/v1?x=1"), "http://gw.local:8790");
  assert.equal(resolveQoder2apiBaseUrl("HTTP://GW.local:8790/V1/"), "http://gw.local:8790");
  assert.equal(resolveQoder2apiBaseUrl("https://gw.example/qoder/v1"), "https://gw.example/qoder");
  assert.throws(() => resolveQoder2apiBaseUrl("http://user:pw@gw.local:8790"), /credentials/);
});

test("legacy history keeps existing tool_calls and serialises object arguments", async () => {
  process.env.QODER2API_URL = origin;
  await new Qoder2apiExecutor().execute({
    model: "kimi-k3",
    body: {
      tools: toolBody.tools,
      messages: [
        {
          role: "assistant",
          content: null,
          tool_calls: [
            { id: "c1", type: "function", function: { name: "other", arguments: "{}" } },
          ],
          function_call: { name: "lookup", arguments: { q: 1 } },
        },
      ],
    },
    stream: false,
    credentials: { apiKey: PAT, providerSpecificData: ON },
  });
  const [message] = captured[0].body.messages as Array<{
    tool_calls: Array<{ function: { name: string; arguments: string } }>;
  }>;
  assert.deepEqual(
    message.tool_calls.map((call) => call.function.name),
    ["other", "lookup"]
  );
  assert.equal(message.tool_calls[1].function.arguments, '{"q":1}');
});
