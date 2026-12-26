import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

import { CLI_TOOLS } from "@/shared/constants/cliTools";
import en from "@/i18n/messages/en.json";

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT =
  true;

const messages = en.cliTools as unknown as Record<string, unknown>;
const lookup = (key: string) =>
  key
    .split(".")
    .reduce<unknown>((node, part) => (node as Record<string, unknown>)?.[part], messages);
const translate = Object.assign((key: string) => String(lookup(key) ?? key), {
  has: (key: string) => lookup(key) !== undefined,
});

vi.mock("next-intl", () => ({ useTranslations: () => translate }));
vi.mock("@/app/(dashboard)/dashboard/cli-code/components/CliStatusBadge", () => ({
  default: () => null,
}));
vi.mock("@/shared/components", () => ({
  Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
  Button: ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
    <button type="button" onClick={onClick}>
      {children}
    </button>
  ),
  ModelSelectModal: () => null,
  ManualConfigModal: () => null,
}));

import ClineToolCard from "@/app/(dashboard)/dashboard/cli-code/components/ClineToolCard";

const mounted: Array<{ container: HTMLDivElement; root: Root }> = [];

const response = (body: unknown) => ({ ok: true, json: async () => body });

const waitFor = async (predicate: () => boolean, timeoutMs = 2000) => {
  const started = Date.now();
  while (!predicate()) {
    if (Date.now() - started > timeoutMs) throw new Error("waitFor timed out");
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
};

async function renderCard(status: Record<string, unknown>) {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string | URL | Request) => {
      const url = String(input);
      if (url === "/api/cli-tools/cline-settings") return response(status);
      if (url === "/api/models/alias") return response({ aliases: {} });
      if (url === "/api/cli-tools/backups?tool=cline") return response({ backups: [] });
      throw new Error(`Unexpected fetch: ${url}`);
    })
  );
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  mounted.push({ container, root });
  await act(async () => {
    root.render(
      <ClineToolCard
        tool={CLI_TOOLS.cline}
        isExpanded
        baseUrl="http://localhost:20128"
        hasActiveProviders
        apiKeys={[]}
        activeProviders={[]}
        cloudEnabled={false}
        batchStatus={null}
        lastConfiguredAt={null}
      />
    );
  });
  return container;
}

afterEach(() => {
  for (const { container, root } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("ClineToolCard auth command", () => {
  it("shows Cline's own auth command with the base URL ending in /v1 and no key value", async () => {
    const container = await renderCard({ installed: true, runnable: true, hasOmniRoute: false });
    await waitFor(() => container.textContent?.includes("CLI detected and ready") ?? false);

    expect(container.textContent).toContain(
      'cline auth -p openai-compatible -k "$OMNIROUTE_API_KEY" -m MODEL_ID -b http://localhost:20128/v1'
    );
    expect(container.textContent).toContain("data/settings/providers.json");
  });

  it("does not show the command when Cline is not installed", async () => {
    const container = await renderCard({ installed: false, runnable: false, hasOmniRoute: false });
    await waitFor(() => container.textContent?.includes("CLI not detected") ?? false);

    expect(container.textContent).not.toContain("cline auth");
  });
});
