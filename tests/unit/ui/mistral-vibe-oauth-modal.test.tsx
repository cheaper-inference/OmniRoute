// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { default: OAuthModal } = await import("@/shared/components/OAuthModal");

const roots: Array<{ root: ReturnType<typeof createRoot>; element: HTMLDivElement }> = [];

async function flushEffects() {
  await act(async () => {
    await Promise.resolve();
    await Promise.resolve();
    await Promise.resolve();
  });
}

function renderMistralVibeModal(onSuccess = vi.fn()) {
  const element = document.createElement("div");
  document.body.appendChild(element);
  const root = createRoot(element);
  roots.push({ root, element });
  act(() => {
    root.render(
      <OAuthModal
        isOpen
        provider="mistral-vibe"
        providerInfo={{ name: "Mistral Vibe CLI" }}
        onClose={vi.fn()}
        onSuccess={onSuccess}
      />
    );
  });
  return { onSuccess };
}

function findButton(label: string) {
  return [...document.querySelectorAll("button")].find((btn) => btn.textContent?.includes(label));
}

function typeInto(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set;
  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

describe("OAuthModal Mistral Vibe CLI", () => {
  let fetchMock: ReturnType<typeof vi.fn>;
  let openMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    (
      globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean }
    ).IS_REACT_ACT_ENVIRONMENT = true;
    fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/api/oauth/mistral-vibe/device-code")) {
        return new Response(
          JSON.stringify({
            device_code: "proc-vibe-1",
            user_code: "proc-vibe-1",
            verification_uri: "https://console.mistral.ai/api/vibe/sign-in?p=1",
            expires_in: 300,
            interval: 60,
            codeVerifier: "verifier-1",
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (url.includes("/api/oauth/mistral-vibe/import-token")) {
        return new Response(JSON.stringify({ success: true, connection: { id: "mv-1" } }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(JSON.stringify({}), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    });
    openMock = vi.fn(() => null);
    vi.stubGlobal("fetch", fetchMock);
    vi.stubGlobal("open", openMock);
  });

  afterEach(() => {
    for (const { root, element } of roots.splice(0)) {
      act(() => root.unmount());
      element.remove();
    }
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("renders Browser Login and Paste API Key tabs and starts PKCE device-code flow", async () => {
    renderMistralVibeModal();
    await flushEffects();

    expect(findButton("Browser Login")).toBeDefined();
    expect(findButton("Paste API Key")).toBeDefined();
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/oauth/mistral-vibe/device-code")
    );
  });

  it("switches to Paste API Key tab with Mistral Vibe copy and posts token to import-token", async () => {
    const { onSuccess } = renderMistralVibeModal();
    await flushEffects();

    const pasteTab = findButton("Paste API Key");
    expect(pasteTab).toBeDefined();
    await act(async () => {
      pasteTab!.click();
    });
    await flushEffects();

    expect(document.body.textContent).toContain("whoami");
    const input = document.querySelector<HTMLInputElement>(
      'input[placeholder="Paste MISTRAL_API_KEY..."]'
    );
    expect(input).not.toBeNull();
    typeInto(input!, "vk-manual-ui-123");

    const saveBtn = findButton("Save Connection");
    expect(saveBtn).toBeDefined();
    await act(async () => {
      saveBtn!.click();
    });
    await flushEffects();

    expect(fetchMock).toHaveBeenCalledWith(
      "/api/oauth/mistral-vibe/import-token",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({ token: "vk-manual-ui-123", connectionId: undefined }),
      })
    );
    expect(onSuccess).toHaveBeenCalledTimes(1);
  });
});
