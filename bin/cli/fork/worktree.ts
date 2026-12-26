import { existsSync } from "node:fs";
import { dirname } from "node:path";
import { checkout, verifyIndex } from "./checkout.ts";
import {
  check,
  compareRemote,
  destinationPath,
  digest,
  ForkError,
  trackedPaths,
  under,
} from "./git.ts";
import { context, type Context, type Options, type Receipt } from "./receipt.ts";
import { changes, recoverPublication, transfer, verifyFiles } from "./transfer.ts";

import type { Phase } from "./claim.ts";
import { fingerprint, reserve, registerCheckout } from "./reservation.ts";

type Progress = (phase: Phase) => void;

function plan(options: Options, ctx: Context) {
  const { source, name } = ctx;
  const { root, head, branch: sourceBranch } = source;
  check(!existsSync(ctx.file), "exists");
  const destination = destinationPath(root, name, options.destination);
  check(
    [ctx.dataDir, ctx.folder, ctx.activity].every((path) => !under(destination, path)),
    "storage"
  );
  const parent = fingerprint(dirname(destination));
  const { pending, untracked, selected, items } = changes(root, options.include);
  const comparison = options.compare ? compareRemote(root, options.compare, head) : undefined;
  const preview = {
    root,
    sourceBranch,
    head,
    branch: "omni/" + name,
    destination,
    tracked: trackedPaths(root, head).length,
    pending,
    untracked,
    selected,
    include: items.map(({ path, kind }) => ({ path, kind })),
    comparison,
  };
  const confirmation = digest([ctx.owner, parent, preview, items]).slice(0, 24);
  return { preview: { ...preview, confirmation }, items, parent };
}

export function previewWorktree(options: Options) {
  return plan(options, context(options)).preview;
}

function summary(receipt: Receipt, state: "ready" | "incomplete" | "changed") {
  const { destination, branch, sourceHead: head, lastVerified } = receipt;
  return {
    state,
    destination,
    branch,
    head,
    sourceBranch: receipt.sourceBranch,
    lastVerified,
    tracked: lastVerified?.tracked ?? null,
  };
}

export function readWorktree(options: Options) {
  const ctx = context(options);
  const receipt = ctx.load();
  if (receipt.phase !== "ready") return summary(receipt, "incomplete");
  try {
    const snapshot = verifyIndex(ctx, receipt);
    check(snapshot.tracked === receipt.lastVerified?.tracked, "changed");
    verifyFiles(receipt.destination, receipt.items);
    return summary(receipt, "ready");
  } catch (error) {
    if (error instanceof ForkError && error.code === "locked") throw error;
    return summary(receipt, "changed");
  }
}

function finish(ctx: Context, receipt: Receipt, progress?: Progress) {
  if (receipt.reservation) registerCheckout(ctx, receipt, progress);
  if (receipt.phase === "checkout") {
    progress?.("checkout");
    const snapshot = checkout(ctx, receipt);
    verifyFiles(receipt.destination, []);
    receipt.lastVerified = snapshot;
    receipt.phase = "transfer";
    ctx.save(receipt);
  }
  if (receipt.items.length) {
    progress?.("transfer");
    verifyIndex(ctx, receipt);
    if (receipt.publishing)
      recoverPublication(receipt.destination, receipt.items, receipt.publishing);
    transfer(ctx.source.root, receipt.destination, receipt.items, (publishing) => {
      receipt.publishing = publishing;
      ctx.save(receipt);
      progress?.("publish");
    });
    delete receipt.publishing;
  }
  progress?.("verify");
  const snapshot = verifyIndex(ctx, receipt);
  verifyFiles(receipt.destination, receipt.items);
  receipt.lastVerified = snapshot;
  receipt.phase = "ready";
  ctx.save(receipt);
  return summary(receipt, "ready");
}

export function createWorktree(options: Options, confirmation: string, report?: Progress) {
  const initial = context(options);
  return initial.transition((mark) => {
    const progress: Progress = (phase) => {
      mark(phase);
      report?.(phase);
    };
    progress?.("setup");
    const ctx = context(options);
    const { preview, items, parent } = plan(options, ctx);
    check(ctx.file === initial.file && confirmation === preview.confirmation, "stale");
    const { destination, branch, head, sourceBranch } = preview;
    const receipt: Receipt = {
      version: 1,
      owner: ctx.owner,
      sourceHead: head,
      sourceBranch,
      destination,
      branch,
      targetOwner: null,
      phase: "checkout",
      items,
      lastVerified: null,
    };
    progress?.("reserve");
    reserve(ctx, receipt, parent);
    return finish(ctx, receipt, progress);
  });
}

export function restoreWorktree(options: Options, report?: Progress) {
  const ctx = context(options);
  return ctx.transition((mark) => {
    const progress: Progress = (phase) => {
      mark(phase);
      report?.(phase);
    };
    progress?.("restore");
    const receipt = ctx.load();
    check(receipt.phase !== "ready" && (receipt.targetOwner || receipt.reservation), "receipt");
    check(
      ctx.source.head === receipt.sourceHead && ctx.source.branch === receipt.sourceBranch,
      "restoreSource"
    );
    return finish(ctx, receipt, progress);
  });
}
