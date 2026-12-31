import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import net from "node:net";
import { PassThrough, Writable } from "node:stream";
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
// The proxy case counts what the real CLI sends, so nothing may come from the developer's machine:
// neither this switch nor the daily check for a new version, which CI already turns off.
delete process.env.NODE_USE_ENV_PROXY;
process.env.NO_UPDATE_NOTIFIER = "1";

const { apiFetch } = await import("../../bin/cli/api.mjs");
const { answerTimeout, EVAL_RUN_TIMEOUT_MS, MODEL_ANSWER_TIMEOUT_MS } =
  await import("../../bin/cli/answerTimeout.mjs");
const { longWaitDispatcher } = await import("../../bin/cli/utils/longWaitDispatcher.mjs");
const { registerChat } = await import("../../bin/cli/commands/chat.mjs");
const { registerEval } = await import("../../bin/cli/commands/eval.mjs");
const { registerRepl } = await import("../../bin/cli/commands/repl.mjs");
const { DEFAULT_STREAM_ACTIVE_TIMEOUT_MS } =
  await import("../../src/shared/utils/runtimeTimeouts.ts");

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
  assert.equal(timeoutFor([], 7), 60_000);
  assert.equal(timeoutFor(["--timeout", "5000"], 7), 5000);
  process.env.OMNIROUTE_HTTP_TIMEOUT_MS = "99999999999";
  assert.equal(timeoutFor([], 7), 2_147_483_647, "the longest delay a timer can hold");
  for (const alwaysWorked of ["60000ms", "60000 ms", " 60000 ", "060000"]) {
    process.env.OMNIROUTE_HTTP_TIMEOUT_MS = alwaysWorked;
    assert.equal(timeoutFor([], 7), 60_000, alwaysWorked);
  }
  process.env.OMNIROUTE_HTTP_TIMEOUT_MS = "0";
  assert.equal(timeoutFor([], 7), 7, "0 in the variable means unset");
  assert.deepEqual(warnings, []);

  for (const invalid of ["5m", "-1"]) {
    process.env.OMNIROUTE_HTTP_TIMEOUT_MS = invalid;
    assert.equal(timeoutFor([], 7), 7, invalid);
  }
  assert.deepEqual(warnings, [
    "Ignoring OMNIROUTE_HTTP_TIMEOUT_MS 5m: it must be a whole number of milliseconds.\n",
  ]);
  assert.equal(timeoutFor(["--timeout", "5m"], 7), 7);
  assert.match(warnings[1], /Ignoring --timeout 5m/);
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

  assert.ok(longWaitDispatcher(), "Node still publishes its pool");
  for (const short of [1000, 299_999]) {
    await send(short);
    assert.equal(used, undefined, `${short} ms`);
  }
  for (const long of [300_000, MODEL_ANSWER_TIMEOUT_MS, 0]) {
    await send(long);
    assert.ok(used, `${long} ms`);
  }
});

test("a write is not sent again when its 425 or 503 took 30 seconds or more", async (t) => {
  let clock = 0;
  t.mock.method(performance, "now", () => clock);
  const triesOf = async (status: number, waited: number, opts: object) => {
    const server = t.mock.method(globalThis, "fetch", async () => {
      clock += waited;
      return new Response("{}", { status, headers: { "retry-after": "0" } });
    });
    const res = await apiFetch("/x", { baseUrl: "http://127.0.0.1:1", timeout: 0, ...opts });
    assert.equal(res.status, status);
    server.mock.restore();
    return server.mock.callCount();
  };
  const write = { method: "POST" };

  for (const status of [425, 503]) {
    assert.equal(await triesOf(status, 29_999, write), 3, `${status}, each try on its own clock`);
    assert.equal(await triesOf(status, 30_000, write), 1, `${status}, late`);
  }
  assert.equal(await triesOf(503, 600_000, { method: "GET" }), 3, "a read changes nothing");
  assert.equal(await triesOf(503, 600_000, { ...write, replaySafe: true }), 3);
});

/** Runs timers 1000 times faster, those of fetch included. */
function speedUpTimers(t: test.TestContext) {
  const realSetTimeout = globalThis.setTimeout;
  t.mock.method(globalThis, "setTimeout", (fn: () => void, ms = 0, ...args: []) =>
    realSetTimeout(fn, ms / 1000, ...args)
  );
}

/**
 * Sends one long wait and one ordinary request. The server answers only after the ordinary request
 * has reached fetch's 300 s limit.
 */
async function outlivesOrdinaryRequest(t: test.TestContext, send: typeof fetch) {
  speedUpTimers(t);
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

test("a long wait still ends when the server goes silent in the middle of the answer", async (t) => {
  speedUpTimers(t);
  await withServer(
    (_req, res) => {
      res.writeHead(200, { "content-type": "application/json" });
      res.write('{"half":');
    },
    async (baseUrl) => {
      for (const timeout of [24 * 60 * 60 * 1000, 0]) {
        // The signal is not sped up. It only stops a wait that nothing else would end.
        const signal = AbortSignal.timeout(20_000);
        const res = await apiFetch("/x", { baseUrl, method: "POST", timeout, signal });
        await assert.rejects(res.text(), (err: Error & { cause?: { code?: string } }) => {
          assert.equal(err.cause?.code, "UND_ERR_BODY_TIMEOUT", `${timeout} ms: ${err}`);
          return true;
        });
      }
    }
  );
});

test("the long wait also serves a fetch with the undici 8 handler API", async (t) => {
  // Imported here because it replaces Node's own pool, which the case above needs.
  const { fetch: undiciFetch } = await import("undici");
  await outlivesOrdinaryRequest(t, undiciFetch as unknown as typeof fetch);
});

interface Sent {
  body: { messages?: { content: string }[] };
  dispatcher?: unknown;
  signal?: AbortSignal | null;
}

/** Runs a command in this process, with the global --timeout default, and records its requests. */
function recordRequests(
  t: test.TestContext,
  answer: (signal?: AbortSignal | null) => Response | Promise<Response>
): Sent[] {
  const sent: Sent[] = [];
  t.mock.method(globalThis, "fetch", async (_url: string, init: FetchInit) => {
    const { dispatcher, signal } = init;
    sent.push({ body: JSON.parse(String(init.body)), dispatcher, signal });
    return answer(signal);
  });
  return sent;
}

function run(register: (program: Command) => void, args: string[]) {
  const program = new Command()
    .option("--timeout <ms>", "", "30000")
    .option("--base-url <url>", "", "http://127.0.0.1:1")
    .option("--output <format>", "", "json")
    .option("--quiet");
  register(program);
  return program.parseAsync([...args, "--quiet"], { from: "user" });
}

test("chat waits long and eval run waits without a limit when no time is chosen", async (t) => {
  t.mock.method(console, "log", () => {});
  const sent = recordRequests(t, () => Response.json({ runs: [{ id: "run" }] }));

  await run(registerChat, ["chat", "hi", "--no-history"]);
  await run(registerEval, ["eval", "run", "suite"]);
  assert.equal(sent.length, 2);
  const [chat, evalRun] = sent;
  assert.ok(chat.dispatcher, "a 30 s wait would not lift fetch's limit");
  assert.ok(chat.signal, "chat still ends after its own time");
  assert.ok(evalRun.dispatcher);
  assert.equal(evalRun.signal, undefined, "nothing ends the wait of eval run");

  await run(registerChat, ["chat", "hi", "--no-history", "--timeout", "30000"]);
  assert.equal(sent[2].dispatcher, undefined);
});

/** A terminal for Ink, so the REPL runs here without taking over the terminal of the test. */
function fakeTerminal(t: test.TestContext) {
  const stdin = Object.assign(new PassThrough(), {
    isTTY: true,
    setRawMode: () => stdin,
    ref: () => stdin,
    unref: () => stdin,
  });
  const stdout = Object.assign(new Writable({ write: (_chunk, _encoding, done) => done() }), {
    isTTY: true,
    columns: 100,
    rows: 30,
  });
  for (const [name, value] of Object.entries({ stdin, stdout })) {
    const original = Object.getOwnPropertyDescriptor(process, name)!;
    Object.defineProperty(process, name, { value, configurable: true });
    t.after(() => Object.defineProperty(process, name, original));
  }
  return stdin;
}

async function until(condition: () => boolean, what: string) {
  const deadline = Date.now() + 10_000;
  while (!condition()) {
    assert.ok(Date.now() < deadline, what);
    await new Promise((resolve) => setTimeout(resolve, 20));
  }
}

test("repl waits long, and leaving it cancels every request in progress", async (t) => {
  const stdin = fakeTerminal(t);
  // Like the real fetch, it fails when it is cancelled. Otherwise the timers of these two requests
  // would keep this process open for 21 minutes.
  const sent = recordRequests(
    t,
    (signal) =>
      new Promise((_resolve, reject) =>
        signal?.addEventListener("abort", () => reject(signal.reason))
      )
  );
  const type = async (text: string) => {
    stdin.write(text);
    // Ink reads the text and Enter as separate keys only when they arrive apart.
    await new Promise((resolve) => setTimeout(resolve, 100));
    stdin.write("\r");
  };

  await import("../../bin/cli/tui/Repl.jsx"); // Slow to load, so it stays out of the wait below.
  const closed = run(registerRepl, ["repl"]);
  await until(() => stdin.listenerCount("readable") > 0, "the REPL reads the keyboard");
  await type("first");
  await until(() => sent.length === 1, "the first message is sent");
  await type("second");
  await until(() => sent.length === 2, "the second message is sent");
  for (const { dispatcher, signal } of sent) {
    assert.ok(dispatcher, "a 30 s wait would not lift fetch's limit");
    assert.equal(signal?.aborted, false);
  }

  await type("/exit");
  await closed;
  assert.deepEqual(
    sent.map(({ signal }) => signal?.aborted),
    [true, true]
  );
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
  let serverPort = 0;
  const answer: Handler = (_req, res) => {
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ choices: [{ message: { content: "answer" } }] }));
  };
  // An HTTP proxy: a plain request names the whole URL, a tunnel starts with CONNECT.
  // Both only ever reach the test server; the address asked for is recorded and checked.
  const proxy = http.createServer((req, res) => {
    proxied.push(req.url!);
    const upstream = http.request(
      {
        host: "127.0.0.1",
        port: serverPort,
        path: "/v1/chat/completions",
        method: req.method,
        headers: req.headers,
      },
      (up) => {
        res.writeHead(up.statusCode!, up.headers);
        up.pipe(res);
      }
    );
    req.pipe(upstream);
  });
  proxy.on("connect", (req, socket, head) => {
    proxied.push(req.url!);
    const upstream = net.connect(serverPort, "127.0.0.1", () => {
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
  // Added to the caller's options: CI loads its coverage preload through this variable.
  const withoutEnvProxy = `${process.env.NODE_OPTIONS ?? ""} --no-use-env-proxy`.trim();
  const cases: [string, Record<string, string>, string[], number][] = [
    ["proxy on, long wait", on, [], 1],
    ["proxy on, short wait", on, ["--timeout", "20000"], 1],
    ["proxy off, long wait", proxyEnv, [], 0],
    ["switched off by a flag", { ...on, NODE_OPTIONS: withoutEnvProxy }, [], 0],
  ];
  try {
    await withServer(answer, async (baseUrl) => {
      const { host, port: listening } = new URL(baseUrl);
      serverPort = Number(listening);
      for (const [name, env, args, expected] of cases) {
        proxied.length = 0;
        const { output, exited } = runCli(["chat", "hi", "--no-history", ...args], baseUrl, env);
        assert.equal((await exited).code, 0, `${name}: ${output.stderr}`);
        assert.match(output.stdout, /answer/);
        assert.equal(proxied.length, expected, name);
        assert.ok(
          proxied.every((address) => address.includes(host)),
          `${name}: ${proxied}`
        );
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
