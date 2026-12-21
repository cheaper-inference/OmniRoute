// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ConsoleLogViewer from "../../../src/shared/components/ConsoleLogViewer";

// KEA-9722: secondary text in the console viewer must use the muted token as is. A faded copy of
// it (an opacity modifier on top) drops the separators to #aaaaa1 on the canvas, 2.06:1.
vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: (namespace: string) => (key: string) => `${namespace}.${key}`,
}));

vi.mock("@/shared/utils/clipboard", () => ({ copyToClipboard: vi.fn() }));

const FADED = /(^|\s)(text-[a-z-]+\/\d+|opacity-\d+)(\s|$)/;
const roots: Root[] = [];

async function renderViewer() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  roots.push(root);
  await act(async () => {
    root.render(<ConsoleLogViewer />);
    await Promise.resolve();
  });
  await act(async () => {
    vi.advanceTimersByTime(0);
    await Promise.resolve();
  });
  return container;
}

describe("ConsoleLogViewer secondary text contrast (KEA-9722)", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    vi.useFakeTimers();
  });

  afterEach(() => {
    for (const root of roots.splice(0)) {
      act(() => root.unmount());
    }
    document.body.innerHTML = "";
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("renders the status separators without fading the muted text colour", async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => [
        { timestamp: "2026-12-01T00:00:00.000Z", level: "info", message: "ready" },
      ],
    });
    const container = await renderViewer();
    const separators = [...container.querySelectorAll("span")].filter(
      (span) => span.textContent === "•"
    );

    expect(separators.length).toBeGreaterThan(0);
    for (const separator of separators) {
      expect(separator.className).not.toMatch(FADED);
    }
  });

  it("renders the file-logging note of the error alert without an opacity fade", async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new Error("offline"));
    const container = await renderViewer();
    const note = [...container.querySelectorAll("span")].find((span) =>
      span.textContent?.includes("logs.consoleViewer.fileLoggingRequired")
    );

    expect(note).toBeDefined();
    expect(note?.className ?? "").not.toMatch(FADED);
  });
});
