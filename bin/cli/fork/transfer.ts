import { createHash, randomUUID } from "node:crypto";
import {
  closeSync,
  constants,
  fchmodSync,
  fstatSync,
  fsyncSync,
  linkSync,
  renameSync,
  lstatSync,
  mkdirSync,
  openSync,
  readFileSync,
  unlinkSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { z } from "zod";
import { check, diffOptions, digest, git, gitBytes, rows, stats, type Stats } from "./git.ts";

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

export const publication = z.strictObject({
  index: z.int().min(0).max(31),
  generation: z.uuidv4(),
  identity: z.string().regex(/^[0-9a-f]{64}$/),
});
type Publication = z.infer<typeof publication>;
type Ready = (publication: Publication) => void;

function inspectedPath(root: string, path: string, publishing = false) {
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
      check(info.isFile() && info.nlink <= (publishing ? 2 : 1) && info.size <= MAX_BYTES, "file");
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

function diffAgainstBlob(cwd: string, path: string) {
  const blob = gitBytes(cwd, ["cat-file", "blob", "HEAD:" + path]);
  return stats(
    git(cwd, ["diff", ...diffOptions, "--numstat", "--no-index", "--", "-", path], {
      input: blob,
      allowDifference: true,
    })
  );
}

function workingChanges(cwd: string) {
  const untracked = new Set(rows(cwd, ["ls-files", "--others", "--exclude-standard", "-z"]));
  const deltas = new Map<string, Stats>();
  const pending: Stats = { files: 0, added: 0, removed: 0 };
  for (const row of rows(cwd, ["diff", ...diffOptions, "--numstat", "-z", "HEAD", "--"])) {
    const path = row.split("\t").slice(2).join("\t");
    // A staged deletion followed by a recreation appears in both Git lists.
    const recreated = untracked.delete(path);
    const delta =
      recreated && lstatSync(join(cwd, path), { throwIfNoEntry: false })?.isFile()
        ? diffAgainstBlob(cwd, path)
        : stats(row);
    deltas.set(path, delta);
    pending.added += delta.added;
    pending.removed += delta.removed;
  }
  pending.files = deltas.size + untracked.size;
  return { untracked, deltas, pending };
}

function selectedDelta(
  cwd: string,
  path: string,
  data: ReturnType<typeof content>,
  { untracked, deltas }: ReturnType<typeof workingChanges>
) {
  const base = git(cwd, ["ls-tree", "-z", "HEAD", "--", path]);
  const added = !base;
  check(
    added ? data && (untracked.has(path) || deltas.has(path)) : /^100(?:644|755) blob /.test(base),
    "file"
  );
  const delta = added
    ? stats(
        git(cwd, ["diff", ...diffOptions, "--numstat", "--no-index", "--", "/dev/null", path], {
          allowDifference: true,
        })
      )
    : deltas.get(path);
  check(delta?.files === 1, "file");
  return { added, delta };
}

export function changes(cwd: string, include: string[] = []) {
  check(include.length <= 32, "file");
  const paths = include.map((p) => (process.platform === "win32" ? p.replaceAll("\\", "/") : p));
  check(new Set(paths).size === paths.length, "file");
  const working = workingChanges(cwd);
  const { untracked, pending } = working;
  const selected: Stats = { files: 0, added: 0, removed: 0 };
  let size = 0;
  const items = paths.map((path): Selected => {
    const data = content(cwd, path);
    size += data?.buffer.length ?? 0;
    check(size <= MAX_BYTES, "file");
    const { added, delta } = selectedDelta(cwd, path, data, working);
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
  return { pending, untracked: untracked.size, selected, items };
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

function snapshot(root: string, path: string) {
  const data = content(root, path);
  return data ? data.hash + ":" + data.executable : null;
}

function fileIdentity(info: { dev: bigint; ino: bigint; birthtimeNs: bigint }) {
  return digest([String(info.dev), String(info.ino), String(info.birthtimeNs)]);
}

// Only the exact staging file recorded before publication is disposable. A
// crash after link() may leave a second name for the newly published file.
export function recoverPublication(target: string, items: Selected[], pending: Publication) {
  const item = items[pending.index];
  check(item?.hash, "receipt");
  const file = inspectedPath(target, item.path, true);
  const temporary = join(dirname(file), ".omni-" + pending.generation + ".tmp");
  const info = lstatSync(temporary, { bigint: true, throwIfNoEntry: false });
  if (!info) return;
  check(info.isFile() && fileIdentity(info) === pending.identity, "review");
  if (info.nlink !== 1n) {
    const published = lstatSync(file, { bigint: true, throwIfNoEntry: false });
    check(
      item.kind === "new" &&
        info.nlink === 2n &&
        published &&
        fileIdentity(published) === pending.identity,
      "review"
    );
  }
  const fd = openSync(temporary, constants.O_RDONLY | constants.O_NOFOLLOW | constants.O_NONBLOCK);
  try {
    const current = fstatSync(fd, { bigint: true });
    check(
      fileIdentity(current) === pending.identity && current.size === BigInt(item.bytes),
      "review"
    );
    check(createHash("sha256").update(readFileSync(fd)).digest("hex") === item.hash, "review");
  } finally {
    closeSync(fd);
  }
  const final = lstatSync(temporary, { bigint: true });
  check(
    fileIdentity(final) === pending.identity &&
      final.mtimeNs === info.mtimeNs &&
      final.ctimeNs === info.ctimeNs &&
      final.nlink === info.nlink &&
      final.size === info.size,
    "review"
  );
  unlinkSync(temporary);
}

function publish(
  target: string,
  item: Selected,
  buffer: Buffer,
  expected: string | null,
  index: number,
  ready?: Ready
) {
  const file = inspectedPath(target, item.path);
  const create = item.kind === "new";
  check(create === (expected === null), "changed");
  if (create) mkdirSync(dirname(file), { recursive: true });
  const generation = randomUUID();
  const temporary = join(dirname(file), ".omni-" + generation + ".tmp");
  const fd = openSync(temporary, constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL, 0o600);
  const owned = fstatSync(fd, { bigint: true });
  try {
    try {
      writeFileSync(fd, buffer);
      if (process.platform !== "win32") fchmodSync(fd, item.executable ? 0o755 : 0o644);
      fsyncSync(fd);
    } finally {
      closeSync(fd);
    }
    ready?.({ index, generation, identity: fileIdentity(owned) });
    const prepared = lstatSync(temporary, { bigint: true });
    check(
      prepared.dev === owned.dev &&
        prepared.ino === owned.ino &&
        prepared.nlink === 1n &&
        prepared.size === BigInt(buffer.length),
      "changed"
    );
    check(snapshot(target, item.path) === expected, "changed");
    // A hard link publishes a new file exclusively. Rename atomically replaces a verified baseline.
    if (create) linkSync(temporary, file);
    else renameSync(temporary, file);
  } finally {
    const entry = lstatSync(temporary, { bigint: true, throwIfNoEntry: false });
    if (entry && entry.dev === owned.dev && entry.ino === owned.ino) unlinkSync(temporary);
  }
}

export function transfer(source: string, target: string, items: Selected[], ready?: Ready) {
  const previous = items.map((item) => snapshot(target, item.path));
  verifyFiles(target, items, true);
  for (const [index, item] of items.entries()) {
    const data = content(source, item.path);
    check(matches(data, item), "stale");
    const current = content(target, item.path);
    if (matches(current, item)) continue;
    if (!data) {
      check(
        current && item.kind === "deleted" && snapshot(target, item.path) === previous[index],
        "changed"
      );
      unlinkSync(inspectedPath(target, item.path));
    } else publish(target, item, data.buffer, previous[index], index, ready);
  }
  verifyFiles(target, items);
}
