/**
 * A model mapping saved in the dashboard must change the traffic of its agent, or the agent must
 * be declared capture-only. Copilot, GHE Copilot, Codex and Open Code were neither: the mapping
 * was stored and the proxy sent every request to the original provider.
 *
 * Runs the real src/mitm/server.cjs with the database, targets.json and mappings written by the
 * product code. OmniRoute and the agent's provider are fake servers on 127.0.0.1.
 */
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import https from "node:https";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

const ROOT = path.resolve(import.meta.dirname, "../..");
const DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "agent-bridge-mappings-"));
process.env.DATA_DIR = DATA_DIR;

const { ALL_TARGETS } = await import("../../src/mitm/targets/index.ts");
const { writeTargetsJson } = await import("../../src/mitm/manager.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { setMappings } = await import("../../src/lib/db/agentBridgeMappings.ts");
const { setMitmAliasAll } = await import("../../src/lib/db/models/mitmAlias.ts");
const { importManagedModels } = await import("../../src/lib/providerModels/managedModelImport.ts");
const mappingsRoute =
  await import("../../src/app/api/tools/agent-bridge/agents/[id]/mappings/route.ts");
const { AGENT_ROUTE_CONFIG, CAPTURE_ONLY_AGENTS } =
  await import("../../src/mitm/_internal/standaloneRouting.cjs");

const GHE_HOST = "copilot-api.ghe.example.com";
const SOURCE = "source-model";
const chat = { model: SOURCE, messages: [{ role: "user", content: "hi" }] };
const responses = { model: SOURCE, input: "hi" };
const cloudcode = { model: SOURCE, request: { contents: [{ parts: [{ text: "hi" }] }] } };

/** agent, host, path the agent calls, request body, OmniRoute endpoint that must receive it */
const MAPPED: Array<[string, string, string, object, string]> = [
  [
    "antigravity",
    "daily-cloudcode-pa.googleapis.com",
    "/v1internal:streamGenerateContent?alt=sse",
    cloudcode,
    "/v1/antigravity",
  ],
  ["kiro", "api.anthropic.com", "/v1/messages", chat, "/v1/messages"],
  ["copilot", "api.githubcopilot.com", "/chat/completions", chat, "/v1/chat/completions"],
  ["copilot", "api.githubcopilot.com", "/responses", responses, "/v1/responses"],
  ["copilot", "api.githubcopilot.com", "/v1/messages", chat, "/v1/messages"],
  ["ghe-copilot", GHE_HOST, "/chat/completions", chat, "/v1/chat/completions"],
  ["ghe-copilot", GHE_HOST, "/responses", responses, "/v1/responses"],
  ["ghe-copilot", GHE_HOST, "/v1/messages", chat, "/v1/messages"],
  ["codex", "chatgpt.com", "/backend-api/codex/responses", responses, "/v1/responses"],
  ["codex", "chatgpt.com", "/backend-api/codex/chat/completions", chat, "/v1/chat/completions"],
  ["open-code", "opencode.ai", "/zen/v1/chat/completions", chat, "/v1/chat/completions"],
  ["open-code", "opencode.ai", "/zen/v1/responses", responses, "/v1/responses"],
  ["open-code", "opencode.ai", "/zen/v1/messages", chat, "/v1/messages"],
  ["open-code", "opencode.ai", "/zen/go/v1/chat/completions", chat, "/v1/chat/completions"],
  ["open-code", "opencode.ai", "/zen/go/v1/responses", responses, "/v1/responses"],
  ["open-code", "opencode.ai", "/zen/go/v1/messages", chat, "/v1/messages"],
];

/** agent, host, path: requests that must keep going to the agent's own provider */
const UNCHANGED: Array<[string, string, string]> = [
  ["cursor", "api2.cursor.sh", "/v1/chat/completions"],
  ["zed", "api.zed.dev", "/v1/chat/completions"],
  ["kiro", "api.anthropic.com", "/v1/messages/count_tokens"],
  ["codex", "chatgpt.com", "/backend-api/codex/responses/compact"],
  ["copilot", "api.githubcopilot.com", "/embeddings"],
];

type Seen = { server: "omniroute" | "provider"; url: string; model: string };
let seen: Seen | null = null;
let seenEffort: string | undefined;
let seenAgent: unknown;
let seenBody: Buffer;

function fakeServer(server: Seen["server"]) {
  return http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks);
      const zstd = req.headers["content-encoding"] === "zstd";
      const body = JSON.parse((zstd ? zlib.zstdDecompressSync(raw) : raw).toString() || "{}");
      // The proxy also posts each captured request to the Traffic Inspector.
      if (!req.url?.includes("/traffic-inspector/")) {
        seen = { server, url: String(req.url), model: body.model };
        seenEffort = body.reasoningEffortOverride;
        seenAgent = req.headers["x-omniroute-agent"];
        seenBody = raw;
      }
      const type = body.stream ? "text/event-stream" : "application/json";
      res.writeHead(200, { "content-type": type });
      res.end(body.stream ? "data: [DONE]\n\n" : '{"ok":true}');
    });
  });
}

const omniroute = fakeServer("omniroute");
const provider = fakeServer("provider");
let proxy: ChildProcess;
let proxyPort = 0;
/** Trusts the certificate of the proxy, whatever host the request names. */
let tls: { ca: Buffer; servername: string };

const listen = (server: net.Server) =>
  new Promise<number>((resolve) =>
    server.listen(0, "127.0.0.1", () => resolve((server.address() as net.AddressInfo).port))
  );

function send(host: string, url: string, body: object | Buffer, userAgent?: string) {
  seen = null;
  return new Promise<{ status?: number; type?: string; text: string }>((resolve, reject) => {
    const headers = {
      host,
      "content-type": "application/json",
      ...(userAgent && { "user-agent": userAgent }),
      ...(Buffer.isBuffer(body) && { "content-encoding": "zstd" }),
    };
    const req = https.request(
      {
        host: "127.0.0.1",
        port: proxyPort,
        method: "POST",
        path: url,
        headers,
        ...tls,
      },
      (res) => {
        let text = "";
        res.on("data", (chunk) => (text += chunk));
        res.on("end", () =>
          resolve({ status: res.statusCode, type: res.headers["content-type"], text })
        );
      }
    );
    req.on("error", reject);
    req.end(Buffer.isBuffer(body) ? body : JSON.stringify(body));
  });
}

/** Saves the mapping table of an agent card, as the screen does. */
async function saveCard(id: string, card: Record<string, string>) {
  const mappings = Object.entries(card).map(([source, target]) => ({ source, target }));
  const request = new Request("http://localhost/", {
    method: "PUT",
    body: JSON.stringify({ mappings }),
  });
  const res = await mappingsRoute.PUT(request, { params: Promise.resolve({ id }) });
  assert.equal(res.status, 200, id);
}

test.before(async () => {
  await createProviderConnection({
    provider: "ghe-copilot",
    authType: "apikey",
    name: "ghe",
    apiKey: "test-only-placeholder",
    providerSpecificData: { copilotApiUrl: `https://${GHE_HOST}` },
  });
  writeTargetsJson();
  for (const { id } of ALL_TARGETS) {
    await saveCard(id, { [SOURCE]: `mapped/${id}` });
  }

  const certDir = path.join(DATA_DIR, "mitm");
  const newCert = "req -x509 -newkey rsa:2048 -nodes -days 1 -subj /CN=localhost".split(" ");
  newCert.push("-addext", "subjectAltName=DNS:localhost");
  const files = ["-keyout", `${certDir}/server.key`, "-out", `${certDir}/server.crt`];
  execFileSync("openssl", [...newCert, ...files], { stdio: "ignore" });
  tls = { ca: fs.readFileSync(`${certDir}/server.crt`), servername: "localhost" };

  const probe = net.createServer();
  proxyPort = await listen(probe);
  await new Promise((resolve) => probe.close(resolve));

  proxy = spawn(
    process.execPath,
    [
      "--require",
      path.join(ROOT, "tests/fixtures/mitm-no-network.cjs"),
      path.join(ROOT, "src/mitm/server.cjs"),
    ],
    {
      env: {
        PATH: process.env.PATH,
        HOME: DATA_DIR,
        DATA_DIR,
        ROUTER_API_KEY: "test-only-placeholder",
        MITM_LOCAL_PORT: String(proxyPort),
        OMNIROUTE_BASE_URL: `http://127.0.0.1:${await listen(omniroute)}`,
        TEST_PROVIDER_PORT: String(await listen(provider)),
      },
      stdio: ["ignore", "pipe", "pipe"],
    }
  );
  let output = "";
  await new Promise<void>((resolve, reject) => {
    const read = (chunk: Buffer) => {
      output += chunk;
      if (output.includes("MITM ready on")) resolve();
    };
    proxy.stdout?.on("data", read);
    proxy.stderr?.on("data", read);
    proxy.once("exit", (code) => reject(new Error(`proxy exited (${code}): ${output}`)));
  });
});

test.after(async () => {
  // SIGTERM lets the proxy exit by itself; a killed process writes no coverage.
  if (proxy?.exitCode === null) {
    const exited = new Promise((resolve) => proxy.once("exit", resolve));
    const timer = setTimeout(() => proxy.kill("SIGKILL"), 5000);
    proxy.kill("SIGTERM");
    await exited;
    clearTimeout(timer);
  }
  omniroute.close();
  provider.close();
  resetDbInstance();
  fs.rmSync(DATA_DIR, { recursive: true, force: true });
});

test("every registered agent has a mapped route or is declared capture-only", () => {
  const declared = [...Object.keys(AGENT_ROUTE_CONFIG), ...CAPTURE_ONLY_AGENTS];
  assert.deepEqual(declared.sort(), ALL_TARGETS.map((target) => target.id).sort());
});

test("every agent with a mapped route is exercised below", () => {
  // Claude Code shares api.anthropic.com with Kiro; it has its own tests.
  const exercised = new Set([...MAPPED.map(([agent]) => agent), "claude-code"]);
  assert.deepEqual([...exercised].sort(), Object.keys(AGENT_ROUTE_CONFIG).sort());
});

for (const [agent, host, url, body, endpoint] of MAPPED) {
  test(`${agent} ${url} gets its saved mapping`, async () => {
    const res = await send(host, url, { ...body, stream: true });
    assert.deepEqual(seen, { server: "omniroute", url: endpoint, model: `mapped/${agent}` });
    assert.equal(res.type, "text/event-stream");
  });
}

for (const [agent, host, url] of UNCHANGED) {
  test(`${agent} ${url} goes to the agent's provider unchanged`, async () => {
    await send(host, url, chat);
    assert.deepEqual(seen, { server: "provider", url, model: SOURCE });
  });
}

test("a request without streaming gets a JSON response", async () => {
  for (const [, host, url, body] of MAPPED) {
    const res = await send(host, url, body);
    assert.equal(seen?.server, "omniroute", url);
    assert.deepEqual(res, { status: 200, type: "application/json", text: '{"ok":true}' }, url);
  }
});

test("a mapping saved before the update applies without being saved again", async () => {
  setMappings("codex", [{ source: "*", target: "mapped/any" }]);
  await send("chatgpt.com", "/backend-api/codex/responses", responses);
  assert.equal(seen?.model, "mapped/any");
});

// Codex compresses its requests with zstd when it is signed in with ChatGPT.
test("a compressed Codex request gets its mapping, or goes on as it came", async () => {
  const url = "/backend-api/codex/responses";
  const compressed = zlib.zstdCompressSync(JSON.stringify(responses));
  setMappings("codex", [{ source: SOURCE, target: "mapped/codex" }]);
  await send("chatgpt.com", url, compressed);
  assert.deepEqual(seen, { server: "omniroute", url: "/v1/responses", model: "mapped/codex" });

  setMappings("codex", []);
  await send("chatgpt.com", url, compressed);
  assert.deepEqual(seen, { server: "provider", url, model: SOURCE });
  assert.deepEqual(seenBody, compressed);
});

// A few kilobytes of zstd can expand to hundreds of megabytes, enough to stop the proxy.
test("a request that expands beyond the limit goes on as it came", async () => {
  const url = "/backend-api/codex/responses";
  const body = { ...responses, instructions: " ".repeat(16 * 1024 * 1024) };
  const compressed = zlib.zstdCompressSync(JSON.stringify(body));
  setMappings("codex", [{ source: "*", target: "mapped/codex" }]);
  await send("chatgpt.com", url, compressed);
  assert.deepEqual(seen, { server: "provider", url, model: SOURCE });
  assert.deepEqual(seenBody, compressed);
  setMappings("codex", []);
});

// Codex tries a WebSocket first. The proxy carries none, and 426 makes Codex use HTTP at once.
test("a WebSocket request to a mapped path is refused with 426", async () => {
  const headers = { host: "chatgpt.com", connection: "Upgrade", upgrade: "websocket" };
  const [status, upgrade] = await new Promise<unknown[]>((resolve, reject) => {
    https
      .get(
        `https://127.0.0.1:${proxyPort}/backend-api/codex/responses`,
        { headers, ...tls },
        (res) => resolve([res.resume().statusCode, res.headers.upgrade])
      )
      .on("error", reject);
  });
  assert.equal(status, 426);
  assert.ok(upgrade);
});

test("a model named like an object method has no mapping of its own", async () => {
  await send("chatgpt.com", "/backend-api/codex/responses", { ...responses, model: "toString" });
  assert.equal(seen?.server, "provider");
});

test("the mapping survives the antigravity model sync", async () => {
  const connection = await createProviderConnection({
    provider: "antigravity",
    authType: "apikey",
    name: "antigravity",
    apiKey: "test-only-placeholder",
  });
  // The sync puts its own entry for SOURCE in the copy in place of the last two.
  for (const [source, target] of [
    [SOURCE, "mapped/antigravity"],
    [SOURCE, "antigravity/another-model"],
    ["*", "mapped/any"],
  ]) {
    await saveCard("antigravity", { [source]: target });
    await importManagedModels({
      providerId: "antigravity",
      connectionId: String(connection.id),
      mode: "sync",
      fetchedModels: [{ id: SOURCE, name: SOURCE }],
    });
    await send("cloudcode-pa.googleapis.com", "/v1internal:generateContent", cloudcode);
    assert.equal(seen?.model, target);
  }
  await saveCard("antigravity", { [SOURCE]: "mapped/antigravity" });
});

test("the reasoning effort saved on the CLI Code page is kept", async () => {
  await setMitmAliasAll("antigravity", { [SOURCE]: { reasoningEffort: "high" } });
  await send("cloudcode-pa.googleapis.com", "/v1internal:generateContent", cloudcode);
  assert.equal(seen?.model, "mapped/antigravity");
  assert.equal(seenEffort, "high");
});

test("a mapping saved only on the CLI Code page still applies", async () => {
  setMappings("antigravity", []);
  await setMitmAliasAll("antigravity", { [SOURCE]: "mapped/cli-code" });
  await send("cloudcode-pa.googleapis.com", "/v1internal:generateContent", cloudcode);
  assert.equal(seen?.model, "mapped/cli-code");
});

// Claude Code and Kiro both call api.anthropic.com. Only the User-Agent tells them apart.
const CLAUDE_CODE = "claude-cli/2.1.355 (external, cli)";
const askClaude = (userAgent?: string) =>
  send("api.anthropic.com", "/v1/messages?beta=true", chat, userAgent);
const mappedTo = (model: string) => ({ server: "omniroute", url: "/v1/messages", model });
const unchanged = { server: "provider", url: "/v1/messages?beta=true", model: SOURCE };

for (const userAgent of [CLAUDE_CODE, "claude-code/2.1.355"]) {
  test(`${userAgent} gets the mapping saved for Claude Code`, async () => {
    await askClaude(userAgent);
    assert.deepEqual(seen, mappedTo("mapped/claude-code"));
    assert.equal(seenAgent, "claude-code");
  });
}

for (const userAgent of [undefined, "KiroIDE", "not-claude-cli/1.0"]) {
  test(`a request from ${userAgent ?? "no User-Agent"} gets the mapping saved for Kiro`, async () => {
    await askClaude(userAgent);
    assert.deepEqual(seen, mappedTo("mapped/kiro"));
    assert.equal(seenAgent, "kiro");
  });
}

test("one mapping in the Claude Code card is enough to leave the Kiro card out", async () => {
  await saveCard("claude-code", { "another-model": "mapped/claude-code" });
  await saveCard("kiro", { "*": "mapped/kiro" });
  await askClaude(CLAUDE_CODE);
  assert.deepEqual(seen, unchanged);
});

// The setup wizard saves the models it detects without a target.
const NO_TARGET = { empty: {}, "without a target": { [SOURCE]: "" }, blank: { [SOURCE]: "\t" } };
for (const [state, card] of Object.entries(NO_TARGET)) {
  test(`Claude Code keeps the Kiro mapping while its own card is ${state}`, async () => {
    await saveCard("claude-code", card);
    await askClaude(CLAUDE_CODE);
    assert.deepEqual(seen, mappedTo("mapped/kiro"));
    assert.equal(seenAgent, "claude-code");
  });
}

test("a reasoning effort alone does not leave the Kiro card out", async () => {
  await saveCard("claude-code", {});
  await setMitmAliasAll("claude-code", { [SOURCE]: { reasoningEffort: "high" } });
  await askClaude(CLAUDE_CODE);
  assert.deepEqual(seen, mappedTo("mapped/kiro"));
  await saveCard("claude-code", {});
});

test("a removed mapping stops applying", async () => {
  await saveCard("kiro", {});
  for (const userAgent of [undefined, CLAUDE_CODE]) {
    await askClaude(userAgent);
    assert.deepEqual(seen, unchanged);
  }
});
