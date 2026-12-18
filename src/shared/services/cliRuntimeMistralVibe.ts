// Mistral Vibe runtime-detection metadata extracted from cliRuntime.ts to keep
// that frozen file under its file-size ratchet cap (config/quality/file-size-baseline.json).
// Untyped on purpose, like cliRuntimeGrokBuild.ts / cliRuntimeWhyCodes.ts.

import path from "node:path";
import { resolveVibeHome } from "@/lib/oauth/utils/vibeAuthImport";

/**
 * Mistral Vibe honours `VIBE_HOME` (default `~/.vibe`). `paths.config` is a
 * getter so env overrides in tests take effect without a module reload, and
 * `getCliConfigPaths()` passes the absolute path through unchanged.
 */
export const MISTRAL_VIBE_RUNTIME_ENTRY = {
  defaultCommand: "vibe",
  envBinKey: "CLI_MISTRAL_VIBE_BIN",
  requiresBinary: true,
  healthcheckTimeoutMs: 8000,
  paths: {
    get config() {
      return path.join(resolveVibeHome(), "config.toml");
    },
  },
};
