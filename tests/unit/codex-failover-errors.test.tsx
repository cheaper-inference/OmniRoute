// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { markCodexScopeRateLimited } from "../../open-sse/handlers/chatCore/codexFailover.ts";

const persist = vi.hoisted(() => vi.fn());
vi.mock("../../open-sse/services/codexAccount/index.ts", () => ({
  persistCodexChildCooldown: persist,
}));

afterEach(() => {
  vi.restoreAllMocks();
  persist.mockReset();
});

it.each([
  [new Error("store unavailable"), "store unavailable"],
  ["write failed", "write failed"],
  [null, "null"],
] as const)(
  "keeps existing connection data when persistence rejects with %o",
  async (failure, message) => {
    const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
    persist.mockRejectedValueOnce(failure);
    const existing = { region: "west" };
    const credentials = { connectionId: "test-id", providerSpecificData: existing };
    await markCodexScopeRateLimited({
      failedConnectionId: "test-id",
      model: "test-model",
      rateLimitedUntil: "2030-01-01T00:00:00Z",
      credentials,
    });
    expect(credentials.providerSpecificData).toBe(existing);
    expect(warn).toHaveBeenCalledExactlyOnceWith(
      `[codex] scope cooldown persist failed for test-id: ${message}`
    );
  }
);
