// An isolated `omniroute` for CLI tests: its own data directory, nothing inherited from the machine
// that runs the test, commands run in this process, and fake servers for them to talk to.
// Import it before anything that reads DATA_DIR.
import fs from "node:fs";
import http from "node:http";
import type { AddressInfo } from "node:net";
import os from "node:os";
import path from "node:path";
import { setImmediate } from "node:timers/promises";

const INHERITED =
  /^(OMNIROUTE_(BASE_URL|CONTEXT|API_KEY|CLI_TOKEN|HTTP_TIMEOUT_MS)|(DASHBOARD_|API_)?PORT|STORAGE_ENCRYPTION_KEY)$/;
function inheritNothing() {
  for (const name of Object.keys(process.env)) if (INHERITED.test(name)) delete process.env[name];
}
inheritNothing();

export const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-sandbox-"));
process.env.DATA_DIR = dataDir;
process.env.OMNIROUTE_LANG = "en";
process.env.OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED = "1";

export const { createProgram } = await import("../../../bin/cli/program.mjs");

class Exit extends Error {
  constructor(readonly exitCode: number) {
    super(`exit ${exitCode}`);
  }
}

/** Runs one command line. */
export const omniroute = (...args: string[]) =>
  capture(() => createProgram().parseAsync(["node", "omniroute", ...args]));

/**
 * What bin/omniroute.mjs would exit with and print if it called `run`. A number returned by `run`
 * is the exit code. `all` is what went to stdout and to stderr, in order.
 */
export async function capture(run: () => unknown) {
  const all: string[] = [];
  const out: string[] = [];
  const err: string[] = [];
  const add = (lines: string[], text: string) => void (lines.push(text), all.push(text));
  const { log, warn, error } = console;
  const { exit } = process;
  const { write } = process.stderr;
  console.log = (...line) => add(out, line.join(" "));
  console.warn = console.error = (...line) => add(err, line.join(" "));
  process.stderr.write = ((text: unknown) => add(err, String(text).trimEnd())) as never;
  process.exit = ((code?: number) => {
    throw new Exit(code ?? 0);
  }) as never;
  let code = 0;
  try {
    const result = await run();
    if (typeof result === "number") code = result;
  } catch (thrown) {
    const failure = thrown as Error & { exitCode?: number };
    code = failure.exitCode ?? 1;
    if (failure.exitCode === undefined) add(err, failure.message);
  } finally {
    Object.assign(console, { log, warn, error });
    process.exit = exit;
    process.stderr.write = write;
  }
  return { code, out: out.join("\n"), err: err.join("\n"), all: all.join("\n") };
}

const { fetch } = globalThis;
globalThis.fetch = (input, init) =>
  fetch(String(input).replace("//elsewhere.test:", "//127.0.0.1:"), init);

/**
 * A server on a free port. `answer` picks the status of each request; it can change later. With the
 * host "elsewhere.test" the CLI sees the address of another machine, not a loopback one.
 */
export async function fakeServer(host = "127.0.0.1") {
  const requests: string[] = [];
  type Answer = (path: string, headers: http.IncomingHttpHeaders) => number | Promise<number>;
  const state = { answer: (() => 200) as Answer };
  const server = http.createServer(async (req, res) => {
    requests.push(`${req.method} ${req.url}`);
    const status = await state.answer(req.url ?? "", req.headers);
    res.writeHead(status, { "content-type": "application/json" });
    res.end(
      JSON.stringify({ error: "said by the fake server", combos: [{ name: "local-combo" }] })
    );
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  // The first fetch() of a process loads the network code. On a busy machine that takes most of the
  // 1.5 s the CLI waits for a server, so it happens here.
  await (await fetch(`http://127.0.0.1:${port}/`)).text();
  requests.length = 0;
  const close = () =>
    new Promise((resolve) => {
      server.close(resolve);
      server.closeAllConnections();
    });
  return Object.assign(state, { port, url: `http://${host}:${port}`, requests, close });
}

/** A server that is off. No program uses port 2, and on most systems only root can open it. */
export const off = { port: 2, url: "http://elsewhere.test:2" };

/** Saves `url` as the context "prod" and makes `currentContext` the current one. Null removes both. */
export function useContext(
  url: string | null,
  currentContext = "prod",
  accessToken = "oma_live_prod"
) {
  const file = path.join(dataDir, "config.json");
  if (!url) return fs.rmSync(file, { force: true });
  const contexts = { prod: { baseUrl: url, accessToken } };
  fs.writeFileSync(file, JSON.stringify({ version: 1, currentContext, contexts }));
}

type FakeServer = Awaited<ReturnType<typeof fakeServer>>;

/** What a test starts from, also after one that failed halfway: `local` is this machine's server. */
export async function startOver(local: FakeServer, ...others: FakeServer[]) {
  // Most tests never wait for I/O. What they leave for later, such as the report of their results,
  // runs here and not in the 1.5 s the CLI waits for a server.
  await setImmediate();
  inheritNothing();
  useContext(null);
  process.env.PORT = String(local.port);
  for (const server of [local, ...others]) {
    server.answer = () => 200;
    server.requests.length = 0;
  }
}
