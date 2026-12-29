// @vitest-environment node
import { expect, it, vi } from "vitest";
import { getModelCatalogAuthRejection } from "@/app/api/v1/models/catalogRequest";

vi.mock("@/shared/utils/apiAuth", async () => ({
  ...(await import("@/shared/utils/credentialSurface")),
  isAuthRequired: () => true,
  isDashboardSessionAuthenticated: () => false,
  isLoopbackRequest: () => false,
}));
vi.mock("@/sse/services/auth", () => ({ extractApiKey: () => null }));
vi.mock("@/server/cors/origins", () => ({ credentialRejectionCorsHeaders: () => ({}) }));

it.each([true, "false", 0, null, undefined])(
  "keeps the catalog protected when requireAuthForModels is %j",
  async (value) => {
    const rejection = await getModelCatalogAuthRejection(
      new Request("https://example.org/v1/models"),
      { requireAuthForModels: value },
      { "Cache-Control": "no-store" }
    );
    expect(rejection?.status).toBe(401);
    expect(rejection?.headers.get("Cache-Control")).toBe("no-store");
    expect(await rejection?.json()).toEqual({
      error: {
        message: "Authentication required",
        type: "invalid_api_key",
        code: "invalid_api_key",
      },
    });
  }
);
