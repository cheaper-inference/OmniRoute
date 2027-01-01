// @vitest-environment node
import { expect, it, vi } from "vitest";

import { GET, POST } from "@/app/api/settings/proxies/egress/route";
import {
  diagnoseAllEgressIps,
  getRecentEgressSharingSummary,
  validateProxyPool,
} from "@/lib/proxyEgress";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/proxyEgress", () => ({
  diagnoseAllEgressIps: vi.fn(),
  getRecentEgressSharingSummary: vi.fn(),
  validateProxyPool: vi.fn(),
}));

const url = "http://localhost/api/settings/proxies/egress";

it("returns the diagnostic fallback when a rejection has no message", async () => {
  vi.mocked(diagnoseAllEgressIps).mockRejectedValueOnce(null);
  const response = await GET(new Request(url));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { type: "server_error", message: "Failed to diagnose egress IPs" },
  });
});

it("preserves the summary failure status and removes the stack from the response", async () => {
  vi.mocked(getRecentEgressSharingSummary).mockRejectedValueOnce({
    status: 503,
    message: "Summary unavailable\n    at read (/tmp/summary.ts:1:2)",
  });
  const response = await GET(new Request(url));
  expect(response.status).toBe(503);
  expect(await response.json()).toMatchObject({ error: { message: "Summary unavailable" } });
});

it("returns the pool fallback when validation rejects without a message", async () => {
  vi.mocked(validateProxyPool).mockRejectedValueOnce({});
  const response = await POST(new Request(url, { method: "POST" }));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { type: "server_error", message: "Failed to validate proxy pool" },
  });
});
