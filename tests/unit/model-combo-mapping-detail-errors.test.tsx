// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { GET, PUT, DELETE } from "@/app/api/model-combo-mappings/[id]/route";

const db = vi.hoisted(() => ({
  getModelComboMappingById: vi.fn(),
  updateModelComboMapping: vi.fn(),
  deleteModelComboMapping: vi.fn(),
}));
vi.mock("@/lib/db/modelComboMappings", () => db);
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
afterEach(() => {
  vi.restoreAllMocks();
});

it.each([
  {
    method: "GET",
    handler: GET,
    query: db.getModelComboMappingById,
    action: "get",
    failure: new Error("internal"),
  },
  {
    method: "PUT",
    handler: PUT,
    query: db.updateModelComboMapping,
    action: "update",
    failure: { code: "offline" },
  },
  {
    method: "DELETE",
    handler: DELETE,
    query: db.deleteModelComboMapping,
    action: "delete",
    failure: "internal",
  },
])(
  "$method logs the original failure and returns only the public mapping error",
  async ({ method, handler, query, action, failure }) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    query.mockRejectedValueOnce(failure);
    const response = await handler(
      new Request("https://example.org/api/model-combo-mappings/42", {
        method,
        body: method === "PUT" ? JSON.stringify({ enabled: false }) : undefined,
      }),
      { params: Promise.resolve({ id: "42" }) }
    );
    expect(query.mock.lastCall?.[0]).toBe("42");
    expect(log.mock.lastCall?.[1]).toBe(failure);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: `Failed to ${action} mapping` });
  }
);
