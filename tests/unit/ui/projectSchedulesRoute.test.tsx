// @vitest-environment node
import { afterEach, it, vi, expect } from "vitest";
import {
  DASHBOARD_SESSION_COOKIE,
  mintDashboardSessionToken,
  verifyDashboardSessionToken,
} from "@/shared/utils/dashboardSessionToken";
import { NextRequest } from "next/server";
import { GET, POST } from "@/app/api/jobs/projects/route";

const state = vi.hoisted(() => ({ local: false, rows: [] as unknown[] }));
vi.mock("@/shared/utils/apiAuth", () => ({ isLoopbackRequest: () => state.local }));
vi.mock("@/lib/db/readCache", () => ({ getCachedSettings: async () => ({}) }));
afterEach(() => {
  vi.unstubAllEnvs();
});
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
  vi.stubEnv("JWT_SECRET", crypto.randomUUID());
  const secret = new TextEncoder().encode(process.env.JWT_SECRET);
  let token = await mintDashboardSessionToken(secret);
  const firstClaims = await verifyDashboardSessionToken(token);
  expect(firstClaims?.inboxScope).toBeTruthy();
  const req = (suffix = "", init?: ConstructorParameters<typeof NextRequest>[1]) => {
    const request = new NextRequest("http://localhost/api/jobs/projects" + suffix, init);
    if (token) request.cookies.set(DASHBOARD_SESSION_COOKIE, token);
    return request;
  };
  expect((await GET(req())).status).toBe(403);
  state.local = true;
  const initial = token;
  token = "";
  expect((await GET(req())).status).toBe(403);
  token = initial;
  const first = await GET(req("?owner=ignored"));
  const { owner } = await first.json();
  expect(owner).toMatch(/^[a-f0-9]{32}$/);
  expect(first.headers.get("cache-control")).toContain("no-store");
  const id = "a".repeat(32);
  state.rows = [{ owner, history: [{ id, changedFiles: 2 }], plan: { task: "private" } }];
  expect(await (await GET(req("?evidence=" + id))).json()).toEqual({ id, changedFiles: 2 });
  token = await mintDashboardSessionToken(secret, { inboxScope: firstClaims?.inboxScope });
  const renewed = await verifyDashboardSessionToken(token);
  expect(renewed?.jti).not.toBe(firstClaims?.jti);
  expect((await (await GET(req())).json()).owner).toBe(owner);
  expect((await GET(req("?evidence=" + id))).status).toBe(200);
  token = await mintDashboardSessionToken(secret);
  expect((await GET(req("?owner=" + owner + "&evidence=" + id))).status).toBe(404);
  const preview = await POST(
    req("", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ action: "preview", timezone: "Asia/Kolkata", cron: "0 9 * * *" }),
    })
  );
  expect((await preview.json()).times).toHaveLength(3);
});
