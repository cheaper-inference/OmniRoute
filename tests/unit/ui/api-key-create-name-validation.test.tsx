// @vitest-environment jsdom

import React from "react";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ApiManagerPageClient from "@/app/(dashboard)/dashboard/api-manager/ApiManagerPageClient";

const fetchMock = vi.fn<typeof fetch>();
const createRequests = () =>
  fetchMock.mock.calls.filter(([url, init]) => url === "/api/keys" && init?.method === "POST");

beforeEach(() => {
  fetchMock.mockReset();
  fetchMock.mockImplementation(async (url, init) =>
    Response.json(url === "/api/keys" && init?.method === "POST" ? { key: "omni_test_key" } : {})
  );
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

async function openCreateDialog() {
  render(<ApiManagerPageClient />);
  fireEvent.click(await screen.findByRole("button", { name: "Create Your First Key" }));
  const dialog = within(screen.getByRole("dialog", { name: "Create API Key" }));
  return {
    dialog,
    name: dialog.getByRole<HTMLInputElement>("textbox", { name: "Key Name" }),
    create: dialog.getByRole<HTMLButtonElement>("button", { name: "Create API Key" }),
  };
}

describe("API key creation name validation (KEA-9789)", () => {
  it.each([
    [
      "a 600-character name",
      "n".repeat(600),
      "Key Name can have at most 200 characters (currently 600)",
    ],
    [
      "unsupported characters",
      '<script>"é💥',
      "Key name can only contain letters, numbers, spaces, hyphens, and underscores",
    ],
  ])("shows an inline error and blocks creation for %s", async (_case, value, error) => {
    const { dialog, name, create } = await openCreateDialog();

    fireEvent.change(name, { target: { value } });

    expect.soft(dialog.queryByRole("alert")?.textContent).toBe(error);
    expect.soft(name.getAttribute("aria-invalid")).toBe("true");
    expect.soft(name.getAttribute("maxlength")).toBeNull();
    expect(name.value).toBe(value);
    expect(create.disabled).toBe(true);
    fireEvent.click(create);
    expect(createRequests()).toHaveLength(0);
  });

  it("submits the full 200-character name including an accented letter", async () => {
    const { dialog, name, create } = await openCreateDialog();
    const atLimit = `${"n".repeat(199)}é`;

    fireEvent.change(name, { target: { value: atLimit } });

    expect(dialog.queryByRole("alert")).toBeNull();
    expect(create.disabled).toBe(false);
    fireEvent.click(create);
    await screen.findByText("Key created successfully!");

    expect(createRequests()).toHaveLength(1);
    expect(JSON.parse(String(createRequests()[0][1]?.body))).toMatchObject({ name: atLimit });
  });

  it("shows the newly created key without waiting to close the form or reloading the page", async () => {
    const newKey = { id: "key-new", name: "New Test Key", key: "omni-tes****5678", isActive: true };
    let created = false;
    let finishRefresh!: () => void;
    const refresh = new Promise<void>((resolve) => {
      finishRefresh = resolve;
    });
    fetchMock.mockImplementation(async (url, init) => {
      if (url !== "/api/keys") return Response.json({});
      if (init?.method === "POST") {
        created = true;
        return Response.json({ id: newKey.id, key: "omni_test_key" }, { status: 201 });
      }
      if (!created) return Response.json({ keys: [] });
      await refresh;
      return Response.json({ keys: init?.cache === "no-store" ? [newKey] : [] });
    });

    const { name, create } = await openCreateDialog();
    fireEvent.change(name, { target: { value: newKey.name } });
    fireEvent.click(create);

    const successDialog = await screen.findByRole("dialog", { name: "API Key Created" });
    expect.soft(create.isConnected).toBe(false);
    expect(within(successDialog).queryByDisplayValue("omni_test_key")).not.toBeNull();
    finishRefresh();
    fireEvent.click(within(successDialog).getByRole("button", { name: "Done" }));

    await screen.findByText(newKey.name);
    expect(screen.queryByDisplayValue("omni_test_key")).toBeNull();
  });
});
