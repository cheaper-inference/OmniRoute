import { readFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { DEFAULT_HEADROOM_PORT } from "./detect";

/**
 * Promisified `execFile`, injected by process.ts so this module stays free of process
 * APIs (route-guard G-09 tracks spawn-capable modules; process.ts is the known sink).
 */
export type ExecFileAsync = (
  file: string,
  args: string[],
  options: { timeout: number; windowsHide: boolean; env?: NodeJS.ProcessEnv }
) => Promise<{ stdout: string }>;
const HEADROOM_COMMANDS = new Set(["headroom", "headroom.exe", "headroom-ai"]);
const PYTHON_COMMAND = /^python(?:\d+(?:\.\d+)?)?(?:\.exe)?$/i;

function commandName(command = ""): string {
  return path.win32.basename(command).toLowerCase();
}

function proxyArguments(args: string[]): string[] | null {
  const [executable, first, second, third] = args;
  if (HEADROOM_COMMANDS.has(commandName(executable)) && first === "proxy") {
    return args.slice(2);
  }
  if (!PYTHON_COMMAND.test(commandName(executable))) return null;
  if (HEADROOM_COMMANDS.has(commandName(first)) && second === "proxy") return args.slice(3);
  if (first === "-m" && HEADROOM_COMMANDS.has(second) && third === "proxy") return args.slice(4);
  return null;
}

function listenPort(args: string[]): number | null {
  let port = DEFAULT_HEADROOM_PORT;
  for (const [index, arg] of args.entries()) {
    if (arg === "--") break;
    const [flag, value = args[index + 1]] = arg.split("=", 2);
    if (flag === "--port" || flag === "-p") port = Number(value);
  }
  return Number.isInteger(port) && port > 0 && port <= 65535 ? port : null;
}

async function commandLine(pid: number, execFileAsync: ExecFileAsync): Promise<string> {
  const platform = os.platform();
  if (platform === "linux") return readFile(`/proc/${pid}/cmdline`, "utf8");
  const options = { timeout: 1000, windowsHide: true };
  if (platform === "win32") {
    const { stdout } = await execFileAsync(
      "powershell.exe",
      [
        "-NoProfile",
        "-NonInteractive",
        "-Command",
        "(Get-CimInstance Win32_Process -Filter ('ProcessId = ' + $env:OMNIROUTE_HEADROOM_PID)).CommandLine",
      ],
      { ...options, env: { ...process.env, OMNIROUTE_HEADROOM_PID: String(pid) } }
    );
    return stdout.trim();
  }
  const { stdout } = await execFileAsync(
    "ps",
    ["-ww", "-p", String(pid), "-o", "command="],
    options
  );
  return stdout.trim();
}

function splitCommandLine(command: string): string[] {
  if (command.includes("\0")) return command.replace(/\0$/, "").split("\0");
  return Array.from(
    command.matchAll(/"([^"]*)"|'([^']*)'|([^\s"']+)/g),
    (match) => match[1] ?? match[2] ?? match[3]
  );
}

export async function readProxyIdentity(
  pid: number,
  execFileAsync: ExecFileAsync
): Promise<{ command: string; port: number } | null> {
  if (!Number.isSafeInteger(pid) || pid <= 1 || pid === process.pid) return null;
  try {
    const command = await commandLine(pid, execFileAsync);
    const args = proxyArguments(splitCommandLine(command));
    const port = args && listenPort(args);
    return port ? { command, port } : null;
  } catch {
    // A vanished process or unavailable process metadata cannot establish identity.
    return null;
  }
}
