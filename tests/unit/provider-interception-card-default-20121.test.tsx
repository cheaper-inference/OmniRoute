// @vitest-environment jsdom
//
// #20121 follow-up: with no interception rule stored, the "Intercept web_search" switch
// shows the pipeline's default (on, off, or dependent on the client, reported by the GET in
// `defaults`), and a change writes back the stored rule set with only the toggled key
// changed: an unset key stays unset, and per-model rules, the fetch backend and the
// fetch proxy URL survive.
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ProviderInterceptionSection from "../../src/app/(dashboard)/dashboard/providers/[id]/components/ProviderInterceptionSection";
import en from "../../src/i18n/messages/en.json";
import { useNotificationStore } from "../../src/store/notificationStore";

const stableTranslate = (key: string, values?: Record<string, string>) =>
  values ? `${key}:${JSON.stringify(values)}` : key;
vi.mock("next-intl", () => ({
  useTranslations: () => stableTranslate,
}));

// The real store: its state object changes with every notification, which a fixed mock hides.
const initialNotifications = useNotificationStore.getState();
const notifyError = vi.fn(initialNotifications.error);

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
    useNotificationStore.setState({ notifications: [], error: notifyError });
  });

  afterEach(() => {
    while (cleanups.length) cleanups.pop()?.();
    document.body.innerHTML = "";
    vi.unstubAllGlobals();
    vi.useRealTimers();
    useNotificationStore.setState(initialNotifications, true);
  });

  it("shows web_search interception on for github when no rule is stored", async () => {
    stubRules({ defaults: { interceptSearch: "on" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
    expect(switchFor(container, "interceptFetchLabel").checked).toBe(false);
    expect(container.textContent).toContain("interceptSearchDefaultHint");
    expect(notifyError).not.toHaveBeenCalled();
  });

  it("keeps a stored rule over the default", async () => {
    stubRules({ interceptSearch: false, defaults: { interceptSearch: "on" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(false);
    expect(container.textContent).not.toContain("interceptSearchDefaultHint");
  });

  it("shows it off for a provider whose default is off", async () => {
    stubRules({ defaults: { interceptSearch: "off" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="gemini" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(false);
    expect(container.textContent).not.toContain("interceptSearchDefaultHint");
    expect(container.textContent).toContain("interceptSearchDefaultOffHint");
  });

  it("says so when the default depends on the client", async () => {
    stubRules({ defaults: { interceptSearch: "client" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="anthropic" />);
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(false);
    expect(container.textContent).toContain("interceptSearchDefaultClientHint");
  });

  it("drops the default's text once a setting is saved", async () => {
    stubRules({ defaults: { interceptSearch: "client" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="anthropic" />);
    await flush();

    await act(async () => {
      switchFor(container, "interceptSearchLabel").click();
    });
    await flush();

    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
    expect(container.textContent).not.toContain("interceptSearchDefaultClientHint");
    expect(container.textContent).toContain("interceptSearchHint");
  });

  it("has an English text for every default, none of them claiming more than the pipeline does", () => {
    const providers = (en as unknown as { providers: Record<string, string> }).providers;
    expect(providers.interceptSearchDefaultHint).toMatch(/^On by default/);
    expect(providers.interceptSearchDefaultHint).not.toContain("does not run web_search itself");
    // The search runs for a streaming client only on some routes (CLAUDE_SEARCH_REPLAY_PROVIDERS
    // and Responses clients); the others receive the omniroute_web_search call.
    expect(providers.interceptSearchDefaultHint).toMatch(/Some streaming clients receive the tool/);
    expect(providers.interceptSearchDefaultOffHint).toMatch(/^Off by default/);
    expect(providers.interceptSearchDefaultClientHint).toMatch(/^Depends on the client/);
    expect(providers.interceptSearchDefaultClientHint).toMatch(/can lose web search/);
    expect(providers.interceptSearchDefaultClientHint).not.toMatch(/for every client/);
  });

  it.each([
    [
      "a structured error body",
      { error: { message: "The database is locked", type: "server_error", code: "internal" } },
      "The database is locked",
    ],
    [
      "a validation failure",
      {
        error: {
          message: "Invalid request",
          details: [{ field: "fetchProxyUrl", message: "Invalid URL" }],
        },
      },
      "fetchProxyUrl: Invalid URL",
    ],
  ])("shows the reason when saving fails with %s", async (_label, errorBody, reason) => {
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, init?: RequestInit) =>
        Promise.resolve(
          init?.method === "PUT"
            ? Response.json(errorBody, { status: 500 })
            : Response.json({ defaults: { interceptSearch: "on" } })
        )
      )
    );
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await vi.waitFor(() => switchFor(container, "interceptSearchLabel"));

    await act(async () => {
      switchFor(container, "interceptSearchLabel").click();
    });
    await vi.waitFor(() => expect(notifyError).toHaveBeenCalledTimes(1));

    const [message] = notifyError.mock.calls[0] as [string];
    expect(message).toContain("interceptionSaveError");
    expect(message).toContain(reason);
    expect(message).not.toContain("[object Object]");
    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
  });

  /**
   * GETs fail for the listed providers; the rest answer with `rules`. Records every call. From the
   * fifth call on it never answers, so a load that repeats itself fails the test, not hangs it.
   */
  function stubFailingLoad(failing: string[], rules: Record<string, unknown> = {}): FetchCall[] {
    const calls: FetchCall[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string, init?: RequestInit) => {
        calls.push({ url, init });
        if (calls.length > 4) return new Promise<Response>(() => {});
        const fails = failing.some((id) => url === `/api/providers/${id}/interception-rules`);
        return Promise.resolve(
          fails
            ? Response.json({ error: { message: "The database is locked" } }, { status: 500 })
            : Response.json(rules)
        );
      })
    );
    return calls;
  }

  async function expectLocked(container: HTMLElement, calls: FetchCall[]) {
    for (const label of ["interceptSearchLabel", "interceptFetchLabel"]) {
      expect(switchFor(container, label).disabled).toBe(true);
      expect(switchFor(container, label).checked).toBe(false);
      await act(async () => {
        switchFor(container, label).click();
      });
    }
    await flush();
    expect(calls.filter((call) => call.init?.method === "PUT")).toEqual([]);
    expect(container.textContent).toContain("interceptSearchHint");
    expect(container.textContent).not.toMatch(/interceptSearchDefault/);
  }

  it("claims no default and saves nothing when the rules cannot be loaded", async () => {
    const calls = stubFailingLoad(["openai"]);
    const container = renderComponent(<ProviderInterceptionSection providerId="openai" />);
    await vi.waitFor(() => switchFor(container, "interceptSearchLabel"));

    expect(notifyError).toHaveBeenCalledTimes(1);
    expect(notifyError.mock.calls[0]?.[0]).toBe(
      'interceptionLoadError:{"error":"The database is locked"}'
    );
    await expectLocked(container, calls);
  });

  /** Lets pending responses, effects and re-renders run; only `setTimeout` may be faked. */
  async function settle() {
    for (let i = 0; i < 10; i++) {
      await act(async () => {
        await new Promise((resolve) => setImmediate(resolve));
      });
    }
  }

  it("loads once and warns once when the load fails, also after the notification is gone", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout", "clearTimeout"] });
    const calls = stubFailingLoad(["openai"]);
    renderComponent(<ProviderInterceptionSection providerId="openai" />);
    await settle();
    expect(calls).toHaveLength(1);
    expect(notifyError).toHaveBeenCalledTimes(1);
    expect(useNotificationStore.getState().notifications).toHaveLength(1);

    act(() => {
      vi.advanceTimersByTime(8000);
    });
    expect(useNotificationStore.getState().notifications).toHaveLength(0);
    await settle();
    expect(calls).toHaveLength(1);
    expect(notifyError).toHaveBeenCalledTimes(1);
  });

  it("does not load again when another part of the page notifies", async () => {
    const calls = stubFailingLoad([], { defaults: { interceptSearch: "on" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="github" />);
    await settle();
    expect(calls).toHaveLength(1);

    act(() => {
      useNotificationStore.getState().success("Saved elsewhere");
    });
    await settle();
    expect(calls).toHaveLength(1);
    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);
  });

  /** The first GET answers at once; later ones, and every PUT, wait for `release`. */
  function stubSlowAnswers(rules: Record<string, unknown>) {
    const calls: FetchCall[] = [];
    const waiting: Array<{ method: string; answer: () => void }> = [];
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string, init?: RequestInit) => {
        calls.push({ url, init });
        const method = init?.method ?? "GET";
        const response = Response.json(method === "PUT" ? { success: true } : rules);
        if (calls.length === 1) return Promise.resolve(response);
        return new Promise<Response>((resolve) => {
          waiting.push({ method, answer: () => resolve(response) });
        });
      })
    );
    const release = async (method: string) => {
      for (const entry of waiting.filter((item) => item.method === method)) entry.answer();
      await settle();
    };
    const puts = () =>
      calls
        .filter((call) => call.init?.method === "PUT")
        .map((call) => JSON.parse(String(call.init?.body)));
    return { release, puts };
  }

  async function click(container: HTMLElement, label: string) {
    await act(async () => {
      switchFor(container, label).click();
    });
    await settle();
  }

  it("keeps a saved change when a notification appears around the save", async () => {
    const { release, puts } = stubSlowAnswers({ defaults: { interceptSearch: "off" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="gemini" />);
    await settle();

    act(() => {
      useNotificationStore.getState().success("Saved elsewhere");
    });
    await settle();
    await click(container, "interceptSearchLabel");
    await release("PUT");
    // An answer requested before the save must not bring the old rules back.
    await release("GET");
    expect(switchFor(container, "interceptSearchLabel").checked).toBe(true);

    await click(container, "interceptFetchLabel");
    expect(puts()).toEqual([
      { interceptSearch: true },
      { interceptSearch: true, interceptFetch: true },
    ]);
  });

  it("locks both switches while one is being saved", async () => {
    const { release, puts } = stubSlowAnswers({ defaults: { interceptSearch: "off" } });
    const container = renderComponent(<ProviderInterceptionSection providerId="gemini" />);
    await settle();

    await click(container, "interceptSearchLabel");
    expect(switchFor(container, "interceptSearchLabel").disabled).toBe(true);
    expect(switchFor(container, "interceptFetchLabel").disabled).toBe(true);
    await click(container, "interceptFetchLabel");
    expect(puts()).toEqual([{ interceptSearch: true }]);

    await release("PUT");
    expect(switchFor(container, "interceptFetchLabel").disabled).toBe(false);
    await click(container, "interceptFetchLabel");
    expect(puts()[1]).toEqual({ interceptSearch: true, interceptFetch: true });
  });

  it("does not keep the previous provider's rules when the next one cannot be loaded", async () => {
    const calls = stubFailingLoad(["openai"], {
      interceptSearch: true,
      interceptFetch: true,
      models: { "claude-sonnet-4.5": { interceptSearch: false } },
      defaults: { interceptSearch: "on" },
    });
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    cleanups.push(() => {
      act(() => root.unmount());
      container.remove();
    });
    act(() => root.render(<ProviderInterceptionSection providerId="github" />));
    await vi.waitFor(() => expect(switchFor(container, "interceptSearchLabel").checked).toBe(true));
    expect(switchFor(container, "interceptSearchLabel").disabled).toBe(false);

    act(() => root.render(<ProviderInterceptionSection providerId="openai" />));
    await vi.waitFor(() => expect(notifyError).toHaveBeenCalledTimes(1));
    await vi.waitFor(() => switchFor(container, "interceptSearchLabel"));
    await expectLocked(container, calls);
  });

  it("does not save over rules it could not read", async () => {
    const calls = stubFailingLoad([], ["not", "a", "rule", "set"] as unknown as Record<
      string,
      unknown
    >);
    const container = renderComponent(<ProviderInterceptionSection providerId="openai" />);
    await vi.waitFor(() => switchFor(container, "interceptSearchLabel"));

    expect(notifyError).toHaveBeenCalledTimes(1);
    await expectLocked(container, calls);
  });

  it.each([{}, { defaults: {} }, { defaults: { interceptSearch: true } }])(
    "claims no default when the answer carries none it knows: %j",
    async (body) => {
      stubRules(body);
      const container = renderComponent(<ProviderInterceptionSection providerId="openai" />);
      await flush();

      expect(switchFor(container, "interceptSearchLabel").disabled).toBe(false);
      expect(container.textContent).toContain("interceptSearchHint");
      expect(container.textContent).not.toMatch(/interceptSearchDefault/);
    }
  );

  it("shows the section hint from the new key, which no longer says off by default", async () => {
    stubRules({ defaults: { interceptSearch: "on" } });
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
    const calls = stubRules({ ...stored, defaults: { interceptSearch: "on" } });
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
