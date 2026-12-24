// @vitest-environment jsdom
/**
 * F4 (KEA-7886): the category chips' "configured/total" count on /dashboard/providers. The
 * "/total" part used to sit at opacity-70 on top of text-text-muted — 3.28:1 on the kit button
 * (14 axe color-contrast nodes). It must keep the muted token ink at full opacity.
 */
import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ProviderSummaryCard, {
  type ProviderSummaryStats,
} from "@/app/(dashboard)/dashboard/providers/components/ProviderSummaryCard";

vi.mock("next-intl", () => ({ useTranslations: () => (k: string) => k }));

const stat = { configured: 2, total: 9 };
const stats = Object.fromEntries(
  [
    "all",
    "free",
    "noauth",
    "oauth",
    "apikey",
    "compatible",
    "webcookie",
    "search",
    "audio",
    "local",
    "upstreamproxy",
    "cloudagent",
    "ide",
    "webfetch",
  ].map((k) => [k, stat])
) as unknown as ProviderSummaryStats;

const t = Object.assign((k: string) => k, { has: () => false });

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("ProviderSummaryCard category counts", () => {
  it("renders the /total part without an opacity utility", () => {
    const { container } = render(
      <ProviderSummaryCard
        activeCategory={null}
        activeServiceKind={null}
        connectionStatus="all"
        onConnectionStatusChange={() => {}}
        onServiceKindChange={() => {}}
        catalogSync={{ connections: [{ provider: "groq" }], providerNodes: [], onSynced: () => {} }}
        displayMode={"grid" as never}
        modelSearchQuery=""
        onBatchTest={() => {}}
        onCategoryChange={() => {}}
        onDisplayModeChange={() => {}}
        onNewProvider={() => {}}
        onImportFromFile={() => {}}
        searchQuery=""
        setModelSearchQuery={() => {}}
        setSearchQuery={() => {}}
        showFreeOnly={false}
        summaryStats={stats}
        t={t}
        tc={t}
        testingMode={null}
      />
    );
    const chips = [...container.querySelectorAll<HTMLButtonElement>("button[aria-pressed]")].filter(
      (b) => /2\/9/.test(b.textContent ?? "")
    );
    expect(chips.length).toBeGreaterThan(5);
    for (const chip of chips) {
      const total = [...chip.querySelectorAll("span")].find((s) => s.textContent === "/9");
      expect(total, "the /total span is rendered").toBeTruthy();
      expect(total!.className).not.toMatch(/\bopacity-/);
      expect(total!.closest("[class*='opacity-']")).toBeNull();
      expect(total!.closest(".text-text-muted")).toBeTruthy();
    }
  });
});

it("syncs the selected providers and shows which catalog failed", async () => {
  const onSynced = vi.fn();
  const fetchMock = vi.fn(async (path: string) =>
    path === "/api/providers/sync-models"
      ? Response.json({
          results: [
            { provider: "groq", synced: 1, failed: 0 },
            { provider: "openai", synced: 0, failed: 1 },
          ],
        })
      : Response.json({})
  );
  vi.stubGlobal("fetch", fetchMock);
  render(
    <ProviderSummaryCard
      activeCategory={null}
      activeServiceKind={null}
      connectionStatus="all"
      onConnectionStatusChange={() => {}}
      onServiceKindChange={() => {}}
      catalogSync={{
        connections: [{ provider: "groq" }, { provider: "openai" }, { provider: "openrouter" }],
        providerNodes: [],
        onSynced,
      }}
      displayMode="all"
      modelSearchQuery=""
      onBatchTest={() => {}}
      onCategoryChange={() => {}}
      onDisplayModeChange={() => {}}
      onNewProvider={() => {}}
      onImportFromFile={() => {}}
      searchQuery=""
      setModelSearchQuery={() => {}}
      setSearchQuery={() => {}}
      showFreeOnly={false}
      summaryStats={stats}
      t={t}
      tc={t}
      testingMode={null}
    />
  );

  fireEvent.click(screen.getByRole("button", { name: "bulkSyncModels" }));
  const dialog = within(screen.getByRole("dialog"));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Groq" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "OpenAI" }));
  fireEvent.click(dialog.getByRole("button", { name: "bulkSyncModels" }));

  const failure = await dialog.findByText("bulkSyncProviderFailed");
  expect(failure.closest("li")?.textContent).toContain("OpenAI");
  expect(dialog.getByText("bulkSyncProviderSucceeded").closest("li")?.textContent).toContain(
    "Groq"
  );
  expect(fetchMock).toHaveBeenCalledWith(
    "/api/providers/sync-models",
    expect.objectContaining({
      method: "POST",
      body: JSON.stringify({ providers: ["groq", "openai"] }),
    })
  );
  expect(onSynced).toHaveBeenCalledTimes(1);
});
