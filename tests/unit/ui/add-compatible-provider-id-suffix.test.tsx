// @vitest-environment jsdom
//
// Optional "Provider ID suffix" field of the compatible-provider Add modal: a filled
// suffix is sent as `providerIdSuffix` (trimmed), a blank one is omitted so the server
// keeps the random UUID, and a 409 duplicate-id response surfaces the localized
// conflict message.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

const { default: AddCompatibleProviderModal } =
  await import("../../../src/app/(dashboard)/dashboard/providers/components/AddCompatibleProviderModal");

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];

type ModalProps = React.ComponentProps<typeof AddCompatibleProviderModal>;

function render(props: Partial<ModalProps>) {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  const renderProps = (nextProps: Partial<ModalProps>) => {
    act(() => {
      root.render(
        <AddCompatibleProviderModal
          isOpen
          mode="openai"
          onClose={() => {}}
          onCreated={() => {}}
          {...nextProps}
        />
      );
    });
  };
  renderProps(props);
  containers.push({ root, el });
  // Queries go through document.body: the dialog is portaled there (KEA-7886).
  return { el: document.body, rerender: renderProps };
}

function inputByLabel(el: Element, label: string): HTMLInputElement {
  const inputs = Array.from(el.querySelectorAll<HTMLInputElement>("input"));
  const found = inputs.find((i) => {
    const labelEl = i.previousElementSibling || i.parentElement?.previousElementSibling;
    return labelEl?.textContent === label;
  });
  if (!found) throw new Error(`No input for label: ${label}`);
  return found;
}

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
  if (!setter) throw new Error("Missing input value setter");
  act(() => {
    setter.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
  });
}

async function waitFor(fn: () => boolean, timeoutMs = 2000) {
  const start = Date.now();
  while (!fn()) {
    if (Date.now() - start > timeoutMs) throw new Error("waitFor timed out");
    await new Promise((r) => setTimeout(r, 20));
  }
}

const fetchMock = vi.fn<typeof fetch>();

async function submittedBody() {
  await waitFor(() => fetchMock.mock.calls.length > 0);
  const [url, init] = fetchMock.mock.calls[0];
  expect(String(url)).toBe("/api/provider-nodes");
  if (typeof init?.body !== "string") throw new Error("Expected a JSON request body");
  const body: unknown = JSON.parse(init.body);
  if (!body || typeof body !== "object" || Array.isArray(body))
    throw new Error("Expected a provider object");
  return body;
}

beforeEach(() => {
  vi.clearAllMocks();
  fetchMock.mockImplementation(async () => Response.json({ node: {} }));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  for (const { root, el } of containers.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
  vi.unstubAllGlobals();
});

describe("AddCompatibleProviderModal — provider ID suffix", () => {
  function getDialog(el: Element) {
    const modal = el.querySelector('[role="dialog"]');
    if (!modal) throw new Error("Missing provider dialog");
    return modal;
  }

  function fillRequired(modal: Element) {
    setInputValue(inputByLabel(modal, "nameLabel"), "My Node");
    setInputValue(inputByLabel(modal, "prefixLabel"), "mynode");
  }

  function clickAdd(modal: Element) {
    const buttons = Array.from(modal.querySelectorAll<HTMLButtonElement>("button"));
    const addBtn = buttons.find((b) => b.textContent === "add");
    if (!addBtn) throw new Error("Missing add button");
    act(() => addBtn.click());
  }

  it("sends the trimmed suffix as providerIdSuffix", async () => {
    const { el } = render({});
    const modal = getDialog(el);
    fillRequired(modal);
    setInputValue(inputByLabel(modal, "providerIdSuffixLabel"), "  team-gw  ");

    clickAdd(modal);
    expect(await submittedBody()).toHaveProperty("providerIdSuffix", "team-gw");
  });

  it("omits providerIdSuffix when left blank (server keeps the UUID)", async () => {
    const { el } = render({ mode: "anthropic" });
    const modal = getDialog(el);
    fillRequired(modal);
    setInputValue(inputByLabel(modal, "providerIdSuffixLabel"), "   ");

    clickAdd(modal);
    expect("providerIdSuffix" in (await submittedBody())).toBe(false);
  });

  it("shows the localized conflict message on 409", async () => {
    const onCreated = vi.fn();
    fetchMock.mockImplementation(async () =>
      Response.json({ error: { message: "Provider node ID already exists" } }, { status: 409 })
    );
    const { el } = render({ onCreated });
    const modal = getDialog(el);
    fillRequired(modal);
    setInputValue(inputByLabel(modal, "providerIdSuffixLabel"), "shared");

    clickAdd(modal);
    await waitFor(() => modal.textContent?.includes("providerIdConflict") ?? false);

    expect(modal.querySelector('[role="alert"]')?.textContent).toBe("providerIdConflict");
    expect(onCreated).not.toHaveBeenCalled();
  });
});
