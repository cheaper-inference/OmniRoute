// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { WebhookDeliveriesPanel } from "@/app/(dashboard)/dashboard/webhooks/components/WebhookDeliveriesPanel";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function showPanel(response: Response) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
  render(<WebhookDeliveriesPanel webhookId="hook" t={(key) => key} />);
}

it("renders a delivery with zero latency", async () => {
  showPanel(
    Response.json({
      deliveries: [
        {
          id: 1,
          event_type: "queued",
          status: "success",
          http_status: 200,
          latency_ms: 0,
          error: null,
          created_at: "2026-01-01T00:00:00Z",
        },
      ],
    })
  );
  expect(await screen.findByText("queued")).toBeTruthy();
  expect(screen.getByText("0ms")).toBeTruthy();
  expect(fetch).toHaveBeenCalledWith("/api/webhooks/hook/deliveries?limit=5");
});

it.each([
  [404, '{"error":"missing"}', "missing"],
  [500, '{"error":42}', "deliveries.loadFailed"],
  [422, '{"error":{"message":"Invalid destination"}}', "Invalid destination"],
  [500, '{"error":false}', "deliveries.loadFailed"],
  [503, "not JSON", "deliveries.loadFailed"],
  [200, '{"deliveries":{}}', "deliveries.empty"],
] as const)("handles %s with %s", async (status, body, expected) => {
  showPanel(new Response(body, { status }));
  expect(await screen.findByText(expected)).toBeTruthy();
});
