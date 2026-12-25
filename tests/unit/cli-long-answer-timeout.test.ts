import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Command } from "commander";

// A model may take minutes to answer. The CLI must not give up before the server does, and the
// time the user chooses must be the time it waits.

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
process.env.DATA_DIR = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-long-answer-"));
process.env.OMNIROUTE_CLI_TOKEN = "test-token";
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";
process.env.OMNIROUTE_LANG = "en";
delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS;

const { apiFetch } = await import("../../bin/cli/api.mjs");
const { answerTimeout, EVAL_RUN_TIMEOUT_MS, MODEL_ANSWER_TIMEOUT_MS } =
  await import("../../bin/cli/answerTimeout.mjs");
const { longWaitDispatcher } = await import("../../bin/cli/utils/longWaitDispatcher.mjs");
const { DEFAULT_STREAM_ACTIVE_TIMEOUT_MS } =
  await import("../../src/shared/utils/runtimeTimeouts.ts");

// Loaded after longWaitDispatcher() has made Node create its own pool, as in the CLI.
const nodePool = longWaitDispatcher();
const { fetch: undiciFetch } = await import("undici");

type Handler = (req: http.IncomingMessage, res: http.ServerResponse) => void;
type FetchInit = RequestInit & { dispatcher?: unknown };

async function withServer(handler: Handler, run: (baseUrl: string) => Promise<void>) {
  const server = http.createServer((req, res) => {
    req.resume();
    req.on("end", () => handler(req, res));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as { port: number };
  try {
    await run(`http://127.0.0.1:${port}`);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

/** The time a command would use, read from a real Commander program. */
function timeoutFor(args: string[], whenUnset?: number): number | undefined {
  let resolved: number | undefined;
  const program = new Command().option("--timeout <ms>", "", "30000");
  program.command("ask").action((_opts, cmd) => {
    resolved = answerTimeout(cmd, whenUnset);
  });
  program.parse(["ask", ...args], { from: "user" });
  return resolved;
}

test("the user's choice wins, then the variable, then the command's own time", (t) => {
  const warnings: string[] = [];
  t.mock.method(process.stderr, "write", (text: string) => warnings.push(text));
  t.after(() => delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS);

  assert.equal(timeoutFor([], 7), 7);
  assert.equal(timeoutFor(["--timeout", "30000"], 7), 30_000, "typing the default is a choice");
  assert.equal(timeoutFor(["--timeout", "0"], 7), 0, "0 means no limit");
  process.env.OMNIROUTE_HTTP_TIMEOUT_MS = "60000";
  assert.equal(timeoutFor([], 7), undefined, "apiFetch reads the variable");
  assert.equal(timeoutFor(["--timeout", "5000"], 7), 5000);
  assert.deepEqual(warnings, []);

  delete process.env.OMNIROUTE_HTTP_TIMEOUT_MS;
  assert.equal(timeoutFor(["--timeout", "5m"], 7), 7);
  assert.match(warnings.join(""), /Ignoring --timeout 5m/);
});

test("the CLI waits as long as the server lets its slowest model run", () => {
  assert.equal(MODEL_ANSWER_TIMEOUT_MS, DEFAULT_STREAM_ACTIVE_TIMEOUT_MS);
  assert.equal(EVAL_RUN_TIMEOUT_MS, 0);
});

test("only a wait that Node's fetch would cut short lifts its limit", async (t) => {
  let used: unknown;
  t.mock.method(globalThis, "fetch", async (_url: string, init: FetchInit) => {
    used = init.dispatcher;
    return new Response("{}");
  });
  const send = (timeout: number) =>
    apiFetch("/x", { baseUrl: "http://127.0.0.1:1", method: "POST", timeout });

  assert.ok(nodePool);
  for (const short of [1000, 299_999]) {
    await send(short);
    assert.equal(used, undefined, `${short} ms`);
  }
  for (const long of [300_000, MODEL_ANSWER_TIMEOUT_MS, 0]) {
    await send(long);
    assert.ok(used, `${long} ms`);
  }
});

/**
 * Sends one long wait and one ordinary request, with timers running 1000 times faster. The server
 * answers only after the ordinary request has reached fetch's 300 s limit.
 */
async function outlivesOrdinaryRequest(t: test.TestContext, send: typeof fetch) {
  const realSetTimeout = globalThis.setTimeout;
  t.mock.method(globalThis, "setTimeout", (fn: () => void, ms = 0, ...args: []) =>
    realSetTimeout(fn, ms / 1000, ...args)
  );
  const waiting: http.ServerResponse[] = [];
  await withServer(
    (_req, res) => waiting.push(res),
    async (baseUrl) => {
      const init = { method: "POST", body: "{}" };
      const longWait = send(baseUrl, { ...init, dispatcher: longWaitDispatcher() } as FetchInit);
      await assert.rejects(send(baseUrl, init), (err: Error & { cause?: { code?: string } }) => {
        assert.equal(err.cause?.code, "UND_ERR_HEADERS_TIMEOUT");
        return true;
      });
      assert.equal(waiting.length, 2);
      for (const res of waiting) res.end("answer");
      assert.equal(await (await longWait).text(), "answer");
    }
  );
}

test("the long wait outlives the 300 s limit of Node's fetch", async (t) => {
  await outlivesOrdinaryRequest(t, fetch);
});

test("the long wait also serves a fetch with the undici 8 handler API", async (t) => {
  await outlivesOrdinaryRequest(t, undiciFetch as unknown as typeof fetch);
});

function runCli(args: string[], baseUrl: string, env: Record<string, string> = {}) {
  const child = spawn(process.execPath, [path.join(ROOT, "bin/omniroute.mjs"), ...args], {
    env: { ...process.env, OMNIROUTE_BASE_URL: baseUrl, ...env },
    stdio: ["ignore", "pipe", "pipe"],
  });
  const output = { stdout: "", stderr: "" };
  child.stdout.on("data", (chunk) => (output.stdout += chunk));
  child.stderr.on("data", (chunk) => (output.stderr += chunk));
  const exited = new Promise<{ code: number | null; signal: string | null }>((resolve) =>
    child.on("close", (code, signal) => resolve({ code, signal }))
  );
  return { child, output, exited };
}

test("eval run obeys --timeout, and chat obeys the variable", async () => {
  await withServer(
    () => {},
    async (baseUrl) => {
      const evalRun = runCli(["eval", "run", "suite", "--timeout", "5000"], baseUrl);
      const chat = runCli(["chat", "hi", "--no-history"], baseUrl, {
        OMNIROUTE_HTTP_TIMEOUT_MS: "5000",
      });
      for (const { exited, output } of [evalRun, chat]) {
        assert.equal((await exited).code, 124, output.stderr);
        assert.match(output.stderr, /timed out after 5000ms/);
      }
    }
  );
});

test("a long wait goes through the user's proxy exactly when Node's fetch does", async () => {
  const proxied: string[] = [];
  const answer: Handler = (_req, res) => {
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: { content: "answer" } }] }));
  };
  // An HTTP proxy: a plain request names the whole URL, a tunnel starts with CONNECT.
  const proxy = http.createServer((req, res) => {
    proxied.push(req.url!);
    const upstream = http.request(req.url!, { method: req.method, headers: req.headers }, (up) => {
      res.writeHead(up.statusCode!, up.headers);
      up.pipe(res);
    });
    req.pipe(upstream);
  });
  proxy.on("connect", (req, socket, head) => {
    proxied.push(req.url!);
    const [host, port] = req.url!.split(":");
    const upstream = net.connect(Number(port), host, () => {
      socket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
      upstream.write(head);
      upstream.pipe(socket).pipe(upstream);
    });
    upstream.on("error", () => socket.destroy());
    socket.on("error", () => upstream.destroy());
  });
  await new Promise<void>((resolve) => proxy.listen(0, "127.0.0.1", resolve));
  const { port } = proxy.address() as { port: number };
  const proxyUrl = `http://127.0.0.1:${port}`;
  const proxyEnv = { HTTP_PROXY: proxyUrl, http_proxy: proxyUrl, NO_PROXY: "", no_proxy: "" };
  const on = { ...proxyEnv, NODE_USE_ENV_PROXY: "1" };
  const cases: [string, Record<string, string>, string[], number][] = [
    ["proxy on, long wait", on, [], 1],
    ["proxy on, short wait", on, ["--timeout", "20000"], 1],
    ["proxy off, long wait", proxyEnv, [], 0],
    ["switched off by a flag", { ...on, NODE_OPTIONS: "--no-use-env-proxy" }, [], 0],
  ];
  try {
    await withServer(answer, async (baseUrl) => {
      for (const [name, env, args, expected] of cases) {
        proxied.length = 0;
        const { output, exited } = runCli(["chat", "hi", "--no-history", ...args], baseUrl, env);
        assert.equal((await exited).code, 0, `${name}: ${output.stderr}`);
        assert.match(output.stdout, /answer/);
        assert.equal(proxied.length, expected, name);
      }
    });
  } finally {
    proxy.closeAllConnections();
    proxy.close();
  }
});

test("eval run says it is working, keeps stdout clean and stops on Ctrl+C", async () => {
  let arrived = () => {};
  const request = new Promise<void>((resolve) => (arrived = resolve));
  await withServer(
    () => arrived(),
    async (baseUrl) => {
      const { child, output, exited } = runCli(["eval", "run", "suite"], baseUrl);
      await request;
      const pressedAt = Date.now();
      child.kill("SIGINT");
      const { signal } = await exited;
      assert.equal(signal, "SIGINT");
      assert.ok(Date.now() - pressedAt < 5000, "the wait ends at once");
      assert.match(output.stderr, /Running the suite/);
      assert.equal(output.stdout, "");
    }
  );
});

test("eval run ends with an error when the server drops the connection", async () => {
  let requests = 0;
  await withServer(
    (req) => {
      requests++;
      req.socket.destroy();
    },
    async (baseUrl) => {
      const { output, exited } = runCli(["eval", "run", "suite"], baseUrl);
      assert.equal((await exited).code, 1);
      assert.match(output.stderr, /✖ fetch failed/);
      assert.equal(requests, 1);
    }
  );
});
