// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";

beforeAll(() => {
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
});

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn() }),
}));
vi.mock("@/store/emailPrivacyStore", () => ({
  default: () => ({ emailsVisible: true }),
}));

const RequestLoggerV2 = (await import("@/shared/components/RequestLoggerV2")).default;

let container: HTMLElement;
let root: Root;

beforeEach(() => {
  container = document.createElement("div");
  document.body.appendChild(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  vi.unstubAllGlobals();
});

const activeRow = (id: string, model: string, key: Record<string, string | null>) => ({
  id,
  status: 0,
  active: true,
  method: "",
  path: "/v1/responses",
  model,
  provider: "openai",
  timestamp: "2026-12-01T09:48:06.000Z",
  duration: 1_500,
  tokens: { in: 0, out: 0 },
  ...key,
});

it("shows the API key on an active request row and keeps the dash when none is known", async () => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.startsWith("/api/usage/call-logs")) {
        return Response.json([
          activeRow("live-keyed", "gpt-keyed", { apiKeyId: "key-123", apiKeyName: "Mikhail" }),
          activeRow("live-anon", "gpt-anon", { apiKeyId: null, apiKeyName: null }),
        ]);
      }
      if (url.startsWith("/api/provider-nodes")) return Response.json({ nodes: [] });
      if (url.startsWith("/api/logs/detail")) return Response.json({ enabled: false });
      return Response.json({});
    })
  );

  await act(async () => {
    root.render(<RequestLoggerV2 />);
  });
  await act(async () => {
    await Promise.resolve();
  });

  const rowFor = (model: string) =>
    Array.from(container.querySelectorAll("tbody tr")).find((tr) =>
      tr.textContent?.includes(model)
    );
  const apiKeyCell = (model: string) =>
    Array.from(rowFor(model)?.querySelectorAll("td") ?? []).find(
      (td) => td.getAttribute("title") === "Mikhail" || td.getAttribute("title") === "noApiKey"
    );

  expect(apiKeyCell("gpt-keyed")?.textContent).toContain("Mikhail");
  expect(apiKeyCell("gpt-anon")?.textContent).toBe("—");
});
