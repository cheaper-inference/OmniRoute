// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
const mock = vi.hoisted(() => ({ session: vi.fn(), rows: vi.fn(), epoch: vi.fn() }));
vi.mock("next/headers", () => ({ cookies: async () => ({ get: () => undefined }) }));
vi.mock("@/shared/utils/dashboardSessionToken", () => ({
  getDashboardJwtSecret: () => new Uint8Array(32),
  verifyDashboardSessionToken: mock.session,
  DASHBOARD_SESSION_COOKIE: "session",
}));
vi.mock("@/lib/db/providers", () => ({ getRawProviderConnections: mock.rows }));
vi.mock("@/lib/db/codexConnectionFences", () => ({ readCodexQuotaOwner: mock.epoch }));
vi.mock("@/shared/utils/logger", () => ({
  createLogger: () => ({ warn: vi.fn(), error: vi.fn(), debug: vi.fn() }),
}));
const { GET } = await import("@/app/api/playground/queue-scope/route");
const read = () => GET(new Request("http://localhost/api/playground/queue-scope?provider=cx"));
beforeEach(() => {
  vi.clearAllMocks();
  mock.session.mockResolvedValue({ jti: "one" });
  mock.epoch.mockReturnValue({ epoch: "one" });
  mock.rows.mockResolvedValue([{ id: "selected", name: "Work", email: "private@example.org" }]);
});
it("requires verified dashboard ownership before reading any account", async () => {
  mock.session.mockResolvedValue(null);
  const result = await read();
  expect(result.status).toBe(401);
  expect(result.headers.get("cache-control")).toContain("no-store");
  expect(mock.rows).not.toHaveBeenCalled();
});
it("reads the Codex OAuth owner epoch without disclosing credentials or account data", async () => {
  const first = await (await read()).json();
  expect(first.provider).toBe("codex");
  expect(mock.rows.mock.calls[0][0]).toEqual({
    provider: "codex",
    isActive: true,
    authType: "oauth",
  });
  expect(JSON.stringify(first)).not.toContain("private@example.org");
  expect(first.accounts[0].available).toBe(true);
  mock.session.mockResolvedValue({ jti: "two" });
  mock.epoch.mockReturnValue({ epoch: "two" });
  const second = await (await read()).json();
  expect(second.ownerId).not.toBe(first.ownerId);
  expect(second.accounts[0].accountId).not.toBe(first.accounts[0].accountId);
});
it("omits unbound rows and blocks a cooldown", async () => {
  mock.epoch.mockReturnValueOnce(null);
  expect((await (await read()).json()).accounts).toEqual([]);
  mock.rows.mockResolvedValue([
    { id: "selected", rateLimitedUntil: new Date(Date.now() + 60000).toISOString() },
  ]);
  expect((await (await read()).json()).accounts[0].available).toBe(false);
});
