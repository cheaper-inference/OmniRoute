import { spawnSync } from "node:child_process";
import { existsSync, lstatSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { opaqueTokenFingerprint } from "../../../open-sse/utils/opaqueTokenFingerprint.ts";
import { buildSafeCliLaunchEnv } from "../launch-env.mjs";

export class ForkError extends Error {
  constructor(public readonly code: string) {
    super(code);
  }
}

export function check(condition: unknown, code: string): asserts condition {
  if (!condition) throw new ForkError(code);
}

export function digest(value: unknown) {
  return opaqueTokenFingerprint(JSON.stringify(value));
}

export function safeName(value: string) {
  check(
    /^[a-z0-9][a-z0-9_.-]{0,62}$/i.test(value) &&
      !value.includes("..") &&
      !/\.$|\.lock$|^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(value),
    "name"
  );
  return value;
}

export function nativePath(path: string, platform: NodeJS.Platform = process.platform) {
  check(path && !/[\u0000-\u001f\u007f]/.test(path), "path");
  // Keep paths in the launcher’s own namespace. Never convert Windows drives to WSL mounts.
  if (platform === "win32") check(!/^[\\/]|^[a-z]:(?![\\/])/i.test(path), "path");
  else check(!/^[a-z]:|\\/i.test(path), "path");
  return path;
}

export function gitBytes(
  cwd: string,
  args: string[],
  options: {
    input?: string | Buffer;
    allowDifference?: boolean;
    error?: string;
  } = {}
) {
  const error = options.error ?? "git";
  const result = spawnSync(
    "git",
    [
      "--no-optional-locks",
      "--literal-pathspecs",
      "-c",
      "core.fsmonitor=false",
      "-c",
      "core.longpaths=true",
      "-c",
      "core.preloadIndex=false",
      ...(process.platform === "win32" ? [] : ["-c", "core.filemode=true"]),
      ...args,
    ],
    {
      cwd,
      shell: false,
      windowsHide: true,
      timeout: 60_000,
      maxBuffer: 32 * 1024 * 1024,
      input: options.input,
      stdio: "pipe",
      env: {
        ...buildSafeCliLaunchEnv(),
        PWD: cwd,
        GIT_TERMINAL_PROMPT: "0",
        GIT_NO_LAZY_FETCH: "1",
      },
    }
  );
  check(
    !result.error && (result.status === 0 || (result.status === 1 && options.allowDifference)),
    error
  );
  return result.stdout;
}
export function git(cwd: string, args: string[], options?: Parameters<typeof gitBytes>[2]) {
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
    gitBytes(cwd, args, options)
  );
}

export function line(cwd: string, args: string[], error?: string) {
  const text = git(cwd, args, { error }).replace(/\r?\n$/, "");
  check(text && !text.includes("\n"), error ?? "git");
  return text;
}

export function rows(cwd: string, args: string[]) {
  return git(cwd, args).split("\0").filter(Boolean);
}

export function identity(path: string) {
  const info = statSync(path, { bigint: true });
  return [String(info.dev), String(info.ino), String(info.birthtimeNs)];
}

export function canonicalPath(path: string): string {
  const absolute = resolve(path);
  if (lstatSync(absolute, { throwIfNoEntry: false })) return realpathSync(absolute);
  check(dirname(absolute) !== absolute, "path");
  return join(canonicalPath(dirname(absolute)), basename(absolute));
}

export function under(root: string, target: string) {
  const rel = relative(root, target);
  return !isAbsolute(rel) && rel !== ".." && !rel.startsWith(".." + sep);
}

export function repository(cwd: string) {
  const root = realpathSync(line(cwd, ["rev-parse", "--show-toplevel"], "repository"));
  const admin = realpathSync(line(root, ["rev-parse", "--absolute-git-dir"]));
  const common = realpathSync(
    line(root, ["rev-parse", "--path-format=absolute", "--git-common-dir"])
  );
  const head = line(root, ["rev-parse", "--verify", "HEAD^{commit}"], "base");
  const branch = line(root, ["rev-parse", "--symbolic-full-name", "HEAD"]);
  return {
    root,
    admin,
    common,
    head,
    branch,
    identity: digest([identity(root), identity(admin), identity(common)]),
  };
}

export function destinationPath(root: string, branch: string, destination?: string) {
  const requested = destination
    ? resolve(root, nativePath(destination))
    : join(dirname(root), basename(root) + "-" + branch);
  const parent = realpathSync(dirname(requested));
  const target = join(parent, basename(requested));
  check(!lstatSync(target, { throwIfNoEntry: false }), "destination");
  // A registered but missing checkout still belongs to its owner.
  for (const entry of rows(root, ["worktree", "list", "--porcelain", "-z"])) {
    if (entry.startsWith("worktree ")) check(!under(entry.slice(9), target), "destination");
    if (entry.startsWith("branch "))
      check(entry !== "branch refs/heads/omni/" + branch, "destination");
  }
  for (let dir = parent; ; dir = dirname(dir)) {
    check(!existsSync(join(dir, ".git")), "destination");
    if (dirname(dir) === dir) break;
  }
  check(
    !git(root, ["for-each-ref", "--format=%(refname)", "refs/heads/omni/" + branch]),
    "destination"
  );
  return target;
}

export function trackedPaths(cwd: string, head: string) {
  return rows(cwd, ["ls-tree", "-r", "-z", head]).map((row) => {
    check(!row.startsWith("160000 "), "submodules");
    return row.slice(row.indexOf("\t") + 1);
  });
}

export type Stats = { files: number; added: number; removed: number };
export function stats(output: string): Stats {
  const totals = { files: 0, added: 0, removed: 0 };
  for (const row of output.split("\0").filter(Boolean)) {
    const [added, removed] = row.split("\t", 2);
    totals.files++;
    if (added !== "-") totals.added += Number(added);
    if (removed !== "-") totals.removed += Number(removed);
  }
  return totals;
}

export const diffOptions = [
  "--no-renames",
  "--no-ext-diff",
  "--no-textconv",
  "--ignore-submodules=all",
];

export function compareRemote(cwd: string, remote: string, head: string) {
  const prefix = "refs/remotes/" + remote + "/";
  git(cwd, ["check-ref-format", prefix + "HEAD"], { error: "remote" });
  const ref = line(cwd, ["symbolic-ref", "--no-recurse", prefix + "HEAD"], "remote");
  check(ref.startsWith(prefix), "remote");
  const tracked = line(cwd, ["show-ref", "--verify", "--hash", ref], "remote");
  return {
    ref,
    head: tracked,
    changes: stats(git(cwd, ["diff", ...diffOptions, "--numstat", "-z", tracked, head, "--"])),
  };
}
