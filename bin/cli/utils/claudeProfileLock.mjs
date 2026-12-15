import { unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Serialize profile writers across CLI and catalog sync processes.
 * @template T
 * @param {string} dir
 * @param {()=>T} update Synchronous critical section
 * @returns {T|false} False means a different writer holds the lease.
 */
export function withClaudeProfileLock(dir, update) {
  const lock = join(dir, ".omni-media.lock");
  try {
    writeFileSync(lock, "1\n", { encoding: "utf8", flag: "wx", mode: 0o600 });
  } catch (error) {
    if (error?.code === "EEXIST") return false;
    throw error;
  }
  try {
    return update();
  } finally {
    unlinkSync(lock);
  }
}
