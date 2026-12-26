import { AsyncLocalStorage } from "node:async_hooks";
import childProcess, { type ChildProcess } from "node:child_process";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import os from "node:os";
import path from "node:path";
import { PassThrough, Readable } from "node:stream";

// Runs the real `omniroute` program inside the test process, with a fake `fetch` that records
// every request: where it went and which credential it carried. No command can start a program of
// this machine.

export type CliRequest = {
  method: string;
  origin: string;
  path: string;
  authorization: string | null;
  contentType: string | null;
  /** True when the command gives up on the request after some time. */
  limited: boolean;
  /** The parsed JSON body, or the text of any other body. */
  body: unknown;
};

export type CliRun = {
  requests: CliRequest[];
  stdout: string;
  stderr: string;
  exitCode: number | undefined;
  /** Message of the error the program ended with, if any. */
  error: string;
};

type Respond = (request: CliRequest) => unknown;
/** `input` is what the user types when the command asks something. */
type RunOptions = {
  env?: Record<string, string>;
  input?: string;
  respond?: Respond;
  timeoutMs?: number;
};

/** Two saved contexts, "active" (in use) and "prod", each with its own server and token. */
export const CONTEXTS = {
  version: 1,
  currentContext: "active",
  contexts: {
    default: { baseUrl: "http://localhost:20128" },
    active: { baseUrl: "https://active.example", accessToken: "active-token" },
    prod: { baseUrl: "https://prod.example", accessToken: "prod-token" },
  },
};

const CLEARED_ENV = [
  "OMNIROUTE_BASE_URL",
  "OMNIROUTE_CONTEXT",
  "OMNIROUTE_API_KEY",
  "OPENCODE_CONFIG_DIR",
  "PORT",
];

class ProcessExit extends Error {
  constructor(readonly exitCode: number) {
    super(`exit ${exitCode}`);
  }
}

function parsed(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

/** Stands in for node:child_process: every program looks like it is not installed. */
function noPrograms() {
  const blocked = Object.assign(new Error("blocked by the test"), { code: "ENOENT" });
  const child = () => {
    const fake = Object.assign(new EventEmitter(), {
      stdin: new PassThrough(),
      stdout: new PassThrough().end(),
      stderr: new PassThrough().end(),
      kill: () => false,
      ref: () => {},
      unref: () => {},
    }) as unknown as ChildProcess;
    process.nextTick(() => {
      if (fake.listenerCount("error")) fake.emit("error", blocked);
      fake.emit("close", 127, null);
    });
    return fake;
  };
  const withCallback = (...args: unknown[]) => {
    const callback = args.findLast((arg) => typeof arg === "function");
    if (callback) process.nextTick(callback as (error: Error) => void, blocked);
    return child();
  };
  const refuse = () => {
    throw blocked;
  };
  return {
    spawn: child,
    fork: child,
    exec: withCallback,
    execFile: withCallback,
    execSync: refuse,
    execFileSync: refuse,
    spawnSync: () => ({ status: 1, signal: null, error: blocked, stdout: "", stderr: "" }),
  };
}

/** Create it before importing the CLI, which reads HOME and DATA_DIR on load, and close it after. */
export class CliRunner {
  readonly home = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-cli-run-"));
  readonly #configFile = path.join(this.home, "data", "config.json");
  readonly #current = new AsyncLocalStorage<{ run: CliRun; respond: Respond; over: boolean }>();
  readonly #env = { ...process.env };
  readonly #cwd = process.cwd();
  readonly #real = {
    fetch: globalThis.fetch,
    exit: process.exit,
    stdout: process.stdout.write,
    stderr: process.stderr.write,
    stdin: process.stdin,
    childProcess: { ...childProcess },
  };

  constructor() {
    fs.mkdirSync(path.join(this.home, "data"));
    for (const name of CLEARED_ENV) delete process.env[name];
    Object.assign(process.env, {
      HOME: this.home,
      USERPROFILE: this.home,
      XDG_CONFIG_HOME: path.join(this.home, ".config"),
      DATA_DIR: path.join(this.home, "data"),
      OMNIROUTE_CONTEXT_KEYCHAIN_DISABLED: "1",
      OMNIROUTE_NO_DEPRECATION: "1",
      OMNIROUTE_LANG: "en",
    });
    // Some commands write to the current folder.
    process.chdir(this.home);
    this.#intercept();
  }

  /** `fetch` stays replaced: a command that outlived its run would ask the real servers. */
  close() {
    this.#replacePrograms(this.#real.childProcess);
    process.exit = this.#real.exit;
    process.stdout.write = this.#real.stdout;
    process.stderr.write = this.#real.stderr;
    this.#setEnv(this.#env);
    process.chdir(this.#cwd);
    fs.rmSync(this.home, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }

  saveContexts(config: unknown = CONTEXTS) {
    fs.writeFileSync(this.#configFile, JSON.stringify(config));
  }

  savedContexts() {
    return JSON.parse(fs.readFileSync(this.#configFile, "utf8")).contexts;
  }

  async run(
    program: { parseAsync(args: string[], options: { from: "user" }): Promise<unknown> },
    args: string[],
    { env = {}, input = "", respond = () => ({}), timeoutMs = 5000 }: RunOptions = {}
  ): Promise<CliRun> {
    const run: CliRun = { requests: [], stdout: "", stderr: "", exitCode: undefined, error: "" };
    const current = { run, respond, over: false };
    const before = { env: { ...process.env }, exitCode: process.exitCode };
    Object.assign(process.env, env);
    this.#setStdin(Readable.from([input]));
    let timer: NodeJS.Timeout | undefined;
    try {
      const timeout = new Promise((_resolve, reject) => {
        timer = setTimeout(() => reject(new Error("the command did not end")), timeoutMs);
      });
      const command = this.#current.run(current, () => program.parseAsync(args, { from: "user" }));
      await Promise.race([command, timeout]);
      if (process.exitCode !== undefined) run.exitCode = Number(process.exitCode);
    } catch (error) {
      if (error instanceof ProcessExit) run.exitCode = error.exitCode;
      else run.error = error instanceof Error ? error.message : String(error);
    } finally {
      clearTimeout(timer);
      current.over = true;
      process.exitCode = before.exitCode;
      this.#setStdin(this.#real.stdin);
      this.#setEnv(before.env);
    }
    return run;
  }

  #setStdin(value: Readable) {
    Object.defineProperty(process, "stdin", { value, configurable: true });
  }

  #setEnv(env: NodeJS.ProcessEnv) {
    for (const name of Object.keys(process.env)) if (!(name in env)) delete process.env[name];
    Object.assign(process.env, env);
  }

  #replacePrograms(programs: object) {
    Object.assign(childProcess, programs);
    syncBuiltinESMExports();
  }

  /** Only what a command does is recorded: the test runner uses the same streams. */
  #intercept() {
    const { fetch, exit, stdout, stderr } = this.#real;
    this.#replacePrograms(noPrograms());
    globalThis.fetch = async (input, init) => {
      const current = this.#current.getStore();
      if (!current) return fetch(input, init);
      // Stops a command that never ends by itself, such as `health watch`.
      if (current.over) return new Promise(() => {});
      // A Request encodes the headers and the body the way fetch() sends them.
      const sent = new Request(input, init);
      const url = new URL(sent.url);
      const request: CliRequest = {
        method: sent.method,
        origin: url.origin,
        path: `${url.pathname}${url.search}`,
        authorization: sent.headers.get("authorization"),
        contentType: sent.headers.get("content-type"),
        limited: Boolean(init?.signal),
        body: parsed(await sent.text()),
      };
      current.run.requests.push(request);
      const reply = await current.respond(request);
      return reply instanceof Response ? reply : Response.json(reply ?? {});
    };
    process.exit = (code) => {
      if (!this.#current.getStore()) return exit.call(process, code);
      throw new ProcessExit(Number(code ?? process.exitCode ?? 0));
    };
    const record = (name: "stdout" | "stderr", write: typeof stdout) =>
      ((...args: Parameters<typeof stdout>) => {
        const run = this.#current.getStore()?.run;
        if (!run) return write.apply(process[name], args);
        run[name] += String(args[0]);
        return true;
      }) as typeof stdout;
    process.stdout.write = record("stdout", stdout);
    process.stderr.write = record("stderr", stderr);
  }
}
