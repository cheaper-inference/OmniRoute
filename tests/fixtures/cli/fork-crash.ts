import fs from "node:fs";
import { syncBuiltinESMExports } from "node:module";
import {
  createWorktree,
  previewWorktree,
  restoreWorktree,
} from "../../../bin/cli/fork/worktree.ts";
import { context } from "../../../bin/cli/fork/receipt.ts";

const [raw, stop] = process.argv.slice(2);
const options = JSON.parse(raw);
if (stop === "retry") {
  try {
    restoreWorktree(options);
  } catch {
    process.exit(2);
  }
  process.exit(0);
}
const plan = previewWorktree(options);
if (stop === "linked") {
  const link = fs.linkSync;
  fs.linkSync = (from, to) => {
    link(from, to);
    process.exit(77);
  };
  syncBuiltinESMExports();
}
if (stop === "receipt") {
  const file = context(options).file;
  const rename = fs.renameSync;
  fs.renameSync = (from, to) => {
    if (to === file && JSON.parse(fs.readFileSync(from, "utf8")).phase === "ready")
      process.exit(77);
    return rename(from, to);
  };
  syncBuiltinESMExports();
}
createWorktree(options, plan.confirmation, (phase) => {
  if (phase === stop) process.exit(77);
});
