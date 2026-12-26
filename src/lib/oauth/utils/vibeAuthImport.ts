/**
 * Import a Mistral Vibe connection from the local CLI's environment file.
 *
 * `vibe` (mistralai/mistral-vibe) resolves its home the same way every time
 * (`vibe/utils/vibe_home.py`): `$VIBE_HOME` when set, else `~/.vibe`. At
 * sign-in it writes the key into `$VIBE_HOME/.env` as `MISTRAL_API_KEY=…`,
 * next to whatever else the user put there. Importing it saves the operator
 * from pasting a key the CLI already has.
 *
 * The parser is deliberately strict — `KEY=VALUE`, one per line — instead of
 * `dotenv`/`eval`: this reads a file the operator may not own, so it must
 * never execute anything or accept a multiline value. Unknown keys are kept
 * only so a future Vibe version's extra fields don't break the import.
 */

import { existsSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

/** Cap on the file we are willing to parse: a `.env` is a few hundred bytes. */
const MAX_ENV_BYTES = 64 * 1024;
const KEY_PATTERN = /^[A-Za-z_][A-Za-z0-9_]*$/;
const MAX_VALUE_LENGTH = 8192;

export interface VibeEnvImport {
  apiKey: string;
  envPath: string;
  vibeHome: string;
  /** Every other KEY=VALUE in the file, so a caller can surface what was ignored. */
  entries: Record<string, string>;
}

/**
 * `$VIBE_HOME` when set (the CLI expands `~`), else `~/.vibe`.
 * Nothing here is interpolated into a shell — it is only joined and read.
 */
export function resolveVibeHome(env: NodeJS.ProcessEnv = process.env): string {
  const configured = (env.VIBE_HOME || "").trim();
  if (!configured) return path.join(homedir(), ".vibe");
  if (configured === "~") return homedir();
  if (configured.startsWith("~/") || configured.startsWith("~\\")) {
    return path.join(homedir(), configured.slice(2));
  }
  // A relative VIBE_HOME is resolved by the CLI against its own cwd; for us the
  // only defensible reading is the absolute path it names.
  return path.resolve(configured);
}

export function resolveVibeEnvPath(env: NodeJS.ProcessEnv = process.env): string {
  return path.join(resolveVibeHome(env), ".env");
}

/** Parses `KEY=VALUE` lines. Comments (`#`), blank lines and `export ` are skipped. */
export function parseVibeEnv(contents: string): Record<string, string> {
  const entries: Record<string, string> = {};
  for (const rawLine of contents.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const withoutExport = line.startsWith("export ") ? line.slice(7).trim() : line;
    const separator = withoutExport.indexOf("=");
    if (separator <= 0) continue;
    const key = withoutExport.slice(0, separator).trim();
    if (!KEY_PATTERN.test(key)) continue;
    let value = withoutExport.slice(separator + 1).trim();
    // Strip one layer of matching quotes, the way a shell would.
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    if (value.length > MAX_VALUE_LENGTH) continue;
    entries[key] = value;
  }
  return entries;
}

/**
 * Reads the CLI's `.env` and returns the Vibe key in it, or `null` when the
 * file (or the key) is absent. Throws only on a file we cannot read, so the
 * caller can distinguish "CLI not installed here" from "no permission".
 */
export function readVibeEnvImport(env: NodeJS.ProcessEnv = process.env): VibeEnvImport | null {
  const envPath = resolveVibeEnvPath(env);
  if (!existsSync(envPath)) return null;

  const buffer = readFileSync(envPath);
  if (buffer.byteLength > MAX_ENV_BYTES) {
    throw new Error(`The Vibe .env at ${envPath} is unexpectedly large; refusing to parse it.`);
  }
  const entries = parseVibeEnv(buffer.toString("utf8"));
  const apiKey = (entries.MISTRAL_API_KEY || "").trim();
  if (!apiKey) return null;
  delete entries.MISTRAL_API_KEY;

  return { apiKey, envPath, vibeHome: resolveVibeHome(env), entries };
}
