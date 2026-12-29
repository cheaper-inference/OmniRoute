// @vitest-environment jsdom
/**
 * #21941: /callback relays the OAuth code/state through three channels. When a direct channel
 * (opener postMessage or BroadcastChannel) succeeds, the localStorage fallback must not also
 * receive the credential-bearing payload — the entry would linger whenever no receiver removes
 * it. When every direct channel fails, the fallback must still carry the relay data, without
 * the redundant full URL that no consumer reads.
 */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/shared/components/Card", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

vi.mock("@/shared/components/Icon", () => ({ default: () => null }));
vi.mock("@/shared/components/Loading", () => ({ Spinner: () => null }));

const { default: CallbackPage } = await import("../../../src/app/callback/page");

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function mount() {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => {
    root.render(<CallbackPage />);
  });
  containers.push({ root, el });
}

async function flushEffects() {
  await act(async () => {
    await Promise.resolve();
  });
}

beforeEach(() => {
  vi.useFakeTimers();
  localStorage.clear();
  window.history.replaceState({}, "", "/callback?code=test-code&state=test-state");
  window.close = vi.fn();
});

afterEach(() => {
  for (const { root, el } of containers) {
    act(() => root.unmount());
    el.remove();
  }
  containers.length = 0;
  vi.runOnlyPendingTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  Object.defineProperty(window, "opener", { configurable: true, value: null });
});

it("does not write the localStorage fallback after postMessage succeeds", async () => {
  const postMessage = vi.fn();
  Object.defineProperty(window, "opener", {
    configurable: true,
    value: {
      location: { origin: window.location.origin },
      postMessage,
    },
  });

  mount();
  await flushEffects();

  expect(postMessage).toHaveBeenCalled();
  expect(localStorage.getItem("oauth_callback")).toBeNull();
});

it("writes code/state without the full URL when every direct channel fails", async () => {
  Object.defineProperty(window, "opener", { configurable: true, value: null });
  vi.stubGlobal(
    "BroadcastChannel",
    class {
      constructor() {
        throw new Error("BroadcastChannel unsupported");
      }
    }
  );

  mount();
  await flushEffects();

  const raw = localStorage.getItem("oauth_callback");
  expect(raw).not.toBeNull();
  const data = JSON.parse(raw as string);
  expect(data.code).toBe("test-code");
  expect(data.state).toBe("test-state");
  expect(data.timestamp).toBeTypeOf("number");
  expect(data).not.toHaveProperty("fullUrl");
});
