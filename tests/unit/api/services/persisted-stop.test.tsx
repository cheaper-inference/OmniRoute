// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { POST as bifrost } from "@/app/api/services/bifrost/stop/route";
import { POST as cliproxy } from "@/app/api/services/cliproxy/stop/route";

const { getSupervisor, persist } = vi.hoisted(() => ({ getSupervisor: vi.fn(), persist: vi.fn() }));
vi.mock("@/lib/services/registry", () => ({ getSupervisor }));
vi.mock("@/lib/services/persistedState", () => ({ persistStoppedWithoutSupervisor: persist }));

beforeEach(() => {
  vi.clearAllMocks();
});
for (const [tool, post] of Object.entries({ bifrost, cliproxy })) {
  it(tool + " reconciles missing supervisors before reporting stopped", async () => {
    getSupervisor.mockReturnValueOnce(null);
    const response = await post();
    expect(getSupervisor).toHaveBeenCalledWith(tool);
    expect(persist).toHaveBeenCalledWith(tool);
    expect(await response.json()).toEqual({ tool, state: "stopped" });
  });
  it(tool + " returns live stop status without rewriting persisted state", async () => {
    const status = { tool, state: "stopped", port: 8080 };
    const stop = vi.fn().mockResolvedValue(status);
    getSupervisor.mockReturnValueOnce({ stop });
    expect(await (await post()).json()).toEqual(status);
    expect(stop).toHaveBeenCalledTimes(1);
    expect(persist).not.toHaveBeenCalled();
  });
  it(tool + " reports persistence failures", async () => {
    getSupervisor.mockReturnValueOnce(null);
    persist.mockRejectedValueOnce(new Error("storage unavailable"));
    const response = await post();
    expect(response.status).toBe(500);
    expect(await response.json()).toMatchObject({ error: { type: "server_error" } });
  });
}
