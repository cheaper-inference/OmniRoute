// @vitest-environment node
import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/usage/call-logs/filters/route";
import type { CallLogFilterOptions } from "@/lib/usage/callLogFilterOptions";

vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/usageDb", () => ({
  getCallLogFilterOptions: async (): Promise<CallLogFilterOptions> => ({
    providers: ["example"],
    models: [],
    accounts: [],
    accountConnections: [],
    apiKeys: [{ id: "old", name: "Historical" }],
  }),
}));
vi.mock("@/lib/db/apiKeys", () => ({
  getApiKeys: async () => [
    { id: "first", name: "First", extra: "omit" },
    { id: "empty", name: "" },
    { id: "unnamed" },
    { id: "", name: "invalid" },
    { name: "missing id" },
  ],
}));

it("retains historical filters and projects only configured IDs and display names", async () => {
  const response = await GET(new Request("http://localhost/api/usage/call-logs/filters"));
  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({
    providers: ["example"],
    models: [],
    accounts: [],
    accountConnections: [],
    apiKeys: [{ id: "old", name: "Historical" }],
    configuredKeys: [
      { id: "first", name: "First" },
      { id: "empty", name: null },
      { id: "unnamed", name: null },
    ],
  });
});
