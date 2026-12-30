// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { autoSyncClaudeProfilesFromLiveCatalog } from "@/lib/cli-helper/claudeProfileAutoSync";
import { autoSyncCodexProfilesFromLiveCatalog } from "@/lib/cli-helper/codexProfileAutoSync";
import { loadProfileCatalog } from "@/lib/cli-helper/profileCatalog";
import { ensureCliConfigWriteAllowed, getCliConfigPaths } from "@/shared/services/cliRuntime";
import { isFeatureFlagEnabled } from "@/shared/utils/featureFlags";

vi.mock("@/lib/cli-helper/profileCatalog", () => ({ loadProfileCatalog: vi.fn() }));
vi.mock("@/shared/services/cliRuntime", () => ({
  ensureCliConfigWriteAllowed: vi.fn(),
  getCliConfigPaths: vi.fn(),
}));
vi.mock("@/shared/utils/featureFlags", () => ({ isFeatureFlagEnabled: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
});

for (const [profile, sync] of [
  ["CLAUDE", autoSyncClaudeProfilesFromLiveCatalog],
  ["CODEX", autoSyncCodexProfilesFromLiveCatalog],
] as const) {
  it(`${profile} checks its own opt-in before writes and propagates catalog failure`, async () => {
    const request = new Request("https://example.test");
    vi.mocked(isFeatureFlagEnabled).mockImplementation(
      (key) => key !== `OMNIROUTE_AUTO_SYNC_${profile}_PROFILES`
    );
    expect(await sync(request, "manual")).toEqual({ ok: false, skipped: true, reason: "disabled" });
    expect(ensureCliConfigWriteAllowed).not.toHaveBeenCalled();
    expect(loadProfileCatalog).not.toHaveBeenCalled();
    vi.mocked(isFeatureFlagEnabled).mockReturnValue(true);
    vi.mocked(ensureCliConfigWriteAllowed).mockReturnValue(null);
    const reason = "catalog_http_503";
    vi.mocked(loadProfileCatalog).mockResolvedValue({ ok: false, reason });
    expect(await sync(request, "manual")).toEqual({ ok: false, skipped: true, reason });
    expect(loadProfileCatalog).toHaveBeenCalledWith(request);
    expect(getCliConfigPaths).not.toHaveBeenCalled();
  });
}
