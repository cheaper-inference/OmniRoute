// @vitest-environment node
import { mkdtempSync, rmdirSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { NextRequest } from "next/server";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET } from "@/app/api/cli-tools/logs/route";

const { logPath } = vi.hoisted(() => ({ logPath: vi.fn() }));
vi.mock("@/lib/logEnv", () => ({ getAppLogFilePath: logPath }));
vi.mock("@/lib/api/requireCliToolsAuth", () => ({ requireCliToolsAuth: async () => null }));

let dir: string;
const now = 1800000000000;
const cutoff = now - 3600000;
beforeEach(() => {
  dir = mkdtempSync(join(tmpdir(), "cli-format-"));
  logPath.mockReturnValue(join(dir, "fixture.log"));
  vi.spyOn(Date, "now").mockReturnValue(now);
  writeFileSync(
    join(dir, "fixture.log"),
    [
      JSON.stringify({ time: cutoff - 1, msg: "router" }),
      "malformed",
      JSON.stringify({ time: cutoff, level: 40, component: { name: "Router" }, message: false }),
      JSON.stringify({
        timestamp: "invalid",
        level: "DEBUG",
        module: 42,
        msg: 0,
        message: "other",
      }),
      JSON.stringify({ level: 100, msg: "last" }),
    ].join("\n")
  );
});
afterEach(() => {
  vi.restoreAllMocks();
  unlinkSync(join(dir, "fixture.log"));
  rmdirSync(dir);
});

it("retains boundary entries and normalizes structured and falsy fields before filtering", async () => {
  const response = await GET(
    new NextRequest("http://localhost/api/cli-tools/logs?filter=ROUTER,42")
  );
  expect(await response.json()).toEqual([
    {
      time: cutoff,
      timestamp: cutoff,
      level: "warn",
      component: '{"name":"Router"}',
      message: "false",
      msg: "false",
    },
    { timestamp: "invalid", level: "debug", module: "42", msg: "0", message: "other" },
  ]);
});

it("limits the filtered results in file order and falls back for unknown numeric levels", async () => {
  const response = await GET(
    new NextRequest("http://localhost/api/cli-tools/logs?filter=router,LAST&limit=1")
  );
  expect(await response.json()).toEqual([{ level: "info", msg: "last", message: "last" }]);
});
