import { existsSync, lstatSync, realpathSync } from "node:fs";
import { join } from "node:path";
import { check, digest, git, repository, rows } from "./git.ts";
import type { Context, Receipt } from "./receipt.ts";

export function resolveTarget(context: Context, receipt: Receipt) {
  const target = repository(receipt.destination);
  check(
    target.root === receipt.destination &&
      target.admin !== context.source.admin &&
      target.common === context.source.common &&
      target.head === receipt.sourceHead &&
      target.branch === "refs/heads/" + receipt.branch,
    "changed"
  );
  // A path may have been reused by a new checkout of the same branch.
  const owner = digest([target.identity, target.admin]);
  check(!receipt.targetOwner || receipt.targetOwner === owner, "changed");
  check(lstatSync(join(receipt.destination, ".git")).isFile(), "changed");
  check(
    realpathSync(join(receipt.destination, ".git")) === join(receipt.destination, ".git"),
    "changed"
  );
  check(
    rows(target.root, ["worktree", "list", "--porcelain", "-z"]).some(
      (row) =>
        row.startsWith("worktree ") &&
        row.slice(9).replaceAll("\\", "/") === target.root.replaceAll("\\", "/")
    ),
    "changed"
  );
  return { target, owner };
}

export function verifyIndex(context: Context, receipt: Receipt, initialize = false) {
  check(receipt.targetOwner, "incomplete");
  const {
    target: { root, admin, head },
  } = resolveTarget(context, receipt);
  const index = join(admin, "index");
  check(!existsSync(index + ".lock"), "locked");
  if (initialize && !existsSync(index)) git(root, ["read-tree", head]);
  const info = lstatSync(index);
  check(info.isFile() && info.nlink === 1, "changed");
  git(root, ["diff-index", "--cached", "--quiet", head, "--"]);
  const expected = rows(root, ["ls-tree", "-r", "-z", "--name-only", head]);
  const actual = rows(root, ["ls-files", "-z", "-v"]);
  check(
    expected.length === actual.length && expected.every((p, i) => actual[i] === "H " + p),
    "incomplete"
  );
  return { head, tracked: actual.length };
}

export function checkout(context: Context, receipt: Receipt) {
  verifyIndex(context, receipt, true);
  const root = receipt.destination;
  // Only fill missing entries. Git's default refuses to overwrite a file that appears meanwhile.
  const missing = git(root, ["ls-files", "--deleted", "-z"]);
  if (missing)
    git(root, ["checkout-index", "--stdin", "-z"], { input: missing, error: "incomplete" });
  check(!git(root, ["ls-files", "--deleted", "-z"]), "incomplete");
  return verifyIndex(context, receipt);
}
