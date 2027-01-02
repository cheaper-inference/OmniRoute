// @vitest-environment jsdom
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { useDataDir, useElectronAppInfo } from "@/shared/hooks/useElectron";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function useInfo() {
  return { app: useElectronAppInfo(), dir: useDataDir() };
}

it("leaves both values idle without a desktop bridge", () => {
  vi.stubGlobal("electronAPI", undefined);
  const { result } = renderHook(useInfo);
  expect(result.current).toEqual({
    app: { appInfo: null, loading: false, error: null },
    dir: { dataDir: null, loading: false, error: null },
  });
});

it("loads each desktop value once and preserves the public keys", async () => {
  const appInfo = { name: "Desktop", version: "1", platform: "linux", isDev: false, port: 20128 };
  const getAppInfo = vi.fn().mockResolvedValue(appInfo);
  const getDataDir = vi.fn().mockResolvedValue("/data");
  vi.stubGlobal("electronAPI", { isElectron: true, getAppInfo, getDataDir });
  const { result, rerender } = renderHook(useInfo);
  expect(result.current.app.loading).toBe(true);
  expect(result.current.dir.loading).toBe(true);
  await waitFor(() =>
    expect(result.current).toEqual({
      app: { appInfo, loading: false, error: null },
      dir: { dataDir: "/data", loading: false, error: null },
    })
  );
  rerender();
  expect(getAppInfo).toHaveBeenCalledTimes(1);
  expect(getDataDir).toHaveBeenCalledTimes(1);
});

it("only normalizes non-Error rejections for the data directory", async () => {
  vi.stubGlobal("electronAPI", {
    isElectron: true,
    getAppInfo: vi.fn().mockRejectedValue("offline"),
    getDataDir: vi.fn().mockRejectedValue("offline"),
  });
  const { result } = renderHook(useInfo);
  await waitFor(() =>
    expect(result.current).toEqual({
      app: { appInfo: null, loading: false, error: "offline" },
      dir: { dataDir: null, loading: false, error: new Error("offline") },
    })
  );
});
