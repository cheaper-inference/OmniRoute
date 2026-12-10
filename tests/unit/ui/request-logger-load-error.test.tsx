// @vitest-environment jsdom
// KEA-10410: when the request log fails to load (the dashboard session expired, say), the
// Requests tab showed a bare <p role="alert"> above the "No requests" empty state, two states at
// once. The error is now the kit Alert with a Retry button, in place of the empty state.
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

// The kit Table mounts a persistent horizontal scrollbar that measures the table with
// ResizeObserver, which jsdom does not implement.
beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
}));

vi.mock("@/store/emailPrivacyStore", () => ({
  default: () => ({ emailsVisible: true }),
}));

// Imported once, outside the tests: the first import of the logger is slow on a loaded runner.
const { default: RequestLoggerV2 } = await import("@/shared/components/RequestLoggerV2");

const REQUEST_LOG = {
  id: "log-retry",
  status: 200,
  method: "POST",
  path: "/v1/chat/completions",
  model: "gpt-after-retry",
  provider: "openai",
  timestamp: "2026-12-10T12:00:00.000Z",
  duration: 1_000,
  tokens: { in: 10, out: 5 },
};

const MOUNT_TIMEOUT_MS = 60_000;

let container: HTMLElement;
let root: Root;
let fetchMock: ReturnType<typeof vi.fn>;
let callLogsFail: boolean;

async function settle(until: () => boolean) {
  for (let attempt = 0; attempt < 50 && !until(); attempt += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 10));
    });
  }
}

const loadErrorAlert = () =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-slot="alert"]')).find((node) =>
    node.textContent?.includes("loadError")
  );

const callLogRequests = () =>
  fetchMock.mock.calls.filter(([input]) => String(input).startsWith("/api/usage/call-logs")).length;

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  window.localStorage.clear();
  callLogsFail = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
  fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.startsWith("/api/usage/call-logs")) {
      // An expired dashboard session answers the list with 401.
      return callLogsFail
        ? Response.json({ error: "Unauthorized" }, { status: 401 })
        : Response.json([REQUEST_LOG]);
    }
    if (url.startsWith("/api/provider-nodes")) return Response.json({ nodes: [] });
    if (url.startsWith("/api/logs/detail")) return Response.json({ enabled: false });
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  document.body.innerHTML = "";
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("RequestLoggerV2 load error (KEA-10410)", () => {
  async function renderFailed() {
    await act(async () => {
      root.render(<RequestLoggerV2 />);
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
    await settle(
      () => Boolean(loadErrorAlert()) || Boolean(container.querySelector('p[role="alert"]'))
    );
  }

  it(
    "shows the kit alert with a Retry button instead of the empty state",
    async () => {
      await renderFailed();

      const alert = loadErrorAlert();
      expect(alert, "the load error is the kit Alert").toBeDefined();
      expect(alert!.getAttribute("role")).toBe("alert");
      expect(alert!.getAttribute("data-variant")).toBe("critical");
      // Not the bare paragraph the page used to show.
      expect(container.querySelector('p[role="alert"]')).toBeNull();
      // One state at a time: "we could not load" is not followed by "there is nothing here".
      expect(container.textContent).not.toContain("noLogs");

      const retry = Array.from(alert!.querySelectorAll("button")).find(
        (button) => button.textContent?.trim() === "retry"
      );
      expect(retry, "a Retry button inside the alert").toBeDefined();
    },
    MOUNT_TIMEOUT_MS
  );

  it(
    "Retry reloads the list and the alert gives way to the rows",
    async () => {
      await renderFailed();
      const alert = loadErrorAlert();
      expect(alert).toBeDefined();
      const before = callLogRequests();

      callLogsFail = false;
      const retry = Array.from(alert!.querySelectorAll("button")).find(
        (button) => button.textContent?.trim() === "retry"
      );
      await act(async () => {
        retry!.click();
        await Promise.resolve();
      });
      await settle(() => Boolean(container.querySelector("tbody tr")));

      expect(callLogRequests()).toBeGreaterThan(before);
      expect(loadErrorAlert()).toBeUndefined();
      expect(container.textContent).toContain("gpt-after-retry");
    },
    MOUNT_TIMEOUT_MS
  );
});
