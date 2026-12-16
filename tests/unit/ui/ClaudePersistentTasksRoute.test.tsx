// @vitest-environment node
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { DELETE, GET, POST } from "@/app/api/cli-tools/claude-settings/route";

const auth = vi.hoisted(() => ({ signedIn: true, denied: false }));
vi.mock("@/lib/api/requireCliToolsAuth", () => ({
  requireCliToolsAuth: async () => (auth.denied ? new Response(null, { status: 401 }) : null),
}));
vi.mock("@/shared/utils/apiAuth", () => ({
  isDashboardSessionAuthenticated: async () => auth.signedIn,
  isLoopbackRequest: (request: Request) => new URL(request.url).hostname === "localhost",
}));
vi.mock("@/shared/services/cliRuntime", () => ({
  getCliRuntimeStatus: async () => ({ installed: false }),
  getCliPrimaryConfigPath: () => join(process.env.DATA_DIR!, "settings.json"),
  ensureCliConfigWriteAllowed: () => null,
}));
vi.mock("@/shared/services/backupService", () => ({ createBackup: vi.fn() }));
vi.mock("@/lib/db/cliToolState", () => ({
  saveCliToolLastConfigured: vi.fn(),
  deleteCliToolLastConfigured: vi.fn(),
}));
vi.mock("@/lib/db/apiKeys", () => ({ getApiKeyById: vi.fn() }));
vi.mock("@/shared/utils/logger", () => ({
  createLogger: () => ({ debug: vi.fn(), info: vi.fn(), warn: vi.fn(), error: vi.fn() }),
}));

const url = "http://localhost/api/cli-tools/claude-settings";
const tasks = url + "?persistentTasks=1";
const config = JSON.stringify({
  env: { ANTHROPIC_BASE_URL: "https://example.invalid" },
  hooks: { Stop: [] },
});
const now = Date.UTC(2026, 11, 12, 12);
const status = {
  runId: "e206bcd8-223b-4531-afc7-c573b3318555",
  project: "Sample project",
  state: "active",
  controller: "checklist",
  healthy: true,
  reason: "started",
  updatedAt: now,
  deadline: now + 60000,
  verified: 1,
  total: 5,
  followUps: 1,
  maxFollowUps: 6,
  tokens: null,
  maxTokens: 100000,
};
let home: string;
let directory: string;
beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(now);
  home = mkdtempSync(join(tmpdir(), "claude tasks "));
  vi.stubEnv("DATA_DIR", home);
  directory = join(home, "claude-tasks");
  writeFileSync(join(home, "settings.json"), config, "utf8");
  auth.signedIn = true;
  auth.denied = false;
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  rmSync(home, { recursive: true, force: true });
});

function save(body: unknown, endpoint = tasks) {
  return POST(
    new Request(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

it("keeps the ordinary CLI route separate and atomically saves a private launch preference", async () => {
  expect(await (await GET(new Request(url))).json()).toMatchObject({ installed: false });
  const empty = await GET(new Request(tasks));
  expect(empty.headers.get("cache-control")).toBe("no-store");
  expect(await empty.json()).toMatchObject({ enabled: false, status: null });
  for (const enabled of [true, false]) {
    const response = await save({ enabled });
    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const file = join(directory, "preference.json");
    expect(JSON.parse(readFileSync(file, "utf8"))).toEqual({ enabled });
    if (process.platform !== "win32") expect(statSync(file).mode & 0o777).toBe(0o600);
    expect(await (await GET(new Request(tasks))).json()).toMatchObject({ enabled, status: null });
  }
  expect(readFileSync(join(home, "settings.json"), "utf8")).toBe(config);
});

it("rejects cross-purpose mutations and malformed selectors before touching Claude settings", async () => {
  for (const bad of [
    { enabled: 1 },
    { enabled: true, env: { ANTHROPIC_BASE_URL: "wrong" } },
    { keyId: "a" },
  ]) {
    expect((await save(bad)).status).toBe(400);
  }
  expect((await save({ enabled: true }, tasks + "&persistentTasks=0")).status).toBe(400);
  expect((await DELETE(new Request(tasks, { method: "DELETE" }))).status).toBe(405);
  expect(readFileSync(join(home, "settings.json"), "utf8")).toBe(config);
});

it("requires both a local peer and an authenticated operator for reads and writes", async () => {
  for (const [endpoint, signedIn, denied, code] of [
    [tasks.replace("localhost", "remote.example"), true, false, 403],
    [tasks, false, false, 403],
    [tasks, false, true, 401],
  ] as const) {
    auth.signedIn = signedIn;
    auth.denied = denied;
    for (const response of [
      await GET(new Request(endpoint)),
      await save({ enabled: true }, endpoint),
    ]) {
      expect(response.status).toBe(code);
      expect(response.headers.get("cache-control")).toBe("no-store");
    }
  }
});

async function readStatus(changes: Record<string, unknown>) {
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, "status.json"), JSON.stringify({ ...status, ...changes }), "utf8");
  return (await GET(new Request(tasks))).json();
}

it("only exposes a validated status and discards untrusted details", async () => {
  const body = await readStatus({ reason: "private text", transcript: "secret" });
  expect(body.status).toEqual({ ...status, reason: "unknown" });
  expect((await readStatus({ project: "/home/private/project" })).status).toBeNull();
  expect((await readStatus({ runId: "not a run" })).status).toBeNull();
  expect((await readStatus({ verified: 6 })).status).toBeNull();
});

it.each([
  { healthy: false },
  { updatedAt: now - 120001 },
  { updatedAt: now + 1000 },
  { deadline: now },
])("does not claim activity for an unconfirmed run %o", async (change) => {
  const body = await readStatus(change);
  expect(body.status.state).toBe("inactive");
  expect(body.status.verified).toBe(1);
});

it("can read SessionStart before a run and never confuses it with activity", async () => {
  const idle = {
    state: "inactive",
    runId: "",
    deadline: 0,
    total: 0,
    verified: 0,
    followUps: 0,
    reason: "ready",
  };
  expect((await readStatus(idle)).status).toEqual({ ...status, ...idle });
});

it("distinguishes an unreadable status from a missing preference", async () => {
  mkdirSync(directory);
  writeFileSync(join(directory, "status.json"), "broken", "utf8");
  const response = await save({ enabled: true });
  expect(await response.json()).toEqual({ enabled: true, status: null, statusUnavailable: true });
  writeFileSync(join(directory, "preference.json"), "broken", "utf8");
  const failed = await GET(new Request(tasks));
  expect(failed.status).toBe(503);
  expect(failed.headers.get("cache-control")).toBe("no-store");
  expect(await failed.text()).not.toContain(directory);
});
