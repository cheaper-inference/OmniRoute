import { createHash } from "node:crypto";
import {
  closeSync,
  constants,
  fchmodSync,
  fstatSync,
  ftruncateSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import { check, diffOptions, git, rows, stats, type Stats } from "./git.ts";

const MAX_BYTES = 16 * 1024 * 1024;
const blocked =
  /^(?:\.|build$|coverage$|dist$|generated$|settings\.local\.json$|node_modules$|out$|target$|vendor$|__pycache__$|credentials?(?:\.|$)|secrets?(?:\.|$)|id_(?:rsa|ecdsa|ed25519)|.*\.(?:pem|pfx|p12|key)$)/i;

export const selection = z
  .array(
    z.strictObject({
      path: z.string().min(1),
      hash: z
        .string()
        .regex(/^[0-9a-f]{64}$/)
        .nullable(),
      executable: z.boolean(),
      bytes: z.number().int().min(0).max(MAX_BYTES),
      kind: z.enum(["new", "tracked", "deleted"]),
    })
  )
  .max(32);
type Selected = z.infer<typeof selection>[number];

function inspectedPath(root: string, path: string) {
  const parts = path.split("/");
  check(
    parts.every(
      (part) => part && !blocked.test(part) && !/[:*?\\\u0000-\u001f\u007f]|[. ]$/.test(part)
    ),
    "file"
  );
  let current = root;
  for (const [i, part] of parts.entries()) {
    current = join(current, part);
    const info = lstatSync(current, { throwIfNoEntry: false });
    if (!info) continue;
    if (i === parts.length - 1)
      check(info.isFile() && info.nlink === 1 && info.size <= MAX_BYTES, "file");
    else
      check(
        info.isDirectory() && !lstatSync(join(current, ".git"), { throwIfNoEntry: false }),
        "file"
      );
  }
  return current;
}

function content(root: string, path: string) {
  const file = inspectedPath(root, path);
  if (!lstatSync(file, { throwIfNoEntry: false })) return null;
  const fd = openSync(file, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const info = fstatSync(fd);
    check(info.isFile() && info.nlink === 1 && info.size <= MAX_BYTES, "file");
    const buffer = readFileSync(fd);
    check(buffer.length === info.size, "file");
    return {
      hash: createHash("sha256").update(buffer).digest("hex"),
      executable: Boolean(info.mode & 0o111),
      buffer,
    };
  } finally {
    closeSync(fd);
  }
}

function matches(data: ReturnType<typeof content>, item: Selected) {
  return data === null
    ? item.kind === "deleted" && item.hash === null
    : item.hash === data.hash &&
        item.executable === data.executable &&
        item.bytes === data.buffer.length;
}

export function changes(cwd: string, include: string[] = []) {
  check(include.length <= 32, "file");
  const paths = include.map((p) => (process.platform === "win32" ? p.replaceAll("\\", "/") : p));
  check(new Set(paths).size === paths.length, "file");
  const diff = ["diff", ...diffOptions];
  const untracked = rows(cwd, ["ls-files", "--others", "--exclude-standard", "-z"]);
  const pending = stats(git(cwd, [...diff, "--numstat", "-z", "HEAD", "--"]));
  pending.files += untracked.length;
  const selected: Stats = { files: 0, added: 0, removed: 0 };
  let size = 0;
  const items = paths.map((path): Selected => {
    const data = content(cwd, path);
    size += data?.buffer.length ?? 0;
    check(size <= MAX_BYTES, "file");
    const added = untracked.includes(path);
    const base = git(cwd, ["ls-tree", "-z", "HEAD", "--", path]);
    check(added ? !base && data : /^100(?:644|755) blob /.test(base), "file");
    const delta = stats(
      added
        ? git(cwd, [...diff, "--numstat", "--no-index", "--", "/dev/null", path], {
            allowDifference: true,
          })
        : git(cwd, [...diff, "--numstat", "-z", "HEAD", "--", path])
    );
    check(delta.files === 1, "file");
    selected.files++;
    selected.added += delta.added;
    selected.removed += delta.removed;
    return {
      path,
      bytes: data?.buffer.length ?? 0,
      hash: data?.hash ?? null,
      executable: data?.executable ?? false,
      kind: added ? "new" : data ? "tracked" : "deleted",
    };
  });
  return { pending, untracked: untracked.length, selected, items };
}

export function verifyFiles(root: string, items: Selected[], partial = false) {
  const dirty = new Set([
    ...rows(root, ["diff", ...diffOptions, "--name-only", "-z", "HEAD", "--"]),
    ...rows(root, ["ls-files", "--others", "--exclude-standard", "-z"]),
  ]);
  for (const item of items) {
    if (!dirty.delete(item.path)) {
      check(partial, "changed");
      continue;
    }
    check(matches(content(root, item.path), item), "changed");
  }
  check(!dirty.size, "changed");
}

export function transfer(source: string, target: string, items: Selected[]) {
  // Confirm that no file changed between validation and the individual writes.
  const snapshot = items.map((item) => content(target, item.path)?.hash);
  verifyFiles(target, items, true);
  for (const [index, item] of items.entries()) {
    const data = content(source, item.path);
    check(matches(data, item), "stale");
    const current = content(target, item.path);
    check(current?.hash === snapshot[index], "changed");
    if (matches(current, item)) continue;
    const file = inspectedPath(target, item.path);
    if (!data) {
      check(current && item.kind === "deleted", "changed");
      unlinkSync(file);
      continue;
    }
    const create = item.kind === "new";
    check(create === (current === null), "changed");
    if (create) mkdirSync(dirname(file), { recursive: true });
    const fd = openSync(
      file,
      constants.O_WRONLY |
        constants.O_NOFOLLOW |
        (create ? constants.O_CREAT | constants.O_EXCL : 0),
      0o600
    );
    try {
      const entry = fstatSync(fd);
      check(entry.isFile() && entry.nlink === 1, "file");
      ftruncateSync(fd);
      writeFileSync(fd, data.buffer);
      if (process.platform !== "win32") fchmodSync(fd, data.executable ? 0o755 : 0o644);
    } finally {
      closeSync(fd);
    }
  }
  verifyFiles(target, items);
}
