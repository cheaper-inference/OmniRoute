// @vitest-environment jsdom
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import ModelLockoutCard from "../../../src/app/(dashboard)/dashboard/settings/components/ModelLockoutCard";

const translate = (key: string) => key;
const notify = { error: vi.fn(), success: vi.fn() };
vi.mock("next-intl", () => ({ useTranslations: () => translate, useLocale: () => "en" }));
vi.mock("@/store/notificationStore", () => ({ useNotificationStore: () => notify }));
afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

async function save(response: Response) {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  const fetchMock = vi
    .fn()
    .mockResolvedValueOnce(Response.json({}))
    .mockResolvedValueOnce(response);
  vi.stubGlobal("fetch", fetchMock);
  const container = document.createElement("div");
  const root = createRoot(container);
  try {
    await act(async () => {
      root.render(<ModelLockoutCard />);
    });
    await act(async () => {
      container.querySelector<HTMLButtonElement>('[role="switch"]')!.click();
    });
    const saveButton = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("save")
    );
    await act(async () => {
      saveButton!.click();
    });
    expect(fetchMock).toHaveBeenLastCalledWith(
      "/api/settings",
      expect.objectContaining({ method: "PATCH" })
    );
    return container.textContent;
  } finally {
    act(() => root.unmount());
  }
}

it("labels field issues in order before using details or the general message", async () => {
  const text = await save(
    Response.json(
      {
        error: {
          issues: [
            { path: ["modelLockout.baseCooldownMs"], message: "too short" },
            { path: ["custom"], message: "invalid" },
          ],
          details: [{ message: "ignored" }],
          message: "general",
        },
      },
      { status: 400 }
    )
  );
  expect(notify.error).toHaveBeenCalledWith("modelLockoutBaseCooldown: too short\ncustom: invalid");
  expect(text).toContain("cancel");
});

it("falls back to the HTTP status when the error body is invalid", async () => {
  await save(new Response("unavailable", { status: 503 }));
  expect(notify.error).toHaveBeenCalledWith("HTTP 503");
});

it("keeps submitted values for fields missing from the successful response", async () => {
  const text = await save(
    Response.json({ modelLockout: { errorCodes: [504, 503, 502, 429, 404, 403] } })
  );
  expect(notify.success).toHaveBeenCalledWith("savedSuccessfully");
  expect(text).toContain("resetDefaults");
});
