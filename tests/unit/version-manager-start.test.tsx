// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { POST as start } from "@/app/api/version-manager/start/route";
import { POST as restart } from "@/app/api/version-manager/restart/route";

const { parse, getServiceRow, init } = vi.hoisted(() => ({
  parse: vi.fn(),
  getServiceRow: vi.fn(),
  init: vi.fn(),
}));
vi.mock("@/app/api/version-manager/request", () => ({ parseVersionManagerToolRequest: parse }));
vi.mock("@/lib/db/versionManager", () => ({ getServiceRow }));
vi.mock("@/app/api/services/cliproxy/_lib", () => ({ getOrInitSupervisor: init }));

beforeEach(() => {
  vi.resetAllMocks();
  parse.mockResolvedValue({ ok: true, tool: "cliproxyapi" });
  getServiceRow.mockResolvedValue({ status: "stopped" });
});
afterEach(() => {
  vi.restoreAllMocks();
});

for (const [action, post] of [
  ["start", start],
  ["restart", restart],
] as const) {
  const request = () =>
    new Request("http://localhost/api/version-manager/" + action, { method: "POST" });
  it(action + " returns a rejected request unchanged before looking up the service", async () => {
    const response = new Response(null, { status: 400 });
    parse.mockResolvedValue({ ok: false, response });
    const req = request();
    expect(await post(req)).toBe(response);
    expect(parse).toHaveBeenCalledWith(req);
    expect(getServiceRow).not.toHaveBeenCalled();
  });
  it(action + " reports a missing installation without initializing a supervisor", async () => {
    for (const row of [null, { status: "not_installed" }]) {
      getServiceRow.mockResolvedValueOnce(row);
      const response = await post(request());
      expect(response.status).toBe(409);
      expect(await response.json()).toEqual({ error: "CLIProxyAPI is not installed." });
    }
    expect(init).not.toHaveBeenCalled();
  });
  it(action + " returns only the legacy process fields", async () => {
    const supervisor = { start: vi.fn(), restart: vi.fn() };
    supervisor[action].mockResolvedValue({ pid: 42, port: 5050, health: "ready" });
    init.mockResolvedValue(supervisor);
    const response = await post(request());
    expect(getServiceRow).toHaveBeenCalledWith("cliproxy");
    expect(supervisor[action]).toHaveBeenCalledExactlyOnceWith();
    expect(supervisor[action === "start" ? "restart" : "start"]).not.toHaveBeenCalled();
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true, pid: 42, port: 5050 });
  });
  it(action + " keeps its failure message for non-Error rejections", async () => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    init.mockRejectedValue("unstructured failure");
    const response = await post(request());
    expect(response.status).toBe(500);
    expect(await response.json()).toEqual({ error: "Failed to " + action });
    expect(log).toHaveBeenCalledWith(
      "[version-manager] " + action + " error:",
      "Failed to " + action
    );
  });
}
