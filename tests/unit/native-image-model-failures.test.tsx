// @vitest-environment node
import { afterEach, expect, it, vi } from "vitest";
import { preferCodexNativeImageModel } from "@/lib/images/codexNativeImageModel";
const readSetting = vi.hoisted(() => vi.fn<() => boolean>());
vi.mock("@/lib/db/codexNativeImages", () => ({ isCodexNativeImagesEnabled: readSetting }));

afterEach(() => {
  readSetting.mockReset();
  vi.restoreAllMocks();
});

it.each([new Error("unavailable"), { code: "busy" }])(
  "keeps the original model when reading the setting throws %s",
  async (reason) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    readSetting.mockImplementationOnce(() => {
      throw reason;
    });
    expect(await preferCodexNativeImageModel("gpt-image-2")).toBe("gpt-image-2");
    expect(log).toHaveBeenCalledWith(
      "[images] Failed to read Codex native image setting:",
      reason instanceof Error ? "unavailable" : reason
    );
  }
);
it("respects an explicit provider without reading the setting", async () => {
  expect(await preferCodexNativeImageModel("openai/gpt-image-2")).toBe("openai/gpt-image-2");
  expect(readSetting).not.toHaveBeenCalled();
});
it("prefers Codex for a shared model when enabled", async () => {
  readSetting.mockReturnValueOnce(true);
  expect(await preferCodexNativeImageModel("gpt-image-2")).toBe("codex/gpt-image-2");
});
