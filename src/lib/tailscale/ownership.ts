/**
 * Recognizes the tailscaled that OmniRoute started, so that no other one ever gets a signal.
 * Without proof the answer is "not ours".
 */
import { execFile } from "child_process";
import fsPromises from "fs/promises";
import os from "os";
import path from "path";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

/** What OmniRoute writes down when it starts tailscaled. */
export type DaemonRecord = {
  daemonPid?: number | null;
  daemonBinary?: string | null;
  /** Linux: field 22 of /proc/PID/stat. Older versions did not record it. */
  daemonStartTime?: string | null;
  /** macOS: the whole line that `ps` prints, with the start time. */
  daemonCommandLine?: string | null;
};

type ProcessEvidence = Pick<DaemonRecord, "daemonStartTime" | "daemonCommandLine"> & {
  args?: string[];
  /** It ended and only waits for its parent to collect it. */
  ended?: boolean;
};

export function isProcessAlive(pid: number | null | undefined) {
  if (!pid || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    // tailscaled runs as root: the refusal proves that the process exists.
    return (error as NodeJS.ErrnoException).code === "EPERM";
  }
}

async function readLinuxProcess(pid: number): Promise<ProcessEvidence> {
  const [cmdline, stat] = await Promise.all([
    fsPromises.readFile(`/proc/${pid}/cmdline`, "utf8"),
    fsPromises.readFile(`/proc/${pid}/stat`, "utf8"),
  ]);
  // The command name is in parentheses and may contain any character: count after the last one.
  const fields = stat.slice(stat.lastIndexOf(")") + 2).split(" ");
  return {
    args: cmdline.split("\0").slice(0, -1),
    daemonStartTime: fields[19],
    ended: fields[0] === "Z",
  };
}

async function readMacProcess(pid: number): Promise<ProcessEvidence> {
  const { stdout } = await execFileAsync(
    "/bin/ps",
    ["-ww", "-o", "lstart=", "-o", "command=", "-p", String(pid)],
    { timeout: 3000, env: { ...process.env, LC_ALL: "C" } }
  );
  return { daemonCommandLine: stdout.trim() || null };
}

/** What the system says about a process, or null when it cannot be read. */
export async function readProcess(pid: number): Promise<ProcessEvidence | null> {
  try {
    if (os.platform() === "linux") return await readLinuxProcess(pid);
    if (os.platform() === "darwin") return await readMacProcess(pid);
  } catch {
    // No proof: the caller leaves the process alone.
  }
  return null;
}

/** What to write down about the tailscaled that has just been started. */
export async function describeStartedDaemon(
  pid: number | null,
  daemonBinary: string
): Promise<DaemonRecord> {
  const evidence = pid ? await readProcess(pid) : null;
  return {
    daemonPid: pid,
    daemonBinary,
    daemonStartTime: evidence?.daemonStartTime ?? null,
    daemonCommandLine: evidence?.daemonCommandLine ?? null,
  };
}

/** Compares argument by argument: the options must be exactly the ones OmniRoute gives. */
export function isRecordedDaemon(
  evidence: ProcessEvidence | null,
  record: DaemonRecord,
  options: readonly string[]
): boolean {
  if (!evidence) return false;
  if (!evidence.args) {
    return (
      Boolean(record.daemonCommandLine) && evidence.daemonCommandLine === record.daemonCommandLine
    );
  }
  const [program = "", ...rest] = evidence.args;
  const isTailscaled = record.daemonBinary
    ? program === record.daemonBinary
    : path.basename(program) === "tailscaled";
  const sameOptions =
    rest.length === options.length && rest.every((option, index) => option === options[index]);
  const sameStart = !record.daemonStartTime || record.daemonStartTime === evidence.daemonStartTime;
  return isTailscaled && sameOptions && sameStart;
}

/** True when the process ended before the time was up. */
export async function waitForProcessEnd(pid: number, timeoutMs = 5000): Promise<boolean> {
  const deadline = Date.now() + timeoutMs;
  for (;;) {
    if (!isProcessAlive(pid) || (await readProcess(pid))?.ended) return true;
    if (Date.now() >= deadline) return false;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
