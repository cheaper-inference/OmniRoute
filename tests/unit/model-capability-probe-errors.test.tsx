// @vitest-environment node
import { expect, it, vi } from "vitest";
import { measureModelCapabilities } from "@/lib/api/modelCapabilityProbe";

vi.mock("@/lib/api/modelTestRunner", () => ({
  classifyTestErrorQuota: vi.fn(),
  extractProviderErrorMessage: vi.fn(),
}));

it.each([
  [Object.assign(new Error(), { name: "AbortError" }), "timeout"],
  [Object.assign(new Error(), { name: "TimeoutError" }), "timeout"],
  [new Error("offline"), "unavailable"],
  [{ name: "TimeoutError" }, "unavailable"],
  [null, "unavailable"],
] as const)(
  "stops after the tools probe rejects with %o and reports %s",
  async (failure, verdict) => {
    const send = vi.fn<() => Promise<Response>>().mockRejectedValue(failure);
    const result = await measureModelCapabilities("test-model", {}, true, 0, send);
    expect(result).toEqual({ tools: verdict, chat: verdict });
    expect(send).toHaveBeenCalledExactlyOnceWith(
      "tools",
      expect.objectContaining({ model: "test-model" })
    );
  }
);
