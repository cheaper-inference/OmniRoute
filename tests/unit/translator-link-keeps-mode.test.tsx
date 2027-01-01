// @vitest-environment jsdom
// The Translator link said `mode=send` whatever the page showed, and nothing read it back: "see
// pipeline" in Preview wrote `mode=send`, and after a reload the page opened in Send.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const translate = vi.hoisted(() => {
  // The page stays on its English fallbacks: a key that is returned as it is has no message.
  const t = (key: string) => key;
  return Object.assign(t, { has: () => false, rich: t, raw: t });
});

vi.mock("next-intl", () => ({
  useTranslations: () => translate,
  useLocale: () => "en",
}));

/** The address bar: `router.replace` changes it and re-renders the page, as in the browser. */
const address = vi.hoisted(() => ({ query: "", listeners: new Set<() => void>() }));

vi.mock("next/navigation", async () => {
  const { useMemo, useSyncExternalStore } = await import("react");
  const subscribe = (listener: () => void) => {
    address.listeners.add(listener);
    return () => address.listeners.delete(listener);
  };
  const router = {
    replace: (href: string) => {
      address.query = href.replace(/^\?/, "");
      address.listeners.forEach((listener) => listener());
    },
  };
  return {
    useRouter: () => router,
    usePathname: () => "/dashboard/translator",
    useSearchParams: () => {
      const query = useSyncExternalStore(subscribe, () => address.query);
      return useMemo(() => new URLSearchParams(query), [query]);
    },
  };
});

// A finished preview, so the result panel offers "see pipeline".
vi.mock("@/app/(dashboard)/dashboard/translator/hooks/useTranslateSession", () => ({
  useTranslateSession: () => ({
    result: {
      detected: "claude",
      target: "openai",
      status: "ok",
      responsePreview: null,
      translatedJson: "{}",
      pipelinePath: "direct",
      intermediateJson: null,
      errorMessage: null,
      latencyMs: 1,
    },
    run: vi.fn(),
    reset: vi.fn(),
  }),
}));

// Not part of the link, and slow to render: the provider list alone has hundreds of options.
const panel = vi.hoisted(() => async () => ({ default: () => null }));
vi.mock("@/shared/components/Select", panel);
vi.mock("@/app/(dashboard)/dashboard/translator/components/MonitorTab", panel);
vi.mock(
  "@/app/(dashboard)/dashboard/translator/components/advanced/StreamTransformerAccordion",
  panel
);
vi.mock("@/app/(dashboard)/dashboard/translator/components/advanced/TestBenchAccordion", panel);
vi.mock(
  "@/app/(dashboard)/dashboard/translator/components/advanced/CompressionPreviewAccordion",
  panel
);

const PAGE = "@/app/(dashboard)/dashboard/translator/TranslatorPageClient";
const linkMode = () => new URLSearchParams(address.query).get("mode");

let close: (() => Promise<void>) | undefined;
let connections: unknown[] = [];
let listConnections: Promise<void> = Promise.resolve();

/** Opens the page on the current address; opening it again is a reload. */
async function open() {
  await close?.();
  const { default: TranslatorPageClient } = await import(PAGE);
  const container = document.body.appendChild(document.createElement("div"));
  const root = createRoot(container);
  close = async () => {
    await act(async () => root.unmount());
    container.remove();
    close = undefined;
  };
  await act(async () => root.render(<TranslatorPageClient />));
  await settle();
}

const settle = () => act(async () => new Promise((resolve) => setTimeout(resolve, 20)));

function button(label: string): HTMLElement {
  const found = [...document.querySelectorAll<HTMLElement>("button")].find(
    (element) => element.textContent?.trim() === label
  );
  if (!found) throw new Error(`no "${label}" button`);
  return found;
}

const press = async (label: string) => {
  await act(async () => button(label).click());
  await settle();
};

const PREVIEW = "Preview translation only";
const SEND = "Send and see response";
const selectedMode = () =>
  [PREVIEW, SEND].filter((label) => button(label).getAttribute("aria-checked") === "true");

describe("the Translator link keeps the mode on screen", () => {
  // The first import compiles the provider catalog; keep it out of the per-test timeout.
  beforeAll(async () => {
    await import(PAGE);
  }, 120_000);

  beforeEach(() => {
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (String(url).startsWith("/api/providers")) {
          await listConnections;
          return Response.json({ connections });
        }
        return Response.json({ nodes: [] });
      })
    );
    address.query = "";
    connections = [];
    listConnections = Promise.resolve();
  });

  afterEach(async () => {
    await close?.();
    vi.unstubAllGlobals();
  });

  it("see pipeline in Preview writes mode=preview, and a reload opens in Preview", async () => {
    await open();
    expect(selectedMode()).toEqual([PREVIEW]);
    await press("see pipeline");
    expect(address.query).toBe("tab=translate&mode=preview&advanced=pipeline");

    listConnections = new Promise(() => {}); // the connection list has not arrived yet
    await open();
    expect(selectedMode()).toEqual([PREVIEW]);
    expect(linkMode()).toBe("preview");
  });

  it("a picked Preview goes to the link and survives a reload with a connection", async () => {
    connections = [{ provider: "openai", isActive: true }];
    await open();
    expect(selectedMode()).toEqual([SEND]);
    await press(PREVIEW);
    expect(linkMode()).toBe("preview");
    await open();
    expect(selectedMode()).toEqual([PREVIEW]);
    await press(SEND);
    expect(linkMode()).toBe("send");
    await press("see pipeline");
    expect(linkMode()).toBe("send");
  });

  it("changing the tab does not add a mode that nobody picked", async () => {
    await open();
    await press("tabMonitor");
    expect(address.query).toBe("tab=monitor");
  });

  it("an old link with mode=send still opens in Preview when nothing is connected", async () => {
    address.query = "tab=translate&mode=send&advanced=pipeline";
    await open();
    expect(selectedMode()).toEqual([PREVIEW]);
  });
});
