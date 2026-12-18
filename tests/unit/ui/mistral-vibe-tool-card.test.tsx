// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/shared/components/ProviderIcon", () => ({
  default: () => <span data-testid="provider-icon" />,
}));
vi.mock("@/app/(dashboard)/dashboard/cli-code/components/CliStatusBadge", () => ({
  default: ({ effectiveConfigStatus }: { effectiveConfigStatus: string | null }) => (
    <span data-testid="status-badge">{effectiveConfigStatus}</span>
  ),
}));
vi.mock("@/shared/components/Icon", () => ({
  default: ({ name }: { name: string }) => <span data-icon={name} />,
}));
vi.mock("@/shared/components/Input", () => ({
  default: ({
    value,
    onChange,
    placeholder,
    "aria-label": ariaLabel,
  }: {
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    "aria-label"?: string;
  }) => (
    <input aria-label={ariaLabel} value={value} placeholder={placeholder} onChange={onChange} />
  ),
}));
vi.mock("@/shared/components/Select", () => ({
  default: ({
    id,
    value,
    onChange,
    children,
  }: {
    id?: string;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    children?: React.ReactNode;
  }) => (
    <select id={id} value={value} onChange={onChange}>
      {children}
    </select>
  ),
}));
vi.mock("@/shared/components/Notice", () => ({
  default: ({ title, children }: { title?: string; children?: React.ReactNode }) => (
    <div data-testid="notice">
      {title}
      {children}
    </div>
  ),
}));
vi.mock("@/shared/components/Loading", () => ({
  Spinner: () => <span data-testid="spinner" />,
}));
vi.mock("@/shared/components/Card", () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  CardSection: ({ children }: { children: React.ReactNode }) => <section>{children}</section>,
}));
vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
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
  ModelSelectModal: () => null,
  ManualConfigModal: ({
    isOpen,
    title,
    configs,
  }: {
    isOpen: boolean;
    title?: string;
    configs?: Array<{ filename: string; content: string }>;
  }) =>
    isOpen ? (
      <div data-testid="manual-config-modal">
        <span>{title}</span>
        <pre>{JSON.stringify(configs)}</pre>
      </div>
    ) : null,
}));

const { default: MistralVibeToolCard } =
  await import("@/app/(dashboard)/dashboard/cli-code/components/MistralVibeToolCard");

const roots: Array<{ root: ReturnType<typeof createRoot>; element: HTMLDivElement }> = [];

async function flushEffects() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
}

function mountCard(props?: Partial<React.ComponentProps<typeof MistralVibeToolCard>>) {
  const element = document.createElement("div");
  document.body.appendChild(element);
  const root = createRoot(element);
  roots.push({ root, element });
  act(() => {
    root.render(
      <MistralVibeToolCard
        tool={{ name: "Mistral Vibe CLI", description: "Configure ~/.vibe/config.toml" }}
        isExpanded
        apiKeys={[{ id: "key-1", name: "Default", key: "sk-omni-1" }]}
        hasActiveProviders
        {...props}
      />
    );
  });
}

describe("MistralVibeToolCard", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    for (const { root, element } of roots.splice(0)) {
      act(() => root.unmount());
      element.remove();
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("keeps Manual Config available when vibe CLI is not installed locally", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes("/api/cli-tools/vibe-settings")) {
          return new Response(
            JSON.stringify({ installed: false, runnable: false, hasOmniRoute: false }),
            { status: 200, headers: { "Content-Type": "application/json" } }
          );
        }
        if (url.includes("/api/settings")) {
          return new Response(JSON.stringify({ apiPort: 20128 }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(JSON.stringify({ backups: [] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      })
    );

    mountCard();
    await flushEffects();

    const manualBtn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Manual Config")
    );
    expect(manualBtn).toBeDefined();
    act(() => {
      manualBtn!.click();
    });

    const modal = document.querySelector('[data-testid="manual-config-modal"]');
    expect(modal).not.toBeNull();
    expect(modal?.textContent).toContain("omniroute");
    expect(modal?.textContent).toContain("OMNIROUTE_API_KEY");
  });

  it("applies and resets Mistral Vibe settings via /api/cli-tools/vibe-settings", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.includes("/api/cli-tools/vibe-settings")) {
        if (init?.method === "POST" || init?.method === "DELETE") {
          return new Response(JSON.stringify({ success: true }), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          });
        }
        return new Response(
          JSON.stringify({
            installed: true,
            runnable: true,
            hasOmniRoute: true,
            config: {
              activeModel: "omniroute",
              provider: { api_base: "http://127.0.0.1:20128/v1" },
              model: { name: "mvibe/devstral-latest" },
            },
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.includes("/api/settings")) {
        return new Response(JSON.stringify({ apiPort: 20128 }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({ backups: [] }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    vi.stubGlobal("fetch", fetchMock);

    mountCard();
    await flushEffects();

    const applyBtn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Apply")
    );
    expect(applyBtn).toBeDefined();
    expect(applyBtn?.disabled).toBe(false);
    await act(async () => {
      applyBtn!.click();
    });
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/cli-tools/vibe-settings",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          baseUrl: "http://127.0.0.1:20128/v1",
          keyId: "key-1",
          model: "mvibe/devstral-latest",
        }),
      })
    );

    const resetBtn = [...document.querySelectorAll("button")].find((b) =>
      b.textContent?.includes("Reset")
    );
    expect(resetBtn).toBeDefined();
    await act(async () => {
      resetBtn!.click();
    });
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/cli-tools/vibe-settings",
      expect.objectContaining({ method: "DELETE" })
    );
  });
});
