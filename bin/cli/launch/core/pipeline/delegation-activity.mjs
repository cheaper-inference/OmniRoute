import { lstatSync, mkdirSync, readFileSync, readdirSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { tsImport } from "tsx/esm/api";

const filePattern =
  /^([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})-([1-9]\d{0,15})\.json$/;

export function drainDelegation(dir, data, owner, send) {
  for (const name of readdirSync(dir).sort().slice(0, 512)) {
    const match = filePattern.exec(name);
    if (!match) continue;
    try {
      const path = join(dir, name);
      const stat = lstatSync(path);
      if (!stat.isFile() || stat.nlink !== 1 || stat.size > 1024) continue;
      const event = JSON.parse(readFileSync(path, "utf8"));
      if (
        event.kind !== "delegation" ||
        event.id !== match[1] ||
        event.revision !== Number(match[2])
      )
        continue;
      send(data, owner, event);
      unlinkSync(path);
    } catch {
      // A partially written summary or a full inbox remains eligible on the next poll.
    }
  }
}
export async function withActivityRelay(L, ctx, launch) {
  const owner = L.env?.OMNIROUTE_ACTIVITY_OWNER;
  if (
    !L.flags.maxDelegation ||
    ctx.gateway.origin === "remote" ||
    !/^[a-f0-9]{32}$/.test(owner ?? "")
  )
    return launch("");
  let dir = L.dataDir;
  let publish;
  try {
    for (const name of ["launch", "delegation-events", owner]) {
      dir = join(dir, name);
      mkdirSync(dir, { mode: 0o700, recursive: true });
      if (!lstatSync(dir).isDirectory()) throw new Error("Unsafe activity directory");
    }
    publish = (
      await tsImport("../../../../../src/lib/orchestration/claudeActivity.ts", import.meta.url)
    ).publishClaudeActivity;
    if (typeof publish !== "function") throw new Error("Missing activity bridge");
  } catch {
    L.warn("Local activity integration is unavailable. Use /omni-status in Claude Code.");
    return launch("");
  }
  const sync = () => {
    try {
      drainDelegation(dir, L.dataDir, owner, publish);
    } catch {
      L.warn("Local activity delivery deferred.");
    }
  };
  sync();
  const timer = setInterval(sync, 1000);
  timer.unref();
  try {
    return await launch(dir);
  } finally {
    clearInterval(timer);
    sync();
  }
}
