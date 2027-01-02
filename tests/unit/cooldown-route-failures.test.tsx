// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import { GET, POST } from "@/app/api/resilience/cooldowns/route";
import {
  clearConnectionCooldowns,
  listConnectionCooldowns,
} from "@/lib/resilience/cooldownManager";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/resilience/cooldownManager", () => ({
  listConnectionCooldowns: vi.fn(),
  clearConnectionCooldowns: vi.fn(),
}));

const url = "https://example.test/api/resilience/cooldowns";

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
});

it("removes the stack trace from a failed cooldown listing", async () => {
  vi.mocked(listConnectionCooldowns).mockRejectedValueOnce(
    new Error("Listing failed\n    at read (/tmp/internal-cooldowns.ts:12:8)")
  );
  const response = await GET(new Request(url));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({ error: { message: "Error: Listing failed" } });
});

it("reports a string rejection from clearing cooldowns as an error response", async () => {
  vi.mocked(clearConnectionCooldowns).mockRejectedValueOnce("Storage unavailable");
  const response = await POST(
    new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ connectionIds: ["fixture"] }),
    })
  );
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({ error: { message: "Storage unavailable" } });
});
