// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";
import { POST as start_router } from "@/app/api/services/9router/start/route";
import { POST as restart_router } from "@/app/api/services/9router/restart/route";
import { POST as start_dario } from "@/app/api/services/dario/start/route";
import { POST as restart_dario } from "@/app/api/services/dario/restart/route";
import { POST as start_mux } from "@/app/api/services/mux/start/route";
import { POST as restart_mux } from "@/app/api/services/mux/restart/route";
import { POST as start_openwa } from "@/app/api/services/openwa/start/route";
import { POST as restart_openwa } from "@/app/api/services/openwa/restart/route";
import { POST as start_llm } from "@/app/api/services/llmlingua/start/route";
import { POST as restart_llm } from "@/app/api/services/llmlingua/restart/route";

const { getServiceRow, init } = vi.hoisted(() => ({ getServiceRow: vi.fn(), init: vi.fn() }));
vi.mock("@/lib/db/versionManager", () => ({ getServiceRow }));
vi.mock("@/app/api/services/9router/_lib", () => ({ getOrInitSupervisor: () => init("9router") }));
vi.mock("@/app/api/services/dario/_lib", () => ({ getOrInitSupervisor: () => init("dario") }));
vi.mock("@/app/api/services/mux/_lib", () => ({ getOrInitSupervisor: () => init("mux") }));
vi.mock("@/app/api/services/openwa/_lib", () => ({ getOrInitSupervisor: () => init("openwa") }));
vi.mock("@/app/api/services/llmlingua/_lib", () => ({
  getOrInitSupervisor: () => init("llmlingua"),
}));

beforeEach(() => {
  vi.resetAllMocks();
  getServiceRow.mockResolvedValue({ status: "stopped" });
});

for (const [tool, label, start, restart] of [
  ["9router", "9router", start_router, restart_router],
  ["dario", "Dario", start_dario, restart_dario],
  ["mux", "Mux", start_mux, restart_mux],
  ["openwa", "open-wa", start_openwa, restart_openwa],
  ["llmlingua", "LLMLingua", start_llm, restart_llm],
] as const) {
  for (const [action, post] of [
    ["start", start],
    ["restart", restart],
  ] as const) {
    it(
      tool + " " + action + " checks installation before initializing its supervisor",
      async () => {
        for (const row of [null, { status: "not_installed" }]) {
          getServiceRow.mockResolvedValueOnce(row);
          const response = await post();
          expect(response.status).toBe(409);
          expect((await response.json()).error.message).toBe(label + " is not installed.");
        }
        expect(getServiceRow).toHaveBeenCalledWith(tool);
        expect(init).not.toHaveBeenCalled();
      }
    );
    it(tool + " " + action + " forwards the matching supervisor result", async () => {
      const status = { tool, status: "running" };
      const supervisor = { start: vi.fn(), restart: vi.fn() };
      supervisor[action].mockResolvedValue(status);
      init.mockResolvedValue(supervisor);
      const response = await post();
      expect(init).toHaveBeenCalledWith(tool);
      expect(supervisor[action]).toHaveBeenCalledExactlyOnceWith();
      expect(supervisor[action === "start" ? "restart" : "start"]).not.toHaveBeenCalled();
      expect(response.status).toBe(200);
      expect(await response.json()).toEqual(status);
    });
  }
}

it("returns a service error when initialization fails", async () => {
  init.mockRejectedValue(new Error("Service unavailable"));
  const response = await start_mux();
  expect(response.status).toBe(503);
  expect((await response.json()).error.message).toBe("Service unavailable");
});
