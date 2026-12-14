import { randomUUID } from "node:crypto";
import { lstatSync, mkdirSync, readFileSync, readdirSync, realpathSync, rmdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { resolveTarget } from "./checkout.ts";
import { check, digest, git, identity } from "./git.ts";
import type { Context, Receipt } from "./receipt.ts";

export type RegistrationPhase = "reserve" | "register" | "registered";

export function fingerprint(path: string) {
  return digest(identity(path));
}

function checkParent(destination: string, expected: string) {
  const parent = dirname(destination);
  check(realpathSync(parent) === parent && fingerprint(parent) === expected, "stale");
}

function sameReservation(path: string, expected: string) {
  return (
    lstatSync(path, { throwIfNoEntry: false })?.isDirectory() && fingerprint(path) === expected
  );
}

export function reserve(ctx: Context, receipt: Receipt, parent: string) {
  const { destination } = receipt;
  checkParent(destination, parent);
  mkdirSync(destination);
  const directory = fingerprint(destination);
  try {
    checkParent(destination, parent);
    check(sameReservation(destination, directory), "changed");
    receipt.reservation = { directory, parent, token: randomUUID() };
    ctx.save(receipt);
  } catch (error) {
    // Only the empty reservation may be removed. Leave a replaced or populated location alone.
    if (sameReservation(destination, directory) && !readdirSync(destination).length)
      rmdirSync(destination);
    throw error;
  }
}

function checkReservation(receipt: Receipt) {
  const { reservation, destination } = receipt;
  check(reservation, "receipt");
  checkParent(destination, reservation.parent);
  check(sameReservation(destination, reservation.directory), "changed");
}

/** Git keeps the nonce with its registration, even if saving the target owner is interrupted. */
export function registerCheckout(
  ctx: Context,
  receipt: Receipt,
  progress?: (phase: RegistrationPhase) => void
) {
  const { branch, destination, reservation, sourceHead } = receipt;
  check(reservation, "receipt");
  const reason = "omniroute-" + reservation.token;
  checkReservation(receipt);
  if (!receipt.targetOwner && !lstatSync(join(destination, ".git"), { throwIfNoEntry: false })) {
    progress?.("register");
    checkReservation(receipt);
    check(!readdirSync(destination).length, "changed");
    git(
      ctx.source.root,
      [
        "worktree",
        "add",
        "--lock",
        "--reason",
        reason,
        "--no-checkout",
        "-b",
        branch,
        "--",
        destination,
        sourceHead,
      ],
      { error: "incomplete" }
    );
    progress?.("registered");
  }
  checkReservation(receipt);
  const { target, owner } = resolveTarget(ctx, receipt);
  const lock = join(target.admin, "locked");
  const info = lstatSync(lock, { throwIfNoEntry: false });
  if (info) {
    check(
      info.isFile() && info.size <= 128 && readFileSync(lock, "utf8").trimEnd() === reason,
      "changed"
    );
    receipt.targetOwner = owner;
    ctx.save(receipt);
    git(ctx.source.root, ["worktree", "unlock", "--", destination], { error: "locked" });
  } else {
    // A previous attempt may have persisted the owner and unlocked before exiting.
    check(receipt.targetOwner === owner, "changed");
  }
  delete receipt.reservation;
  ctx.save(receipt);
}
