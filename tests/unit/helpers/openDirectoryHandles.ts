import fs from "node:fs";
import path from "node:path";

/**
 * Paths at or under `directory` that this process holds open, read from `/proc/self/fd`
 * (Linux only). Tests use it to prove a directory handle was closed.
 */
export function openDirectoryHandlesUnder(directory: string): string[] {
  const real = fs.realpathSync.native(directory);
  const prefix = `${real}${path.sep}`;
  const handles: string[] = [];
  for (const entry of fs.readdirSync("/proc/self/fd")) {
    let target: string;
    try {
      target = fs.readlinkSync(path.join("/proc/self/fd", entry));
    } catch {
      continue; // the descriptor closed between readdir and readlink
    }
    if (target === real || target.startsWith(prefix)) handles.push(target);
  }
  return handles;
}
