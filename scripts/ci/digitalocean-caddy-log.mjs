// Reads the Caddy journal of a failed Marketplace smoke Droplet. The Droplet is deleted right after
// the smoke test, and this journal is the only record of why its certificate was not issued.
//
// The workflow log is public. Only the `caddy` unit is read: /opt/omniroute/.env,
// /root/omniroute_info.txt and the cloud-init output hold passwords generated on first boot. From
// each JSON line only level, msg and error are printed, and everything else is dropped.
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const JOURNAL_COMMAND = "journalctl -u caddy -o cat -n 200 --no-pager";
const MAX_LINES = 20;
const MAX_CHARACTERS = 4096;
// The image answers root sessions with this text until its first-boot script finishes.
const FIRST_BOOT_PATTERN = /Please wait while we get your droplet ready/;
const LEVEL_ORDER = new Map([
  ["error", 0],
  ["warn", 1],
  ["info", 2],
]);

function runFailure(result) {
  return result.error?.message || result.stderr || `exit code ${result.status}`;
}

/** Create a temporary key pair. The caller removes `dir`. */
export function createKeyPair(run, name) {
  const dir = fs.mkdtempSync(join(tmpdir(), "omniroute-smoke-"));
  try {
    const path = join(dir, "key");
    const result = run("ssh-keygen", ["-q", "-t", "ed25519", "-N", "", "-C", name, "-f", path]);
    if (result.status !== 0) throw new Error(`ssh-keygen failed. ${runFailure(result)}`);
    return { dir, path, publicKey: fs.readFileSync(`${path}.pub`, "utf8").trim() };
  } catch (error) {
    fs.rmSync(dir, { recursive: true, force: true });
    throw error;
  }
}

function parseEntry(line) {
  try {
    const { level, msg, error } = JSON.parse(line);
    if (!LEVEL_ORDER.has(level) || typeof msg !== "string") return;
    return { level, msg, error: typeof error === "string" ? error : "" };
  } catch {
    // Not a Caddy log entry. The caller counts it without printing it.
  }
}

/** Errors first, newest first within a level, with repeated entries folded into one. */
function summarize(journal, clean) {
  const lines = journal.split(/\r?\n/).filter((line) => line.trim());
  const entries = lines.map(parseEntry).filter(Boolean);
  const folded = new Map();
  for (const { level, msg, error } of entries.reverse()) {
    const text = clean(msg) + (error ? `: ${clean(error)}` : "");
    const key = `${level} ${text}`;
    const seen = folded.get(key);
    if (seen) seen.times++;
    else folded.set(key, { level, text, times: 1 });
  }
  const sorted = [...folded.values()].sort(
    (a, b) => LEVEL_ORDER.get(a.level) - LEVEL_ORDER.get(b.level)
  );

  const printed = [];
  let size = 0;
  for (const { level, text, times } of sorted.slice(0, MAX_LINES)) {
    const line = `Caddy ${level}${times > 1 ? ` (${times} times)` : ""}: ${text}`;
    size += line.length + 1;
    if (size > MAX_CHARACTERS) break;
    printed.push(line);
  }
  const skipped = lines.length - entries.length;
  const header =
    `Caddy log: showing ${printed.length} of ${folded.size} distinct entries. ` +
    `Skipped ${skipped} other ${skipped === 1 ? "line" : "lines"}.`;
  return [header, ...printed];
}

/**
 * Read the journal over SSH with one attempt. `clean` must redact secrets and control characters.
 * Returns the lines to print, or throws with the reason there is nothing to show.
 */
export function readCaddyLog({ run, ip, keyPair, clean }) {
  const options = [
    "IdentitiesOnly=yes",
    "BatchMode=yes",
    "ConnectTimeout=10",
    "ConnectionAttempts=1",
    "LogLevel=ERROR",
    // The Droplet was just created, so its host key cannot be known. Its output stays untrusted.
    "StrictHostKeyChecking=accept-new",
    `UserKnownHostsFile=${join(keyPair.dir, "known_hosts")}`,
  ].flatMap((option) => ["-o", option]);
  const result = run("ssh", [
    "-n",
    "-T",
    "-i",
    keyPair.path,
    ...options,
    `root@${ip}`,
    JOURNAL_COMMAND,
  ]);
  const journal = result.stdout ?? "";
  if (FIRST_BOOT_PATTERN.test(journal)) throw new Error("The first boot had not finished.");
  if (result.status !== 0) throw new Error(`ssh failed. ${clean(runFailure(result))}`);
  if (!journal.trim()) throw new Error("The journal is empty.");
  return summarize(journal, clean);
}
