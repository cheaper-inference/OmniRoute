// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/webhooks/route";

const { list, create, audit } = vi.hoisted(() => ({
  list: vi.fn(),
  create: vi.fn(),
  audit: vi.fn(),
}));
vi.mock("@/lib/db/webhooks", () => ({ getWebhooks: list, createWebhook: create }));
vi.mock("@/lib/api/requireManagementAuth", () => ({
  requireManagementAuth: async (): Promise<null> => null,
}));
vi.mock("@/lib/webhookDispatcher", () => ({ encryptMetadata: vi.fn() }));
vi.mock("@/lib/db/encryption", () => ({ isEncryptionEnabled: () => true }));
vi.mock("@/lib/webhooks/audit", () => ({ emitWebhookAuditEvent: audit }));

const url = "http://localhost/api/webhooks";
it("sanitizes the list failure and preserves pagination", async () => {
  list.mockImplementationOnce(() => {
    throw new Error("List unavailable\n    at load (/tmp/example.ts:2:4)");
  });
  const response = await GET(new Request(url + "?limit=5&offset=2"));
  expect(list).toHaveBeenCalledWith({ limit: 5, offset: 2 });
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Error: List unavailable" });
});

it("reports a non-Error creation failure without recording a successful creation", async () => {
  create.mockImplementationOnce(() => {
    throw "Store unavailable";
  });
  const response = await POST(
    new Request(url, {
      method: "POST",
      body: JSON.stringify({ url: "https://example.com/events" }),
    })
  );
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Store unavailable" });
  expect(audit).not.toHaveBeenCalled();
});
