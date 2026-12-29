// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { GET as bifrost } from "@/app/api/services/bifrost/status/route";
import { GET as cliproxy } from "@/app/api/services/cliproxy/status/route";
import { GET as llmlingua } from "@/app/api/services/llmlingua/status/route";
import { GET as mux } from "@/app/api/services/mux/status/route";
import { GET as singbox } from "@/app/api/services/singbox/status/route";

const readService = vi.hoisted(() => vi.fn());
vi.mock("@/lib/services/registry", () => ({ getSupervisor: () => null }));
vi.mock("@/lib/db/versionManager", () => ({ getServiceRow: readService }));
vi.mock("@/lib/services/installers/bifrost", () => ({}));
vi.mock("@/lib/services/installers/cliproxy", () => ({}));
vi.mock("@/lib/services/installers/llmlingua", () => ({}));
vi.mock("@/lib/services/installers/mux", () => ({}));
vi.mock("@/lib/services/installers/singbox", () => ({
  getInstalledVersion: async () => null,
  getLatestVersion: async () => null,
  SINGBOX_DEFAULT_PORT: 8080,
}));

describe.each(Object.entries({ bifrost, cliproxy, llmlingua, mux, singbox }))(
  "%s status",
  (service, getStatus) => {
    it.each([new Error("lookup failed"), "lookup failed"])(
      "reports a failed service lookup for %s",
      async (reason) => {
        readService.mockRejectedValueOnce(reason);
        const response = await getStatus();
        expect(readService).toHaveBeenLastCalledWith(service);
        expect(response.status).toBe(500);
        expect(await response.json()).toEqual({
          error: { message: "lookup failed", type: "server_error" },
          requestId: expect.any(String),
        });
      }
    );
  }
);

it("reports absent Singbox runtime fields without a supervisor", async () => {
  readService.mockResolvedValueOnce(null);
  const response = await singbox();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    pid: null,
    startedAt: null,
    health: "unknown",
    adopted: false,
  });
});
