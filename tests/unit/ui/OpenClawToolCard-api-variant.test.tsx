// @vitest-environment jsdom
//
// Opt-in API selector on the OpenClaw card. Shown only while
// OPENCLAW_CARD_API_VARIANT_ENABLED reads as on; with the flag off the card posts the same body as before.
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
  useLocale: () => "en",
}));

vi.mock("next/image", () => ({
  default: () => <span data-testid="next-image" />,
}));

vi.mock("@/app/(dashboard)/dashboard/cli-code/components/CliStatusBadge", () => ({
  default: () => <span data-testid="status-badge" />,
}));

vi.mock("@/shared/components", async () => {
  const React = await import("react");
  return {
    Card: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
    Button: ({
      children,
      onClick,
      disabled,
    }: {
      children: React.ReactNode;
      onClick?: () => void;
      disabled?: boolean;
    }) => (
      <button type="button" onClick={onClick} disabled={disabled}>
        {children}
      </button>
    ),
    ModelSelectModal: () => null,
    ManualConfigModal: () => null,
  };
});

let flagValue = "false";
const CLAUDE_MODEL = "cc/claude-sonnet-4-5";
let saved: { api?: string; model: string } = { model: CLAUDE_MODEL };
let posted: Record<string, unknown> | null = null;

beforeEach(() => {
  (
    globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
  ).IS_REACT_ACT_ENVIRONMENT = true;
  posted = null;
  saved = { model: CLAUDE_MODEL };
  globalThis.fetch = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
    const url = typeof input === "string" ? input : input.toString();
    if (url.includes("/api/settings/feature-flags")) {
      return new Response(
        JSON.stringify({
          flags: [{ key: "OPENCLAW_CARD_API_VARIANT_ENABLED", effectiveValue: flagValue }],
        }),
        { status: 200 }
      );
    }
    if (url.includes("/api/cli-tools/openclaw-settings")) {
      if (init?.method === "POST") {
        posted = JSON.parse(String(init.body));
        return new Response(JSON.stringify({ success: true }), { status: 200 });
      }
      return new Response(
        JSON.stringify({
          installed: true,
          runnable: true,
          settings: {
            models: {
              providers: { omniroute: { baseUrl: "http://localhost:20128/v1", api: saved.api } },
            },
            agents: { defaults: { model: { primary: `omniroute/${saved.model}` } } },
          },
        }),
        { status: 200 }
      );
    }
    if (url.includes("/api/models/alias")) {
      return new Response(JSON.stringify({ aliases: {} }), { status: 200 });
    }
    if (url.includes("/api/cli-tools/backups")) {
      return new Response(JSON.stringify({ backups: [] }), { status: 200 });
    }
    return new Response("{}", { status: 200 });
  }) as unknown as typeof fetch;
});

const containers: HTMLElement[] = [];

afterEach(() => {
  while (containers.length > 0) containers.pop()?.remove();
  document.body.innerHTML = "";
  vi.restoreAllMocks();
});

const { default: OpenClawToolCard } =
  await import("@/app/(dashboard)/dashboard/cli-code/components/OpenClawToolCard");

async function mountCard() {
  const container = document.createElement("div");
  document.body.appendChild(container);
  containers.push(container);
  const root = createRoot(container);
  await act(async () => {
    root.render(
      <OpenClawToolCard
        tool={{ name: "Open Claw", defaultModels: [] }}
        isExpanded={true}
        onToggle={() => {}}
        activeProviders={[]}
        baseUrl="http://localhost:20128"
        hasActiveProviders={false}
        apiKeys={[{ id: "key-1", key: "sk-omniab****cdef" }]}
        cloudEnabled={false}
        batchStatus={null}
        lastConfiguredAt={null}
      />
    );
  });
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
  return container;
}

const apiSelect = (container: HTMLElement) =>
  container.querySelector<HTMLSelectElement>('select[aria-label="openclawApiVariant"]');

const clickApply = async (container: HTMLElement) => {
  const apply = [...container.querySelectorAll("button")].find((b) => b.textContent === "apply");
  expect(apply).toBeTruthy();
  await act(async () => {
    apply!.click();
    await new Promise((resolve) => setTimeout(resolve, 0));
  });
};

describe("OpenClawToolCard API variant", () => {
  it("flag on: shows the API selector and posts the chosen api", async () => {
    flagValue = "true";
    const container = await mountCard();
    const select = apiSelect(container);
    expect(select).toBeTruthy();
    expect(select!.value).toBe("openai-completions");
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value")!.set!;
      setter.call(select, "anthropic-messages");
      select!.dispatchEvent(new Event("change", { bubbles: true }));
    });
    await clickApply(container);
    expect(posted?.api).toBe("anthropic-messages");
  });

  it("flag on: leaving the default posts no api key", async () => {
    flagValue = "true";
    const container = await mountCard();
    await clickApply(container);
    expect(posted).not.toBeNull();
    expect("api" in (posted as Record<string, unknown>)).toBe(false);
  });

  it("flag on: starts from the api in the settings file, so a second apply keeps it", async () => {
    flagValue = "true";
    saved = { api: "anthropic-messages", model: CLAUDE_MODEL };
    const container = await mountCard();
    expect(apiSelect(container)!.value).toBe("anthropic-messages");
    await clickApply(container);
    expect(posted?.api).toBe("anthropic-messages");
  });

  it("flag on: a model that is not Claude cannot take anthropic-messages", async () => {
    flagValue = "true";
    saved = { api: "anthropic-messages", model: "glm/glm-5.3-flash" };
    const container = await mountCard();
    const select = apiSelect(container)!;
    expect(select.value).toBe("openai-completions");
    expect(select.querySelector<HTMLOptionElement>("option:last-child")!.disabled).toBe(true);
    await clickApply(container);
    expect("api" in (posted as Record<string, unknown>)).toBe(false);
  });

  it("flag off: no API selector and the posted body has no api key", async () => {
    flagValue = "false";
    const container = await mountCard();
    expect(apiSelect(container)).toBeNull();
    await clickApply(container);
    expect(posted).not.toBeNull();
    expect("api" in (posted as Record<string, unknown>)).toBe(false);
  });
});
