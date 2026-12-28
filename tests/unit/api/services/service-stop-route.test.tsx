// @vitest-environment node
import { expect, it, vi } from "vitest";
import { POST as nineRouter } from "@/app/api/services/9router/stop/route";
import { POST as dario } from "@/app/api/services/dario/stop/route";
import { POST as llmlingua } from "@/app/api/services/llmlingua/stop/route";
import { POST as mux } from "@/app/api/services/mux/stop/route";
import { POST as openwa } from "@/app/api/services/openwa/stop/route";
import { POST as singbox } from "@/app/api/services/singbox/stop/route";

const { getSupervisor } = vi.hoisted(() => ({ getSupervisor: vi.fn() }));
vi.mock("@/lib/services/registry", () => ({ getSupervisor }));

for (const [tool, post] of [
  ["9router", nineRouter],
  ["dario", dario],
  ["llmlingua", llmlingua],
  ["mux", mux],
  ["openwa", openwa],
  ["singbox", singbox],
] as const) {
  it(tool + " reports stopped without a supervisor", async () => {
    getSupervisor.mockReturnValueOnce(null);
    const response = await post();
    expect(getSupervisor).toHaveBeenLastCalledWith(tool);
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ tool, state: "stopped" });
  });
  it(tool + " stops its supervisor once and returns its full status", async () => {
    const status = { tool, state: "stopped", pid: null, port: 1234 };
    const stop = vi.fn().mockResolvedValue(status);
    getSupervisor.mockReturnValueOnce({ stop });
    const response = await post();
    expect(getSupervisor).toHaveBeenLastCalledWith(tool);
    expect(stop).toHaveBeenCalledTimes(1);
    expect(await response.json()).toEqual(status);
  });
}

it("returns the standard error envelope when stop fails", async () => {
  getSupervisor.mockReturnValueOnce({ stop: vi.fn().mockRejectedValue(new Error("stop failed")) });
  const response = await mux();
  expect(response.status).toBe(500);
  expect(await response.json()).toMatchObject({
    error: { type: "server_error", message: "stop failed" },
  });
});
