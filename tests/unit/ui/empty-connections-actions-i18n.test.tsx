// @vitest-environment jsdom
//
// The buttons of a provider page without connections were written in the code, so they stayed
// in English in every language while the toolbar shown later translates the same buttons.
import { cleanup, render, screen } from "@testing-library/react";
import { useTranslations } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import EmptyConnectionsPlaceholder from "@/app/(dashboard)/dashboard/providers/[id]/components/EmptyConnectionsPlaceholder";
import type { ProviderMessageTranslator } from "@/app/(dashboard)/dashboard/providers/[id]/providerPageHelpers";

// Every string of the real en.json, marked as another language would replace it. A text that
// keeps its mark comes from the catalog; a text without it is written in the code.
vi.mock("next-intl", async () => {
  const { createTranslator } = await import("use-intl/core");
  const { default: en } = await import("@/i18n/messages/en.json");
  const mark = (node: unknown): unknown =>
    typeof node === "string"
      ? `[xx] ${node}`
      : Array.isArray(node)
        ? node.map(mark)
        : Object.fromEntries(Object.entries(node as object).map(([k, v]) => [k, mark(v)]));
  const messages = mark(en) as Record<string, unknown>;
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

afterEach(cleanup);

function Placeholder(props: Record<string, unknown>) {
  const noop = () => {};
  const all = {
    isOAuth: true,
    isCompatible: false,
    isCommandCode: false,
    supportsDualAuth: false,
    providerSupportsPat: false,
    commandCodeAuthState: { phase: "idle" },
    gateConnectionFlow: noop,
    openApiKeyAddFlow: noop,
    openPrimaryAddFlow: noop,
    handleOpenCommandCodeConnect: noop,
    onOpenOAuthModal: noop,
    onOpenImportCodex: noop,
    onOpenImportClaude: noop,
    onOpenImportGemini: noop,
    onOpenImportGrokCli: noop,
    t: useTranslations("providers") as unknown as ProviderMessageTranslator,
    ...props,
  } as unknown as React.ComponentProps<typeof EmptyConnectionsPlaceholder>;
  return <EmptyConnectionsPlaceholder {...all} />;
}

const buttons = () => screen.getAllByRole("button").map((button) => button.textContent);

it.each([
  ["xai", { supportsDualAuth: true }, ["[xx] Connect", "[xx] Manual API key"]],
  ["qoder", { providerSupportsPat: true }, ["[xx] Add PAT", "[xx] Experimental OAuth"]],
  ["grok-cli", {}, ["[xx] Add Connection", "[xx] Import Grok Build auth"]],
])("translates the buttons of %s without connections", (providerId, props, expected) => {
  render(<Placeholder providerId={providerId} {...props} />);
  expect(buttons()).toEqual(expected);
});
