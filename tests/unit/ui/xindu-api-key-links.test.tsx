// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("next-intl", () => ({
  useLocale: () => "en",
  useTranslations: () => (key: string) => key,
}));

import ProviderPageHeader from "@/app/(dashboard)/dashboard/providers/[id]/components/ProviderPageHeader";
import AddApiKeyModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";
import ProviderIcon from "@/shared/components/ProviderIcon";
import { resolveProviderApiKeyUrl, resolveProviderCatalogEntry } from "@/lib/providers/catalog";

const t = (key: string) => key;

describe("Xindu & top-level apiKeyUrl dashboard Get API key links + brand icon", () => {
  const mounted: Array<{ root: Root; el: HTMLDivElement }> = [];

  afterEach(async () => {
    for (const instance of mounted.splice(0)) {
      await act(async () => instance.root.unmount());
      instance.el.remove();
    }
  });

  function mount(node: React.ReactElement): HTMLElement {
    const el = document.createElement("div");
    document.body.appendChild(el);
    const root = createRoot(el);
    mounted.push({ root, el });
    act(() => {
      root.render(node);
    });
    return el;
  }

  it("renders Xindu's bundled /providers/xindu.svg brand logo and direct https://xindu.xyz Get API key link in ProviderPageHeader", () => {
    const xinduEntry = resolveProviderCatalogEntry("xindu");
    expect(xinduEntry).not.toBeNull();

    const el = mount(
      <ProviderPageHeader
        providerId="xindu"
        providerInfo={xinduEntry!}
        connectionsCount={0}
        isOpenAICompatible={false}
        isAnthropicProtocolCompatible={false}
        onOpenTutorial={() => {}}
        t={t}
      />
    );

    const img = el.querySelector<HTMLImageElement>('img[src="/providers/xindu.svg"]');
    expect(img).not.toBeNull();

    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a[href="https://xindu.xyz"]'));
    // Both the title website link and the "Get API key" action link point strictly to https://xindu.xyz.
    expect(links.length).toBe(2);
    const getApiKeyLink = links.find((anchor) => anchor.textContent?.includes("getApiKey"));
    expect(getApiKeyLink).toBeDefined();
    expect(getApiKeyLink?.getAttribute("target")).toBe("_blank");
    expect(getApiKeyLink?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("renders Get API key link in ProviderPageHeader when only top-level apiKeyUrl is configured", () => {
    const atlasEntry = resolveProviderCatalogEntry("atlascloud");
    expect(atlasEntry).not.toBeNull();

    const el = mount(
      <ProviderPageHeader
        providerId="atlascloud"
        providerInfo={atlasEntry!}
        connectionsCount={0}
        isOpenAICompatible={false}
        isAnthropicProtocolCompatible={false}
        onOpenTutorial={() => {}}
        t={t}
      />
    );

    const link = el.querySelector<HTMLAnchorElement>(
      'a[href="https://www.atlascloud.ai/console/api-keys"]'
    );
    expect(link).not.toBeNull();
    expect(link?.textContent).toContain("getApiKey");
  });

  it("renders a clickable https://xindu.xyz Get API key link inside AddApiKeyModal for Xindu and rejects non-HTTP URLs", () => {
    const xinduEntry = resolveProviderCatalogEntry("xindu");
    mount(
      <AddApiKeyModal
        isOpen
        provider="xindu"
        providerName="Xindu"
        providerWebsite={xinduEntry?.website}
        providerApiKeyUrl={resolveProviderApiKeyUrl(xinduEntry)}
        onSave={async () => undefined}
        onClose={() => {}}
      />
    );

    const modalLink = document.body.querySelector<HTMLAnchorElement>('a[href="https://xindu.xyz"]');
    expect(modalLink).not.toBeNull();
    expect(modalLink?.textContent).toContain("getApiKey");
    expect(modalLink?.getAttribute("target")).toBe("_blank");
    expect(modalLink?.getAttribute("rel")).toBe("noopener noreferrer");
  });

  it("does not render an unsafe or unconfigured Get API key link in AddApiKeyModal", () => {
    mount(
      <AddApiKeyModal
        isOpen
        provider="openai"
        providerName="OpenAI"
        providerApiKeyUrl="javascript:alert(1)"
        onSave={async () => undefined}
        onClose={() => {}}
      />
    );

    expect(document.body.querySelector('a[target="_blank"]')).toBeNull();

    const iconEl = mount(<ProviderIcon providerId="xindu" size={24} />);
    expect(iconEl.querySelector('img[src="/providers/xindu.svg"]')).not.toBeNull();
  });
});
