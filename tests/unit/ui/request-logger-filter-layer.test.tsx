// @vitest-environment jsdom
/**
 * RequestLoggerFilterLayer on the CI UI Kit: pressed state of the pill toggles, and the
 * Categories popover (opens from its pill, reports each change, closes on Escape).
 */
import React, { useState } from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import RequestLoggerFilterLayer from "@/shared/components/RequestLoggerFilterLayer";
import type { LogFilterPreferences } from "@/shared/components/requestLoggerPreferences";
import { CALL_LOG_HIDEABLE_CATEGORIES } from "@/shared/utils/callLogCategories";
import messages from "../../../src/i18n/messages/en.json";

const t = messages.requestLogger;
const onChange = vi.fn<(next: LogFilterPreferences) => void>();

function Harness({ initial }: { initial: LogFilterPreferences }) {
  const [prefs, setPrefs] = useState(initial);
  return (
    <RequestLoggerFilterLayer
      prefs={prefs}
      onChange={(next) => {
        onChange(next);
        setPrefs(next);
      }}
    />
  );
}

const mount = (initial: LogFilterPreferences) =>
  render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <Harness initial={initial} />
    </NextIntlClientProvider>
  );

const pill = (name: string) => screen.getByRole("button", { name });

afterEach(() => {
  cleanup();
  onChange.mockClear();
});

describe("RequestLoggerFilterLayer", () => {
  it("toggles the two pills and mirrors them in aria-pressed", () => {
    mount({ hideInternal: false, excludedCategories: [] });
    for (const name of [t.hideInternal, t.hideEmbeddings]) {
      expect(pill(name).getAttribute("aria-pressed")).toBe("false");
      fireEvent.click(pill(name));
      expect(pill(name).getAttribute("aria-pressed")).toBe("true");
    }
    expect(onChange).toHaveBeenLastCalledWith({
      hideInternal: true,
      excludedCategories: ["embeddings"],
    });
    expect(screen.getByTestId("log-filter-categories-count").textContent).toBe("1");
  });

  it("edits the categories in a popover that closes on Escape", async () => {
    mount({ hideInternal: true, excludedCategories: [] });
    expect(screen.queryByRole("dialog")).toBeNull();
    const trigger = pill(t.hideCategories);
    fireEvent.click(trigger);
    expect(trigger.getAttribute("aria-expanded")).toBe("true");

    const panel = within(await screen.findByRole("dialog", { name: t.hideCategoriesTitle }));
    expect(panel.getAllByRole("checkbox")).toHaveLength(CALL_LOG_HIDEABLE_CATEGORIES.length);
    const rerank = panel.getByRole("checkbox", { name: t.categoryRerank });
    fireEvent.click(rerank);
    expect(onChange).toHaveBeenLastCalledWith({
      hideInternal: true,
      excludedCategories: ["rerank"],
    });
    expect((rerank as HTMLInputElement).checked).toBe(true);

    fireEvent.click(panel.getByRole("button", { name: t.hideCategoriesShowAll }));
    expect(onChange).toHaveBeenLastCalledWith({ hideInternal: false, excludedCategories: [] });

    fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
});
