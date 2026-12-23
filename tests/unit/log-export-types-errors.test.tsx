// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/log-export/types/route";

const describeTypes = vi.hoisted(() => vi.fn());
vi.mock("@/lib/logExport/registry", () => ({ describeLogExportDestinationTypes: describeTypes }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

it.each([
  {
    failure: new Error("Registry unavailable\n    at loadTypes (/srv/app/registry.ts:42:1)"),
    expected: "Error: Registry unavailable",
  },
  { failure: "", expected: "Failed to list log export destination types" },
])("returns a public descriptor error of $expected", async ({ failure, expected }) => {
  describeTypes.mockImplementationOnce(() => {
    throw failure;
  });
  const response = await GET(new Request("https://example.org/api/log-export/types"));
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: expected });
});
