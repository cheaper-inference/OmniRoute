// @vitest-environment jsdom
//
// Opt-in CLAUDE_CODE_AUTO_COMPACT_WINDOW on the Claude onboarding snippet. An empty window
// field (the default) keeps the copied settings.json free of the variable; a positive number
// adds it. The builder itself is real, so the test checks the exact snippet the user copies.
import React from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

const copyToClipboard = vi.fn(async (_text: string) => true);
vi.mock("@/shared/utils/clipboard", () => ({
  copyToClipboard: (text: string) => copyToClipboard(text),
}));

const { default: en } = await import("@/i18n/messages/en.json");
const { default: ClaudeGatewayOnboardingBlock } =
  await import("@/app/(dashboard)/dashboard/cli-code/components/ClaudeGatewayOnboardingBlock");

const containers: HTMLElement[] = [];
const roots: Root[] = [];

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  while (roots.length > 0) {
    const root = roots.pop();
    act(() => root?.unmount());
  }
  while (containers.length > 0) {
    containers.pop()?.remove();
  }
});

async function renderBlock() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  containers.push(container);
  const root = createRoot(container);
  roots.push(root);
  await act(async () => {
    root.render(<ClaudeGatewayOnboardingBlock baseUrl="http://localhost:20128" />);
  });
  return container;
}

function enterWindow(container: HTMLElement, value: string) {
  const input = container.querySelector<HTMLInputElement>("input");
  expect(input, "the auto-compact window field must exist").not.toBeNull();
  // React tracks the value through its own setter; set the native one and fire `input`.
  const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  act(() => {
    setValue?.call(input, value);
    input?.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

function snippetText(container: HTMLElement): string {
  return container.querySelector("pre")?.textContent ?? "";
}

function copyButton(container: HTMLElement): HTMLButtonElement {
  const button = container.querySelector("button");
  expect(button, "the copy button must exist").not.toBeNull();
  return button as HTMLButtonElement;
}

async function clickCopy(container: HTMLElement) {
  await act(async () => {
    copyButton(container).click();
  });
}

describe("ClaudeGatewayOnboardingBlock — window note", () => {
  it("shows the note, which gives the 1M default and the variable for a smaller window", async () => {
    const container = await renderBlock();

    expect(container.textContent).toContain("ccOnboardingWindowNote");
    expect(en.cliTools.ccOnboardingWindowNote).toContain("assumes a 1M context window");
    expect(en.cliTools.ccOnboardingWindowNote).toContain("CLAUDE_CODE_MAX_CONTEXT_TOKENS");
  });
});

describe("ClaudeGatewayOnboardingBlock — opt-in CLAUDE_CODE_AUTO_COMPACT_WINDOW", () => {
  it("adds CLAUDE_CODE_AUTO_COMPACT_WINDOW to the snippet when a window is entered", async () => {
    const container = await renderBlock();

    enterWindow(container, "230000");

    expect(snippetText(container)).toContain('"CLAUDE_CODE_AUTO_COMPACT_WINDOW": "230000"');
  });

  it("leaves CLAUDE_CODE_AUTO_COMPACT_WINDOW out of the snippet while the field is empty", async () => {
    const container = await renderBlock();

    // The field starts empty and the preview is rendered, so the absence below is not vacuous.
    expect(container.querySelector<HTMLInputElement>("input")?.value).toBe("");
    expect(container.querySelector("pre"), "the preview must render").not.toBeNull();
    expect(snippetText(container)).toContain("ANTHROPIC_BASE_URL");
    expect(snippetText(container)).not.toContain("CLAUDE_CODE_AUTO_COMPACT_WINDOW");
  });

  it("shows a message and leaves the variable out for 0", async () => {
    const container = await renderBlock();

    enterWindow(container, "0");

    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      "ccOnboardingWindowInvalid"
    );
    expect(snippetText(container)).not.toContain("CLAUDE_CODE_AUTO_COMPACT_WINDOW");
  });

  it("clears the message once the window is a positive whole number", async () => {
    const container = await renderBlock();

    enterWindow(container, "0");
    enterWindow(container, "230000");

    expect(container.querySelector('[role="alert"]')).toBeNull();
    expect(snippetText(container)).toContain('"CLAUDE_CODE_AUTO_COMPACT_WINDOW": "230000"');
  });

  it("shows Copied only while the copied snippet is still the preview", async () => {
    const container = await renderBlock();
    enterWindow(container, "230000");

    await clickCopy(container);

    expect(copyToClipboard).toHaveBeenLastCalledWith(snippetText(container));
    expect(copyButton(container).textContent).toBe("ccOnboardingCopied");

    // The preview changes: what was copied is no longer what is shown.
    enterWindow(container, "240000");
    expect(copyButton(container).textContent).toBe("ccOnboardingCopy");

    // Back to the copied text: it matches the preview again.
    enterWindow(container, "230000");
    expect(copyButton(container).textContent).toBe("ccOnboardingCopied");
  });
});
