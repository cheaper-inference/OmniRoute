// @vitest-environment jsdom
//
// The page summary, the reorder switch and the pager of the combo list call eight keys that
// en.json did not have, so they stayed in English in every language.
import { cleanup, render, screen } from "@testing-library/react";
import { useTranslations } from "next-intl";
import { afterEach, expect, it, vi } from "vitest";
import {
  ComboListToolbar,
  ComboPaginationNav,
} from "@/app/(dashboard)/dashboard/combos/ComboListControls";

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

function Toolbar({ total, reordering = false }: { total: number; reordering?: boolean }) {
  return (
    <ComboListToolbar
      t={useTranslations("combos")}
      comboCount={30}
      filteredCount={total}
      pageStart={1}
      pageEnd={Math.min(total, 25)}
      reordering={reordering}
      savingOrder={false}
      onToggleReorder={() => {}}
      bulk={{
        count: 0,
        busy: null,
        onToggleAll: () => {},
        onApply: () => {},
        onDelete: () => {},
      }}
    />
  );
}

function Nav() {
  return (
    <ComboPaginationNav
      t={useTranslations("combos")}
      tc={useTranslations("common")}
      page={2}
      pageCount={3}
      onPageChange={() => {}}
    />
  );
}

it("translates the page summary and the reorder switch", () => {
  const { rerender } = render(<Toolbar total={30} />);
  expect(screen.getByText("[xx] Showing 1-25 of 30 combos")).toBeTruthy();
  expect(screen.getByRole("button", { name: "[xx] Reorder all" })).toBeTruthy();

  rerender(<Toolbar total={1} />);
  expect(screen.getByText("[xx] Showing 1-1 of 1 combo")).toBeTruthy();

  rerender(<Toolbar total={30} reordering />);
  expect(screen.getByText("[xx] Reordering all 30 combos. Drag handles are enabled.")).toBeTruthy();
  expect(screen.getByRole("button", { name: "[xx] Done reordering" })).toBeTruthy();
});

it("translates the pager of the combo list", () => {
  render(<Nav />);
  expect(screen.getByRole("navigation", { name: "[xx] Combo pages" })).toBeTruthy();
  expect(screen.getByText("[xx] Page 2 of 3")).toBeTruthy();
  expect(screen.getByRole("button", { name: "[xx] Previous combo page" })).toBeTruthy();
  expect(screen.getByRole("button", { name: "[xx] Next combo page" })).toBeTruthy();
});
