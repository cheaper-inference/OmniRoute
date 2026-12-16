import { createHash } from "node:crypto";
import {
  closeSync,
  constants,
  fstatSync,
  lstatSync,
  openSync,
  readSync,
  realpathSync,
  type BigIntStats,
} from "node:fs";
import { isAbsolute, join, relative, sep } from "node:path";

const MAX_FILE = 1024 * 1024;
const MAX_TOTAL = 16 * MAX_FILE;
const MAX_FILES = 256;
function sameFile(a: BigIntStats, b: BigIntStats) {
  return (
    a.dev === b.dev &&
    a.ino === b.ino &&
    a.size === b.size &&
    a.ctimeNs === b.ctimeNs &&
    a.mtimeNs === b.mtimeNs &&
    b.isFile() &&
    b.nlink === 1n
  );
}
function scopedPath(root: string, name: string) {
  const parts = name.split("/");
  if (
    isAbsolute(name) ||
    name.includes("\\") ||
    name.includes("\uFFFD") ||
    parts.some((part) => !part || part === "." || part === ".." || part.toLowerCase() === ".git")
  )
    return;
  let parent = root;
  for (const part of parts.slice(0, -1)) {
    parent = join(parent, part);
    if (!lstatSync(parent).isDirectory()) return;
  }
  const path = join(root, ...parts);
  if (relative(root, realpathSync(path)) !== parts.join(sep)) return;
  return path;
}

function sample(root: string, name: string, remaining: number) {
  const path = scopedPath(root, name);
  if (!path) return;
  const stat = lstatSync(path, { bigint: true });
  if (!stat.isFile() || stat.nlink !== 1n || stat.size > BigInt(Math.min(remaining, MAX_FILE)))
    return;
  const fd = openSync(
    path,
    constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0) | (constants.O_NONBLOCK ?? 0)
  );
  try {
    if (!sameFile(stat, fstatSync(fd, { bigint: true })) || scopedPath(root, name) !== path) return;
    const bytes = Buffer.alloc(Number(stat.size));
    if (readSync(fd, bytes) !== bytes.length || !sameFile(stat, fstatSync(fd, { bigint: true })))
      return;
    return { path, stat, digest: createHash("sha256").update(bytes).digest("hex") };
  } finally {
    closeSync(fd);
  }
}

// Only inspect regular paths returned by Git, which already excludes ignored
// files. An incomplete sample must never suppress a change notification.
export function workspaceFingerprint(
  root: string,
  status: string,
  unstaged: string,
  staged: string,
  until: number
) {
  try {
    const names = status
      .split("\0")
      .filter((line) => line.startsWith("?? "))
      .map((line) => line.slice(3))
      .sort();
    if (
      names.length > MAX_FILES ||
      [status, unstaged, staged].some((text) => text.includes("\uFFFD"))
    )
      return;
    const observed = [];
    let remaining = MAX_TOTAL;
    for (const name of names) {
      if (Date.now() >= until) return;
      const file = sample(root, name, remaining);
      if (!file) return;
      remaining -= Number(file.stat.size);
      observed.push(file);
    }
    if (
      observed.some(({ path, stat }) => !sameFile(stat, lstatSync(path, { bigint: true }))) ||
      Date.now() >= until
    )
      return;
    return createHash("sha256")
      .update(JSON.stringify([status, unstaged, staged, observed.map((file) => file.digest)]))
      .digest("hex");
  } catch {
    return undefined;
  }
}
