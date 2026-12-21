// @vitest-environment jsdom
/**
 * Regression: editing a custom model's Target Format back to "Default (auto)"
 * must PUT targetFormat: null so the server clears the stored override.
 *
 * Previously the edit form omitted the field when the selection was empty, and
 * the server treated an absent field as unchanged, leaving the old
 * targetFormat ("openai-responses") in place forever.
 */
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";

const notify = vi.hoisted(() => ({ error: vi.fn(), success: vi.fn() }));

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => notify,
}));

vi.mock("@/shared/components", () => ({
  Badge: ({ children, title }: any) => <span title={title}>{children}</span>,
  CapabilityBadge: ({ children, title }: any) => <span title={title}>{children}</span>,
  Button: ({ children, onClick, disabled, title }: any) => (
    <button onClick={onClick} disabled={disabled} title={title}>
      {children}
    </button>
  ),
  Input: ({ label: _label, inputClassName: _cls, ...props }: any) => <input {...props} />,
  Select: ({ label: _label, selectClassName: _cls, children, ...props }: any) => (
    <select {...props}>{children}</select>
  ),
  Checkbox: ({ label: _label, ...props }: any) => <input type="checkbox" {...props} />,
}));

vi.mock(
  "../../../src/app/(dashboard)/dashboard/providers/[id]/components/ModelCompatPopover",
  () => ({ default: () => null })
);

const { default: CustomModelsSection } =
  await import("../../../src/app/(dashboard)/dashboard/providers/[id]/components/CustomModelsSection");

const setSelectValue = (select: HTMLSelectElement, value: string) => {
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLSelectElement.prototype,
    "value"
  )!.set!;
  setter.call(select, value);
  select.dispatchEvent(new Event("change", { bubbles: true }));
};

const containers: Array<{ root: ReturnType<typeof createRoot>; el: HTMLDivElement }> = [];
const puts: Array<Record<string, unknown>> = [];
const originalFetch = globalThis.fetch;

function stubFetch(targetFormat: string | null) {
  globalThis.fetch = vi.fn(async (_url: unknown, init?: RequestInit) => {
    if (init?.method === "PUT") {
      puts.push(JSON.parse(String(init.body)));
      return new Response(JSON.stringify({ ok: true }), { status: 200 });
    }
    return new Response(
      JSON.stringify({
        models: [
          {
            id: "my-model",
            name: "My Model",
            source: "manual",
            apiFormat: "chat-completions",
            supportedEndpoints: ["chat"],
            ...(targetFormat === null ? {} : { targetFormat }),
          },
        ],
        modelCompatOverrides: [],
      }),
      { status: 200 }
    );
  }) as typeof fetch;
}

async function mountAndEdit() {
  const el = document.createElement("div");
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(
      <CustomModelsSection providerId="openai-compatible-x" providerAlias="x" onCopy={() => {}} />
    );
  });
  containers.push({ root, el });
  const editButton = [...el.querySelectorAll("button")].find(
    (b) => b.getAttribute("title") === "edit"
  )!;
  await act(async () => editButton.click());
  return el;
}

const targetFormatSelect = (el: HTMLElement) =>
  [...el.querySelectorAll("select")].find(
    (s) =>
      s.id !== "custom-target-format" && s.querySelector('option[value="openai-responses"]')
  ) as HTMLSelectElement;

const clickSave = async (el: HTMLElement) => {
  const save = [...el.querySelectorAll("button")].find((b) => b.textContent === "save")!;
  await act(async () => save.click());
};

beforeEach(() => {
  puts.length = 0;
  notify.error.mockClear();
  notify.success.mockClear();
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  for (const { root, el } of containers.splice(0)) {
    act(() => root.unmount());
    el.remove();
  }
});

describe("custom model targetFormat can be cleared back to auto", () => {
  it("seeds the edit select with the stored targetFormat", async () => {
    stubFetch("openai-responses");
    const el = await mountAndEdit();
    expect(targetFormatSelect(el).value).toBe("openai-responses");
  });

  it("sends null when the user picks Default (auto)", async () => {
    stubFetch("openai-responses");
    const el = await mountAndEdit();
    await act(async () => setSelectValue(targetFormatSelect(el), ""));
    await clickSave(el);
    expect(puts).toHaveLength(1);
    expect(puts[0].targetFormat).toBeNull();
  });

  it("still sends an explicit targetFormat value when selected", async () => {
    stubFetch(null);
    const el = await mountAndEdit();
    await act(async () => setSelectValue(targetFormatSelect(el), "claude"));
    await clickSave(el);
    expect(puts).toHaveLength(1);
    expect(puts[0].targetFormat).toBe("claude");
  });
});
