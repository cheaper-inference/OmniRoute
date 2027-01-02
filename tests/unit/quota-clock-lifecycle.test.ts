import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

import { useQuotaClock } from "../../src/app/(dashboard)/dashboard/usage/components/ProviderLimits/useQuotaClock.ts";

test("changing the quota interval replaces the previous tick schedule", async (t) => {
  const dom = new JSDOM("<!doctype html><body></body>");
  const globals = globalThis as Record<string, unknown>;
  for (const [key, value] of Object.entries({
    window: dom.window,
    document: dom.window.document,
  })) {
    const previous = Object.getOwnPropertyDescriptor(globals, key);
    t.after(() => {
      if (previous) Object.defineProperty(globals, key, previous);
      else delete globals[key];
    });
    globals[key] = value;
  }
  t.after(() => dom.window.close());

  const { act, renderHook } = await import("@testing-library/react/pure");
  t.mock.timers.enable({ apis: ["Date", "setInterval"], now: 0 });
  const { result, rerender, unmount } = renderHook((ms: number) => useQuotaClock(ms), {
    initialProps: 1_000,
  });
  const advance = (ms: number) =>
    act(() => {
      t.mock.timers.tick(ms);
    });
  try {
    advance(1_000);
    assert.equal(result.current.now, 1_000);
    rerender(2_500);
    advance(1_000);
    assert.equal(result.current.now, 1_000, "the old interval must no longer tick");
    advance(1_500);
    assert.equal(result.current.now, 3_500);
  } finally {
    unmount();
  }
});
