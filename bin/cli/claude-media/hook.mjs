// A command hook runs under plain Node, including from an installed node_modules.
// Resolve the shipped TS loader here and ignore the current project's tsconfig.
import { tsImport } from "tsx/esm/api";
import { t } from "../i18n.mjs";

let output;
try {
  const { runHook } = await tsImport("./hook.ts", { parentURL: import.meta.url, tsconfig: false });
  output = await runHook();
} catch {
  process.stderr.write(
    `[${new Date().toISOString()}] [ERROR] [omni-media] code=hook_unavailable\n`
  );
  output = { decision: "block", reason: t("media.native_media_client_incompatible") };
}
process.stdout.write(JSON.stringify(output) + "\n");
