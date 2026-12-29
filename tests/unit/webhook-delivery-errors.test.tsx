// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/webhooks/[id]/deliveries/route";

const mocks = vi.hoisted(() => ({ getDeliveries: vi.fn(), sanitizeErrorMessage: vi.fn() }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: (): null => null }));
vi.mock("@/lib/db/webhooks", () => ({ getWebhook: () => ({ id: "hook" }) }));
vi.mock("@/lib/db/webhookDeliveries", () => ({ getDeliveries: mocks.getDeliveries }));
vi.mock("@omniroute/open-sse/utils/error", () => ({
  sanitizeErrorMessage: mocks.sanitizeErrorMessage,
}));

it.each([
  { thrown: new Error("internal"), sanitized: "Unavailable", expected: "Unavailable" },
  { thrown: { code: "offline" }, sanitized: "", expected: "Failed to fetch deliveries" },
])(
  "returns a safe delivery failure message of $expected",
  async ({ thrown, sanitized, expected }) => {
    mocks.getDeliveries.mockImplementationOnce(() => {
      throw thrown;
    });
    mocks.sanitizeErrorMessage.mockReturnValueOnce(sanitized);
    const response = await GET(
      new Request("https://example.org/api/webhooks/hook/deliveries?limit=999"),
      { params: Promise.resolve({ id: "hook" }) }
    );
    expect(mocks.getDeliveries).toHaveBeenLastCalledWith("hook", 100);
    expect(mocks.sanitizeErrorMessage.mock.lastCall?.[0]).toBe(thrown);
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: expected });
  }
);
