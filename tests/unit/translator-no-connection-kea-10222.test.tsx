// @vitest-environment jsdom
// KEA-10222: with no provider connection the Translator started in "Send and see response",
// the send could only fail (400 "No active connection found"), and the result panel then
// showed the send error alone, hiding the translation that had succeeded.
import React from "react";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import type { TranslateNarratedResult } from "@/app/(dashboard)/dashboard/translator/types";
import type { UseTranslateSessionReturn } from "@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession";

// One stable translator function: useProviderOptions refetches when `t` changes identity.
const { translate } = vi.hoisted(() => ({ translate: (key: string) => key }));

vi.mock("next-intl", () => ({
  useTranslations: () => translate,
}));

vi.mock("@/shared/components", () => ({
  Card: Object.assign(
    ({ children, className }: { children: React.ReactNode; className?: string }) => (
      <div data-testid="card" className={className}>
        {children}
      </div>
    ),
    { Section: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }
  ),
  Button: ({
    children,
    onClick,
    disabled,
    "aria-label": ariaLabel,
  }: {
    children?: React.ReactNode;
    onClick?: () => void;
    disabled?: boolean;
    "aria-label"?: string;
  }) => (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  ),
  Select: ({
    options = [],
    value,
    onChange,
    "aria-label": ariaLabel,
  }: {
    options?: Array<{ value: string; label: string }>;
    value?: string;
    onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    "aria-label"?: string;
  }) => (
    <select value={value} onChange={onChange} aria-label={ariaLabel}>
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  ),
  SegmentedControl: ({
    options = [],
    value,
    onChange,
  }: {
    options?: Array<{ value: string; label: string }>;
    value?: string;
    onChange?: (v: string) => void;
  }) => (
    <div role="tablist">
      {options.map((o) => (
        <button
          type="button"
          key={o.value}
          role="tab"
          aria-selected={value === o.value}
          data-value={o.value}
          onClick={() => onChange?.(o.value)}
        >
          {o.label}
        </button>
      ))}
    </div>
  ),
  InfoTooltip: ({ text }: { text: string }) => <span aria-label={text}>i</span>,
  Badge: ({ children, variant }: { children: React.ReactNode; variant?: string }) => (
    <span data-testid="badge" data-variant={variant}>
      {children}
    </span>
  ),
}));

vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession", () => ({
  useTranslateSession: () => ({
    result: {
      detected: null,
      target: "openai",
      status: "idle",
      responsePreview: null,
      translatedJson: null,
      pipelinePath: null,
      intermediateJson: null,
      errorMessage: null,
      latencyMs: null,
    },
    run: vi.fn(),
    reset: vi.fn(),
  }),
}));

vi.mock("@/app/(dashboard)/dashboard/translator/exampleTemplates", () => ({
  FORMAT_OPTIONS: [
    { value: "openai", label: "OpenAI" },
    { value: "claude", label: "Claude" },
  ],
  FORMAT_META: {
    openai: { label: "OpenAI", color: "emerald", icon: "smart_toy" },
    claude: { label: "Claude", color: "orange", icon: "psychology" },
  },
  getExampleTemplates: () => [],
}));

type FetchReply = { ok: boolean; status: number; body: unknown };

function jsonResponse({ ok, status, body }: FetchReply) {
  return { ok, status, json: async () => body, body: null };
}

/** Stubs fetch with one reply per URL; an Error value makes that request reject. */
function stubFetch(replies: Record<string, FetchReply | Error>) {
  const fetchMock = vi.fn(async (url: string) => {
    const reply = replies[url];
    if (reply instanceof Error) throw reply;
    if (!reply) throw new Error(`unexpected fetch ${url}`);
    return jsonResponse(reply);
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

const NO_NODES: FetchReply = { ok: true, status: 200, body: { nodes: [] } };

const cleanupCallbacks: Array<() => void> = [];

function makeContainer(): HTMLElement {
  const container = document.createElement("div");
  document.body.appendChild(container);
  cleanupCallbacks.push(() => container.remove());
  return container;
}

async function flush() {
  for (let i = 0; i < 5; i += 1) {
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  }
}

async function renderTranslateTab(): Promise<HTMLElement> {
  const { default: TranslateTab } =
    await import("@/app/(dashboard)/dashboard/translator/components/TranslateTab");
  const container = makeContainer();
  const root = createRoot(container);
  cleanupCallbacks.push(() => act(() => root.unmount()));
  await act(async () => {
    root.render(<TranslateTab />);
  });
  await flush();
  return container;
}

function selectedMode(container: HTMLElement): string | null {
  return (
    container.querySelector("[role='tab'][aria-selected='true']")?.getAttribute("data-value") ??
    null
  );
}

function errorResult(translatedJson: string | null): TranslateNarratedResult {
  return {
    detected: "openai",
    target: "openai",
    status: "error",
    responsePreview: null,
    translatedJson,
    pipelinePath: "passthrough",
    intermediateJson: null,
    errorMessage: "No active connection found for provider: openai. Available connections: 0",
    latencyMs: 12,
  };
}

describe("KEA-10222: Translator without a provider connection", () => {
  // The first import compiles the provider catalog; keep it out of the per-test timeout.
  beforeAll(async () => {
    await import("@/app/(dashboard)/dashboard/translator/components/TranslateTab");
    await import("@/app/(dashboard)/dashboard/translator/components/ResultNarrated");
  }, 120_000);

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
  });

  afterEach(() => {
    while (cleanupCallbacks.length > 0) cleanupCallbacks.pop()?.();
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("starts in preview mode when the instance has no active connection", async () => {
    stubFetch({
      "/api/providers": { ok: true, status: 200, body: { connections: [] } },
      "/api/provider-nodes": NO_NODES,
    });
    const container = await renderTranslateTab();
    expect(selectedMode(container)).toBe("preview");
  });

  it("keeps send mode when an active connection exists", async () => {
    stubFetch({
      "/api/providers": {
        ok: true,
        status: 200,
        body: { connections: [{ provider: "openai", isActive: true }] },
      },
      "/api/provider-nodes": NO_NODES,
    });
    const container = await renderTranslateTab();
    expect(selectedMode(container)).toBe("send");
  });

  it("keeps send mode when the connection list cannot be read", async () => {
    stubFetch({
      "/api/providers": new Error("network down"),
      "/api/provider-nodes": NO_NODES,
    });
    const container = await renderTranslateTab();
    expect(selectedMode(container)).toBe("send");
  });

  it("starts in preview mode when only the provider-node lookup fails", async () => {
    // The node list only refines labels; losing it must not hide that there is no connection.
    stubFetch({
      "/api/providers": { ok: true, status: 200, body: { connections: [] } },
      "/api/provider-nodes": new Error("nodes unavailable"),
    });
    const container = await renderTranslateTab();
    expect(selectedMode(container)).toBe("preview");
  });

  it("lets the user pick send mode again with no connection", async () => {
    stubFetch({
      "/api/providers": { ok: true, status: 200, body: { connections: [] } },
      "/api/provider-nodes": NO_NODES,
    });
    const container = await renderTranslateTab();
    const sendTab = container.querySelector("[role='tab'][data-value='send']") as HTMLButtonElement;
    await act(async () => {
      sendTab.click();
    });
    expect(selectedMode(container)).toBe("send");
  });

  it("a failed send keeps the translated request in the session result", async () => {
    const actual = await vi.importActual<
      typeof import("@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession")
    >("@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession");
    stubFetch({
      "/api/translator/detect": {
        ok: true,
        status: 200,
        body: { success: true, format: "openai" },
      },
      "/api/translator/send": {
        ok: false,
        status: 400,
        body: {
          success: false,
          error: "No active connection found for provider: openai. Available connections: 0",
        },
      },
    });
    let session: UseTranslateSessionReturn | null = null;
    function Probe() {
      session = actual.useTranslateSession();
      return null;
    }
    const container = makeContainer();
    const root = createRoot(container);
    cleanupCallbacks.push(() => act(() => root.unmount()));
    await act(async () => {
      root.render(<Probe />);
    });
    await act(async () => {
      await session?.run({
        source: "openai",
        target: "openai",
        provider: "openai",
        inputText: JSON.stringify({ messages: [{ role: "user", content: "hi" }] }),
        mode: "send",
      });
    });
    const result = (session as UseTranslateSessionReturn | null)?.result;
    expect(result?.status).toBe("error");
    expect(result?.translatedJson).toContain('"content": "hi"');
  });

  it("the result panel still offers the translated request when the send fails", async () => {
    const { default: ResultNarrated } =
      await import("@/app/(dashboard)/dashboard/translator/components/ResultNarrated");
    const onSeeTranslatedJson = vi.fn();
    const container = makeContainer();
    const root = createRoot(container);
    cleanupCallbacks.push(() => act(() => root.unmount()));
    await act(async () => {
      root.render(
        <ResultNarrated
          result={errorResult('{"messages":[]}')}
          onSeeTranslatedJson={onSeeTranslatedJson}
          onSeePipeline={vi.fn()}
        />
      );
    });
    expect(container.querySelector("[data-testid='badge'][data-variant='error']")).toBeTruthy();
    const seeJson = container.querySelector(
      "button[aria-label='see translated JSON']"
    ) as HTMLButtonElement | null;
    expect(seeJson).toBeTruthy();
    await act(async () => {
      seeJson?.click();
    });
    expect(onSeeTranslatedJson).toHaveBeenCalledTimes(1);
  });

  it("see translated JSON tells the shell before it opens the Raw JSON panel", async () => {
    stubFetch({
      "/api/providers": { ok: true, status: 200, body: { connections: [] } },
      "/api/provider-nodes": NO_NODES,
    });
    const { default: TranslateTab } =
      await import("@/app/(dashboard)/dashboard/translator/components/TranslateTab");
    const onSeeTranslatedJson = vi.fn();
    const onAdvancedSlugChange = vi.fn();
    const session: UseTranslateSessionReturn = {
      result: errorResult('{"messages":[]}'),
      run: vi.fn(),
      reset: vi.fn(),
    } as unknown as UseTranslateSessionReturn;
    const container = makeContainer();
    const root = createRoot(container);
    cleanupCallbacks.push(() => act(() => root.unmount()));
    await act(async () => {
      root.render(
        <TranslateTab
          session={session}
          onSeeTranslatedJson={onSeeTranslatedJson}
          onAdvancedSlugChange={onAdvancedSlugChange}
        />
      );
    });
    await flush();
    const seeJson = container.querySelector(
      "button[aria-label='see translated JSON']"
    ) as HTMLButtonElement | null;
    expect(seeJson).toBeTruthy();
    await act(async () => {
      seeJson?.click();
    });
    expect(onSeeTranslatedJson).toHaveBeenCalledTimes(1);
    expect(onAdvancedSlugChange).toHaveBeenCalledWith("rawjson", "preview");
  });

  it("offers no translated request when the translation itself failed", async () => {
    const { default: ResultNarrated } =
      await import("@/app/(dashboard)/dashboard/translator/components/ResultNarrated");
    const container = makeContainer();
    const root = createRoot(container);
    cleanupCallbacks.push(() => act(() => root.unmount()));
    await act(async () => {
      root.render(
        <ResultNarrated
          result={errorResult(null)}
          onSeeTranslatedJson={vi.fn()}
          onSeePipeline={vi.fn()}
        />
      );
    });
    expect(container.querySelector("button[aria-label='see translated JSON']")).toBeNull();
  });
});
