// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ToolsBuilder from "@/app/(dashboard)/dashboard/playground/components/ToolsBuilder";
import type { UseToolsBuilder } from "@/app/(dashboard)/dashboard/playground/hooks/useToolsBuilder";

vi.mock("next-intl", () => ({ useTranslations: () => (key: string) => key }));
afterEach(cleanup);

it("retains a rejected tool draft and clears the error and fields on retry", () => {
  const add = vi
    .fn<UseToolsBuilder["add"]>()
    .mockReturnValueOnce({ ok: false, error: "Invalid tool name" })
    .mockReturnValueOnce({ ok: true });
  render(
    <ToolsBuilder
      toolsBuilder={{
        tools: [],
        errors: new Map(),
        add,
        update: vi.fn(),
        remove: vi.fn(),
        clear: vi.fn(),
      }}
    />
  );
  const name = screen.getByLabelText<HTMLInputElement>("toolNameRequiredPlaceholder");
  const submit = screen.getByRole("button", { name: "addTool" });
  fireEvent.change(name, { target: { value: "invalid name" } });
  fireEvent.click(submit);
  expect(screen.getByText("Invalid tool name")).toBeTruthy();
  expect(name.value).toBe("invalid name");
  fireEvent.change(name, { target: { value: "lookup" } });
  fireEvent.click(submit);
  expect(add).toHaveBeenCalledTimes(2);
  expect(screen.queryByText("Invalid tool name")).toBeNull();
  expect(name.value).toBe("");
});
