// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/model-combo-mappings/route";

const createMapping = vi.hoisted(() => vi.fn());
vi.mock("@/lib/api/requireManagementAuth", () => ({
  requireManagementAuth: async (): Promise<null> => null,
}));
vi.mock("@/lib/db/modelComboMappings", () => ({
  createModelComboMapping: createMapping,
  getModelComboMappings: vi.fn(),
}));

afterEach(() => {
  vi.restoreAllMocks();
  createMapping.mockReset();
});

it.each([new Error("storage unavailable"), "write failed"])(
  "logs a rejected mapping write without exposing the cause (%s)",
  async (reason) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    createMapping.mockRejectedValueOnce(reason);
    const request = new Request("http://localhost/api/model-combo-mappings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ pattern: "  sample-*  ", comboId: "example" }),
    });

    const response = await POST(request);

    expect(createMapping).toHaveBeenCalledWith({
      pattern: "sample-*",
      comboId: "example",
      priority: 0,
      enabled: true,
      description: "",
    });
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Failed to create model-combo mapping" });
    expect(log).toHaveBeenCalledOnce();
    expect(log.mock.calls[0][1]).toBe(reason);
  }
);
