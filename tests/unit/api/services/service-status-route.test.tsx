// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { GET as dario } from "@/app/api/services/dario/status/route";
import { GET as openwa } from "@/app/api/services/openwa/status/route";

const { getSupervisor, getServiceRow } = vi.hoisted(() => ({
  getSupervisor: vi.fn(),
  getServiceRow: vi.fn(),
}));
vi.mock("@/lib/services/registry", () => ({ getSupervisor }));
vi.mock("@/lib/db/versionManager", () => ({ getServiceRow }));
vi.mock("@/lib/services/installers/dario", () => ({
  DARIO_DEFAULT_PORT: 4100,
  getInstalledVersion: async () => "1",
  getLatestVersion: async () => "2",
}));
vi.mock("@/lib/services/installers/openwa", () => ({
  OPENWA_DEFAULT_PORT: 4200,
  getInstalledVersion: async () => null,
  getLatestVersion: async () => "3",
}));

beforeEach(() => {
  getSupervisor.mockReset();
  getServiceRow.mockReset();
});

it.each([
  ["dario", dario, 4100],
  ["openwa", openwa, 4200],
] as const)("uses %s defaults without live or saved status", async (tool, get, port) => {
  const response = await get();
  expect(response.status).toBe(200);
  expect(await response.json()).toMatchObject({
    tool,
    port,
    state: "unknown",
    health: "unknown",
    autoStart: false,
    adopted: false,
    autoRestartAdopted: false,
  });
  expect(getSupervisor).toHaveBeenCalledWith(tool);
  expect(getServiceRow).toHaveBeenCalledWith(tool);
});

it("prefers live status and compares installed versions", async () => {
  getServiceRow.mockResolvedValue({ status: "stopped", port: 5000, autoStart: true });
  getSupervisor.mockReturnValue({
    getStatus: () => ({ state: "running", port: 5100, pid: 42, adopted: true }),
  });
  expect(await (await dario()).json()).toMatchObject({
    state: "running",
    port: 5100,
    pid: 42,
    adopted: true,
    autoStart: true,
    installedVersion: "1",
    latestVersion: "2",
    updateAvailable: true,
  });
});
it("displays the stored version without inferring an available update", async () => {
  getServiceRow.mockResolvedValue({ status: "stopped", port: 5000, installedVersion: "1" });
  expect(await (await openwa()).json()).toMatchObject({
    state: "stopped",
    port: 5000,
    installedVersion: "1",
    latestVersion: "3",
    updateAvailable: false,
  });
});
