import { cleanup, render, screen } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import CodexToolCard from "@/app/(dashboard)/dashboard/cli-code/components/CodexToolCard";
import en from "@/i18n/messages/en.json";
import es from "@/i18n/messages/es.json";

// The real next-intl: it renders `namespace.key` when a message misses an argument.
vi.mock("next-intl", async (importOriginal) => await importOriginal());

const responses: Record<string, unknown> = {
  "/api/cli-tools/codex-settings": { installed: true, runnable: true, config: "" },
  "/api/models/alias": { aliases: {} },
  "/api/cli-tools/codex-profiles": { profiles: [] },
  "/api/cli-tools/backups?tool=codex": { backups: [] },
};

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(async (url: string) => Response.json(responses[url] ?? {}))
  );
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

it.each([
  ["en", en, en.common.reasoningEffort],
  ["es", es, es.common.reasoningEffort],
])("labels the Codex reasoning effort selector in %s", async (locale, messages, label) => {
  render(
    <NextIntlClientProvider
      locale={locale}
      messages={{ ...messages, compliance: {} }}
      timeZone="UTC"
    >
      <CodexToolCard
        tool={{ name: "Codex" }}
        isExpanded
        baseUrl="http://localhost:20128"
        apiKeys={[]}
        activeProviders={[]}
        cloudEnabled={false}
        batchStatus={null}
        lastConfiguredAt={null}
      />
    </NextIntlClientProvider>
  );

  const option = await screen.findByRole("option", { name: messages.cliTools.effortExtraHigh });
  expect(option.closest("select")?.getAttribute("aria-label")).toBe(label);
  expect(screen.getByText(label, { selector: "span" })).toBeTruthy();
});
