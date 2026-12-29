import { ensureCliConfigWriteAllowed } from "../../shared/services/cliRuntime";
import { isFeatureFlagEnabled } from "../../shared/utils/featureFlags";

export type SyncResult =
  | {
      ok: true;
      written: number;
      skipped: number;
      reason: string;
    }
  | {
      ok: false;
      skipped: true;
      reason: string;
    };

// Each profile writer is opt-in. Check the write guard before fetching the catalog.
export function profileSyncBlockReason(
  flag: "OMNIROUTE_AUTO_SYNC_CLAUDE_PROFILES" | "OMNIROUTE_AUTO_SYNC_CODEX_PROFILES"
): string | null {
  if (!isFeatureFlagEnabled(flag)) return "disabled";
  return ensureCliConfigWriteAllowed();
}
