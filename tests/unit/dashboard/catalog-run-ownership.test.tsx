import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";

import { useCatalogTestRunner } from "@/app/(dashboard)/dashboard/models/useCatalogTestRunner";
import {
  clearCatalogTestResults,
  loadCatalogTestResults,
} from "@/app/(dashboard)/dashboard/models/catalogTestStorage";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  clearCatalogTestResults();
});

function success(latencyMs: number) {
  return Response.json({ results: [{ status: "ok", latencyMs }] });
}

it("cancels only bulk rows and ignores the old response after restarting the same combo", async () => {
  const single = Promise.withResolvers<Response>();
  const bulk = Promise.withResolvers<Response>();
  const retry = Promise.withResolvers<Response>();
  const request = vi
    .fn<typeof fetch>()
    .mockReturnValueOnce(single.promise)
    .mockReturnValueOnce(bulk.promise)
    .mockReturnValueOnce(retry.promise);
  vi.stubGlobal("fetch", request);
  const { result } = renderHook(useCatalogTestRunner);
  const targets = [{ comboName: "batch" }];
  let rowRun: Promise<void>, firstRun: Promise<void>, nextRun: Promise<void>;
  act(() => {
    rowRun = result.current.testSingleCombo("row");
    firstRun = result.current.testBulkCombos(targets);
  });
  expect(result.current.activeItemKeys).toEqual(new Set(["combo:row", "combo:batch"]));
  act(() => result.current.cancelTest());
  expect(request.mock.calls[0][1]?.signal?.aborted).toBe(false);
  expect(request.mock.calls[1][1]?.signal?.aborted).toBe(true);
  expect(result.current.activeItemKeys).toEqual(new Set(["combo:row"]));
  expect(result.current.progress.cancelled).toBe(true);

  act(() => {
    nextRun = result.current.testBulkCombos(targets);
  });
  await act(async () => {
    bulk.resolve(success(100));
    await firstRun;
    await result.current.testSingleCombo("batch");
  });
  expect(request).toHaveBeenCalledTimes(3);
  expect(result.current.running).toBe(true);
  expect(result.current.progress).toEqual({
    kind: "combos",
    completed: 0,
    total: 1,
    cancelled: false,
  });
  expect(loadCatalogTestResults()).toEqual({});
  await act(async () => {
    single.resolve(success(200));
    retry.resolve(success(300));
    await Promise.all([rowRun, nextRun]);
  });
  expect(result.current.testResults["combo:row"].latencyMs).toBe(200);
  expect(result.current.testResults["combo:batch"].latencyMs).toBe(300);
  expect(result.current.activeItemKeys.size).toBe(0);
  expect(result.current.progress.completed).toBe(1);
  expect(result.current.running).toBe(false);
});

it("deduplicates a pending model test and discards its result after unmount", async () => {
  const pending = Promise.withResolvers<Response>();
  const request = vi.fn<typeof fetch>().mockReturnValue(pending.promise);
  vi.stubGlobal("fetch", request);
  const { result, unmount } = renderHook(useCatalogTestRunner);
  let run: Promise<void>;
  await act(async () => {
    run = result.current.testSingleModel("demo", "alpha");
    await result.current.testSingleModel("demo", "alpha");
  });
  expect(request).toHaveBeenCalledOnce();
  unmount();
  expect(request.mock.calls[0][1]?.signal?.aborted).toBe(true);
  pending.resolve(Response.json({ status: "ok", latencyMs: 123 }));
  await run!;
  expect(loadCatalogTestResults()).toEqual({});
});
