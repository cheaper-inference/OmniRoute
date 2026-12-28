// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/log-export/status/route";

const registry = vi.hoisted(() => ({ listJobs: vi.fn(), getRuns: vi.fn() }));
vi.mock("@/lib/jobRegistry", () => ({ getJobRegistry: () => registry }));
vi.mock("@/lib/jobs/logExportJob", () => ({ LOG_EXPORT_JOB_ID: "export" }));
vi.mock("@/lib/db/logExportDestinations", () => ({ getLogExportDestinations: () => [] }));
vi.mock("@/lib/logExport/presenter", () => ({ toDestinationView: vi.fn() }));
vi.mock("@/lib/usage/callLogExportSource", () => ({ getMaxCallLogRowId: () => 7 }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

beforeEach(() => {
  vi.clearAllMocks();
});

const readStatus = () => GET(new Request("https://example.org/api/log-export/status"));

it("returns the backlog without looking up runs when the scheduler has no export job", async () => {
  registry.listJobs.mockReturnValueOnce([]);
  const response = await readStatus();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    job: null,
    runs: [],
    destinations: [],
    maxCallLogRowId: 7,
  });
  expect(registry.getRuns).not.toHaveBeenCalled();
});

it("returns a status error instead of partial data when the run history lookup throws null", async () => {
  registry.listJobs.mockReturnValueOnce([{ id: "export" }]);
  registry.getRuns.mockImplementationOnce(() => {
    throw null;
  });
  const response = await readStatus();
  expect(registry.getRuns).toHaveBeenCalledWith("export", 20);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Failed to read log export status" });
});
