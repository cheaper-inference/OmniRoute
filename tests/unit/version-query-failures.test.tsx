// @vitest-environment node
import { afterEach, describe, expect, it, vi } from "vitest";
import { GET as checkUpdate } from "@/app/api/version-manager/check-update/route";
import { GET as status } from "@/app/api/version-manager/status/route";

const { getLatestVersion, getVersionManagerStatus } = vi.hoisted(() => ({
  getLatestVersion: vi.fn(),
  getVersionManagerStatus: vi.fn(),
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/services/installers/cliproxy", () => ({
  getInstalledVersion: async () => "1.0.0",
  getLatestVersion,
}));
vi.mock("@/lib/db/versionManager", () => ({ getVersionManagerStatus }));
vi.mock("@/lib/services/registry", () => ({}));

afterEach(() => {
  vi.restoreAllMocks();
});

describe.each([
  {
    path: "check-update",
    get: checkUpdate,
    lookup: getLatestVersion,
    fallback: "Failed to check for updates",
  },
  {
    path: "status",
    get: status,
    lookup: getVersionManagerStatus,
    fallback: "Failed to get status",
  },
])("version manager $path", ({ path, get, lookup, fallback }) => {
  it.each([new Error("lookup failed"), "internal detail"])(
    "handles a rejected query for %s",
    async (reason) => {
      const log = vi.spyOn(console, "error").mockImplementation(() => {});
      lookup.mockRejectedValueOnce(reason);
      const response = await get(new Request("http://localhost/api/version-manager/" + path));
      const message = reason instanceof Error ? "lookup failed" : fallback;
      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({ error: message });
      expect(log).toHaveBeenCalledWith("[version-manager] " + path + " error:", message);
    }
  );
});
