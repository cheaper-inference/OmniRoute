// @vitest-environment node
import { expect, it, vi } from "vitest";

import { PUT } from "@/app/api/settings/tier-config/route";
import { loadTierConfig, saveTierConfig } from "@/lib/db/tierConfig";
import { setTierConfig } from "@omniroute/open-sse/services/tierResolver";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/tierConfig", () => ({ loadTierConfig: vi.fn(), saveTierConfig: vi.fn() }));
vi.mock("@omniroute/open-sse/services/tierResolver", () => ({ setTierConfig: vi.fn() }));

it.each(["{", "null", JSON.stringify({ provider: "example", tier: ["free"] })])(
  "rejects invalid tier input %s before accessing storage or updating the cache",
  async (body) => {
    const response = await PUT(
      new Request("http://localhost/api/settings/tier-config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body,
      })
    );
    expect(response.status).toBe(400);
    expect(loadTierConfig).not.toHaveBeenCalled();
    expect(saveTierConfig).not.toHaveBeenCalled();
    expect(setTierConfig).not.toHaveBeenCalled();
  }
);
