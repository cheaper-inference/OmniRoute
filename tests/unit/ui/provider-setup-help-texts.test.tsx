// @vitest-environment jsdom
//
// The setup help of provider pages showed names of translation keys ("Grok Web Cookie Hint",
// "Heroku Base Url Hint"): en.json held the key name in place of the text, and it had no
// firecrawlBaseUrlHint at all.
import { cleanup, render, screen } from "@testing-library/react";
import { useTranslations } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import AddApiKeyModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/AddApiKeyModal";
import EditConnectionModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";
import SearchProviderCard from "@/app/(dashboard)/dashboard/providers/[id]/components/SearchProviderCard";
import { getProviderBaseUrlHint } from "@/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers";
import en from "@/i18n/messages/en.json";
import { WEB_SESSION_CREDENTIAL_REQUIREMENTS } from "@/shared/providers/webSessionCredentials";

// Every string of the real en.json, marked as another language would replace it. A text that
// keeps its mark comes from the catalog; a text without it is written in the code.
vi.mock("next-intl", async () => {
  const { createTranslator } = await import("use-intl/core");
  const { default: messagesEn } = await import("@/i18n/messages/en.json");
  const mark = (node: unknown): unknown =>
    typeof node === "string"
      ? `[xx] ${node}`
      : Array.isArray(node)
        ? node.map(mark)
        : Object.fromEntries(Object.entries(node as object).map(([k, v]) => [k, mark(v)]));
  const messages = mark(messagesEn) as Record<string, unknown>;
  const cache = new Map<string, unknown>();
  return {
    useLocale: () => "en",
    useTranslations: (namespace = "") => {
      if (!cache.has(namespace)) {
        cache.set(
          namespace,
          createTranslator({
            locale: "en",
            messages,
            namespace,
            onError: () => {},
            getMessageFallback: ({ key }) => key,
          })
        );
      }
      return cache.get(namespace);
    },
  };
});

function BaseUrlHint({ providerId }: { providerId: string }) {
  return <p>{getProviderBaseUrlHint(providerId, useTranslations("providers"))}</p>;
}

function SearchCard({ providerId }: { providerId: string }) {
  return <SearchProviderCard providerId={providerId} t={useTranslations("providers")} />;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function openAddForm(provider: string) {
  vi.stubGlobal("fetch", async () => Response.json({}));
  render(<AddApiKeyModal isOpen provider={provider} onSave={vi.fn()} onClose={vi.fn()} />);
  return document.body.textContent;
}

it("explains in the Grok Web form how to paste a cookie that works", () => {
  const text = openAddForm("grok-web");
  expect(text).toContain(`[xx] ${WEB_SESSION_CREDENTIAL_REQUIREMENTS["grok-web"].hintFallback}`);
  expect(text).toContain("[xx] Session cookie");
});

it("names the server and its default URL in the Add and Edit forms of a local provider", () => {
  const urlHint = "[xx] URL of your LM Studio server. Default: http://localhost:1234/v1";
  const keyHint =
    "[xx] Optional. Leave blank if your LM Studio server does not require an API key.";
  const added = openAddForm("lm-studio");
  expect(added).toContain(urlHint);
  expect(added).toContain(keyHint);
  cleanup();
  render(
    <EditConnectionModal
      isOpen
      providerId="lm-studio"
      connection={{
        id: "c1",
        name: "Work",
        provider: "lm-studio",
        authType: "apikey",
        priority: 1,
      }}
      onSave={vi.fn(async () => undefined)}
      onClose={vi.fn()}
    />
  );
  expect(document.body.textContent).toContain(urlHint);
  expect(document.body.textContent).toContain(keyHint);
});

it("says what to enter as the base URL of hosted and self-hosted providers", () => {
  const expected = {
    "qwen-cloud-token-plan": /adds the path of the API protocol that you choose\.$/,
    databricks: /ending in \/serving-endpoints\. .* adds \/chat\/completions\.$/,
    heroku: /https:\/\/us\.inference\.heroku\.com\. .* adds \/v1\/chat\/completions\.$/,
    snowflake: /snowflakecomputing\.com\. .* adds \/api\/v2\/cortex\/inference:complete\.$/,
    // http://localhost:8888/search is the value of a SearXNG that nobody has set up: a search
    // that would use it answers 503 (isUnconfiguredLoopbackSearchProvider).
    "searxng-search": /example https:\/\/searxng\.example\.com\. .*:8888\/search .* is not used\.$/,
    firecrawl: /^\[xx\] Keep the default for Firecrawl cloud.* refuses local and private addresses/,
  };
  for (const [providerId, pattern] of Object.entries(expected)) {
    const hint = render(<BaseUrlHint providerId={providerId} />).container.textContent;
    expect(hint, providerId).toMatch(pattern);
  }
});

it("describes search and web fetch providers on their card", () => {
  const card = (providerId: string) => {
    cleanup();
    return render(<SearchCard providerId={providerId} />).container.textContent;
  };
  expect(card("jina-reader")).toContain("[xx] OmniRoute uses this provider for web search or web");
  expect(card("perplexity-search")).toContain("[xx] Uses the same API key as Perplexity.");
  expect(card("google-pse-search")).toContain("[xx] Requires a Google API key and the ID (cx)");
  expect(card("searxng-search")).toContain("[xx] The API key is optional. Set the base URL");
});

it("names the region and search engine fields", () => {
  expect(openAddForm("vertex")).toContain("[xx] Region where your provider account");
  expect(screen.getByLabelText("[xx] Region")).toBeTruthy();
  cleanup();
  expect(openAddForm("google-pse-search")).toContain("[xx] The cx value of your Google");
  expect(screen.getByLabelText("[xx] Search engine ID (cx)")).toBeTruthy();
});

it("holds real text for the two section titles and the search engine error", () => {
  // Read in the catalog only: the Providers page and the save error are not rendered here.
  expect(en.providers.searchProvidersHeading).toBe("Search Providers");
  expect(en.providers.audioProvidersHeading).toBe("Audio Providers");
  expect(en.providers.searchEngineIdRequired).toBe("Enter the search engine ID (cx).");
});
