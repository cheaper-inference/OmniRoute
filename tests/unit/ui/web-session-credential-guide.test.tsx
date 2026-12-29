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

  it("uses provider-specific setup guides for Kimi Web, Adobe Firefly, Twinmind, SYNTX and Muse Spark Web", () => {
    const cases: Array<{ id: string; name: string; expected: RegExp[] }> = [
      {
        id: "kimi-web",
        name: "Kimi Web",
        expected: [/Local Storage/i, /access_token/i, /www\.kimi\.ai/i],
      },
      {
        id: "adobe-firefly",
        name: "Adobe Firefly",
        expected: [/IMS/i, /Bearer/i, /firefly-3p/i, /guest token/i],
      },
      {
        id: "twinmind",
        name: "Twinmind",
        expected: [/stsTokenManager/i, /IndexedDB/i, /accessToken/i, /refreshToken/i],
      },
      { id: "syntx", name: "SYNTX.ai", expected: [/api\.syntx\.ai/i, /Authorization/i, /Bearer/i] },
      {
        id: "muse-spark-web",
        name: "Muse Spark Web",
        expected: [/ecto_1_sess/i, /ecto1:/i, /clippy/i, /WS/i],
      },
    ];

    for (const entry of cases) {
      container = document.createElement("div");
      document.body.appendChild(container);
      root = createRoot(container);

      const requirement = getWebSessionCredentialRequirement(entry.id);
      expect(requirement).not.toBeNull();
      const t = ((key: string) => key) as WebSessionCredentialGuideProps["t"];
      act(() => {
        root?.render(
          <WebSessionCredentialGuide
            requirement={requirement!}
            providerName={entry.name}
            providerWebsite="https://example.ai"
            t={t}
          />
        );
      });

      const text = container?.textContent ?? "";
      for (const pattern of entry.expected) {
        expect(text, `${entry.id} guide should explain ${pattern}`).toMatch(pattern);
      }
      expect(text, `${entry.id} guide must not use generic cookie-export copy`).not.toMatch(
        /Cookie Editor|Fast path|Manual path|HAR/i
      );
      if (entry.id === "adobe-firefly" || entry.id === "muse-spark-web") {
        expect(text).toMatch(/Required credential:/i);
        expect(text).not.toMatch(/Required cookie:/i);
      }
      expect(container?.querySelector('a[href="https://example.ai"]')).not.toBeNull();

      act(() => root?.unmount());
      root = null;
      container.remove();
      container = null;
    }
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
