"use strict";

// The packaged Electron main process has no TypeScript loader or Zod.
const { createHash, randomUUID } = require("node:crypto");
const fs = require("node:fs");
const { hostname } = require("node:os");
const path = require("node:path");

const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const transient = /^(?:delegation|admission|media)-([1-9]\d{0,9})-(.{36})$/;
const worktree = /^worktree-([a-f0-9]{64})$/;
const phases = new Set([
  "setup",
  "reserve",
  "register",
  "registered",
  "checkout",
  "transfer",
  "publish",
  "verify",
  "restore",
]);
const hash = (value) => createHash("sha256").update(JSON.stringify(value)).digest("hex");
const host = hash([process.platform, hostname()]);

function processState(pid, probe) {
  if (!Number.isSafeInteger(pid) || pid <= 0 || pid > 2147483647) return "review";
  try {
    probe(pid);
    return "busy";
  } catch (error) {
    return error.code === "ESRCH" ? "gone" : "review";
  }
}

function worktreeState(dir, operation, probe) {
  // The name of the one file inside the directory identifies its generation.
  const names = fs.readdirSync(dir);
  if (names.length !== 1 || !uuid.test(names[0])) return "review";
  const file = path.join(dir, names[0]);
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.nlink !== 1 || stat.size > 1024) return "review";
  const owner = JSON.parse(fs.readFileSync(file, "utf8"));
  if (
    owner?.version !== 1 ||
    Object.keys(owner).length !== 7 ||
    owner.host !== host ||
    owner.operation !== operation ||
    owner.generation !== names[0] ||
    !phases.has(owner.phase) ||
    !(
      owner.start === null ||
      (typeof owner.start === "string" && /^[a-f0-9]{64}$/.test(owner.start))
    )
  )
    return "review";
  const status = processState(owner.pid, probe);
  if (status === "busy" && owner.start && process.platform === "linux") {
    const row = fs.readFileSync("/proc/" + owner.pid + "/stat", "utf8");
    const ticks = row.slice(row.lastIndexOf(")") + 2).split(" ")[19];
    const boot = fs.readFileSync("/proc/sys/kernel/random/boot_id", "utf8");
    if (hash([boot, ticks]) !== owner.start) return "review";
  }
  return status;
}

function entryState(folder, entry, probe) {
  const file = path.join(folder, entry);
  const stat = fs.lstatSync(file);
  const claim = worktree.exec(entry);
  if (claim && stat.isDirectory()) return worktreeState(file, claim[1], probe);
  if (!stat.isFile() || stat.nlink !== 1) return "review";
  fs.accessSync(file, fs.constants.R_OK);
  const match = transient.exec(entry);
  if (match && uuid.test(match[2])) {
    if (
      stat.size === 0 ||
      (entry.startsWith("admission-") && stat.size === 1 && fs.readFileSync(file, "utf8") === "1")
    ) {
      return processState(Number(match[1]), probe);
    }
    return "review";
  }
  // A durable schedule, report or approval remains busy until its producer
  // reconciles it. The process that created it may already have exited.
  if (/^(?:schedule|checklist)-/.test(entry)) return "busy";
  return "review";
}

function localActivity(dataDir, probe = (pid) => process.kill(pid, 0)) {
  const folder = path.join(dataDir, "desktop-activity");
  try {
    const stat = fs.lstatSync(folder, { bigint: true, throwIfNoEntry: false });
    if (!stat) return { busy: false, review: false, revision: "" };
    if (!stat.isDirectory()) return { busy: true, review: true };
    // Detect work that both started and ended between two polls.
    const revision = [stat.dev, stat.ino, stat.mtimeNs, stat.ctimeNs].join("/");
    let busy = false;
    for (const name of fs.readdirSync(folder)) {
      const state = entryState(folder, name, probe);
      if (state === "review") return { busy: true, review: true, revision };
      if (state === "busy") busy = true;
    }
    return { busy, review: false, revision };
  } catch {
    return { busy: true, review: true };
  }
}

function hasLocalActivity(dataDir, probe) {
  return localActivity(dataDir, probe).busy;
}

// Producers publish their marker first, then look for this guard. The
// installer publishes the guard first, then checks all activities again.
function reserveRestart(dataDir) {
  const dir = path.join(dataDir, "desktop-restart");
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (!fs.lstatSync(dir).isDirectory()) throw new Error("Invalid restart directory");
  const name = process.pid + "-" + randomUUID();
  const file = path.join(dir, name);
  fs.writeFileSync(file, "", { mode: 0o600, flag: "wx" });
  const owned = fs.lstatSync(file, { bigint: true });
  return () => {
    const current = fs.lstatSync(file, { bigint: true, throwIfNoEntry: false });
    if (current && current.dev === owned.dev && current.ino === owned.ino) fs.unlinkSync(file);
  };
}

module.exports = { localActivity, hasLocalActivity, reserveRestart };
