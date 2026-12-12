// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import CursorAgentNudge from "@/app/(dashboard)/dashboard/providers/[id]/components/CursorAgentNudge";

const STORAGE_KEY = "omniroute.cursorAgentNudgeDismissed";
const DISMISS_EVENT = "omniroute:cursor-agent-nudge-dismissed";
const mountedRoots = new Map<HTMLDivElement, Root>();

vi.mock("next-intl", () => ({ useTranslations: () => (k: string) => k }));

function mockFetch(cursorAgentAvailable: boolean | null) {
  return vi.fn(async (_url: string) => {
    if (cursorAgentAvailable === null) {
      return { ok: false, json: async () => ({}) } as Response;
    }
    return { ok: true, json: async () => ({ cursorAgentAvailable }) } as Response;
  });
}

async function flushEffects() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

function renderNudge() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  mountedRoots.set(container, root);
  act(() => {
    root.render(<CursorAgentNudge />);
  });
  return { container, root };
}

async function unmountNudges() {
  try {
    await act(async () => {
      for (const root of mountedRoots.values()) root.unmount();
    });
  } finally {
    for (const container of mountedRoots.keys()) container.remove();
    mountedRoots.clear();
  }
}

describe("CursorAgentNudge", () => {
  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    localStorage.removeItem(STORAGE_KEY);
  });

  afterEach(async () => {
    try {
      await unmountNudges();
    } finally {
      localStorage.removeItem(STORAGE_KEY);
      vi.unstubAllGlobals();
    }
  });

  it("renders when cursorAgentAvailable is false", async () => {
    vi.stubGlobal("fetch", mockFetch(false));
    const { container } = renderNudge();
    await flushEffects();

    expect(container.querySelector("[role='complementary']")).not.toBeNull();
  });

  it("does not render when cursorAgentAvailable is true", async () => {
    vi.stubGlobal("fetch", mockFetch(true));
    const { container } = renderNudge();
    await flushEffects();

    expect(container.querySelector("[role='complementary']")).toBeNull();
  });

  it("does not render while the availability check is still pending or unreachable", async () => {
    vi.stubGlobal("fetch", mockFetch(null)); // res.ok === false -> stays in the "unknown" state
    const { container } = renderNudge();
    await flushEffects();

    expect(container.querySelector("[role='complementary']")).toBeNull();
  });

  it("fetches /api/providers/cursor/agent-availability, NOT /api/oauth/cursor/auto-import", async () => {
    const fetchMock = mockFetch(false);
    vi.stubGlobal("fetch", fetchMock);
    renderNudge();
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith("/api/providers/cursor/agent-availability");
    for (const call of fetchMock.mock.calls) {
      expect(String(call[0])).not.toContain("/api/oauth/cursor/auto-import");
    }
  });

  it("dismiss button hides the banner and persists the dismissal to localStorage", async () => {
    vi.stubGlobal("fetch", mockFetch(false));
    const { container } = renderNudge();
    await flushEffects();
    expect(container.querySelector("[role='complementary']")).not.toBeNull();

    const dismissButton = container.querySelector("button");
    expect(dismissButton).not.toBeNull();
    act(() => {
      dismissButton?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    expect(container.querySelector("[role='complementary']")).toBeNull();
    expect(localStorage.getItem(STORAGE_KEY)).toBe("true");
  });

  it("stays hidden across a fresh render once dismissed (localStorage persistence — no reappear)", async () => {
    localStorage.setItem(STORAGE_KEY, "true");
    vi.stubGlobal("fetch", mockFetch(false)); // still "unavailable" — dismissal alone must suppress it
    const { container } = renderNudge();
    await flushEffects();

    expect(container.querySelector("[role='complementary']")).toBeNull();
  });

  it("stays hidden after an actual unmount+remount of the same dismissed state", async () => {
    vi.stubGlobal("fetch", mockFetch(false));
    const { container: first, root: firstRoot } = renderNudge();
    await flushEffects();
    const dismissButton = first.querySelector("button");
    act(() => {
      dismissButton?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    act(() => {
      firstRoot.unmount();
    });
    mountedRoots.delete(first);
    first.remove();

    const { container: second } = renderNudge();
    await flushEffects();
    expect(second.querySelector("[role='complementary']")).toBeNull();
  });

  it("hydrates without a mismatch warning (SSR always renders nothing before the fetch resolves)", async () => {
    vi.stubGlobal("fetch", mockFetch(false));

    const serverHtml = renderToString(<CursorAgentNudge />);
    // The component renders null on the server (available starts at null,
    // getServerSnapshot() returns true but `available !== false` short-circuits
    // the render to null regardless) — this proves that invariant holds.
    expect(serverHtml).toBe("");

    const container = document.createElement("div");
    container.innerHTML = serverHtml;
    document.body.appendChild(container);

    const addListener = vi.spyOn(window, "addEventListener");
    const removeListener = vi.spyOn(window, "removeEventListener");
    const errors: unknown[][] = [];
    const originalConsoleError = console.error;
    console.error = (...args: unknown[]) => {
      errors.push(args);
    };

    try {
      await act(async () => {
        mountedRoots.set(container, hydrateRoot(container, <CursorAgentNudge />));
      });
      await flushEffects();
      expect(container.querySelector("[role='complementary']")).not.toBeNull();

      const handler = addListener.mock.calls.find(([name]) => name === DISMISS_EVENT)?.[1];
      expect(typeof handler).toBe("function");
      await unmountNudges();
      expect(removeListener).toHaveBeenCalledWith(DISMISS_EVENT, handler);
    } finally {
      console.error = originalConsoleError;
      addListener.mockRestore();
      removeListener.mockRestore();
    }

    const hydrationWarnings = errors.filter((args) =>
      args.some((a) => typeof a === "string" && /hydrat/i.test(a))
    );
    expect(hydrationWarnings).toEqual([]);
  });
});
