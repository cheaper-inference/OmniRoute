// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { testCodexAppServerConnection } from "@/app/api/providers/[id]/test/codexAppServerHealth";

const resolveAppServerConfig = vi.hoisted(() =>
  vi.fn<() => { url: string; token: string } | null>(() => null)
);
vi.mock("@omniroute/open-sse/executors/codex/appServerConfig.ts", () => ({
  resolveAppServerConfig,
}));
beforeEach(() => {
  vi.clearAllMocks();
});

it("skips configuration lookup for ordinary connections and absent metadata", async () => {
  expect(await testCodexAppServerConnection(null)).toBeNull();
  expect(
    await testCodexAppServerConnection({ provider: "codex", providerSpecificData: null })
  ).toBeNull();
  expect(resolveAppServerConfig).not.toHaveBeenCalled();
});
it.each([
  { provider: "codex-app-server", providerSpecificData: undefined },
  { provider: "codex", providerSpecificData: { codexTransport: "app-server" } },
])("reports missing configuration for the $provider app server path", async (connection) => {
  const result = await testCodexAppServerConnection(connection);
  expect(resolveAppServerConfig).toHaveBeenCalledWith(connection.providerSpecificData);
  expect(result).toMatchObject({
    valid: false,
    refreshed: false,
    diagnosis: { code: "app_server_unconfigured" },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it.each([
  { failure: { name: "AbortError" }, reason: "timed out" },
  { failure: new Error("offline"), reason: "offline" },
  { failure: { message: "no route" }, reason: "no route" },
  { failure: null, reason: "unreachable" },
  { failure: { message: 42 }, reason: "unreachable" },
])("reports $reason when the readiness request fails", async ({ failure, reason }) => {
  resolveAppServerConfig.mockReturnValueOnce({ url: "ws://localhost", token: "test" });
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(failure));
  const result = await testCodexAppServerConnection({ provider: "codex-app-server" });
  expect(result).toMatchObject({
    valid: false,
    error: expect.stringContaining(`/readyz: ${reason})`),
    diagnosis: { code: "app_server_unreachable" },
  });
});
