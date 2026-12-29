import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

// A CLI request that writes must reach the server once. The timeout says nothing about what the
// server did: it may have saved the record, or charged for the answer, before the CLI gave up.

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-writes-"));
process.env.OMNIROUTE_CLI_TOKEN = "test-token";
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
process.env.OMNIROUTE_LANG = "en";
delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS;

const { apiFetch, shouldRetryStatus } = await import("../../bin/cli/api.mjs");
const { runOAuthStart } = await import("../../bin/cli/commands/oauth.mjs");
const { mcpCallTool } = await import("../../bin/cli/mcpClient.mjs");

const WRITES = ["POST", "PUT", "PATCH", "DELETE"];
const MAY_BE_DONE = /may already have been done/;
// Long enough for the request to reach the server on a busy CI machine.
const TIMEOUT_MS = 750;
const NAMES_TIMEOUT = new RegExp(`after ${TIMEOUT_MS}ms`);

type Handler = (req: http.IncomingMessage, res: http.ServerResponse, hits: number) => void;
type CliError = Error & { code?: unknown; exitCode?: number };

/** Counts a request only after its whole body arrived, like a server that has saved it. */
async function withServer(
  handler: Handler,
  run: (baseUrl: string, count: (key: string) => number) => Promise<void>
) {
  const seen = new Map<string, number>();
  const server = http.createServer((req, res) => {
    if (req.url === "/warm-up") return json(res, 200, {});
    req.resume();
    req.on("end", () => {
      const key = `${req.method} ${req.url}`;
      const hits = (seen.get(key) ?? 0) + 1;
      seen.set(key, hits);
      handler(req, res, hits);
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await apiFetch("/warm-up", { baseUrl, timeout: 0 });
    await run(baseUrl, (key) => seen.get(key) ?? 0);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

const neverAnswers: Handler = () => {};

function json(res: http.ServerResponse, status: number, body: unknown) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(body));
}

async function failure(run: Promise<unknown>): Promise<CliError> {
  try {
    await run;
  } catch (err) {
    return err as CliError;
  }
  throw new Error("the request was expected to fail");
}

test("a write that times out is sent once and says it may have been done", async () => {
  await withServer(neverAnswers, async (baseUrl, count) => {
    await Promise.all(
      WRITES.map(async (method) => {
        const err = await failure(
          apiFetch(`/${method}`, { baseUrl, method, body: { n: 1 }, timeout: TIMEOUT_MS })
        );
        assert.equal(count(`${method} /${method}`), 1, `${method} must be sent once`);
        assert.equal(err.code, "ETIMEDOUT");
        assert.equal(err.exitCode, 124);
        assert.match(err.message, NAMES_TIMEOUT, "the message names the timeout that was used");
        assert.match(err.message, MAY_BE_DONE);
      })
    );
  });
});

test("the default timeout does not repeat a write either", async () => {
  process.env.OMNIROUTE_HTTP_TIMEOUT_MS = String(TIMEOUT_MS);
  try {
    await withServer(neverAnswers, async (baseUrl, count) => {
      const err = await failure(apiFetch("/save", { baseUrl, method: "POST", body: { n: 1 } }));
      assert.equal(count("POST /save"), 1);
      assert.match(err.message, NAMES_TIMEOUT);
    });
  } finally {
    delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS;
  }
});

test("a read that times out is still tried three times, without the warning", async () => {
  await withServer(neverAnswers, async (baseUrl, count) => {
    const err = await failure(apiFetch("/list", { baseUrl, timeout: TIMEOUT_MS }));
    assert.equal(count("GET /list"), 3);
    assert.equal(err.exitCode, 124);
    assert.match(err.message, NAMES_TIMEOUT);
    assert.doesNotMatch(err.message, MAY_BE_DONE);
  });
});

test("408, 502 and 504 repeat a read but not a write; 503 and 425 repeat both", async () => {
  const answer: Handler = (req, res) => json(res, Number(req.url?.slice(1)), {});
  await withServer(answer, async (baseUrl, count) => {
    const expected = { POST: { 408: 1, 502: 1, 504: 1, 503: 3, 425: 3 }, GET: { 408: 3, 502: 3 } };
    await Promise.all(
      Object.entries(expected).flatMap(([method, statuses]) =>
        Object.entries(statuses).map(async ([status, times]) => {
          const res = await apiFetch(`/${status}`, { baseUrl, method });
          assert.equal(res.status, Number(status));
          assert.equal(count(`${method} /${status}`), times, `${method} answered ${status}`);
        })
      )
    );
  });
  for (const method of WRITES) {
    for (const status of [408, 502, 504]) assert.equal(shouldRetryStatus(status, method), false);
  }
});

test("a write to a closed port is tried once and is not reported as a timeout", async (t) => {
  const server = http.createServer();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  const baseUrl = `http://127.0.0.1:${port}`;
  await new Promise<void>((resolve) => server.close(() => resolve()));
  const realFetch = t.mock.method(globalThis, "fetch");
  for (const method of WRITES) {
    const err = await failure(apiFetch(`/${method}`, { baseUrl, method, body: { n: 1 } }));
    const tries = realFetch.mock.calls.filter(
      (call) => String(call.arguments[0]) === `${baseUrl}/${method}`
    );
    assert.equal(tries.length, 1, method);
    assert.equal(err.exitCode, 1);
    assert.doesNotMatch(err.message, MAY_BE_DONE);
  }
});

test("a caller that marks a write as safe to replay keeps the retries", async () => {
  const handler: Handler = (req, res, hits) => {
    if (req.url === "/slow" && hits < 3) return;
    json(res, req.url === "/busy" ? 429 : hits < 3 ? 502 : 200, {});
  };
  await withServer(handler, async (baseUrl, count) => {
    const opts = { baseUrl, method: "POST", body: {}, timeout: TIMEOUT_MS, replaySafe: true };
    const [slow, gateway, busy] = await Promise.all([
      apiFetch("/slow", opts),
      apiFetch("/gateway", opts),
      apiFetch("/busy", opts),
    ]);
    assert.equal(slow.status, 200);
    assert.equal(count("POST /slow"), 3);
    assert.equal(gateway.status, 200);
    assert.equal(busy.status, 429);
    assert.equal(count("POST /busy"), 1, "a rate-limited write is still not repeated");
  });
});

test("a request the caller cancels is not reported as a timeout", async () => {
  await withServer(neverAnswers, async (baseUrl, count) => {
    const caller = new AbortController();
    setTimeout(() => caller.abort(), TIMEOUT_MS);
    const err = await failure(
      apiFetch("/cancel", { baseUrl, method: "POST", timeout: 30_000, signal: caller.signal })
    );
    assert.equal(count("POST /cancel"), 1);
    assert.notEqual(err.exitCode, 124);
    assert.doesNotMatch(err.message, MAY_BE_DONE);
  });
});

const LOGIN_POLLS = [
  {
    name: "browser callback",
    provider: "codex",
    start: "/api/oauth/codex/start-callback-server",
    poll: "/api/oauth/codex/poll-callback",
  },
  {
    name: "social",
    provider: "kiro",
    social: "google",
    start: "/api/oauth/kiro/social-authorize",
    poll: "/api/oauth/kiro/social-exchange",
  },
  {
    name: "device code",
    provider: "copilot",
    start: "/api/oauth/github/device-code",
    poll: "/api/oauth/github/poll",
  },
];

const loginCases = LOGIN_POLLS.flatMap((flow) => [
  { flow, first: "slow answer", firstPoll: neverAnswers },
  { flow, first: "502", firstPoll: ((_req, res) => json(res, 502, {})) as Handler },
]);

for (const { flow, first, firstPoll } of loginCases) {
  test(`one ${first} does not end the ${flow.name} login`, async (t) => {
    process.env.OMNIROUTE_HTTP_TIMEOUT_MS = String(TIMEOUT_MS);
    t.mock.method(process, "exit", (code?: number) => {
      throw new Error(`the login ended with exit code ${code}`);
    });
    const handler: Handler = (req, res, hits) => {
      const url = req.url?.split("?")[0];
      if (url === flow.start) {
        const authUrl = "https://example.com/authorize";
        return json(res, 200, { authUrl, deviceCode: "d1", userCode: "U1", interval: 1 });
      }
      if (url !== flow.poll) return json(res, 404, { error: "not found" });
      if (hits === 1) return firstPoll(req, res, hits);
      json(res, 200, { success: true, connection: { id: "c1" } });
    };
    try {
      await withServer(handler, async (baseUrl, count) => {
        const { provider, social } = flow;
        await runOAuthStart({ provider, social, browser: false, baseUrl }, undefined);
        assert.equal(count(`POST ${flow.poll}`), 2);
      });
    } finally {
      delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS;
    }
  });
}

test("one 502 does not stop an MCP call before its tool runs", async () => {
  const gateway: Handler = (_req, res, hits) =>
    hits === 1 ? json(res, 502, {}) : json(res, 200, { jsonrpc: "2.0", result: { ok: true } });
  await withServer(gateway, async (baseUrl, count) => {
    assert.deepEqual(await mcpCallTool("tool", {}, { baseUrl }), { ok: true });
    // initialize twice, notifications/initialized and tools/call once each
    assert.equal(count("POST /api/mcp/stream"), 4);
  });
});

async function runCli(args: string[], baseUrl: string) {
  const child = spawn(process.execPath, [path.join(ROOT, "bin/omniroute.mjs"), ...args], {
    cwd: ROOT,
    env: { ...process.env, OMNIROUTE_BASE_URL: baseUrl, NO_UPDATE_NOTIFIER: "1", CI: "1" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  let stderr = "";
  child.stdout.resume();
  child.stderr.on("data", (chunk) => (stderr += chunk));
  const code = await new Promise<number | null>((resolve) => child.on("close", resolve));
  return { code, stderr };
}

test("the command prints the error and exits 124 after one request", async () => {
  await withServer(neverAnswers, async (baseUrl, count) => {
    const args = ["--timeout", "5000", "chat", "hi", "--no-history"];
    const { code, stderr } = await runCli(args, baseUrl);
    assert.equal(count("POST /v1/chat/completions"), 1);
    assert.equal(code, 124, stderr);
    assert.match(stderr, /timed out after 5000ms/);
    assert.match(stderr, MAY_BE_DONE);
  });
});

test("a mistyped option is still reported once", async () => {
  const { code, stderr } = await runCli(["chat", "--no-such-option"], "http://127.0.0.1:1");
  assert.notEqual(code, 0);
  assert.equal(stderr.match(/unknown option/g)?.length, 1, stderr);
});
