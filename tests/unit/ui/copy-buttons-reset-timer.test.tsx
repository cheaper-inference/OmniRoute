// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { HttpProxySnippetCard } from "@/app/(dashboard)/dashboard/tools/traffic-inspector/components/HttpProxySnippetCard";
import { HmacRecipeBlock } from "@/app/(dashboard)/dashboard/webhooks/components/shared/HmacRecipeBlock";
import GetStarted from "@/app/landing/components/GetStarted";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

// The dialog schedules its own focus and teardown timers.
vi.mock("@/shared/components/Modal", () => ({
  default: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

let container: HTMLDivElement;
let root: Root | undefined;
let clipboardDescriptor: PropertyDescriptor | undefined;
const writeText = vi.fn().mockResolvedValue(undefined);

beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  vi.useFakeTimers();
  writeText.mockClear();
  clipboardDescriptor = Object.getOwnPropertyDescriptor(navigator, "clipboard");
  Object.defineProperty(navigator, "clipboard", {
    value: { writeText },
    configurable: true,
  });
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

function unmount() {
  act(() => root?.unmount());
  root = undefined;
}

afterEach(() => {
  unmount();
  container.remove();
  vi.clearAllTimers();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  if (clipboardDescriptor) {
    Object.defineProperty(navigator, "clipboard", clipboardDescriptor);
  } else {
    Reflect.deleteProperty(navigator, "clipboard");
  }
});

async function render(node: React.ReactElement) {
  await act(async () => root?.render(node));
}

function findCopyControl(label: string): HTMLElement {
  const controls = document.body.querySelectorAll<HTMLElement>("button, span");
  const control = [...controls].find(
    (element) => element.getAttribute("aria-label") === label || element.textContent === label
  );
  expect(control, `Expected copy control with label "${label}"`).toBeDefined();
  return control!;
}

async function clickCopy(label: string) {
  const control = findCopyControl(label);
  await act(async () => control.click());
}

const recipe = <HmacRecipeBlock code="sign(payload)" copyLabel="copy" copiedLabel="copied" />;

describe("copy button reset timers", () => {
  it.each([
    ["HttpProxySnippetCard", <HttpProxySnippetCard key="http" port={20128} onClose={() => {}} />],
    ["HmacRecipeBlock", recipe],
    ["GetStarted", <GetStarted key="landing" />],
  ])("clears the reset timer when %s unmounts", async (_name, element) => {
    await render(element);
    await clickCopy("copy");
    expect(writeText).toHaveBeenCalledTimes(1);
    findCopyControl("copied");

    unmount();

    expect(vi.getTimerCount()).toBe(0);
  });

  it("keeps the copied feedback for two seconds after the second click", async () => {
    await render(recipe);
    await clickCopy("copy");
    act(() => vi.advanceTimersByTime(1500));

    await clickCopy("copied");
    expect(writeText).toHaveBeenCalledTimes(2);
    act(() => vi.advanceTimersByTime(1000));
    findCopyControl("copied");

    act(() => vi.advanceTimersByTime(1000));
    findCopyControl("copy");
  });
});
