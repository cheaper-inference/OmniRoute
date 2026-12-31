// @vitest-environment node
import { expect, it, vi } from "vitest";
vi.mock("@/lib/db/core", () => ({
  isCloud: false,
  isBuildPhase: false,
  getDbInstance: () => {
    throw "storage unavailable";
  },
}));

it("retains in-memory proxy events after failed persistence and still clears them on request", async () => {
  vi.useFakeTimers();
  vi.stubEnv("QUOTA_STORE_DRIVER", "memory");
  vi.stubEnv("QUOTA_STORE_REDIS_URL", "");
  const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
  try {
    const logs = await import("@/lib/proxyLogger");
    logs.logProxyEvent({ provider: "example" });
    logs.flushProxyLogsSync();
    expect(logs.getProxyLogs()).toMatchObject([{ provider: "example" }]);
    logs.clearProxyLogs();
    expect(logs.getProxyLogs()).toEqual([]);
    for (const operation of ["load from DB", "write proxy log batch to disk", "clear DB"]) {
      expect(warn).toHaveBeenCalledWith(
        `[proxyLogger] Failed to ${operation}:`,
        "storage unavailable"
      );
    }
  } finally {
    warn.mockRestore();
    vi.unstubAllEnvs();
    vi.useRealTimers();
  }
});
