// @vitest-environment node
import { expect, it, vi } from "vitest";
import { POST } from "@/app/api/oauth/kiro/api-key/route";

const db = vi.hoisted(() => ({
  createProviderConnection: vi.fn(),
  updateProviderConnection: vi.fn(),
  getProviderConnections: () => [],
  isCloudEnabled: () => false,
}));
const findMatch = vi.hoisted(() => vi.fn());
vi.mock("@/models", () => db);
vi.mock("@/lib/oauth/kiroConnectionIdentity", () => ({ findKiroConnectionByIdentity: findMatch }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@/lib/oauth/services/kiro", () => ({
  KiroService: class {
    validateApiKey() {
      return { region: "auto" };
    }
    extractEmailFromJWT() {
      return null;
    }
  },
}));
vi.mock("@/lib/cloudSync", () => ({}));
vi.mock("@/shared/utils/machineId", () => ({}));
vi.mock("@/app/api/oauth/kiro/import/route", () => ({}));

it.each([
  { operation: "create", match: null, save: db.createProviderConnection, email: null },
  {
    operation: "update",
    match: { id: "row" },
    save: db.updateProviderConnection,
    email: "sample@example.org",
  },
])(
  "limits the $operation response to the persisted connection summary",
  async ({ match, save, email }) => {
    findMatch.mockReturnValueOnce(match);
    const summary = { id: "row", provider: "kiro", email };
    save.mockResolvedValueOnce({
      ...summary,
      providerSpecificData: { internal: true },
      apiKey: "private-fixture",
    });
    const response = await POST(
      new Request("https://example.org/api/oauth/kiro/api-key", {
        method: "POST",
        body: JSON.stringify({ apiKey: "fixture" }),
      })
    );
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, connection: summary });
  }
);
