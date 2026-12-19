// @vitest-environment jsdom
/// <reference types="vitest/jsdom" />

import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi, type Mock } from "vitest";
import OAuthModal from "@/shared/components/OAuthModal";

const manualRedirect = "http://127.0.0.1:54547/callback";
const state = "s".repeat(43);
const verifier = "v".repeat(43);
const redirectQuery = `code=auth%2Bcode&state=${state}`;

function successfulAuthorization(redirectUri: string) {
  const authUrl = new URL("https://auth.stencil.so/oauth/authorize");
  const codeChallenge = "h".repeat(43);
  authUrl.search = new URLSearchParams({
    client_id: "test-public-client",
    response_type: "code",
    redirect_uri: redirectUri,
    scope: "openid profile email offline_access",
    state,
    code_challenge: codeChallenge,
    code_challenge_method: "S256",
  }).toString();
  return {
    authUrl: authUrl.href,
    state,
    codeVerifier: verifier,
    codeChallenge,
    redirectUri,
    flowType: "authorization_code_pkce",
    callbackHost: "127.0.0.1",
    callbackPath: "/callback",
  };
}

describe("OMP Pass browser OAuth modal", () => {
  let previousUrl: string;
  let container: HTMLDivElement;
  let root: Root;
  let authorizeCalls: URL[];
  let exchangeBodies: unknown[];
  let unexpectedRequests: string[];
  let open: Mock;
  let onSuccess: Mock;

  beforeEach(() => {
    previousUrl = window.location.href;
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    authorizeCalls = [];
    exchangeBodies = [];
    unexpectedRequests = [];
    open = vi.fn(() => ({ closed: false }));
    onSuccess = vi.fn();
    vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
    vi.stubGlobal("open", open);
    vi.stubGlobal(
      "BroadcastChannel",
      class {
        close() {}
      }
    );
    vi.stubGlobal("fetch", async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = new URL(String(input), window.location.origin);
      if (url.pathname === "/api/oauth/stencil/authorize" && !init?.method) {
        authorizeCalls.push(url);
        return Response.json(successfulAuthorization(url.searchParams.get("redirect_uri")!));
      }
      if (url.pathname === "/api/oauth/stencil/exchange" && init?.method === "POST") {
        exchangeBodies.push(JSON.parse(String(init.body)));
        return Response.json({ success: true, connection: { id: "connection-id" } });
      }
      unexpectedRequests.push(url.pathname);
      throw new Error("Unexpected OAuth request");
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    jsdom.reconfigure({ url: previousUrl });
    vi.unstubAllGlobals();
    expect(unexpectedRequests).toEqual([]);
  });

  async function renderAt(url: string, id?: string, isOpen = true) {
    jsdom.reconfigure({ url });
    await act(async () => {
      root.render(
        <OAuthModal
          isOpen={isOpen}
          provider="stencil"
          providerInfo={{ name: "Stencil Cloud (OMP Pass)" }}
          reauthConnection={id ? { id } : null}
          onClose={() => {}}
          onSuccess={onSuccess}
        />
      );
    });
  }

  async function relay(origin: string, data: { code: string; state?: string }) {
    await act(async () => {
      window.dispatchEvent(
        new MessageEvent("message", { origin, data: { type: "oauth_callback", data } })
      );
    });
  }

  async function pasteAndSubmit(value: string) {
    const input = document.querySelector<HTMLInputElement>('input[placeholder*="/callback?"]')!;
    expect(input).not.toBeNull();
    const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")!.set!;
    await act(async () => {
      setValue.call(input, value);
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });
    const connect = [...document.querySelectorAll("button")].find(
      (button) => button.textContent?.trim() === "Connect"
    )!;
    expect(connect.disabled).toBe(false);
    await act(async () => connect.click());
  }

  it.each([
    ["http://localhost:20128/dashboard/providers/stencil", "http://127.0.0.1:20128/callback"],
    ["http://127.0.0.1:43210/dashboard/providers/stencil", "http://127.0.0.1:43210/callback"],
  ])("uses the dashboard port for the popup from %s", async (dashboardUrl, redirectUri) => {
    await renderAt(dashboardUrl);
    expect(authorizeCalls.map((url) => url.searchParams.get("redirect_uri"))).toEqual([
      redirectUri,
    ]);
    expect(open).toHaveBeenCalledWith(expect.any(String), "oauth_popup", expect.any(String));
    expect(new URL(open.mock.calls[0][0]).searchParams.get("redirect_uri")).toBe(redirectUri);
  });

  it.each([
    "https://gateway.example.test/dashboard/providers/stencil",
    "http://192.168.1.5:20128/dashboard/providers/stencil",
    "https://localhost:20128/dashboard/providers/stencil",
    "http://[::1]:20128/dashboard/providers/stencil",
    "http://localhost/dashboard/providers/stencil",
  ])("offers manual paste with the fixed callback from %s", async (dashboardUrl) => {
    await renderAt(dashboardUrl);
    expect(authorizeCalls.map((url) => url.searchParams.get("redirect_uri"))).toEqual([
      manualRedirect,
    ]);
    expect(open).toHaveBeenCalledWith(expect.any(String), "oauth_auth", "noopener");
    expect(new URL(open.mock.calls[0][0]).searchParams.get("redirect_uri")).toBe(manualRedirect);
    expect(
      document.querySelector<HTMLInputElement>('input[placeholder*="/callback?"]')?.placeholder
    ).toContain(manualRedirect);
  });

  const dashboard = "http://localhost:20128/dashboard/providers/stencil";
  const origin = "http://127.0.0.1:20128";
  const redirectUri = `${origin}/callback`;

  it("does not open a popup when authorization finishes after close", async () => {
    const response = Promise.withResolvers<Response>();
    vi.spyOn(globalThis, "fetch").mockReturnValueOnce(response.promise);
    await renderAt(dashboard);
    await renderAt(dashboard, undefined, false);
    await act(async () => {
      response.resolve(Response.json(successfulAuthorization(redirectUri)));
    });
    expect(open).not.toHaveBeenCalled();
  });

  it("keeps the newer account's popup and verifier when the previous response arrives last", async () => {
    const body = Promise.withResolvers<string>();
    const older = new Response();
    vi.spyOn(older, "text").mockReturnValue(body.promise);
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(older);
    await renderAt(dashboard, "older-account");
    await renderAt(dashboard, undefined, false);
    await renderAt(dashboard, "newer-account");
    const olderState = "a".repeat(43);
    await act(async () => {
      body.resolve(
        JSON.stringify({
          ...successfulAuthorization(redirectUri),
          state: olderState,
          codeVerifier: "b".repeat(43),
        })
      );
    });
    expect(open).toHaveBeenCalledTimes(1);
    await relay(origin, { code: "older-code", state: olderState });
    await relay(origin, { code: "newer-code", state });
    expect(exchangeBodies).toEqual([
      { code: "newer-code", redirectUri, connectionId: "newer-account", state, codeVerifier: verifier },
    ]);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("ignores a superseded retry's rejection after a newer retry opens the popup", async () => {
    const earlierRetry = Promise.withResolvers<Response>();
    vi.spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(Response.json({ error: "Failed" }, { status: 500 }))
      .mockReturnValueOnce(earlierRetry.promise);
    await renderAt(dashboard);
    const retry = [...document.querySelectorAll("button")].find(
      (button) => button.textContent?.trim() === "Try again"
    )!;
    await act(async () => retry.click());
    await act(async () => retry.click());
    await act(async () => {
      earlierRetry.reject(new Error("Superseded authorization failed"));
    });
    expect(open).toHaveBeenCalledTimes(1);
    expect(document.body.textContent).not.toContain("Superseded authorization failed");
    await relay(origin, { code: "newest-code", state });
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it.each(["succeeds", "rejects"])(
    "ignores an older exchange that %s after reopening",
    async (outcome) => {
      const previousExchange = Promise.withResolvers<Response>();
      await renderAt(dashboard, "older-account");
      vi.spyOn(globalThis, "fetch").mockReturnValueOnce(previousExchange.promise);
      await relay(origin, { code: "older-code", state });
      await renderAt(dashboard, undefined, false);
      await renderAt(dashboard, "newer-account");
      await act(async () => {
        if (outcome === "succeeds") previousExchange.resolve(Response.json({ success: true }));
        else previousExchange.reject(new Error("Superseded exchange failed"));
      });
      expect(onSuccess).not.toHaveBeenCalled();
      expect(document.body.textContent).not.toContain("Superseded exchange failed");
      await relay(origin, { code: "newer-code", state });
      expect(onSuccess).toHaveBeenCalledTimes(1);
    }
  );

  it("only exchanges a relayed code from the callback origin with matching state", async () => {
    await renderAt("http://localhost:20128/dashboard/providers/stencil");
    await relay("http://127.0.0.1:20129", { code: "wrong-port", state });
    await relay("http://127.0.0.1:20128", { code: "missing-state" });
    await relay("http://127.0.0.1:20128", { code: "wrong-state", state: "another-attempt" });
    expect(exchangeBodies).toEqual([]);

    await relay("http://127.0.0.1:20128", { code: "relayed-code", state });
    expect(exchangeBodies).toEqual([
      {
        code: "relayed-code",
        redirectUri: "http://127.0.0.1:20128/callback",
        state,
        codeVerifier: verifier,
      },
    ]);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("ignores relays off-host and only submits code and state from the pasted callback for reauth", async () => {
    await renderAt(
      "https://gateway.example.test/dashboard/providers/stencil",
      "existing + account"
    );
    expect(authorizeCalls.map((url) => url.searchParams.get("connectionId"))).toEqual([
      "existing + account",
    ]);
    await relay("http://127.0.0.1:54547", { code: "unexpected", state });
    await relay(window.location.origin, { code: "unexpected", state });
    expect(exchangeBodies).toEqual([]);

    await pasteAndSubmit(`${manualRedirect}?${redirectQuery}`);
    expect(exchangeBodies).toEqual([
      {
        code: "auth+code",
        redirectUri: manualRedirect,
        state,
        codeVerifier: verifier,
        connectionId: "existing + account",
      },
    ]);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it("uses the existing local attempt for manual paste when the popup is blocked", async () => {
    open.mockReturnValue(null);
    await renderAt("http://localhost:20128/dashboard/providers/stencil");
    await pasteAndSubmit(`http://127.0.0.1:20128/callback?${redirectQuery}`);
    expect(exchangeBodies).toEqual([
      {
        code: "auth+code",
        redirectUri: "http://127.0.0.1:20128/callback",
        state,
        codeVerifier: verifier,
      },
    ]);
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["raw code", "auth-code"],
    ["raw code and state", `auth-code#${state}`],
    ["credential blob", "omniroute-cred-v1.not-a-real-credential"],
    ["relative URL", `/callback?${redirectQuery}`],
    ["wrong origin", `http://localhost:54547/callback?${redirectQuery}`],
    ["wrong scheme", `https://127.0.0.1:54547/callback?${redirectQuery}`],
    ["wrong port", `http://127.0.0.1:12345/callback?${redirectQuery}`],
    ["wrong path", `http://127.0.0.1:54547/wrong?${redirectQuery}`],
    ["missing code", `${manualRedirect}?state=${state}`],
    ["blank code", `${manualRedirect}?code=&state=${state}`],
    ["missing state", `${manualRedirect}?code=auth-code`],
    ["fragment state", `${manualRedirect}?code=auth-code#${state}`],
    ["fragment token", `${manualRedirect}?${redirectQuery}#access_token=not-a-real-token`],
    ["wrong state", `${manualRedirect}?code=auth-code&state=another-attempt`],
    ["wrong issuer", `${manualRedirect}?${redirectQuery}&iss=https://other.example.test`],
    ["duplicate code", `${manualRedirect}?${redirectQuery}&code=another-code`],
    ["duplicate state", `${manualRedirect}?${redirectQuery}&state=${state}`],
    ["OAuth error", `${manualRedirect}?${redirectQuery}&error=access_denied`],
    ["empty OAuth error", `${manualRedirect}?${redirectQuery}&error=`],
    ["token-bearing URL", `${manualRedirect}?${redirectQuery}&access_token=not-a-real-token`],
  ])("rejects a manual callback with %s without sending it", async (_name, input) => {
    await renderAt("https://gateway.example.test/dashboard/providers/stencil");
    await pasteAndSubmit(input);
    expect(exchangeBodies).toEqual([]);
    expect(onSuccess).not.toHaveBeenCalled();
    expect(document.querySelector('[role="alert"]')).not.toBeNull();
  });
});
