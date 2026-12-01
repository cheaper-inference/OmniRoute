/**
 * The "Import to CC Switch" dialog on the API keys page: it reads the key once when it
 * opens, builds the ccswitch:// link only on the click, and keeps the button off until
 * the link can be built (key read, model picked where the tool needs one).
 */
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const baseUrl = { value: "https://omni.example.com" };

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
vi.mock("@/shared/hooks/useDisplayBaseUrl", () => ({ useDisplayBaseUrl: () => baseUrl.value }));
vi.mock("@omniroute/ui-kit/alert", () => ({
  Alert: ({ title }: { title: React.ReactNode }) => <div role="alert">{title}</div>,
}));
vi.mock("@/shared/components/Icon", () => ({ default: () => null }));
vi.mock("@/shared/components/Loading", () => ({ Spinner: () => null }));
vi.mock("@/shared/components/Button", () => ({
  default: ({
    children,
    onClick,
    disabled,
    "data-testid": testId,
  }: {
    children: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    "data-testid"?: string;
  }) => (
    <button type="button" onClick={onClick} disabled={disabled} data-testid={testId}>
      {children}
    </button>
  ),
}));
vi.mock("@/shared/components/Modal", () => ({
  default: ({ children, footer }: { children: React.ReactNode; footer?: React.ReactNode }) => (
    <div>
      {children}
      {footer}
    </div>
  ),
}));
vi.mock("@/shared/components/Select", () => ({
  default: ({
    value,
    onChange,
    options,
  }: {
    value: string;
    onChange: (event: { target: { value: string } }) => void;
    options: Array<{ value: string; label: string }>;
  }) => (
    <select data-testid="app-select" value={value} onChange={(e) => onChange(e)}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  ),
}));
vi.mock("@/shared/components/ModelSelectField", () => ({
  default: ({ value, onChange }: { value: string; onChange: (value: string) => void }) => (
    <input data-testid="model-input" value={value} onChange={(e) => onChange(e.target.value)} />
  ),
}));

import CcSwitchImportModal from "@/app/(dashboard)/dashboard/api-manager/components/CcSwitchImportModal";

const mounted: Array<{ container: HTMLDivElement; root: Root }> = [];

afterEach(() => {
  for (const { container, root } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  baseUrl.value = "https://omni.example.com";
});

async function flush() {
  await act(async () => {
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
}

async function renderModal(opts: { key: string | null; hasSelfUsageScope?: boolean }) {
  const openLink = vi.fn();
  const loadApiKey = vi.fn(async () => opts.key);
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  mounted.push({ container, root });
  await act(async () => {
    root.render(
      <CcSwitchImportModal
        target={{
          id: "key-1",
          name: "laptop",
          hasSelfUsageScope: opts.hasSelfUsageScope ?? true,
          loadApiKey,
        }}
        onClose={() => {}}
        openLink={openLink}
      />
    );
  });
  await flush();
  const openButton = () =>
    container.querySelector<HTMLButtonElement>('[data-testid="cc-switch-open"]')!;
  return { container, openLink, loadApiKey, openButton };
}

function linkParams(link: string) {
  return new URLSearchParams(link.slice("ccswitch://v1/import?".length));
}

function setValue(element: HTMLInputElement | HTMLSelectElement, value: string) {
  const proto =
    element instanceof HTMLSelectElement ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
  Object.getOwnPropertyDescriptor(proto, "value")!.set!.call(element, value);
  element.dispatchEvent(
    new Event(element instanceof HTMLSelectElement ? "change" : "input", { bubbles: true })
  );
}

describe("CcSwitchImportModal", () => {
  it("reads the key once and opens a Claude Code link with the usage script", async () => {
    const { openLink, loadApiKey, openButton } = await renderModal({ key: "sk-omni-1" });
    expect(loadApiKey).toHaveBeenCalledTimes(1);
    expect(openButton().disabled).toBe(false);

    await act(async () => openButton().click());

    expect(openLink).toHaveBeenCalledTimes(1);
    const params = linkParams(openLink.mock.calls[0][0]);
    expect(params.get("app")).toBe("claude");
    expect(params.get("apiKey")).toBe("sk-omni-1");
    expect(params.get("endpoint")).toBe("https://omni.example.com");
    expect(params.get("name")).toBe("OmniRoute (laptop)");
    expect(params.get("usageEnabled")).toBe("true");
    expect(params.get("usageScript")).toBeTruthy();
    // The button turns into "Sent" so a second click does not import a second copy.
    expect(openButton().disabled).toBe(true);
    expect(openButton().textContent).toBe("ccSwitchSent");
  });

  it("keeps the button off for Codex until a model is picked", async () => {
    const { container, openLink, openButton } = await renderModal({ key: "sk-omni-1" });

    await act(async () =>
      setValue(container.querySelector<HTMLSelectElement>('[data-testid="app-select"]')!, "codex")
    );
    expect(openButton().disabled).toBe(true);

    await act(async () =>
      setValue(
        container.querySelector<HTMLInputElement>('[data-testid="model-input"]')!,
        "combo/coding"
      )
    );
    expect(openButton().disabled).toBe(false);

    await act(async () => openButton().click());
    const params = linkParams(openLink.mock.calls[0][0]);
    expect(params.get("app")).toBe("codex");
    expect(params.get("endpoint")).toBe("https://omni.example.com/v1");
    expect(params.get("model")).toBe("combo/coding");
  });

  it("leaves the usage script out for a key without the self-usage scope", async () => {
    const { container, openLink, openButton } = await renderModal({
      key: "sk-omni-1",
      hasSelfUsageScope: false,
    });
    expect(container.textContent).toContain("ccSwitchUsageNeedsScope");
    await act(async () => openButton().click());
    expect(linkParams(openLink.mock.calls[0][0]).has("usageScript")).toBe(false);
  });

  it("explains that the balance needs HTTPS on a plain-HTTP address", async () => {
    baseUrl.value = "http://localhost:20128";
    const { container } = await renderModal({ key: "sk-omni-1" });
    expect(container.textContent).toContain("ccSwitchUsageNeedsHttps");
  });

  it("shows why and keeps the button off when the key cannot be read", async () => {
    const { container, openLink, openButton } = await renderModal({ key: null });
    expect(container.querySelector('[role="alert"]')?.textContent).toBe("ccSwitchKeyUnavailable");
    expect(openButton().disabled).toBe(true);
    await act(async () => openButton().click());
    expect(openLink).not.toHaveBeenCalled();
  });
});
