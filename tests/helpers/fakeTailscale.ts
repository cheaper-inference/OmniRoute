/**
 * Stands in for the `tailscale` CLI and for every process the tunnel code may start or signal.
 *
 * Import it BEFORE `src/lib/tailscaleTunnel.ts`: that module keeps its own reference to
 * `execFile`. No real command runs and no real process gets a signal. Anything the fake does not
 * know is refused AND written to `fake.blocked`, because the module swallows some failures; end
 * every test with `assertNothingBlocked()`.
 */
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import nodeFs from "node:fs";
import { createRequire, syncBuiltinESMExports } from "node:module";
import nodeOs from "node:os";
import path from "node:path";
import { PassThrough } from "node:stream";
import { promisify } from "node:util";

type Handler = { Proxy?: string; Path?: string; Text?: string };
export type ServeConfig = {
  TCP?: Record<string, { HTTPS?: boolean; HTTP?: boolean; TCPForward?: string }>;
  Web?: Record<string, { Handlers: Record<string, Handler> }>;
  AllowFunnel?: Record<string, boolean>;
  Foreground?: Record<string, ServeConfig>;
};
type Answer = { stdout?: string; code?: number; hang?: boolean };
type FakeProcess = {
  args: string[];
  startTime?: string;
  /** Runs as root, so a signal from OmniRoute's own user is refused with EPERM. */
  root?: boolean;
  ignoresTerm?: boolean;
  /** Neither /proc nor `ps` lets us read it. */
  hidden?: boolean;
};

const require = createRequire(import.meta.url);
const childProcess = require("node:child_process");
const fsPromises = require("node:fs/promises");

export const HOST = "omniroute-demo.tail123.ts.net";
export const HOST_443 = `${HOST}:443`;
const SYSTEM_SOCKETS = ["/var/run/tailscale/tailscaled.sock", "/var/run/tailscaled.sock"];

export const dataDir = nodeFs.mkdtempSync(path.join(nodeOs.tmpdir(), "omniroute-tailscale-"));
export const tailscaleDir = path.join(dataDir, "tailscale");
export const ownSocket = path.join(tailscaleDir, "tailscaled.sock");
const cliPath = path.join(dataDir, "fake-tailscale");
const daemonPath = path.join(dataDir, "tailscaled");
process.env.DATA_DIR = dataDir;
process.env.API_PORT = "20128";
process.env.TAILSCALE_BIN = cliPath;
process.env.TAILSCALED_BIN = daemonPath;
delete process.env.TAILSCALE_AUTHKEY;
delete process.env.OMNIROUTE_NO_SUDO;

function initialState() {
  return {
    platform: "linux" as NodeJS.Platform,
    /** The socket of a Tailscale that OmniRoute did not start exists. */
    systemDaemon: true,
    /** `null`: `tailscale status` fails. */
    backend: "Running" as string | null,
    config: {} as ServeConfig,
    /** Reading the serve config fails. */
    configUnreadable: false,
    processes: new Map<number, FakeProcess>(),
    /** Every CLI call that is not a read, without the --socket part. */
    changes: [] as string[],
    /** The socket each CLI call used. */
    sockets: [] as string[],
    signals: [] as string[],
    sudo: [] as string[][],
    blocked: [] as string[],
    killedChildren: 0,
    /** Reading OmniRoute's own record fails. */
    stateUnreadable: false,
    /** Runs before a CLI call that is not a read; an answer replaces the normal effect. */
    onChange: null as null | ((command: string) => Answer | void),
    /** Answers the shell line OmniRoute runs as root to start tailscaled. */
    onRootShell: null as null | ((command: string) => void),
  };
}
export const fake = initialState();

export function webEntry(port: number, mount = "/"): ServeConfig {
  return {
    TCP: { "443": { HTTPS: true } },
    Web: { [HOST_443]: { Handlers: { [mount]: { Proxy: `http://127.0.0.1:${port}` } } } },
  };
}

export function publicEntry(port: number, mount = "/"): ServeConfig {
  return { ...webEntry(port, mount), AllowFunnel: { [HOST_443]: true } };
}

export function addEntry(mount: string, handler: Handler) {
  fake.config.TCP = { ...fake.config.TCP, "443": { HTTPS: true } };
  fake.config.Web ??= {};
  (fake.config.Web[HOST_443] ??= { Handlers: {} }).Handlers[mount] = handler;
}

export const mounts = () => Object.keys(fake.config.Web?.[HOST_443]?.Handlers ?? {});
export const isPublic = () => fake.config.AllowFunnel?.[HOST_443] === true;

function removeEntry(mount: string): Answer {
  const handlers = fake.config.Web?.[HOST_443]?.Handlers;
  if (!handlers?.[mount]) return { stdout: "error: handler does not exist", code: 1 };
  delete handlers[mount];
  if (Object.keys(handlers).length === 0) {
    delete fake.config.Web![HOST_443];
    delete fake.config.TCP?.["443"];
    delete fake.config.AllowFunnel?.[HOST_443];
  }
  for (const key of ["TCP", "Web", "AllowFunnel"] as const) {
    if (Object.keys(fake.config[key] ?? {}).length === 0) delete fake.config[key];
  }
  return {};
}

function changeConfig(command: string): Answer {
  const open = command.match(/^funnel --bg (\d+)$/);
  if (open) {
    addEntry("/", { Proxy: `http://127.0.0.1:${open[1]}` });
    fake.config.AllowFunnel = { ...fake.config.AllowFunnel, [HOST_443]: true };
    return { stdout: `Available on the internet:\n\nhttps://${HOST}/\n` };
  }
  const serve = command.match(/^serve --bg --https=443 --set-path=\/ (http:\/\/\S+)$/);
  if (serve) {
    addEntry("/", { Proxy: serve[1] });
    delete fake.config.AllowFunnel?.[HOST_443];
    return {};
  }
  if (/^(funnel|serve) --https=443 --set-path=\/ off$/.test(command)) return removeEntry("/");
  if (command === "funnel --bg reset") {
    fake.config = {};
    return {};
  }
  if (command.startsWith("up ")) {
    return { stdout: "Authenticate at https://login.tailscale.com/a/login-token" };
  }
  return { stdout: `unknown command: ${command}`, code: 1 };
}

function runCli(args: string[]): Answer {
  const hasSocket = args[0] === "--socket";
  if (hasSocket) fake.sockets.push(args[1]);
  const command = args.slice(hasSocket ? 2 : 0).join(" ");
  if (command === "status --json") {
    if (fake.backend === null) return { code: 1 };
    return {
      stdout: JSON.stringify({ BackendState: fake.backend, Self: { DNSName: `${HOST}.` } }),
    };
  }
  if (command === "funnel status --json" || command === "serve status --json") {
    return fake.configUnreadable ? { code: 1 } : { stdout: JSON.stringify(fake.config) };
  }
  fake.changes.push(command);
  const answer = fake.onChange?.(command) as Answer | undefined;
  return answer ?? changeConfig(command);
}

function runSudo(args: string[]): Answer {
  fake.sudo.push(args);
  const command = args.filter((arg) => !/^-[SnvE]$/.test(arg));
  if (args.includes("-v")) return {};
  if (command[0] === "kill") {
    const pid = Number(command.at(-1));
    fake.signals.push(`root:${command.slice(1, -1).join(" ")}:${pid}`);
    if (!fake.processes.get(pid)?.ignoresTerm) fake.processes.delete(pid);
    return {};
  }
  if (command[0] === "sh" && command[1] === "-c" && fake.onRootShell) {
    fake.onRootShell(command[2]);
    return {};
  }
  return refuse(`sudo ${args.join(" ")}`);
}

function refuse(call: string): Answer {
  fake.blocked.push(call);
  return { stdout: "refused by the test", code: 1 };
}

function run(file: string, args: readonly string[] = []): Answer {
  if (file === cliPath) return runCli([...args]);
  if (file === "sudo") return runSudo([...args]);
  if (file.endsWith("ps") && fake.platform === "darwin") {
    const line = processLine(Number(args.at(-1)));
    return line ? { stdout: `${line}\n` } : { code: 1 };
  }
  // The status looks for Homebrew on macOS.
  if (file === "which" && args[0] === "brew") return { code: 1 };
  return refuse([file, ...args].join(" "));
}

/** What `ps` prints for a fake process on macOS. */
export function processLine(pid: number) {
  const found = fake.processes.get(pid);
  return found && !found.hidden ? `${found.startTime} ${found.args.join(" ")}` : null;
}

async function execFileAsync(file: string, args?: readonly string[]) {
  const { stdout = "", code = 0 } = run(file, args);
  if (code !== 0) throw Object.assign(new Error(`Command failed: ${file}`), { code });
  return { stdout, stderr: "" };
}

type Callback = (error: Error | null, stdout?: string, stderr?: string) => void;
function execFile(file: string, args: readonly string[], ...rest: unknown[]) {
  const callback = rest.at(-1) as Callback;
  execFileAsync(file, args).then(
    ({ stdout }) => callback(null, stdout, ""),
    (error) => callback(error)
  );
}
Object.assign(execFile, { [promisify.custom]: execFileAsync });

function spawn(file: string, args: readonly string[] = []) {
  const { stdout = "", code = 0, hang = false } = run(file, args);
  const child = Object.assign(new EventEmitter(), {
    stdin: new PassThrough(),
    stdout: new PassThrough(),
    stderr: new PassThrough(),
    unref() {},
    kill() {
      fake.killedChildren += 1;
      setImmediate(() => child.emit("close", null));
      return true;
    },
  });
  setImmediate(() => {
    if (stdout) child.stdout.emit("data", Buffer.from(stdout));
    if (!hang) child.emit("close", code);
  });
  return child;
}

export const realSpawnSync = childProcess.spawnSync;
childProcess.execFile = execFile;
childProcess.spawn = spawn;
childProcess.execFileSync = (file: string, args: readonly string[] = []) => {
  if ([file, ...args].join(" ") === "sh -c command -v sudo") return Buffer.from("/usr/bin/sudo\n");
  fake.blocked.push([file, ...args].join(" "));
  throw new Error("refused by the test");
};
for (const name of ["exec", "execSync", "spawnSync", "fork"]) {
  childProcess[name] = (file: string) => {
    fake.blocked.push(`${name} ${file}`);
    throw new Error("refused by the test");
  };
}
syncBuiltinESMExports();

function signalError(code: "EPERM" | "ESRCH") {
  return Object.assign(new Error(`kill ${code}`), { code });
}

process.kill = ((pid: number, signal: NodeJS.Signals | number = "SIGTERM") => {
  const found = fake.processes.get(pid);
  if (!found) {
    if (signal !== 0) fake.blocked.push(`kill ${signal} ${pid}`);
    throw signalError("ESRCH");
  }
  if (found.root) throw signalError("EPERM");
  if (signal === 0) return true;
  fake.signals.push(`${signal}:${pid}`);
  if (!found.ignoresTerm) fake.processes.delete(pid);
  return true;
}) as typeof process.kill;
process.getuid = () => 1000;

const realReadFile = fsPromises.readFile;
fsPromises.readFile = async (file: unknown, ...rest: unknown[]) => {
  if (fake.stateUnreadable && file === path.join(tailscaleDir, "state.json")) {
    throw Object.assign(new Error("unreadable"), { code: "EACCES" });
  }
  const proc = String(file).match(/^\/proc\/(\d+)\/(cmdline|stat)$/);
  if (!proc) return realReadFile(file, ...rest);
  const found = fake.processes.get(Number(proc[1]));
  if (!found || found.hidden) {
    throw Object.assign(new Error("unreadable"), { code: found ? "EACCES" : "ENOENT" });
  }
  if (proc[2] === "cmdline") return found.args.map((arg) => `${arg}\0`).join("");
  // A command name may itself contain ")" and spaces. The start time is field 22.
  const between = Array.from({ length: 18 }, (_, index) => index).join(" ");
  return `${proc[1]} (tail) scaled) S ${between} ${found.startTime ?? "100"} 0 0\n`;
};

const realExistsSync = nodeFs.existsSync;
nodeFs.existsSync = (file) =>
  SYSTEM_SOCKETS.includes(String(file)) ? fake.systemDaemon : realExistsSync(file);
nodeOs.platform = () => fake.platform;

/** The arguments OmniRoute gives the tailscaled it starts. */
export const ownDaemonArgs = () => [
  "/usr/sbin/tailscaled",
  `--socket=${ownSocket}`,
  `--statedir=${tailscaleDir}`,
];

export function readState(): Record<string, unknown> {
  return JSON.parse(nodeFs.readFileSync(path.join(tailscaleDir, "state.json"), "utf8"));
}

export function writeState(state: Record<string, unknown>) {
  nodeFs.mkdirSync(tailscaleDir, { recursive: true });
  nodeFs.writeFileSync(path.join(tailscaleDir, "state.json"), JSON.stringify(state));
}

export const pidFile = path.join(tailscaleDir, ".tailscaled.pid");

/** A tailscaled that OmniRoute started, with the record it keeps of it. */
export function startOwnDaemon(
  pid: number,
  process: Partial<FakeProcess> = {},
  record: Record<string, unknown> = {}
) {
  fake.systemDaemon = false;
  fake.processes.set(pid, { args: ownDaemonArgs(), startTime: "4242", ...process });
  writeState({ daemonPid: pid, daemonStartTime: "4242", ...record });
  nodeFs.writeFileSync(pidFile, `${pid}\n`);
  nodeFs.writeFileSync(ownSocket, "");
}

/** Call in `beforeEach`. The database stays: creating it again for every test takes seconds. */
export function resetFake() {
  Object.assign(fake, initialState());
  nodeFs.rmSync(tailscaleDir, { recursive: true, force: true });
  nodeFs.writeFileSync(cliPath, "");
  nodeFs.writeFileSync(daemonPath, "");
}

/** Call in `after`, with the database closed. */
export function removeDataDir() {
  nodeFs.rmSync(dataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
}

export function assertNothingBlocked() {
  assert.deepEqual(fake.blocked, [], "the code tried to run or signal something else");
}
