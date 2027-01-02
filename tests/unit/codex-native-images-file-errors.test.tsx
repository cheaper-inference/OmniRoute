// @vitest-environment node
import fs from "fs/promises";
import { beforeEach, expect, it, vi } from "vitest";

import { syncCodexNativeImages } from "@/lib/cliTools/codexNativeImagesConfig";
import { setCodexNativeImagesEnabled } from "@/lib/db/codexNativeImages";

vi.mock("fs/promises", () => ({
  default: { readFile: vi.fn(), mkdir: vi.fn(), writeFile: vi.fn() },
}));
vi.mock("@/lib/db/codexNativeImages", () => ({ setCodexNativeImagesEnabled: vi.fn() }));

beforeEach(() => {
  vi.resetAllMocks();
});

function sync(enabled: boolean, doc: Record<string, unknown> = {}) {
  return syncCodexNativeImages(enabled, {
    doc,
    codexDir: "fixture",
    baseUrl: "https://example.invalid",
    apiKey: "",
  });
}

it.each([true, false])("handles a missing file when enabled is %s", async (enabled) => {
  vi.mocked(fs.readFile).mockRejectedValueOnce(
    Object.assign(new Error("missing"), { code: "ENOENT" })
  );
  await sync(enabled);
  expect(fs.writeFile).toHaveBeenCalledTimes(enabled ? 1 : 0);
  expect(setCodexNativeImagesEnabled).toHaveBeenCalledWith(enabled);
});

it.each([true, false])("propagates other read failures when enabled is %s", async (enabled) => {
  for (const failure of [{ code: "EACCES" }, "ENOENT", new Error("ENOENT")]) {
    vi.mocked(fs.readFile).mockRejectedValueOnce(failure);
    await expect(sync(enabled)).rejects.toBe(failure);
  }
  expect(fs.writeFile).not.toHaveBeenCalled();
  expect(setCodexNativeImagesEnabled).not.toHaveBeenCalled();
});

it("preserves unrelated settings and ignores arrays where a TOML table is expected", async () => {
  const doc = { shell_environment_policy: { inherit: "all", set: ["ignored"] } };
  vi.mocked(fs.readFile).mockResolvedValue("");
  await sync(true, doc);
  expect(doc.shell_environment_policy.inherit).toBe("all");
  expect(doc.shell_environment_policy.set).not.toHaveProperty("0");
  await sync(false, doc);
  expect(doc).toEqual({ shell_environment_policy: { inherit: "all" } });
});
