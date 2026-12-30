// @vitest-environment jsdom
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import TeamDetailPane from "@/app/(dashboard)/dashboard/costs/teams/TeamDetailPane";

vi.mock("next-intl", () => ({
  useTranslations: () => (key: string) => key,
}));

function renderEmptyPane(loading: boolean, detailError = "") {
  const container = document.createElement("div");
  container.innerHTML = renderToStaticMarkup(
    <TeamDetailPane loading={loading} detailError={detailError} content={null} />
  );
  return container;
}

it("prompts for a selection only when idle", () => {
  expect(renderEmptyPane(false).textContent).toContain("selectHint");
  const pending = renderEmptyPane(true);
  expect(pending.querySelector('[role="status"]')?.getAttribute("aria-label")).toBe("loading");
  expect(pending.textContent).not.toContain("selectHint");
});

it("leaves only the alert when loading fails without content", () => {
  const pane = renderEmptyPane(false, "loadFailed");
  expect(pane.querySelector('[role="alert"]')?.textContent).toBe("loadFailed");
  expect(pane.querySelector("main")?.childElementCount).toBe(1);
});
