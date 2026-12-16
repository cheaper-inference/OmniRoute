import { readFileSync, realpathSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const packagedPlugin = fileURLToPath(new URL("../../claude-tasks", import.meta.url));
export function taskPreference(dataDir) {
  try {
    return (
      JSON.parse(readFileSync(join(dataDir, "claude-tasks", "preference.json"), "utf8")).enabled ===
      true
    );
  } catch {
    // Missing or invalid preferences leave normal launches unchanged.
    return false;
  }
}

export function pluginFor(args, cwd, dataDir, path = packagedPlugin) {
  const actual = realpathSync(path);
  const keep = [];
  let flags = true;
  for (let i = 0; i < args.length; i++) {
    const option = args[i];
    if (option === "--") flags = false;
    if (flags && (option === "--plugin-dir" || option.startsWith("--plugin-dir="))) {
      const value = option === "--plugin-dir" ? args[i + 1] : option.slice("--plugin-dir=".length);
      if (value) {
        try {
          if (realpathSync(resolve(cwd, value)) === actual) {
            if (option === "--plugin-dir") i++;
            continue;
          }
        } catch {
          // Claude still owns validation of unrelated plugin paths.
        }
      }
    }
    keep.push(option);
  }
  return { path: actual, dataDir, args: keep };
}
