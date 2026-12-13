import { join } from "node:path";
import { build } from "esbuild";

// A plain Node controller cannot import .ts under node_modules. Bundle local
// dependencies too, so serving a request never starts a compiler subprocess.
export async function buildScheduledClaude(root: string, destination: string) {
  console.info(new Date().toISOString(), "INFO", "Bundling the local schedule adapter");
  await build({
    absWorkingDir: root,
    entryPoints: ["bin/cli/launch/scheduledClaude.ts"],
    outfile: join(destination, "scheduled-claude.mjs"),
    bundle: true,
    target: "node22",
    format: "esm",
    platform: "node",
    packages: "external",
    logLevel: "silent",
  });
}
