// @vitest-environment node
import { expect, it, vi } from "vitest";

import { POST } from "@/app/api/context/rtk/import/route";
import { loadRtkFilters } from "@omniroute/open-sse/services/compression/engines/rtk/filterLoader";
import {
  installGlobalRtkTomlV1,
  RtkTomlCompatibilityError,
} from "@omniroute/open-sse/services/compression/engines/rtk/tomlCompatibility";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@omniroute/open-sse/services/compression/engines/rtk/filterLoader", () => ({
  loadRtkFilters: vi.fn(),
}));
vi.mock(
  import("@omniroute/open-sse/services/compression/engines/rtk/tomlCompatibility"),
  async (original) => ({ ...(await original()), installGlobalRtkTomlV1: vi.fn() })
);

async function failedInstall(failure: unknown) {
  vi.mocked(installGlobalRtkTomlV1).mockImplementationOnce(() => {
    throw failure;
  });
  const response = await POST(
    new Request("http://localhost/api/context/rtk/import", {
      method: "POST",
      body: JSON.stringify({ action: "install", content: "schema_version = 1" }),
    })
  );
  expect(loadRtkFilters).not.toHaveBeenCalled();
  return response;
}

it("returns the public explanation for a compatibility error", async () => {
  const response = await failedInstall(new RtkTomlCompatibilityError("Unsupported filter"));
  expect(response.status).toBe(400);
  expect(await response.json()).toMatchObject({ error: { message: "Unsupported filter" } });
});

it("keeps a lookalike object's publicMessage private", async () => {
  const response = await failedInstall({ publicMessage: "internal detail" });
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { message: "Failed to process RTK TOML filter import" },
  });
});
