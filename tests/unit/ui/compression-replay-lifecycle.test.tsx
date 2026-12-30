import { act, cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

import type { CompressionRunModel } from "@/app/(dashboard)/dashboard/compression/studio/compressionFlowModel";
import { useCompressionReplay } from "@/app/(dashboard)/dashboard/compression/studio/useCompressionReplay";

const run: CompressionRunModel = {
  requestId: "first",
  comboId: null,
  mode: "stacked",
  timestamp: 1000,
  originalTokens: 100,
  compressedTokens: 60,
  savingsPercent: 40,
  steps: [
    {
      engine: "a",
      originalTokens: 100,
      compressedTokens: 80,
      savingsPercent: 20,
      techniquesUsed: [],
    },
    {
      engine: "b",
      originalTokens: 80,
      compressedTokens: 60,
      savingsPercent: 25,
      techniquesUsed: [],
    },
  ],
};

beforeEach(() => {
  vi.useFakeTimers();
});
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

function advance(ms: number) {
  act(() => {
    vi.advanceTimersByTime(ms);
  });
}

it("pauses on a partial result, resumes to completion and restarts from the first step", () => {
  const { result } = renderHook(() => useCompressionReplay(run));
  act(() => result.current.play());
  advance(400);
  act(() => result.current.pause());
  advance(1200);
  expect(result.current.currentFrame?.compressedTokens).toBe(80);
  expect(result.current.frameIndex).toBe(0);
  expect(result.current.isComplete).toBe(false);

  act(() => result.current.play());
  advance(400);
  expect(result.current.currentFrame?.compressedTokens).toBe(60);
  expect(result.current.isComplete).toBe(true);
  expect(result.current.isPlaying).toBe(false);
  expect(vi.getTimerCount()).toBe(0);

  act(() => result.current.play());
  expect(result.current.currentFrame?.steps).toEqual([run.steps[0]]);
  expect(result.current.isComplete).toBe(false);
  act(() => result.current.reset());
  expect(result.current.currentFrame).toBeNull();
  expect(vi.getTimerCount()).toBe(0);
});

it("ignores play without data and clears active timers on replacement and unmount", () => {
  const { result, rerender, unmount } = renderHook(
    (model: CompressionRunModel | null) => useCompressionReplay(model),
    { initialProps: null as CompressionRunModel | null }
  );
  act(() => result.current.play());
  expect(result.current.isPlaying).toBe(false);
  expect(vi.getTimerCount()).toBe(0);

  rerender(run);
  act(() => result.current.setSpeed(3));
  act(() => result.current.play());
  advance(133);
  expect(result.current.currentFrame?.requestId).toBe("first");
  rerender({ ...run, requestId: "second" });
  advance(400);
  expect(result.current.currentFrame).toBeNull();
  expect(result.current.isPlaying).toBe(false);
  expect(result.current.speed).toBe(3);
  act(() => result.current.play());
  advance(133);
  expect(result.current.currentFrame?.requestId).toBe("second");
  unmount();
  expect(vi.getTimerCount()).toBe(0);
});
