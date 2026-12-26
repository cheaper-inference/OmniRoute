// @vitest-environment jsdom
//
// A Vibe plan key passes the Studio probe and then spends api_budget. The server
// returns the warning; the add dialog is where the key is entered, so both of its
// modes have to put the text on screen instead of leaving it on the response.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

const { default: AddApiKeyModal } =
  await import("../../../src/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal");

const PLAN_WARNING = "This key is a Mistral Vibe plan key.";

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

function render(props: Record<string, unknown>) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  act(() => {
    root.render(
      <AddApiKeyModal
        isOpen
        onSave={async () => undefined}
        onClose={() => {}}
        {...(props as any)}
      />
    );
  });
  containers.push({ root, el });
  return document.body;
}

function setInputValue(input: HTMLInputElement | HTMLTextAreaElement, value: string) {
  const proto =
    input instanceof HTMLTextAreaElement
      ? window.HTMLTextAreaElement.prototype
      : window.HTMLInputElement.prototype;
  const setter = Object.getOwnPropertyDescriptor(proto, "value")!.set!;
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function waitFor(fn: () => boolean, timeoutMs = 3000) {
  const start = Date.now();
  while (!fn()) {
    if (Date.now() - start > timeoutMs) throw new Error("waitFor timed out");
    await new Promise((r) => setTimeout(r, 20));
  }
}

function clickText(el: HTMLElement, text: string) {
  const target = Array.from(el.querySelectorAll<HTMLElement>("button, label, [role='radio']")).find(
    (node) => node.textContent?.trim() === text
  );
  if (!target) throw new Error(`no control labelled ${text}`);
  act(() => {
    target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  return target;
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string) => {
      if (String(url).includes("/api/providers/validate")) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ valid: true, warning: PLAN_WARNING }),
        } as Response);
      }
      if (String(url).includes("/api/providers/bulk")) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              success: 1,
              failed: 0,
              total: 1,
              errors: [],
              warnings: [{ index: 0, name: "Vibe chat", message: PLAN_WARNING }],
            }),
        } as Response);
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve({ valid: true }),
      } as Response);
    })
  );
});

afterEach(() => {
  for (const { root, el } of containers.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
});

describe("AddApiKeyModal — shows the Vibe plan warning (#23769)", () => {
  it("renders the warning the Mistral check returns", async () => {
    const el = render({ provider: "mistral", providerName: "Mistral" });

    const apiKeyInput = el.querySelector<HTMLInputElement>('input[type="password"]')!;
    expect(apiKeyInput).toBeTruthy();
    setInputValue(apiKeyInput, "mstrl-test-key");

    const checkBtn = Array.from(el.querySelectorAll("button")).find(
      (b) => (apiKeyInput.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
    )!;
    act(() => {
      checkBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    await waitFor(() => el.textContent?.includes(PLAN_WARNING) ?? false);
    expect(el.textContent).toContain(PLAN_WARNING);
  });

  it("keeps a warning that was not written for the dialog off screen", async () => {
    const el = render({ provider: "openai", providerName: "OpenAI" });

    const apiKeyInput = el.querySelector<HTMLInputElement>('input[type="password"]')!;
    setInputValue(apiKeyInput, "sk-openai-key");

    const checkBtn = Array.from(el.querySelectorAll("button")).find(
      (b) => (apiKeyInput.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0
    )!;
    act(() => {
      checkBtn.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    // Wait until the dialog is done checking, so "absent" means it chose not to
    // show the text rather than "the answer has not arrived yet".
    await waitFor(() => !(document.body.textContent || "").includes("checking"));
    expect(el.textContent).not.toContain(PLAN_WARNING);
  });

  it("lists the per-entry warnings a bulk add returns", async () => {
    const el = render({ provider: "mistral", providerName: "Mistral" });

    clickText(el, "bulkTabBulkAdd");
    const bulkInput = el.querySelector<HTMLTextAreaElement>("textarea")!;
    expect(bulkInput).toBeTruthy();
    setInputValue(bulkInput, "Vibe chat|mstrl-test-key");

    clickText(el, "bulkAddAllKeys");

    // Every key saved: the dialog must stay open to say what the server noted,
    // instead of closing as if nothing needed the operator's attention.
    await waitFor(() => el.textContent?.includes(PLAN_WARNING) ?? false);
    expect(el.textContent).toContain("Vibe chat: " + PLAN_WARNING);
  });
});
