// @vitest-environment node
import { expect, it, vi } from "vitest";

import { disableObsidianVaultSync, enableObsidianVaultSync } from "@/lib/obsidianSync";

vi.mock("@/lib/db/obsidian", () => ({
  setObsidianVaultPath: vi.fn(() => {
    throw new Error("write failed");
  }),
  getObsidianVaultPath: vi.fn(() => {
    throw 503;
  }),
}));

vi.mock("@/lib/deniedRootDirectories", () => ({ isDeniedRootDirectory: () => false }));
vi.mock("@/lib/dataPaths", () => ({
  resolveDataDir: () => new URL("../fixtures", import.meta.url).pathname,
}));

it("returns the storage error message when saving a vault path fails", async () => {
  expect(await enableObsidianVaultSync(import.meta.dirname)).toEqual({
    success: false,
    error: "write failed",
  });
});

it("formats non-Error failures when loading the vault path for removal", async () => {
  expect(await disableObsidianVaultSync()).toEqual({ success: false, error: "503" });
});
