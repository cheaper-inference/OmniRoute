import Database from "better-sqlite3";

import type { getDbInstance } from "../../src/lib/db/core.ts";

/**
 * Hold the write lock the way a VACUUM in the child process does. Call the result to end it.
 */
export function holdVacuumLock(db: ReturnType<typeof getDbInstance>): () => Promise<void> {
  const busyTimeout = db.pragma("busy_timeout", { simple: true });
  db.pragma("busy_timeout = 10");
  const writer = new Database(db.name);
  writer.exec("BEGIN IMMEDIATE");
  let finish = () => {};
  const done = new Promise<void>((resolve) => (finish = resolve)).finally(() => {
    globalThis.__omnirouteDbVacuum = undefined;
  });
  let ended = false;
  const end = () => {
    if (ended) return;
    ended = true;
    writer.exec("ROLLBACK");
    writer.close();
    db.pragma(`busy_timeout = ${busyTimeout}`);
    finish();
  };
  const controller = new AbortController();
  controller.signal.addEventListener("abort", end);
  globalThis.__omnirouteDbVacuum = { controller, done };
  return async () => {
    end();
    await done;
  };
}
