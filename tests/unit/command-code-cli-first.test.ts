// CLI-first for Command Code (#<issue>): plans without Provider API access (the $1 Go
// plan) always die on /provider/v1/chat/completions, so the 403 round trip before the
// working /v1/generate call is a guaranteed loss (~730 ms median, ~12% of end-to-end
// latency, measured over 11 live requests). Opt-in via COMMAND_CODE_CLI_FIRST=true or
// providerSpecificData.cliFirst = true; the default keeps provider-first behaviour.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const TEST_DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-command-code-cli-first-"));
process.env.DATA_DIR = TEST_DATA_DIR;

const { getExecutor } = await import("../../open-sse/executors/index.ts");
const { CommandCodeExecutor } = await import("../../open-sse/executors/commandCode.ts");
// The CLI endpoint name is owned by the executor (it moves with the upstream), so
// assert against buildCliUrl() instead of hard-coding a path.
const CLI_PATH = new CommandCodeExecutor().buildCliUrl();
const core = await import("../../src/lib/db/core.ts");

const originalFetch = globalThis.fetch;
const originalEnv = process.env.COMMAND_CODE_CLI_FIRST;
const NL = String.fromCharCode(10);
const CLI_SSE =
  `data: {"type":"text-delta","text":"ok"}${NL}${NL}` +
  `data: {"type":"finish","finishReason":"stop","usage":{"inputTokens":1,"outputTokens":1,"totalTokens":2}}${NL}${NL}`;

type FetchCall = { url: string; body: Record<string, unknown> };

type Route = {
  /** Status/JSON answer for the Provider API endpoint. */
  provider?: { status: number; body?: unknown };
  /** Status/SSE answer for the CLI endpoint. */
  cli?: { status: number; body?: string };
};

function capture(route: Route) {
  const calls: FetchCall[] = [];
  globalThis.fetch = async (url, init = {}) => {
    const urlStr = String(url);
    calls.push({ url: urlStr, body: JSON.parse(String(init.body)) });
    if (urlStr === CLI_PATH) {
      const cli = route.cli ?? { status: 200, body: CLI_SSE };
      return new Response(cli.body ?? "", {
        status: cli.status,
        headers: { "Content-Type": "text/event-stream" },
      });
    }
    const provider = route.provider ?? { status: 200, body: { id: "chatcmpl-1" } };
    return new Response(JSON.stringify(provider.body ?? {}), {
      status: provider.status,
      headers: { "Content-Type": "application/json" },
    });
  };
  return calls;
}

function executeCliFirst(credentials: Record<string, unknown>) {
  return getExecutor("command-code").then((executor) =>
    executor.execute({
      model: "xiaomi/mimo-v2.6-flash",
      stream: false,
      credentials,
      body: { model: "xiaomi/mimo-v2.6-flash", messages: [{ role: "user", content: "hi" }] },
    })
  );
}

test.afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalEnv === undefined) delete process.env.COMMAND_CODE_CLI_FIRST;
  else process.env.COMMAND_CODE_CLI_FIRST = originalEnv;
});

test.after(() => {
  globalThis.fetch = originalFetch;
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

test("default: the Provider API is tried first and the CLI endpoint only rescues a 403", async () => {
  const calls = capture({
    provider: { status: 403, body: { error: { message: "plan gate" } } },
  });

  const result = await executeCliFirst({ apiKey: "cc_key" });

  assert.equal(calls.length, 2, `expected provider then CLI, got ${calls.length}`);
  assert.ok(calls[0].url.includes("/provider/v1/chat/completions"), calls[0].url);
  assert.ok(calls[1].url === CLI_PATH, calls[1].url);
  assert.equal(result.response.status, 200);
});

test("COMMAND_CODE_CLI_FIRST=true posts to the CLI endpoint and never touches the Provider API", async () => {
  process.env.COMMAND_CODE_CLI_FIRST = "true";
  const calls = capture({});

  const result = await executeCliFirst({ apiKey: "cc_key" });

  assert.equal(calls.length, 1, `expected a single CLI call, got ${calls.length}`);
  assert.ok(calls[0].url === CLI_PATH, calls[0].url);
  assert.equal(result.response.status, 200);
});

test("providerSpecificData.cliFirst opts a single connection in without the env var", async () => {
  delete process.env.COMMAND_CODE_CLI_FIRST;
  const calls = capture({});

  const result = await executeCliFirst({
    apiKey: "cc_key",
    providerSpecificData: { cliFirst: true },
  });

  assert.equal(calls.length, 1, `expected a single CLI call, got ${calls.length}`);
  assert.ok(calls[0].url === CLI_PATH, calls[0].url);
  assert.equal(result.response.status, 200);
});

test("cli-first falls back to the Provider API when the CLI endpoint refuses", async () => {
  process.env.COMMAND_CODE_CLI_FIRST = "true";
  const calls = capture({
    cli: { status: 400, body: JSON.stringify({ error: { message: "bad envelope" } }) },
    provider: { status: 200, body: { id: "chatcmpl-from-provider" } },
  });

  const result = await executeCliFirst({ apiKey: "cc_key" });

  assert.equal(calls.length, 2, `expected CLI then provider, got ${calls.length}`);
  assert.ok(calls[0].url === CLI_PATH, calls[0].url);
  assert.ok(calls[1].url.includes("/provider/v1/chat/completions"), calls[1].url);
  assert.equal(result.response.status, 200);
});

test("cli-first with the CLI endpoint down surfaces the Provider API error, not a double CLI attempt", async () => {
  process.env.COMMAND_CODE_CLI_FIRST = "true";
  const calls = capture({
    cli: { status: 400, body: JSON.stringify({ error: { message: "bad envelope" } }) },
    provider: { status: 403, body: { error: { message: "plan gate" } } },
  });

  const result = await executeCliFirst({ apiKey: "cc_key" });

  // CLI once, provider once: the 403 branch must not retry the CLI endpoint.
  assert.equal(calls.length, 2, `expected exactly two calls, got ${calls.length}`);
  assert.ok(calls[0].url === CLI_PATH, calls[0].url);
  assert.ok(calls[1].url.includes("/provider/v1/chat/completions"), calls[1].url);
  assert.equal(result.response.status, 403);
});
