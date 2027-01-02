import React from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, expect, test } from "vitest";

import { focusFirstInvalidField } from "@/shared/utils/focusFirstInvalidField";

afterEach(cleanup);

test("a missing form leaves the current focus alone even with invalid fields on the page", () => {
  render(
    <>
      <input aria-invalid="true" />
      <button>Continue</button>
    </>
  );
  const button = screen.getByRole("button");
  button.focus();
  for (const container of [null, undefined]) {
    expect(focusFirstInvalidField(container)).toBe(false);
    expect(document.activeElement).toBe(button);
  }
});

test("focus stays inside the selected form and follows its current validation state", () => {
  render(
    <>
      <input aria-invalid="true" />
      <form aria-label="Settings">
        <input aria-invalid="false" />
        <textarea aria-label="Description" aria-invalid="true" />
        <button>Save</button>
      </form>
    </>
  );
  const form = screen.getByRole("form");
  const field = screen.getByRole("textbox", { name: "Description" });
  expect(focusFirstInvalidField(form)).toBe(true);
  expect(document.activeElement).toBe(field);

  field.removeAttribute("aria-invalid");
  const save = screen.getByRole("button");
  save.focus();
  expect(focusFirstInvalidField(form)).toBe(false);
  expect(document.activeElement).toBe(save);
});
