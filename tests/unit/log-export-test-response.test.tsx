// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/log-export/destinations/[id]/test/route";

const mocks = vi.hoisted(() => ({ getLogExportDestination: vi.fn(), probe: vi.fn() }));
vi.mock("@/lib/db/logExportDestinations", () => ({
  getLogExportDestination: mocks.getLogExportDestination,
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@/lib/logExport/runner", () => ({
  createClientForDestination: () => ({ test: mocks.probe }),
}));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

beforeEach(() => {
  vi.clearAllMocks();
});
function probe() {
  return POST(
    new Request("https://example.org/api/log-export/destinations/sample/test", { method: "POST" }),
    { params: Promise.resolve({ id: "sample" }) }
  );
}

it("returns 404 without probing a missing destination", async () => {
  mocks.getLogExportDestination.mockReturnValueOnce(null);
  const response = await probe();
  expect(response.status).toBe(404);
  expect(mocks.probe).not.toHaveBeenCalled();
});

it("reports a rejected probe as a sanitized inline result", async () => {
  mocks.getLogExportDestination.mockReturnValueOnce({ id: "sample" });
  mocks.probe.mockRejectedValueOnce("Unavailable\n    at probe (/srv/app/client.ts:13:7)");
  const response = await probe();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ ok: false, detail: "Unavailable" });
});
