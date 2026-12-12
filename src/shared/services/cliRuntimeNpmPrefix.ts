import path from "path";
import os from "os";
import { execFile } from "node:child_process";
import { isStoreEdition } from "@/lib/env/storeEdition";

/**
 * npm global-prefix detection for cliRuntime.ts (#12563).
 *
 * Extracted so the soft-fail / retry logic does not grow the frozen
 * `cliRuntime.ts` file-size budget.
 */

const DANGEROUS_PATH_CHARS = ["&", "|", ";", "<", ">", "(", ")", "`", "$", "^", "%", "!"];
const NPM_PREFIX_RETRY_MS = 30_000;
const NPM_UPDATE_NOTIFIER_ENV = "npm_config_update_notifier";

type NpmPrefixCache = {
  prefix?: string;
  failedAt?: number;
  pending?: Promise<string>;
};

let cache: NpmPrefixCache = {};

// #17157: runtime platform check avoiding bundler build-time constant folding
const isWindows = (): boolean => os.platform() === "win32";

/** Test-only: clear prefix success/failure state between cases. */
export const __resetNpmGlobalPrefixCacheForTests = (): void => {
  cache = {};
};

/**
 * Child env for the Store edition, with npm's update notifier off. Windows env names are
 * case-insensitive and Node keeps the first spelling in sorted order, so an inherited
 * `NPM_CONFIG_UPDATE_NOTIFIER` would win over the lowercase key. Every spelling is
 * dropped from the copy first; the parent env is left as it is.
 */
function storeEditionNpmEnv(): NodeJS.ProcessEnv {
  const env: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(process.env)) {
    if (key.toLowerCase() !== NPM_UPDATE_NOTIFIER_ENV) env[key] = value;
  }
  env[NPM_UPDATE_NOTIFIER_ENV] = "false";
  return env;
}

const isValidPrefix = (prefix: string): boolean =>
  path.isAbsolute(prefix) && !DANGEROUS_PATH_CHARS.some((char) => prefix.includes(char));

function probeNpmGlobalPrefix(): Promise<string> {
  return new Promise<string>((resolve) => {
    const child = execFile(
      "npm",
      ["config", "get", "prefix"],
      {
        windowsHide: true,
        timeout: 5000,
        encoding: "utf8",
        ...(isWindows() ? { shell: true } : {}),
        ...(isStoreEdition() ? { env: storeEditionNpmEnv() } : {}),
      },
      (error, stdout) => {
        const prefix = error ? "" : stdout.trim();
        resolve(isValidPrefix(prefix) ? prefix : "");
      }
    );
    child.stdin?.end();
  }).catch(() => "");
}

async function probeAndCacheNpmGlobalPrefix(state: NpmPrefixCache): Promise<string> {
  const prefix = await probeNpmGlobalPrefix();
  state.pending = undefined;
  // A valid env override may have populated the cache while npm was running.
  if (state.prefix) return state.prefix;
  if (prefix) state.prefix = prefix;
  else state.failedAt = Date.now();
  return prefix;
}

function warmNpmGlobalPrefix(): void {
  const envPrefix = (process.env.npm_config_prefix || "").trim();
  if (isValidPrefix(envPrefix)) cache.prefix = envPrefix;
  if (cache.prefix) return;
  // #12563: retry failures after the cooldown while allowing immediate env recovery.
  if (cache.failedAt !== undefined && Date.now() - cache.failedAt < NPM_PREFIX_RETRY_MS) return;
  cache.pending ??= probeAndCacheNpmGlobalPrefix(cache);
}

/** Return the cached prefix immediately and start a background probe if needed. */
export const getNpmGlobalPrefix = (): string => {
  warmNpmGlobalPrefix();
  return cache.prefix ?? "";
};

/** Wait for the shared probe when detection needs the prefix on a cold cache. */
export const ensureNpmGlobalPrefix = (): Promise<string> => {
  warmNpmGlobalPrefix();
  if (cache.prefix) return Promise.resolve(cache.prefix);
  return cache.pending ?? Promise.resolve("");
};
