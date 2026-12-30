import { expect, type Locator, type Page } from "@playwright/test";

/** Drive the visible query and an exact identity, never an invisible native select. */
export async function chooseSearchableOption(page: Page, trigger: Locator, value: string) {
  await trigger.click();
  const search = page.getByRole("combobox", { name: "Search", exact: true });
  await expect(search).toBeFocused();
  await search.fill(value);
  const matching = page.getByRole("option");
  // An attribute equality filter avoids CSS interpolation of literal model punctuation.
  const index = await matching.evaluateAll(
    (rows, id) => rows.findIndex((row) => row.getAttribute("data-value") === id),
    value
  );
  expect(index, `Search must expose exact option ${value}`).toBeGreaterThanOrEqual(0);
  await matching.nth(index).click();
  await expect(search).toBeHidden();
}

export async function expectPickerWheelToStayInsideList(
  page: Page,
  list: Locator,
  modalBody: Locator
) {
  const { top: modalTop, limit: modalLimit } = await modalBody.evaluate((body) => {
    const limit = body.scrollHeight - body.clientHeight;
    // Leave room for the dialog to move in either direction if the wheel escapes the list.
    body.scrollTop = Math.min(Math.max(1, body.scrollTop), limit - 1);
    return { top: body.scrollTop, limit };
  });
  expect(modalTop).toBeGreaterThan(0);
  expect(modalTop).toBeLessThan(modalLimit);

  await list.hover();
  const limit = await list.evaluate((element) => element.scrollHeight - element.clientHeight);
  const position = () => list.evaluate((element) => Math.round(element.scrollTop));
  expect(limit).toBeGreaterThan(0);
  expect(await position()).toBe(0);

  const distance = limit + 100;
  const edges = [
    { delta: distance, offset: limit, name: "bottom" },
    { delta: -distance, offset: 0, name: "top" },
  ];
  for (const { delta, offset, name } of edges) {
    await page.mouse.wheel(0, delta);
    await expect
      .poll(position, {
        message: `Mouse wheel moves the option list to the ${name}`,
        timeout: 5000,
      })
      .toBe(offset);

    await page.mouse.wheel(0, delta);
    // Wait for the browser to process the extra wheel input before checking for movement.
    await page.evaluate(
      () =>
        new Promise<number>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        )
    );
    expect(await position(), `The option list stays at the ${name}`).toBe(offset);
    expect(
      await modalBody.evaluate((body) => body.scrollTop),
      `The dialog stays still when scrolling beyond the ${name} of the list`
    ).toBe(modalTop);
  }
}
