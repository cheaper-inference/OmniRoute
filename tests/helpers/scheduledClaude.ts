import { cpSync, symlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildScheduledClaude } from "../../scripts/build/scheduledClaude.ts";

// Only the installed entry point and production dependencies are available
// to the host. A symlink to the checkout would hide Node's node_modules rules.
export async function installController(folder: string) {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const pkg = join(folder, "node_modules", "omniroute");
  await buildScheduledClaude(root, join(pkg, "dist"));
  cpSync(join(root, "package.json"), join(pkg, "package.json"));
  for (const dependency of ["cron-parser", "zod"]) {
    symlinkSync(
      join(root, "node_modules", dependency),
      join(folder, "node_modules", dependency),
      "junction"
    );
  }
  const script = join(folder, "controller.mjs");
  cpSync(join(root, "tests/fixtures/cli/scheduledClaudeHost.mjs"), script);
  return script;
}
