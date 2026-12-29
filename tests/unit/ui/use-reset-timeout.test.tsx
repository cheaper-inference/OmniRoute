// @vitest-environment jsdom
import { act, cleanup, renderHook } from "@testing-library/react";
import { useState } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { useResetTimeout } from "@/shared/hooks/useResetTimeout";

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

describe("useResetTimeout", () => {
  it("leaves no pending timer after unmount", () => {
    const { result, unmount } = renderHook(useResetTimeout);
    const reset = vi.fn();

    result.current.schedule(reset, 2000);
    expect(vi.getTimerCount()).toBe(1);

    unmount();
    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(reset).not.toHaveBeenCalled();
  });

  it("keeps feedback for the full delay after the latest schedule", () => {
    const { result } = renderHook(() => {
      const { schedule } = useResetTimeout();
      const [saved, setSaved] = useState(false);

      return {
        saved,
        save() {
          setSaved(true);
          schedule(() => setSaved(false), 2000);
        },
      };
    });

    act(() => result.current.save());
    act(() => vi.advanceTimersByTime(1000));
    act(() => result.current.save());
    expect(vi.getTimerCount()).toBe(1);

    act(() => vi.advanceTimersByTime(1999));
    expect(result.current.saved).toBe(true);

    act(() => vi.advanceTimersByTime(1));
    expect(result.current.saved).toBe(false);
  });

  it("cancels the scheduled callback on clear", () => {
    const { result } = renderHook(useResetTimeout);
    const reset = vi.fn();

    result.current.schedule(reset, 2000);
    result.current.clear();

    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(reset).not.toHaveBeenCalled();
  });

  it("ignores schedules from async work that finishes after unmount", async () => {
    const { result, unmount } = renderHook(useResetTimeout);
    const reset = vi.fn();
    const { schedule } = result.current;
    const pendingSave = Promise.resolve().then(() => schedule(reset, 2000));

    unmount();
    await pendingSave;

    expect(vi.getTimerCount()).toBe(0);
    vi.advanceTimersByTime(2000);
    expect(reset).not.toHaveBeenCalled();
  });
});
