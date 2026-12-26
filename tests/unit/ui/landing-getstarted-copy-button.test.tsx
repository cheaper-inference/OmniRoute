// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import GetStarted from "@/app/landing/components/GetStarted";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

let container: HTMLDivElement;
let root: Root | undefined;
let clipboardDescriptor: PropertyDescriptor | undefined;
const writeText = vi.fn().mockResolvedValue(undefined);

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  writeText.mockClear();
  clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root?.unmount());
  root = undefined;
  container.remove();
  vi.unstubAllGlobals();
  if (clipboardDescriptor) Object.defineProperty(navigator, "clipboard", clipboardDescriptor);
  else Reflect.deleteProperty(navigator, "clipboard");
});

describe("landing GetStarted copy command", () => {
  it("is a native button, so keyboard users can focus it and copy the command", async () => {
    await act(async () => root?.render(<GetStarted />));
    const commandText = [...container.querySelectorAll<HTMLElement>("span")].find(
      (el) => el.textContent === "npx omniroute"
    );
    const control = commandText?.parentElement;
    expect(control?.tagName).toBe("BUTTON");
    expect(control?.getAttribute("type")).toBe("button");

    control!.focus();
    expect(document.activeElement).toBe(control);

    await act(async () => control!.click());
    expect(writeText).toHaveBeenCalledWith("npx omniroute");
  });
});
