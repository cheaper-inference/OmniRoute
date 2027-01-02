// @vitest-environment jsdom
//
// The connection form showed the names of its translation keys ("Excluded Models Hint") as
// labels, placeholders and hints: en.json held the key name in place of the text.
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import EditConnectionModal from "@/app/(dashboard)/dashboard/providers/[id]/components/modals/EditConnectionModal";
import en from "@/i18n/messages/en.json";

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

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function openForm(provider: string) {
  vi.stubGlobal("fetch", async () => Response.json({}));
  render(
    <EditConnectionModal
      isOpen
      providerId={provider}
      connection={{ id: "conn-1", name: "Work", provider, authType: "apikey", priority: 1 }}
      onSave={vi.fn(async () => undefined)}
      onClose={vi.fn()}
    />
  );
}

function field(label: string) {
  return screen.getByLabelText<HTMLInputElement>(`[xx] ${label}`);
}

it("names the grouping and routing fields of the connection form", () => {
  openForm("nvidia");
  expect(document.body.textContent).not.toMatch(/(Tags?|Group|Models) (Label|Hint)/);
  expect(field("Tag group").placeholder).toBe("[xx] e.g. work");
  expect(field("Routing tags").placeholder).toBe("[xx] e.g. eu, premium");
  expect(field("Excluded models").placeholder).toBe("[xx] e.g. gpt-5*, claude-opus-*");
  expect(document.body.textContent).toContain("[xx] Optional, comma-separated. Model IDs that");
});

it("names the advanced fields of a Bailian connection", () => {
  openForm("qwen-cloud-token-plan");
  fireEvent.click(screen.getByRole("button", { name: /Advanced Settings/ }));
  expect(document.body.textContent).not.toMatch(/(User Agent|Api Key Oracle) (Label|Hint)/);
  expect(field("Custom User-Agent").placeholder).toBe("my-app/1.0");
  expect(field("Console API key").placeholder).toBe("[xx] Paste the console API key");
});

it("explains which concurrency values are accepted", () => {
  // The number field already refuses other values, so the message is checked in the catalog.
  expect(en.providers.maxConcurrentWholeNumberError).toBe(
    "Max concurrent must be a whole number, -1 or higher."
  );
});
