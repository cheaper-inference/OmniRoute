// @vitest-environment jsdom
// People tab of the budget rules page: removing personal budgets asks first, and the
// selection does not survive a change of filter or search.
import React from "react";
import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import PeopleTab from "../../src/app/(dashboard)/dashboard/costs/budget-rules/PeopleTab";
import messages from "../../src/i18n/messages/en.json";

function person(keyId: string, name: string, overrideIds: string[]) {
  return {
    keyId,
    keyName: name,
    source: "manual",
    upn: null,
    displayName: null,
    override: null,
    overrideIds,
    allowance: null,
    status: "ok",
  };
}

const rows = [
  person("k-ann", "Ann", ["r-ann"]),
  person("k-bob", "Bob", ["r-bob-1", "r-bob-2"]),
  person("k-cat", "Cat", []),
];
const fetchMock = vi.fn<typeof fetch>();
const deletes = () =>
  fetchMock.mock.calls.filter(([, init]) => (init as RequestInit | undefined)?.method === "DELETE");

beforeEach(() => {
  fetchMock.mockImplementation(async (input, init) => {
    if ((init as RequestInit | undefined)?.method === "DELETE") {
      return new Response(JSON.stringify({ deleted: 1 }), { status: 200 });
    }
    expect(String(input)).toContain("/api/budget-rules/people");
    return new Response(JSON.stringify({ rows, total: rows.length }), { status: 200 });
  });
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  fetchMock.mockReset();
  vi.unstubAllGlobals();
});

function mount() {
  return render(
    <NextIntlClientProvider locale="en" timeZone="UTC" messages={messages}>
      <PeopleTab />
    </NextIntlClientProvider>
  );
}

function rowOf(name: string): HTMLElement {
  return screen.getByRole("button", { name }).closest("tr") as HTMLElement;
}

describe("PeopleTab", () => {
  it("asks before removing one person's personal budget", async () => {
    mount();
    await screen.findByRole("button", { name: "Ann" });
    fireEvent.click(within(rowOf("Ann")).getByRole("button", { name: "Remove personal budget" }));

    const dialog = await screen.findByRole("dialog");
    expect(dialog.textContent).toContain("1 person will lose their personal budget");
    expect(dialog.textContent).toContain("group");
    expect(deletes()).toHaveLength(0);

    fireEvent.click(within(dialog).getByRole("button", { name: "Remove personal budget" }));
    await waitFor(() => expect(deletes()).toHaveLength(1));
    expect(JSON.parse(String((deletes()[0][1] as RequestInit).body))).toEqual({
      ruleIds: ["r-ann"],
    });
  });

  it("asks before a bulk removal, counting only people with a personal budget", async () => {
    mount();
    await screen.findByRole("button", { name: "Ann" });
    for (const name of ["Ann", "Bob", "Cat"]) {
      fireEvent.click(within(rowOf(name)).getByRole("checkbox"));
    }
    expect(screen.getByText("3 people selected")).toBeTruthy();
    const bulkBar = screen.getByText("3 people selected").parentElement as HTMLElement;
    fireEvent.click(within(bulkBar).getByRole("button", { name: "Remove personal budget" }));

    const dialog = await screen.findByRole("dialog");
    expect(dialog.textContent).toContain("2 people will lose their personal budget");
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(deletes()).toHaveLength(0);
  });

  it("clears the selection when the filter changes", async () => {
    mount();
    await screen.findByRole("button", { name: "Ann" });
    fireEvent.click(within(rowOf("Ann")).getByRole("checkbox"));
    expect(screen.getByText("1 person selected")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Show"), { target: { value: "blocked" } });
    await waitFor(() => expect(screen.queryByText("1 person selected")).toBeNull());
  });

  it("clears the selection when the search changes", async () => {
    mount();
    await screen.findByRole("button", { name: "Ann" });
    fireEvent.click(within(rowOf("Ann")).getByRole("checkbox"));
    expect(screen.getByText("1 person selected")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Search people"), { target: { value: "bo" } });
    await waitFor(() => expect(screen.queryByText("1 person selected")).toBeNull());
  });
});
