// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import { GET, POST } from "@/app/api/teams/route";

const teams = vi.hoisted(() => ({ listTeams: vi.fn(), createTeam: vi.fn() }));
vi.mock("@/lib/api/requireManagementAuth", () => ({ requireManagementAuth: async () => null }));
vi.mock("@/lib/db/teams", () => teams);
vi.mock("@/lib/compliance", () => ({}));
const url = "http://localhost/api/teams";
beforeEach(() => {
  vi.resetAllMocks();
});

it.each([
  [new Error("offline"), "offline"],
  ["unexpected", "Failed to list teams"],
] as const)("handles team lookup failure %s", async (failure, message) => {
  teams.listTeams.mockImplementationOnce(() => {
    throw failure;
  });
  const response = await GET(new Request(url));
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({ error: { message } });
});

it.each([
  [new Error("Team already exists"), 409, "Team already exists"],
  [new Error("UNIQUE constraint failed"), 409, "UNIQUE constraint failed"],
  [new Error("offline"), 500, "offline"],
  ["already exists", 500, "Failed to create team"],
] as const)("classifies team creation failure %s", async (failure, status, message) => {
  teams.createTeam.mockImplementationOnce(() => {
    throw failure;
  });
  const response = await POST(
    new Request(url, { method: "POST", body: JSON.stringify({ name: "Sample" }) })
  );
  expect(teams.createTeam).toHaveBeenCalledOnce();
  expect(response.status).toBe(status);
  expect(await response.json()).toMatchObject({ error: { message } });
});
