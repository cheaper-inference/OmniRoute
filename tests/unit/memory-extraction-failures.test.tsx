// @vitest-environment node
import { setImmediate as nextTurn } from "node:timers/promises";
import { afterEach, expect, it, vi } from "vitest";
import { extractFacts } from "@/lib/memory/extraction";

const { createMemory, error } = vi.hoisted(() => ({
  createMemory: vi.fn<() => Promise<void>>(),
  error: vi.fn(),
}));
vi.mock("@/lib/memory/store", () => ({ createMemory }));
vi.mock("../../open-sse/utils/logger.ts", () => ({
  logger: () => ({ info: vi.fn(), debug: vi.fn(), error }),
}));
afterEach(() => {
  vi.clearAllMocks();
});

it.each([
  { kind: "Error", reason: new Error("busy"), message: "busy" },
  { kind: "plain object", reason: { message: "offline" }, message: "offline" },
  { kind: "string", reason: "unavailable", message: undefined },
  { kind: "null", reason: null, message: undefined },
])("reports a background write rejected with $kind", async ({ reason, message }) => {
  createMemory.mockRejectedValueOnce(reason);
  extractFacts("I prefer dark mode in my editor.", "owner", "session");
  expect(createMemory).not.toHaveBeenCalled();
  await nextTurn();
  expect(createMemory).toHaveBeenCalledOnce();
  expect(error).toHaveBeenCalledWith("memory.extraction.background.failed", {
    err: message,
    apiKeyId: "owner",
  });
});
