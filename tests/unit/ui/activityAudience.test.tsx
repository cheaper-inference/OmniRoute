// @vitest-environment node
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { dashboardActivity } from "@/lib/orchestration/activityAudience";
import { publishLauncherActivity } from "@/lib/orchestration/launcherActivity";
import { resolveDataDir } from "@/lib/dataPaths";

vi.mock("@/shared/utils/apiAuth", () => ({
  isLoopbackRequest: (request: Request) => Reflect.get(request, "loopback") === true,
}));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  DASHBOARD_SESSION_COOKIE: "session",
  verifyDashboardSessionToken: async (token?: string) =>
    token ? { jti: token, ...(token === "renewed" ? { inboxScope: "a" } : {}) } : null,
}));
const audience = (loopback: boolean, value?: string) =>
  dashboardActivity(
    Object.assign(new Request("http://localhost/api/a2a/tasks?inbox=1&owner=other"), {
      loopback,
      cookies: { get: () => ({ value }) },
    })
  );

describe("local activity audience", () => {
  const dir = mkdtempSync(join(tmpdir(), "inbox-audience-"));
  afterEach(() => {
    vi.unstubAllEnvs();
    rmSync(dir, { recursive: true, force: true });
  });
  it("omits launcher records when a dashboard session or trusted local peer is missing", async () => {
    vi.stubEnv("DATA_DIR", dir);
    const a = await audience(true, "a");
    expect(a.owner).toMatch(/^[a-f0-9]{32}$/);
    publishLauncherActivity(resolveDataDir(), a.owner!, {
      runId: "r1",
      scheduled: true,
      revision: 1,
      project: "demo",
      updatedAt: "2026-12-12T12:00:00Z",
      status: "waiting_input",
    });
    expect((await audience(true, "a")).events).toHaveLength(1);
    expect((await audience(true, "renewed")).events).toHaveLength(1);
    expect((await audience(false, "a")).events).toEqual([]);
    expect((await audience(true)).owner).toBeNull();
    expect((await audience(true, "b")).events).toEqual([]);
  });
});

it("versioned snapshots cover the entire local inbox and never signal removal after read failures", async () => {
  const dir = mkdtempSync(join(tmpdir(), "local-audience-"));
  const { writeFileSync } = await import("node:fs");
  vi.stubEnv("DATA_DIR", dir);
  try {
    const local = await audience(true, "owner");
    publishLauncherActivity(resolveDataDir(), local.owner!, {
      runId: "review",
      scheduled: true,
      project: "sample",
      updatedAt: "2026-12-12T00:00:00Z",
      status: "waiting_approval",
      revision: 3,
    });
    expect((await audience(true, "owner")).snapshot).toEqual({
      version: 1,
      generation: 1,
      count: 1,
    });
    expect((await audience(false, "owner")).snapshot).toBeUndefined();
    writeFileSync(join(resolveDataDir(), "launch", "activity", local.owner + ".json"), "{", "utf8");
    const failed = await audience(true, "owner");
    expect(failed.unavailable).toBe(true);
    expect(failed.snapshot).toBeUndefined();
  } finally {
    vi.unstubAllEnvs();
    rmSync(dir, { recursive: true, force: true });
  }
});
