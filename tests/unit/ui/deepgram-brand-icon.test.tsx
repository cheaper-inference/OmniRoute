// @vitest-environment jsdom
import React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

const { default: ProviderIcon } = await import("@/shared/components/ProviderIcon");

const rendered: { container: HTMLElement; root: Root }[] = [];

function renderDeepgramIcon() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  rendered.push({ container, root });
  act(() => {
    root.render(<ProviderIcon providerId="deepgram" size={24} type="color" />);
  });
  return container;
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  act(() => {
    for (const { container, root } of rendered.splice(0)) {
      root.unmount();
      container.remove();
    }
  });
  document.body.innerHTML = "";
});

describe("ProviderIcon — Deepgram brand asset", () => {
  it("renders the local Deepgram SVG asset instead of an icon CDN fallback", () => {
    const container = renderDeepgramIcon();
    const img = container.querySelector("img");

    expect(img).not.toBeNull();
    expect(img?.getAttribute("src")).toBe("/providers/deepgram.svg");
    expect(container.innerHTML).not.toContain("thesvg.org");
  });
});
