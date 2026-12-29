// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { GET, PUT, DELETE } from "@/app/api/webhooks/[id]/route";

const { read, update, encrypt, audit } = vi.hoisted(() => ({
  read: vi.fn(),
  update: vi.fn(),
  encrypt: vi.fn(),
  audit: vi.fn(),
}));
vi.mock("@/lib/db/webhooks", () => ({
  getWebhook: read,
  updateWebhook: update,
  deleteWebhook: vi.fn(),
}));
vi.mock("@/lib/api/requireManagementAuth", () => ({
  requireManagementAuth: async (): Promise<null> => null,
}));
vi.mock("@/lib/webhookDispatcher", () => ({ encryptMetadata: encrypt }));
vi.mock("@/lib/db/encryption", () => ({ isEncryptionEnabled: () => true }));
vi.mock("@/lib/webhooks/audit", () => ({ emitWebhookAuditEvent: audit }));

const url = "http://localhost/api/webhooks/example";
const context = { params: Promise.resolve({ id: "example" }) };
beforeEach(() => {
  vi.clearAllMocks();
  read.mockReturnValue({ id: "example", kind: "custom" });
  update.mockReturnValue({ id: "example", enabled: false });
  encrypt.mockReturnValue("encoded");
});
it.each([
  { input: { enabled: false }, patch: { enabled: false } },
  {
    input: { enabled: false, metadata: { channel: "news" } },
    patch: { enabled: false, metadataEncrypted: "encoded" },
  },
])("updates only supplied fields for $input", async ({ input, patch }) => {
  const response = await PUT(
    new Request(url, { method: "PUT", body: JSON.stringify(input) }),
    context
  );
  expect(response.status).toBe(200);
  expect(update.mock.calls).toStrictEqual([["example", patch]]);
  if (input.metadata) expect(encrypt).toHaveBeenCalledWith(input.metadata);
  else expect(encrypt).not.toHaveBeenCalled();
  expect(audit).toHaveBeenCalledOnce();
});
it.each([
  { method: "GET", handler: GET },
  { method: "PUT", handler: PUT },
  { method: "DELETE", handler: DELETE },
])("sanitizes $method lookup failures before any mutation", async ({ method, handler }) => {
  read.mockImplementationOnce(() => {
    throw "Unavailable\n    at read (/tmp/example.ts:2:4)";
  });
  const response = await handler(
    new Request(url, { method, body: method === "PUT" ? "{}" : undefined }),
    context
  );
  expect(response.status).toBe(500);
  expect(await response.json()).toEqual({ error: "Unavailable" });
  expect(update).not.toHaveBeenCalled();
  expect(audit).not.toHaveBeenCalled();
});
