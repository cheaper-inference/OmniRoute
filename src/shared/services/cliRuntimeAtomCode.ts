// AtomCode runtime-detection metadata, kept out of cliRuntime.ts because that file is under a
// file-size ratchet cap (config/quality/file-size-baseline.json).

import path from "node:path";
import { parse as parseToml } from "smol-toml";

/**
 * AtomCode keeps `config.toml` in `ATOMCODE_HOME`, default `~/.atomcode`. `paths.config` is a
 * getter so the env is read per call. A relative ATOMCODE_HOME resolves against the client's cwd,
 * which is unknown here: use the default, which getCliConfigPaths() joins to the CLI config home.
 */
export const ATOMCODE_RUNTIME_ENTRY = {
  defaultCommand: "atomcode",
  envBinKey: "CLI_ATOMCODE_BIN",
  requiresBinary: true,
  healthcheckTimeoutMs: 8000,
  paths: {
    get config() {
      const home = process.env.ATOMCODE_HOME || "";
      return path.isAbsolute(home) ? path.join(home, "config.toml") : ".atomcode/config.toml";
    },
  },
};

/**
 * The base URL of the `omniroute` entry in an AtomCode config.toml, or null without one. AtomCode
 * reads `[provider_accounts.<id>]` and the older `[providers.<id>]`. Throws on invalid TOML.
 */
export function readAtomCodeOmniRouteBaseUrl(content: string): string | null {
  const config = parseToml(content) as Record<
    string,
    { omniroute?: { base_url?: unknown } } | undefined
  >;
  const baseUrl =
    config.provider_accounts?.omniroute?.base_url ?? config.providers?.omniroute?.base_url;
  return typeof baseUrl === "string" ? baseUrl : null;
}
