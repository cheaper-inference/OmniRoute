import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const translate = (key: string) => key;
let manualConfigs: Array<{ filename: string; content: string }> = [];

vi.mock("next-intl", () => ({ useTranslations: () => translate }));
vi.mock("@/shared/components/ProviderIcon", () => ({ default: () => null }));
vi.mock("@/app/(dashboard)/dashboard/cli-code/components/CliStatusBadge", () => ({
  default: () => null,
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
  ManualConfigModal: ({ configs }: { configs: typeof manualConfigs }) => {
    manualConfigs = configs;
    return null;
  },
}));

import CodexToolCard from "@/app/(dashboard)/dashboard/cli-code/components/CodexToolCard";

const mounted: Array<{ container: HTMLDivElement; root: Root }> = [];

const jsonResponse = (body: unknown) => ({
  ok: true,
  json: async () => body,
});

const waitFor = async (predicate: () => boolean, timeoutMs = 2000) => {
  const started = Date.now();
  while (!predicate()) {
    if (Date.now() - started > timeoutMs) throw new Error("waitFor timed out");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
};

const chatOption = (container: HTMLElement) => container.querySelector('option[value="chat"]');

const buttonByText = (container: HTMLElement, text: string) =>
  Array.from(container.querySelectorAll("button")).find(
    (button) => button.textContent?.trim() === text
  );

afterEach(() => {
  for (const { container, root } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  vi.restoreAllMocks();
});

describe("CodexToolCard wire API", () => {
  it("offers no chat wire API and applies no wireApi over a stored chat config", async () => {
    const posted: Array<Record<string, unknown>> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
        const url = String(input);
        if (url === "/api/cli-tools/codex-settings" && init?.method === "POST") {
          posted.push(JSON.parse(String(init.body)));
          return jsonResponse({ success: true });
        }
        if (url === "/api/cli-tools/codex-settings") {
          return jsonResponse({
            installed: true,
            runnable: true,
            config:
              'model = "gpt-5.6-sol"\nbase_url = "http://localhost:20128/v1"\nwire_api = "chat"\n',
          });
        }
        if (url === "/api/models/alias") return jsonResponse({ aliases: {} });
        if (url === "/api/cli-tools/codex-profiles") return jsonResponse({ profiles: [] });
        if (url === "/api/cli-tools/backups?tool=codex") return jsonResponse({ backups: [] });
        throw new Error(`Unexpected fetch: ${url}`);
      })
    );

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    mounted.push({ container, root });

    await act(async () => {
      root.render(
        <CodexToolCard
          tool={{ name: "Codex" }}
          isExpanded
          baseUrl="http://localhost:20128"
          apiKeys={[]}
          activeProviders={[]}
          cloudEnabled={false}
          batchStatus={null}
          lastConfiguredAt={null}
        />
      );
    });

    await waitFor(() => Boolean(buttonByText(container, "apply")));
    expect(chatOption(container)).toBeNull();
    const manualToml = manualConfigs.find(({ filename }) => filename.endsWith("config.toml"));
    expect(manualToml?.content).toMatch(/^experimental_bearer_token = ".+"$/m);
    expect(manualToml?.content).not.toContain("env_key");

    await act(async () => {
      buttonByText(container, "apply")!.click();
    });
    await waitFor(() => posted.length === 1);

    expect(posted[0].baseUrl).toBe("http://localhost:20128/v1");
    expect(posted[0]).not.toHaveProperty("wireApi");
  });
});
