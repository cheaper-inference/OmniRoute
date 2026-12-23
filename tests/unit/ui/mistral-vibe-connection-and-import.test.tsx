// @vitest-environment jsdom
import React, { act, createContext, useContext } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const notifySuccess = vi.fn();

vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => ({
    success: notifySuccess,
    error: vi.fn(),
    warning: vi.fn(),
    info: vi.fn(),
  }),
}));

const TabsCtx = createContext<{ value: string; onChange: (next: string) => void }>({
  value: "auto",
  onChange: () => undefined,
});

vi.mock("@/shared/components", () => {
  const Card = Object.assign(
    ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    {
      Section: ({ children }: { children: React.ReactNode }) => (
        <section data-testid="card-section">{children}</section>
      ),
    }
  );
  return {
    Badge: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
    Button: ({
      children,
      onClick,
      disabled,
      loading,
    }: {
      children: React.ReactNode;
      onClick?: () => void;
      disabled?: boolean;
      loading?: boolean;
    }) => (
      <button type="button" onClick={onClick} disabled={disabled || loading}>
        {children}
      </button>
    ),
    Card,
    Input: ({
      label,
      value,
      onChange,
      placeholder,
      type,
      "aria-label": ariaLabel,
    }: {
      label?: string;
      value?: string;
      onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
      placeholder?: string;
      type?: string;
      "aria-label"?: string;
    }) => (
      <label>
        {label}
        <input
          type={type || "text"}
          aria-label={ariaLabel || label}
          value={value}
          placeholder={placeholder}
          onChange={onChange}
        />
      </label>
    ),
    Modal: ({
      isOpen,
      title,
      children,
    }: {
      isOpen: boolean;
      title?: string;
      children: React.ReactNode;
    }) =>
      isOpen ? (
        <div role="dialog" aria-label={title}>
          <h2>{title}</h2>
          {children}
        </div>
      ) : null,
    Notice: ({ children, title }: { children: React.ReactNode; title?: string }) => (
      <div data-testid="notice">
        {title}
        {children}
      </div>
    ),
    SegmentedTabs: ({
      value,
      onChange,
      children,
    }: {
      value: string;
      onChange: (next: string) => void;
      children: React.ReactNode;
    }) => <TabsCtx.Provider value={{ value, onChange }}>{children}</TabsCtx.Provider>,
    SegmentedControl: ({ options }: { options: Array<{ value: string; label: string }> }) => {
      const ctx = useContext(TabsCtx);
      return (
        <div>
          {options.map((opt) => (
            <button key={opt.value} type="button" onClick={() => ctx.onChange(opt.value)}>
              {opt.label}
            </button>
          ))}
        </div>
      );
    },
    SegmentedPanel: ({ value, children }: { value: string; children: React.ReactNode }) => {
      const ctx = useContext(TabsCtx);
      return ctx.value === value ? <div>{children}</div> : null;
    },
    Select: ({
      label,
      value,
      options = [],
      onChange,
      hint,
    }: {
      label?: string;
      value?: string;
      options?: Array<{ value: string; label: string }>;
      onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
      hint?: string;
    }) => (
      <div>
        <label>
          {label}
          <select aria-label={label} value={value} onChange={onChange}>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
        {hint && <span>{hint}</span>}
      </div>
    ),
    Textarea: ({
      value,
      onChange,
      placeholder,
      "aria-label": ariaLabel,
    }: {
      value?: string;
      onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
      placeholder?: string;
      "aria-label"?: string;
    }) => (
      <textarea
        aria-label={ariaLabel}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    ),
    Toggle: ({
      checked,
      onChange,
      label,
      description,
    }: {
      checked?: boolean;
      onChange?: (checked: boolean) => void;
      label?: string;
      description?: string;
    }) => (
      <div>
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          aria-label={label}
          onClick={() => onChange?.(!checked)}
        >
          {label}
        </button>
        {description && <span>{description}</span>}
      </div>
    ),
  };
});

const { default: MistralVibeConnectionSection } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/components/modals/MistralVibeConnectionSection");
const { default: ImportMistralVibeAuthModal } =
  await import("@/app/(dashboard)/dashboard/providers/[id]/components/modals/ImportMistralVibeAuthModal");

const roots: Array<{ root: ReturnType<typeof createRoot>; element: HTMLDivElement }> = [];

async function flushEffects() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
}

function mount(node: React.ReactElement) {
  const element = document.createElement("div");
  document.body.appendChild(element);
  const root = createRoot(element);
  roots.push({ root, element });
  act(() => {
    root.render(node);
  });
  return element;
}

describe("Mistral Vibe ConnectionSection and ImportAuthModal", () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    notifySuccess.mockReset();
    fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/providers/mistral-vibe/runtime-status")) {
        return new Response(
          JSON.stringify({
            installed: true,
            runnable: true,
            command: "vibe-acp",
            commandPath: "/usr/local/bin/vibe-acp",
            acpBinary: "vibe-acp",
            hasLocalEnvKey: true,
            envPath: "/home/dev/.vibe/.env",
            httpCallSourceFlagEnabled: false,
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    for (const { root, element } of roots.splice(0)) {
      act(() => root.unmount());
      element.remove();
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("MistralVibeConnectionSection renders badges, switches transport mode, and warns when flag is off", async () => {
    const onChange = vi.fn();
    mount(
      <MistralVibeConnectionSection
        provider="mistral-vibe"
        providerSpecificData={{ vibePlanType: "chat", vibeWorkspaceName: "Acme Vibe" }}
        transportMode="http"
        httpCallSourceAttribution
        acpBinary=""
        vibeHome=""
        onChange={onChange}
      />
    );
    await flushEffects();

    expect(document.body.textContent).toContain("Plan: chat");
    expect(document.body.textContent).toContain("Acme Vibe");
    expect(document.body.textContent).toContain("MISTRAL_VIBE_HTTP_CALL_SOURCE_ENABLED");

    const select = document.querySelector<HTMLSelectElement>('select[aria-label="Transport Mode"]');
    expect(select).not.toBeNull();
    act(() => {
      select!.value = "acp";
      select!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(onChange).toHaveBeenCalledWith({ vibeTransportMode: "acp" });

    const toggle = document.querySelector<HTMLButtonElement>('button[role="switch"]');
    expect(toggle).not.toBeNull();
    act(() => {
      toggle!.click();
    });
    expect(onChange).toHaveBeenCalledWith({ vibeHttpCallSourceAttribution: false });
  });

  it("MistralVibeConnectionSection says on ACP that images and tools need the HTTP transport", async () => {
    const section = (transportMode: "acp" | "http") => (
      <MistralVibeConnectionSection
        provider="mistral-vibe"
        providerSpecificData={{}}
        transportMode={transportMode}
        httpCallSourceAttribution={false}
        acpBinary=""
        vibeHome=""
        onChange={vi.fn()}
      />
    );
    const textOnlyNotice = /Image input and tool calling work only over Direct HTTP/;

    const acp = mount(section("acp"));
    await flushEffects();
    expect(acp.textContent).toMatch(textOnlyNotice);

    const http = mount(section("http"));
    await flushEffects();
    expect(http.textContent).not.toMatch(textOnlyNotice);
  });

  it("ImportMistralVibeAuthModal handles 1-click auto-import and .env paste import", async () => {
    const onSuccess = vi.fn();
    mount(<ImportMistralVibeAuthModal onClose={vi.fn()} onSuccess={onSuccess} />);
    await flushEffects();

    expect(document.body.textContent).toContain("/home/dev/.vibe/.env");
    const autoBtn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Import from local CLI")
    );
    expect(autoBtn).toBeDefined();
    await act(async () => {
      autoBtn!.click();
    });
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/oauth/mistral-vibe/auto-import",
      expect.objectContaining({ method: "POST" })
    );
    expect(onSuccess).toHaveBeenCalledTimes(1);

    const pasteTab = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Paste Key / .env")
    );
    await act(async () => {
      pasteTab!.click();
    });
    await flushEffects();

    const textarea = document.querySelector<HTMLTextAreaElement>("textarea");
    expect(textarea).not.toBeNull();
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set;
    act(() => {
      setter?.call(textarea, 'export MISTRAL_API_KEY="vk-paste-1"');
      textarea!.dispatchEvent(new Event("input", { bubbles: true }));
      textarea!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await flushEffects();

    expect(document.body.textContent).toContain("Valid Mistral Vibe key detected.");
    const saveBtn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Save Connection")
    );
    await act(async () => {
      saveBtn!.click();
    });
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/oauth/mistral-vibe/import-token",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ token: "vk-paste-1" }),
      })
    );
    expect(notifySuccess).toHaveBeenCalled();
  });
});
