import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import { processStopped } from "./projectPlan.ts";
import { buildSafeCliLaunchEnv } from "../../../bin/cli/launch-env.mjs";

function env() {
  return { ...buildSafeCliLaunchEnv(), GIT_TERMINAL_PROMPT: "0", GIT_OPTIONAL_LOCKS: "0" };
}
const gitArgs = (args: string[]) => [
  "-c",
  "core.hooksPath=" + (process.platform === "win32" ? "NUL" : "/dev/null"),
  "-c",
  "core.fsmonitor=false",
  ...args,
];

export function assertCheckoutRoot(cwd: string) {
  const result = spawnSync(
    "git",
    gitArgs(["rev-parse", "--is-inside-work-tree", "--show-prefix"]),
    {
      cwd,
      env: env(),
      windowsHide: true,
      encoding: "utf8",
      timeout: 5000,
      killSignal: "SIGKILL",
    }
  );
  // Git and Node can spell the same Windows path differently. Only a worktree
  // root has both a positive membership check and an empty relative prefix.
  const output = result.stdout?.replace(/\r\n/g, "\n");
  if (result.status !== 0 || !output?.startsWith("true\n")) throw new Error("Invalid Git checkout");
  if (output !== "true\n\n") throw new Error("Start at the project root");
}

function stop(child: ChildProcess) {
  if (!child.pid || child.exitCode !== null || child.signalCode !== null) return;
  try {
    if (process.platform === "win32") child.kill("SIGKILL");
    else process.kill(-child.pid, "SIGKILL");
  } catch {
    // If the group disappeared while checking, signaling the owned child
    // is safe. The lease stays fenced if termination cannot be confirmed.
    child.kill("SIGKILL");
  }
}

type ChildInput = { request: object; authorize: (pid: number) => boolean };
export function run(
  command: string,
  args: string[],
  cwd: string,
  until: number,
  input?: ChildInput
): Promise<{ status: number; stdout: string }> {
  const timeout = until - Date.now();
  if (timeout <= 0) throw new Error("Deadline");
  const child = spawn(command, args, {
    cwd,
    env: env(),
    shell: false,
    windowsHide: true,
    detached: process.platform !== "win32",
    stdio: ["pipe", "pipe", "ignore"],
  });
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    const failed = () => {
      clearTimeout(timer);
      stop(child);
      reject(new Error("Local process unavailable"));
    };
    const timer = setTimeout(failed, timeout);
    child.once("error", failed);
    child.stdin.once("error", failed);
    child.stdout.once("error", failed);
    child.stdout.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > 2 * 1024 * 1024) failed();
      else chunks.push(chunk);
    });
    child.once("close", (status) => {
      clearTimeout(timer);
      if (status === null || !processStopped(child.pid, true)) return failed();
      resolve({ status, stdout: Buffer.concat(chunks).toString("utf8") });
    });
    try {
      if (input && (!child.pid || !input.authorize(child.pid))) return failed();
      child.stdin.end(input ? JSON.stringify(input.request) + "\n" : undefined);
    } catch {
      failed();
    }
  });
}

export async function git(cwd: string, until: number, args: string[]) {
  const result = await run("git", gitArgs(args), cwd, until);
  if (result.status !== 0) throw new Error("Local Git operation failed");
  return result.stdout;
}
