// @vitest-environment jsdom
//
// #20121 follow-up: with no interception rule stored, the "Intercept web_search" switch
// shows the pipeline's default (on for GitHub Copilot and MiniMax, reported by the GET in
// `defaults`), and a change writes back the stored rule set with only the toggled key
// changed: an unset key stays unset, and per-model rules, the fetch backend and the
// fetch proxy URL survive.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ProviderInterceptionSection from "../../src/app/(dashboard)/dashboard/providers/[id]/components/ProviderInterceptionSection";
import en from "../../src/i18n/messages/en.json";

const stableTranslate = (key: string, values?: Record<string, string>) =>
  values ? `${key}:${JSON.stringify(values)}` : key;
vi.mock("next-intl", () => ({
  useTranslations: () => stableTranslate,
}));

const notifyError = vi.fn();
const stableNotify = { error: notifyError, success: vi.fn() };
vi.mock("@/store/notificationStore", () => ({
  useNotificationStore: () => stableNotify,
}));

const cleanups: Array<() => void> = [];

function renderComponent(node: React.ReactElement) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => root.render(node));
  cleanups.push(() => {
    act(() => root.unmount());
    container.remove();
  });
  return container;
}

async function flush() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
}

type FetchCall = { url: string; init?: RequestInit };

function stubRules(getBody: Record<string, unknown>): FetchCall[] {
  const calls: FetchCall[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn((url: string, init?: RequestInit) => {
      calls.push({ url, init });
      const body = init?.method === "PUT" ? { success: true } : getBody;
      return Promise.resolve({
        ok: true,
        status: 200,
        json: () => Promise.resolve(body),
      } as unknown as Response);
    })
  );
  return calls;
}

function switchFor(container: HTMLElement, label: string): HTMLInputElement {
  const input = container.querySelector<HTMLInputElement>(`input[aria-label="${label}"]`);
  if (!input) throw new Error(`no switch labelled ${label}`);
  return input;
}

describe("ProviderInterceptionSection default state (#20121)", () => {
  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    notifyError.mockClear();
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
  });

  it("shows web_search interception on for github when no rule is stored", async () => {
    stubRules({ defaults: { interceptSearch: true } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
    expect(switchFor(container, "interceptFetchLabel").checked).toBe(false);
    expect(container.textContent).toContain("interceptSearchDefaultHint");
    expect(notifyError).not.toHaveBeenCalled();
  });

  it("keeps a stored rule over the default", async () => {
    stubRules({ interceptSearch: false, defaults: { interceptSearch: true } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(false);
    expect(container.textContent).not.toContain("interceptSearchDefaultHint");
  });

  it("shows it off for a provider whose default is off", async () => {
    stubRules({ defaults: { interceptSearch: false } });
    const container = renderComponent(<ProviderInterceptionSection providerId="anthropic" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(false);
    expect(container.textContent).not.toContain("interceptSearchDefaultHint");
  });

  it("shows the section hint from the new key, which no longer says off by default", async () => {
    stubRules({ defaults: { interceptSearch: true } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    expect(container.textContent).toContain("interceptionSectionDefaultsHint");
    const providers = (en as unknown as { providers: Record<string, string> }).providers;
    expect(providers.interceptionSectionDefaultsHint).toContain(
      "this provider's default when nothing is saved"
    );
    expect(providers.interceptionSectionDefaultsHint).not.toMatch(/off by default/i);
    expect(providers).not.toHaveProperty("interceptionSectionHint");
  });

  it("turning on web_fetch leaves web_search unset and keeps the other stored fields", async () => {
    const models = { "claude-sonnet-4.5": { interceptSearch: false } };
    const stored = {
      models,
      fetchBackend: "jina",
      fetchProxyUrl: "https://fetch-proxy.example/v1",
    };
    const calls = stubRules({ ...stored, defaults: { interceptSearch: true } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    await act(async () => {
      switchFor(container, "interceptFetchLabel").click();
    });
    await flush();

    const put = calls.find((call) => call.init?.method === "PUT");
    expect(put?.url).toBe("/api/providers/github/interception-rules");
    expect(JSON.parse(String(put?.init?.body))).toEqual({ ...stored, interceptFetch: true });
    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
    expect(switchFor(container, "interceptFetchLabel").checked).toBe(true);
    expect(notifyError).not.toHaveBeenCalled();
  });
});
