// @vitest-environment jsdom
/**
 * #22406: the dashboard refused to save a combo without a Chat target, but the
 * warning only rendered inside the Steps panel, so from the Review stage the
 * Create button silently did nothing. A combo may now serve only capability
 * routes (an embeddings-only combo), and save errors render beside the modal
 * actions.
 */
import React from "react";
import "@testing-library/jest-dom/vitest";
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
  usePathname: () => "/dashboard/combos",
}));

const { default: CombosPage } = await import("@/app/(dashboard)/dashboard/combos/page");

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

const builderOptions = {
  providers: [
    {
      providerId: "codex",
      alias: "cx",
      displayName: "Codex",
      connectionCount: 1,
      models: [],
      connections: [{ id: "conn-codex", label: "Codex Primary", status: "active", priority: 1 }],
    },
  ],
  comboRefs: [],
};

function payload(url: string): unknown {
  if (url.startsWith("/api/combos/metrics")) return { metrics: {} };
  if (url.startsWith("/api/combos/builder/options")) return builderOptions;
  if (url.startsWith("/api/combos")) return { combos: [] };
  if (url.startsWith("/api/settings/proxy")) return { combos: {} };
  if (url.startsWith("/api/settings/compression")) return { enabled: false };
  if (url.startsWith("/api/settings/combo-defaults")) return { comboDefaults: {} };
  if (url.startsWith("/api/settings")) return { comboConfigMode: "expert" };
  if (url.startsWith("/api/providers")) {
    return { connections: [{ id: "conn-codex", provider: "codex", testStatus: "active" }] };
  }
  if (url.startsWith("/api/provider-nodes")) return { nodes: [] };
  if (url.startsWith("/api/models/alias")) return { aliases: {} };
  return {};
}

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = typeof input === "string" ? input : input.toString();
      return new Response(JSON.stringify(payload(url)), { status: 200 });
    })
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function openCreateDialog(): Promise<HTMLElement> {
  render(<CombosPage />);
  const create = await screen.findAllByRole("button", { name: /create combo/i });
  await act(async () => {
    fireEvent.click(create[0]);
  });
  const dialog = await screen.findByRole("dialog");
  await within(dialog).findByTestId("combo-manual-model-input");
  await act(async () => {
    fireEvent.change(within(dialog).getByTestId("combo-name-input"), {
      target: { value: "embeddings-only" },
    });
  });
  return dialog;
}

async function addManualModel(dialog: HTMLElement, value: string) {
  await act(async () => {
    fireEvent.change(within(dialog).getByTestId("combo-manual-model-input"), {
      target: { value },
    });
  });
  await act(async () => {
    fireEvent.click(within(dialog).getByTestId("combo-manual-model-add"));
  });
}

async function openEmbeddingsTab(dialog: HTMLElement) {
  await act(async () => {
    fireEvent.click(within(dialog).getByRole("tab", { name: /embeddings/i }));
  });
}

async function clickCreate(dialog: HTMLElement) {
  const save = await within(dialog).findByRole("button", { name: /^Create Combo$/i });
  await waitFor(() => expect(save).toBeEnabled());
  await act(async () => {
    fireEvent.click(save);
  });
}

function postedBodies(): Array<Record<string, any>> {
  return vi
    .mocked(fetch)
    .mock.calls.filter(([, init]) => init?.method === "POST")
    .map(([, init]) => JSON.parse(String(init?.body)));
}

describe("embeddings-only combo creation", { timeout: 90_000 }, () => {
  it("saves a combo whose only target is on the Embeddings tab", async () => {
    const dialog = await openCreateDialog();
    await openEmbeddingsTab(dialog);
    await addManualModel(dialog, "cx/qwen-embedding");
    await clickCreate(dialog);

    await waitFor(() => expect(postedBodies()).toHaveLength(1));
    const [sent] = postedBodies();
    expect(sent.name).toBe("embeddings-only");
    expect(sent.models).toEqual([]);
    expect(sent.routes.chat).toBeUndefined();
    expect(sent.routes.embeddings.models).toHaveLength(1);
    expect(screen.queryByTestId("combo-builder-error")).toBeNull();
  });

  it("shows a save error beside the Create action", async () => {
    const dialog = await openCreateDialog();
    // A weighted Chat route whose weights do not reach 100% blocks the save only once the
    // user moves to another tab, where the Create action stays enabled.
    await addManualModel(dialog, "cx/gpt-5");
    await act(async () => {
      fireEvent.click(within(dialog).getByRole("radio", { name: /^weighted$/i }));
    });
    await openEmbeddingsTab(dialog);
    await addManualModel(dialog, "cx/qwen-embedding");
    await clickCreate(dialog);

    expect(postedBodies()).toHaveLength(0);
    expect(await within(dialog).findByTestId("combo-builder-error")).toHaveTextContent(
      /total weight of 100%/i
    );
  });
});
