// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/log-export/destinations/route";

const mocks = vi.hoisted(() => ({
  getLogExportDestinations: vi.fn(),
  sanitizeErrorMessage: vi.fn(),
}));
vi.mock("@/lib/db/logExportDestinations", () => mocks);
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@omniroute/open-sse/utils/error", () => mocks);
vi.mock("@/lib/logExport/registry", () => ({}));
vi.mock("@/lib/logExport/secrets", () => ({}));
vi.mock("@/lib/usage/callLogExportSource", () => ({}));
vi.mock("@/lib/logExport/presenter", () => ({}));

const url = "https://example.org/api/log-export/destinations";

it("returns the sanitized listing error without exposing the database message", async () => {
  const failure = new Error("internal");
  mocks.getLogExportDestinations.mockImplementationOnce(() => {
    throw failure;
  });
  mocks.sanitizeErrorMessage.mockReturnValueOnce("Unavailable");
  const response = await GET(new Request(url));
  expect(mocks.sanitizeErrorMessage).toHaveBeenLastCalledWith(failure);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Unavailable" });
});

it("uses the creation fallback when reading the request rejects with a plain object", async () => {
  const failure = { code: "interrupted" };
  const request = new Request(url, { method: "POST" });
  vi.spyOn(request, "json").mockRejectedValueOnce(failure);
  mocks.sanitizeErrorMessage.mockReturnValueOnce("");
  const response = await POST(request);
  expect(mocks.sanitizeErrorMessage.mock.lastCall?.[0]).toBe(failure);
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Failed to create log export destination" });
});
