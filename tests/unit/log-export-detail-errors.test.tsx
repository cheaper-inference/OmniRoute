// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET, PUT, DELETE } from "@/app/api/log-export/destinations/[id]/route";
const mocks = vi.hoisted(() => ({ get: vi.fn(), remove: vi.fn(), sanitize: vi.fn() }));
vi.mock("@/lib/db/logExportDestinations", () => ({
  getLogExportDestination: mocks.get,
  deleteLogExportDestination: mocks.remove,
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@omniroute/open-sse/utils/error", () => ({ sanitizeErrorMessage: mocks.sanitize }));
vi.mock("@/lib/logExport/registry", () => ({}));
vi.mock("@/lib/logExport/secrets", () => ({}));
vi.mock("@/lib/logExport/presenter", () => ({}));

it.each([
  { method: "GET", handler: GET, query: mocks.get, action: "read", failure: new Error("internal") },
  { method: "PUT", handler: PUT, query: mocks.get, action: "update", failure: { code: "offline" } },
  { method: "DELETE", handler: DELETE, query: mocks.remove, action: "delete", failure: "internal" },
])(
  "$method uses a destination-specific fallback when sanitization returns no text",
  async ({ method, handler, query, action, failure }) => {
    query.mockImplementationOnce(() => {
      throw failure;
    });
    mocks.sanitize.mockReturnValueOnce("");
    const response = await handler(
      new Request("https://example.org/api/log-export/destinations/42", { method }),
      { params: Promise.resolve({ id: "42" }) }
    );
    expect(query.mock.lastCall?.[0]).toBe("42");
    expect(mocks.sanitize.mock.lastCall?.[0]).toBe(failure);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: `Failed to ${action} log export destination` });
  }
);
