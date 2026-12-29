import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const translate = (key: string) => key;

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
  ManualConfigModal: () => null,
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

const catalogCheckbox = (container: HTMLElement): HTMLInputElement | null =>
  Array.from(container.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')).find((input) =>
    input.closest("label")?.textContent?.includes("codexModelCatalog")
  ) ?? null;

const applyButton = (container: HTMLElement) =>
  Array.from(container.querySelectorAll("button")).find(
    (button) =>
      button.textContent?.trim() === "apply" &&
      button.querySelector('svg.oi-icon[data-icon="save"]') !== null
  );

afterEach(() => {
  for (const { container, root } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  vi.restoreAllMocks();
});

const renderCard = async (
  applyResponse: Record<string, unknown>,
  fixture: { contextWindow?: number; modelCatalogEnabled?: boolean; profiles?: unknown[] } = {}
) => {
  const posts: Array<Record<string, unknown>> = [];
  const profileEdits: Array<Record<string, unknown>> = [];
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
      const url = String(input);
      if (url === "/api/cli-tools/codex-settings" && init?.method === "POST") {
        posts.push(JSON.parse(String(init.body)));
        return jsonResponse(applyResponse);
      }
      if (url === "/api/cli-tools/codex-settings") {
        return jsonResponse({
          installed: true,
          runnable: true,
          config: 'model = "gpt-5.6-sol"\n',
          contextWindow: fixture.contextWindow ?? null,
          modelCatalogEnabled: fixture.modelCatalogEnabled ?? false,
        });
      }
      if (url === "/api/models/alias") return jsonResponse({ aliases: {} });
      if (url === "/api/cli-tools/codex-profiles" && init?.method === "PATCH") {
        profileEdits.push(JSON.parse(String(init.body)));
        return jsonResponse({ success: true });
      }
      if (url === "/api/cli-tools/codex-profiles") {
        return jsonResponse({ profiles: fixture.profiles ?? [] });
      }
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
  await waitFor(() => catalogCheckbox(container) !== null && !!applyButton(container));
  return { container, posts, profileEdits };
};

describe("CodexToolCard model catalog", () => {
  it("starts checked when the saved configuration uses the OmniRoute catalog", async () => {
    const { container, posts } = await renderCard({ success: true }, { modelCatalogEnabled: true });
    const checkbox = catalogCheckbox(container)!;
    expect(checkbox.checked).toBe(true);

    await act(async () => checkbox.click());
    await act(async () => applyButton(container)!.click());
    expect(posts[0].modelCatalog).toBe(false);
  });

  it("registers a Desktop provider without submitting a default model or replacing credentials", async () => {
    const { container, posts } = await renderCard({ success: true });
    const register = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "codexDesktopRegister"
    );
    expect(register).toBeDefined();
    await act(async () => register!.click());
    await waitFor(() => posts.length === 1);
    expect(posts[0]).toEqual({ mode: "desktop", baseUrl: "http://localhost:20128/v1" });
    await waitFor(() => !!container.textContent?.includes("codexDesktopRegistered"));
  });

  it("does not ask for the Codex model catalog by default and can opt in", async () => {
    const { container, posts } = await renderCard({ success: true });
    expect(catalogCheckbox(container)?.checked).toBe(false);

    await act(async () => {
      applyButton(container)!.click();
    });
    await waitFor(() => posts.length === 1);
    expect(posts[0].modelCatalog).toBe(false);

    await act(async () => {
      catalogCheckbox(container)!.click();
    });
    expect(catalogCheckbox(container)?.checked).toBe(true);
    await act(async () => {
      applyButton(container)!.click();
    });
    await waitFor(() => posts.length === 2);
    expect(posts[1].modelCatalog).toBe(true);
  });

  it("shows a warning, not an error, when Apply succeeds without the catalog", async () => {
    const { container } = await renderCard({
      success: true,
      catalogWarning: "Could not read Codex's bundled model catalog",
    });
    await act(async () => {
      applyButton(container)!.click();
    });
    await waitFor(() => !!container.textContent?.includes("codexCatalogWarning"));
    expect(container.textContent).toContain("settingsApplied codexCatalogWarning");
    // The message is the Notice adapter: the kit warning variant, not the critical one.
    expect(container.querySelector('[data-slot="alert"][data-variant="warning"]')).not.toBeNull();
    expect(container.querySelector('[data-slot="alert"][data-variant="critical"]')).toBeNull();
  });

  it("preserves a custom context window and sends the model default when cleared", async () => {
    const { container, posts } = await renderCard({ success: true }, { contextWindow: 950_000 });
    expect(catalogCheckbox(container)?.checked).toBe(true);
    expect(catalogCheckbox(container)?.disabled).toBe(true);
    const select = container.querySelector<HTMLSelectElement>(
      'select[aria-label="codexContextWindow"]'
    );
    expect(select?.value).toBe("950000");
    await act(async () => {
      select!.value = "";
      select!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await act(async () => {
      applyButton(container)!.click();
    });
    expect(posts[0].contextWindow).toBe(null);
  });

  it("edits the context of a saved profile independently of Apply", async () => {
    const { container, posts, profileEdits } = await renderCard(
      { success: true },
      { profiles: [{ id: "work", name: "Work", model: "cx/gpt-5.5", contextWindow: null }] }
    );
    const profilesButton = Array.from(container.querySelectorAll("button")).find(
      (button) => button.textContent?.trim() === "profiles"
    );
    await act(async () => {
      profilesButton!.click();
    });
    const select = container.querySelector<HTMLSelectElement>(
      'select[aria-label="codexProfileContextWindow"]'
    );
    expect(select?.value).toBe("");
    await act(async () => {
      select!.value = "400000";
      select!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    expect(profileEdits).toEqual([{ profileId: "work", contextWindow: 400_000 }]);
    expect(select?.value).toBe("400000");
    expect(posts).toHaveLength(0);
  });
});
