// @vitest-environment node
import { expect, it, vi } from "vitest";
import { POST } from "@/app/api/oauth/[provider]/import-export/route";

const mocks = vi.hoisted(() => ({ finalizeTokens: vi.fn(), persistOAuthConnection: vi.fn() }));
vi.mock("@/lib/oauth/providers", () => ({ finalizeTokens: mocks.finalizeTokens }));
vi.mock("@/lib/oauth/connectionPersistence", () => ({
  persistOAuthConnection: mocks.persistOAuthConnection,
}));
vi.mock("@/lib/oauth/pasteCredentials", () => ({
  PASTE_CREDENTIAL_PROVIDERS: new Set(["sample"]),
}));
vi.mock("@/lib/oauth/constants/oauth", () => ({}));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: () => null }));
vi.mock("@/lib/oauth/accountExport", () => ({ normalizeImportRecord: () => ({ tokens: {} }) }));

it("reports each missing or malformed identity without writing any records", async () => {
  const identities = [{}, { email: "   " }, { email: 42 }, { email: ["private@example.org"] }];
  for (const identity of identities) mocks.finalizeTokens.mockResolvedValueOnce(identity);
  const response = await POST(
    new Request("https://example.org/api/oauth/sample/import-export", {
      method: "POST",
      body: JSON.stringify(identities.map(() => ({}))),
    }),
    { params: Promise.resolve({ provider: "sample" }) }
  );
  expect(mocks.finalizeTokens).toHaveBeenCalledTimes(identities.length);
  expect(mocks.persistOAuthConnection).not.toHaveBeenCalled();
  const body = await response.json();
  expect(body).toMatchObject({ success: false, total: 4, failed: 4, imported: 0 });
  expect(body.results).toEqual(
    identities.map((_, index) => ({
      index,
      ok: false,
      error: "Failed to import account. Check credentials and provider availability.",
    }))
  );
});
