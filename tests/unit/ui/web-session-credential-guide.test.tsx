// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it } from "vitest";

import { getWebSessionCredentialRequirement } from "@/shared/providers/webSessionCredentials";
import { getWebSessionCredentialHint } from "@/app/(dashboard)/dashboard/providers/[id]/providerCredentialText";
import WebSessionCredentialGuide, {
  type WebSessionCredentialGuideProps,
} from "@/app/(dashboard)/dashboard/providers/[id]/components/WebSessionCredentialGuide";

globalThis.IS_REACT_ACT_ENVIRONMENT = true;

describe("WebSessionCredentialGuide cookie acquisition paths", () => {
  let container: HTMLDivElement | null = null;
  let root: Root | null = null;

  afterEach(() => {
    if (root) {
      act(() => root?.unmount());
      root = null;
    }
    container?.remove();
    container = null;
  });

  it("renders the Cookie Editor fast path alongside the manual developer-tools path", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const t = ((key: string) => key) as WebSessionCredentialGuideProps["t"];
    act(() => {
      root?.render(
        <WebSessionCredentialGuide
          requirement={{ kind: "cookie", credentialName: "session-token" }}
          providerName="Example AI"
          providerWebsite="https://example.ai/login"
          t={t}
        />
      );
    });

    expect(container?.textContent).toContain("Fast path: install the Cookie Editor extension");
    expect(container?.textContent).toContain("Manual path: open the browser developer tools");
    expect(container?.querySelectorAll("ol > li")).toHaveLength(4);

    const providerLink = container?.querySelector('a[href="https://example.ai/login"]');
    expect(providerLink?.getAttribute("target")).toBe("_blank");
    expect(providerLink?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("sends deepseek-web users to Local Storage instead of the cookie guide", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const requirement = getWebSessionCredentialRequirement("deepseek-web");
    expect(requirement).not.toBeNull();

    const t = ((key: string) => key) as WebSessionCredentialGuideProps["t"];
    act(() => {
      root?.render(
        <WebSessionCredentialGuide
          requirement={requirement!}
          providerName="DeepSeek Web"
          providerWebsite="https://chat.deepseek.com"
          t={t}
        />
      );
    });

    const text = container?.textContent ?? "";
    expect(text).toContain("Local Storage");
    expect(text).toContain("userToken");
    expect(text).not.toContain("Cookie Editor");
    expect(text).not.toContain("Fast path");
    expect(text).not.toContain("Manual path");
    expect(requirement?.placeholder).not.toMatch(/^userToken=/);

    const hint = getWebSessionCredentialHint(t, requirement!, "DeepSeek Web", false);
    expect(hint).toContain("Local Storage");
    expect(hint).not.toContain("HAR");
  });

  it("shows the chatgpt-web-codex host browser/CDP prerequisite before the cookie export steps (#24354)", () => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    const requirement = getWebSessionCredentialRequirement("chatgpt-web-codex");
    expect(requirement).not.toBeNull();

    const t = ((key: string) => key) as WebSessionCredentialGuideProps["t"];
    act(() => {
      root?.render(
        <WebSessionCredentialGuide
          requirement={requirement!}
          providerName="ChatGPT Web (Codex)"
          providerWebsite="https://chatgpt.com"
          t={t}
        />
      );
    });

    const text = container?.textContent ?? "";
    expect(text).toContain("Setup prerequisite");
    expect(text).toContain("hosts OmniRoute");
    expect(text).toContain("remotely hosted server");
    expect(text).toContain("CHATGPT_WEB_CODEX_CDP_URL");
    expect(text).toContain("re-copying cookies will not fix");
    expect(text.indexOf("Setup prerequisite")).toBeLessThan(
      text.indexOf("Required cookie: __Secure-next-auth.session-token")
    );
    expect(text).toContain("find __Secure-next-auth.session-token");
    expect(text).not.toContain("ChatGPT Cookie header (full)");
  });
});
