import { randomUUID } from "node:crypto";
import { lstatSync, mkdirSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { MediaError } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";
import { resolveWritableDataDir } from "@/lib/dataPaths";

const owner =
  /^([1-9]\d{0,9})-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;

function restarting(dir: string) {
  const stat = lstatSync(dir, { throwIfNoEntry: false });
  if (!stat) return false;
  if (!stat.isDirectory()) return true;
  return readdirSync(dir).some((name) => {
    const match = owner.exec(name);
    const entry = lstatSync(join(dir, name));
    if (!match || Number(match[1]) > 2147483647 || !entry.isFile() || entry.size !== 0) return true;
    try {
      process.kill(Number(match[1]), 0);
      return true;
    } catch (error) {
      return (error as NodeJS.ErrnoException).code !== "ESRCH";
    }
  });
}

// Publish first. The installer publishes its restart guard before the final
// activity check, so at least one side observes the other during a race.
export function acquireMediaActivity() {
  const data = resolveWritableDataDir();
  const dir = join(data, "desktop-activity");
  mkdirSync(dir, { recursive: true, mode: 0o700 });
  if (!lstatSync(dir).isDirectory())
    throw new MediaError("unavailable", "Cannot reserve media staging.", 503);
  const file = join(dir, "media-" + process.pid + "-" + randomUUID());
  writeFileSync(file, "", { mode: 0o600, flag: "wx" });
  const owned = lstatSync(file, { bigint: true });
  const release = () => {
    const current = lstatSync(file, { bigint: true, throwIfNoEntry: false });
    if (current && current.dev === owned.dev && current.ino === owned.ino) unlinkSync(file);
  };
  try {
    if (restarting(join(data, "desktop-restart")))
      throw new MediaError(
        "unavailable",
        "A desktop restart is pending. Select the files after restart.",
        503
      );
    return release;
  } catch (error) {
    release();
    throw error;
  }
}
