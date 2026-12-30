// @vitest-environment node
import { expect, it, vi } from "vitest";
import { POST } from "@/app/api/log-export/destinations/[id]/run/route";

const runSingleLogExport = vi.hoisted(() => vi.fn());
vi.mock("@/lib/logExport/runner", () => ({ runSingleLogExport }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

function runExport() {
  return POST(
    new Request("https://example.org/api/log-export/destinations/daily/run", { method: "POST" }),
    { params: Promise.resolve({ id: "daily" }) }
  );
}

it("returns 404 when the destination no longer exists", async () => {
  runSingleLogExport.mockResolvedValueOnce(null);
  const response = await runExport();
  expect(runSingleLogExport).toHaveBeenLastCalledWith("daily");
  expect(response.status).toBe(404);
  expect(await response.json()).toEqual({ error: "Log export destination not found" });
});

it.each([
  { failure: "Queue full", expected: "Queue full" },
  { failure: undefined, expected: "Failed to run log export" },
])(
  "distinguishes a rejected export from a missing destination with $expected",
  async ({ failure, expected }) => {
    runSingleLogExport.mockRejectedValueOnce(failure);
    const response = await runExport();
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: expected });
  }
);
