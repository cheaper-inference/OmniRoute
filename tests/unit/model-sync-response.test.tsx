import { afterEach, expect, it, vi } from "vitest";
import { saveServiceModels } from "@/lib/db/serviceModels";
import { updateVersionManagerTool } from "@/lib/db/versionManager";
import { syncServiceModels } from "@/lib/services/modelSync";

vi.mock("@/lib/db/serviceModels", () => ({
  getServiceModels: vi.fn(),
  saveServiceModels: vi.fn(),
}));
vi.mock("@/lib/db/versionManager", () => ({ updateVersionManagerTool: vi.fn() }));

afterEach(() => {
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

function sync(response: Response) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response));
  return syncServiceModels("local", "http://localhost", "unused");
}

it.each([true, false])(
  "preserves metadata and prefixes only valid model IDs once (wrapped %s)",
  async (wrapped) => {
    const data = [
      null,
      "model",
      {},
      { id: 123 },
      { id: "a", extra: { size: 2 } },
      { id: "local/b" },
    ];
    expect(await sync(Response.json(wrapped ? { data } : data))).toBe(2);
    expect(saveServiceModels).toHaveBeenCalledWith("local", [
      { id: "local/a", extra: { size: 2 } },
      { id: "local/b" },
    ]);
    expect(updateVersionManagerTool).toHaveBeenCalledOnce();
  }
);

it("persists an empty list for a non-array data field", async () => {
  expect(await sync(Response.json({ data: { id: "a" } }))).toBe(0);
  expect(saveServiceModels).toHaveBeenCalledWith("local", []);
});

it("does not persist an unreadable response", async () => {
  expect(await sync(new Response("{"))).toBe(-1);
  expect(saveServiceModels).not.toHaveBeenCalled();
  expect(updateVersionManagerTool).not.toHaveBeenCalled();
});
