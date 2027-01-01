// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

import { CustomConfigForm } from "@/app/(dashboard)/dashboard/webhooks/components/steps/integrations/CustomConfigForm";
import { HowItWorksSidebar } from "@/app/(dashboard)/dashboard/webhooks/components/HowItWorksSidebar";
import {
  NODE_SIGNATURE_SNIPPET,
  WEBHOOK_SIGNATURE_SNIPPETS,
} from "@/app/(dashboard)/dashboard/webhooks/webhookSignatureSnippets";

const t = (key: string) => key;
let root: Root;
let container: HTMLDivElement;

const shownCode = () => container.querySelector("pre")?.textContent;

async function press(label: string) {
  const button = Array.from(container.querySelectorAll("button")).find(
    (candidate) => candidate.textContent === label || candidate.title === label
  );
  if (!button) throw new Error(`Button not found: ${label}`);
  await act(async () => {
    button.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
}

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  vi.unstubAllGlobals();
});

describe("webhook signature snippets", () => {
  it("shows and copies code for each language in the custom webhook form", async () => {
    const writeText = vi.fn(async () => undefined);
    vi.stubGlobal("navigator", { ...navigator, clipboard: { writeText } });
    await act(async () => {
      root.render(
        <CustomConfigForm value={{ endpointUrl: "", secretKey: "" }} onChange={() => {}} t={t} />
      );
    });

    for (const { label, code } of WEBHOOK_SIGNATURE_SNIPPETS) {
      await press(label);
      expect(shownCode()).toBe(code);
      await act(async () => {
        container
          .querySelector("pre")
          ?.parentElement?.querySelector("button")
          ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
      });
      expect(writeText).toHaveBeenLastCalledWith(code);
    }
  });

  it("shows the Node.js code in the setup and verification panel", async () => {
    await act(async () => {
      root.render(<HowItWorksSidebar t={t} showCustomNote />);
    });
    expect(shownCode()).toBe(NODE_SIGNATURE_SNIPPET);
  });
});
