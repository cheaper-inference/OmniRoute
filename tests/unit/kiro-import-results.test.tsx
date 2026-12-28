// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/oauth/kiro/import/route";

const createProviderConnection = vi.hoisted(() => vi.fn());
vi.mock("@/models", () => ({
  createProviderConnection,
  getProviderConnections: () => [],
  resolveProxyForProvider: () => null,
  isCloudEnabled: () => false,
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@/lib/oauth/services/kiro", () => ({
  KiroService: class {
    validateImportToken() {
      return { expiresIn: 60 };
    }
    extractEmailFromJWT() {
      return null;
    }
  },
}));
vi.mock("@/lib/cloudSync", () => ({}));
vi.mock("@/shared/utils/machineId", () => ({}));
vi.mock("@omniroute/open-sse/utils/proxyFetch.ts", () => ({
  runWithProxyContext: (_: unknown, run: () => unknown) => run(),
}));
vi.mock(
  "@omniroute/open-sse/utils/error",
  () => import("@omniroute/open-sse/utils/errorSanitization")
);

afterEach(() => {
  vi.restoreAllMocks();
});

function submit() {
  return POST(
    new Request("https://example.org/api/oauth/kiro/import", {
      method: "POST",
      body: JSON.stringify({ refreshToken: "fixture" }),
    })
  );
}

it("returns the stored summary and keeps optional metadata out of the response", async () => {
  const summary = { id: "sample", provider: "kiro", email: null };
  createProviderConnection.mockResolvedValueOnce({
    ...summary,
    providerSpecificData: { internal: true },
  });
  const response = await submit();
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ success: true, connection: summary });
});
it.each([
  { failure: "Unavailable\n    at save (/srv/store.ts:8:3)", expected: "Unavailable" },
  { failure: null, expected: "Internal server error" },
])(
  "renders $expected when storage rejects with a non-Error value",
  async ({ failure, expected }) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    createProviderConnection.mockRejectedValueOnce(failure);
    const response = await submit();
    expect(log.mock.lastCall?.[1]).toBe(failure);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: expected });
  }
);
