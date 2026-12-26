#!/usr/bin/env node
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../../", import.meta.url));

/** Check the installed loader, including the packaged v13 Node-API prebuild. */
export function ensureNativeSqlite({ root = ROOT, logger = console } = {}) {
  try {
    const requireFromRoot = createRequire(resolve(root, "package.json"));
    const Database = requireFromRoot("better-sqlite3");
    const database = new Database(":memory:");
    database.close();
    return { ok: true };
  } catch (error) {
    logger.warn(
      `[dev] better-sqlite3 could not open an in-memory database under Node ${process.version}: ` +
        `${error.message}\n` +
        "      Repair the dependencies in a checkout with its own node_modules: npm ci --ignore-scripts\n" +
        "      If your platform needs a source build, run npm run build-release inside node_modules/better-sqlite3."
    );
    return { ok: false, error };
  }
}
