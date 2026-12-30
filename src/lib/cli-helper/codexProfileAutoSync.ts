import path from "node:path";
import { getCliConfigPaths } from "../../shared/services/cliRuntime";
import { loadProfileCatalog } from "./profileCatalog";
import { profileSyncBlockReason, type SyncResult } from "./profileAutoSync";

export async function autoSyncCodexProfilesFromLiveCatalog(
  request: Request,
  reason: string
): Promise<SyncResult> {
  const blocked = profileSyncBlockReason("OMNIROUTE_AUTO_SYNC_CODEX_PROFILES");
  if (blocked) return { ok: false, skipped: true, reason: blocked };

  const catalog = await loadProfileCatalog(request);
  if (catalog.ok === false) {
    return { ok: false, skipped: true, reason: catalog.reason };
  }
  const { models } = catalog;
  const codexPaths = getCliConfigPaths("codex");
  if (!codexPaths?.config) {
    return { ok: false, skipped: true, reason: "codex_config_path_unavailable" };
  }
  const codexHome = path.dirname(codexPaths.config);

  // Reuse the CLI generator so automatic sync and `omniroute setup-codex`
  // stay behaviorally identical.
  // @ts-ignore - bin CLI modules are shipped as ESM JavaScript, without TS declarations.
  const { syncCodexProfilesFromModels } = await import("../../../bin/cli/commands/setup-codex.mjs");
  const result = await syncCodexProfilesFromModels(models, { codexHome });

  return {
    ok: true,
    written: result.written,
    skipped: result.skipped,
    reason,
  };
}
