import { it, vi, expect } from "vitest";
import { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/jobs/projects/route";

const state = vi.hoisted(() => ({ local: false, user: "", rows: [] as unknown[] }));
vi.mock("@/shared/utils/apiAuth", () => ({ isLoopbackRequest: () => state.local }));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  DASHBOARD_SESSION_COOKIE: "fixture",
  verifyDashboardSessionToken: async () =>
    state.user
      ? { jti: state.user, ...(state.user === "renewed" ? { inboxScope: "one" } : {}) }
      : null,
}));
vi.mock("@/lib/db/core", () => ({ getDbInstance: () => ({}) }));
vi.mock("@/lib/db/projectSchedules", () => ({
  readSchedules: (_db: unknown, owner: string) =>
    state.rows.filter((row) => (row as { owner: string }).owner === owner),
}));
vi.mock("@/lib/jobRegistry/projectInbox", () => ({ readGrants: () => [] }));
vi.mock("@/lib/jobRegistry", () => ({ getJobRegistry: () => ({}) }));
vi.mock("@/lib/dataPaths", () => ({ resolveDataDir: () => "unused" }));
vi.mock("@/lib/jobs/projectClock", () => ({ registerProjectClock: vi.fn() }));
vi.mock("@/lib/db/jobRegistryDb", () => ({ recordRun: vi.fn(), pruneRuns: vi.fn() }));

it("denies remote or unsigned sessions, ignores supplied owners and scopes safe evidence", async () => {
  const req = (suffix = "") => new NextRequest("http://localhost/api/jobs/projects" + suffix);
  expect((await GET(req())).status).toBe(403);
  state.local = true;
  expect((await GET(req())).status).toBe(403);
  state.user = "one";
  const first = await GET(req("?owner=ignored"));
  const { owner } = await first.json();
  expect(owner).toMatch(/^[a-f0-9]{32}$/);
  expect(first.headers.get("cache-control")).toContain("no-store");
  const id = "a".repeat(32);
  state.rows = [{ owner, history: [{ id, changedFiles: 2 }], plan: { task: "private" } }];
  expect(await (await GET(req("?evidence=" + id))).json()).toEqual({ id, changedFiles: 2 });
  state.user = "renewed";
  expect((await (await GET(req())).json()).owner).toBe(owner);
  expect((await GET(req("?evidence=" + id))).status).toBe(200);
  state.user = "two";
  expect((await GET(req("?owner=" + owner + "&evidence=" + id))).status).toBe(404);
  const preview = await POST(
    new NextRequest(req(), {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "preview", timezone: "Asia/Kolkata", cron: "0 9 * * *" }),
    })
  );
  expect((await preview.json()).times).toHaveLength(3);
});
