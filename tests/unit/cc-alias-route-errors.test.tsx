// @vitest-environment node
import { expect, it, vi } from "vitest";

import { GET, PUT } from "@/app/api/providers/[id]/cc-alias/route";
import { getCcAliasProviderSetting, setCcAliasProviderSetting } from "@/lib/db/ccDiscoveryAliases";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/ccDiscoveryAliases", () => ({
  getCcAliasProviderSetting: vi.fn(),
  setCcAliasProviderSetting: vi.fn(),
}));

const url = "http://localhost/api/providers/example/cc-alias";
const params = Promise.resolve({ id: "example" });

it("sanitizes an exception while reading provider aliases", async () => {
  vi.mocked(getCcAliasProviderSetting).mockImplementationOnce(() => {
    throw new Error("Read failed at /home/example/private/aliases.ts:10:2");
  });
  const response = await GET(new Request(url), { params });
  expect(response.status).toBe(500);
  const body: unknown = await response.json();
  expect(body).toHaveProperty("error.message", expect.stringContaining("Read failed"));
  expect(JSON.stringify(body)).not.toContain("/home/example");
});

it("returns a server error for a non-Error failure while saving aliases", async () => {
  vi.mocked(setCcAliasProviderSetting).mockImplementationOnce(() => {
    throw "Alias update unavailable";
  });
  const request = new Request(url, {
    method: "PUT",
    body: JSON.stringify({ scope: "provider", value: "on" }),
  });
  const response = await PUT(request, { params });
  expect(response.status).toBe(500);
  expect(await response.json()).toHaveProperty("error.message", "Alias update unavailable");
});
