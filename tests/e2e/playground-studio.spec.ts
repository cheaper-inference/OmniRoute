import { test, expect } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";

test.describe("Playground Studio", () => {
  test.beforeEach(async ({ page }) => {
    // Mock the playground presets API so it does not require DB
    await page.route("**/api/playground/presets", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ presets: [] }),
      });
    });

    // Mock /v1/chat/completions with a streaming response for the Chat tab test
    await page.route("**/api/v1/chat/completions", async (route) => {
      const sseBody = [
        `data: ${JSON.stringify({ id: "chatcmpl-1", object: "chat.completion.chunk", model: "test-model", choices: [{ delta: { role: "assistant", content: "Hello" }, index: 0, finish_reason: null }] })}`,
        `data: ${JSON.stringify({ id: "chatcmpl-1", object: "chat.completion.chunk", model: "test-model", choices: [{ delta: { content: ", world!" }, index: 0, finish_reason: null }] })}`,
        `data: ${JSON.stringify({ id: "chatcmpl-1", object: "chat.completion.chunk", model: "test-model", choices: [{ delta: {}, index: 0, finish_reason: "stop" }], usage: { prompt_tokens: 10, completion_tokens: 5 } })}`,
        "data: [DONE]",
        "",
      ].join("\n");

      await route.fulfill({
        status: 200,
        contentType: "text/event-stream",
        body: sseBody,
      });
    });
  });

  test("loads page and shows 4 tabs", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/playground");

    // Wait for the playground page to load
    await expect(page.locator("body")).toBeVisible();

    // The Studio should render 4 tabs in a tablist
    const tablist = page.getByRole("tablist").first();
    await expect(tablist).toBeVisible({ timeout: 15000 });

    // Check that all 4 tabs are present
    const chatTab = page.getByRole("tab", { name: /chat/i });
    const compareTab = page.getByRole("tab", { name: /compare/i });
    const apiTab = page.getByRole("tab", { name: /api/i });
    const buildTab = page.getByRole("tab", { name: /build/i });

    await expect(chatTab).toBeVisible({ timeout: 15000 });
    await expect(compareTab).toBeVisible({ timeout: 15000 });
    await expect(apiTab).toBeVisible({ timeout: 15000 });
    await expect(buildTab).toBeVisible({ timeout: 15000 });
  });

  test("switches to Compare tab and shows Add model button", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/playground");

    // Wait for tabs
    const compareTab = page.getByRole("tab", { name: /compare/i });
    await expect(compareTab).toBeVisible({ timeout: 15000 });

    // Click Compare tab
    await compareTab.click();

    // The Compare tab should show an "Add model" button
    const addModelButton = page.getByRole("button", { name: /add model/i });
    await expect(addModelButton).toBeVisible({ timeout: 10000 });
  });

  test("switches from Compare back to Chat tab", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/playground");

    const compareTab = page.getByRole("tab", { name: /compare/i });
    await expect(compareTab).toBeVisible({ timeout: 15000 });

    // Go to Compare
    await compareTab.click();

    // Go back to Chat
    const chatTab = page.getByRole("tab", { name: /chat/i });
    await chatTab.click();

    // Chat tab should be active
    await expect(chatTab).toHaveAttribute("aria-selected", "true");
  });

  test("Chat tab renders a message send area", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/playground");

    // Wait for the studio to load
    const chatTab = page.getByRole("tab", { name: /chat/i });
    await expect(chatTab).toBeVisible({ timeout: 15000 });

    // Chat tab should have a message input / send area
    const textarea = page.locator("textarea").filter({ hasText: "" }).first();
    await expect(textarea).toBeVisible({ timeout: 10000 });
  });

  // #22621: the studio sized itself with `calc(100vh - 4rem)`, which ignores the dashboard
  // shell's padding and breadcrumb row, and the tab column hid its overflow from `md` up.
  // A taller tab (API) was therefore clipped with no scroll owner: users could not reach the
  // bottom of the pane at all.
  test("API tab reaches its last block at a constrained viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 520 });
    await gotoDashboardRoute(page, "/dashboard/playground");

    await page.getByRole("tab", { name: /api/i }).click();
    const panel = page.getByRole("tabpanel");
    const responseHeading = panel.getByRole("heading", { name: /^response$/i });
    await expect(responseHeading).toBeAttached({ timeout: 15000 });

    // Scroll like a user: wheel over the pane, not through the DOM. `toBeInViewport` accounts
    // for clipping by ancestors, so the assertion fails while the tab column hides the pane.
    const panelBox = await panel.boundingBox();
    expect(panelBox).not.toBeNull();
    await page.mouse.move(panelBox!.x + 120, panelBox!.y + 40);
    for (let i = 0; i < 20; i += 1) {
      const visible = await responseHeading.evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return rect.top >= 0 && rect.bottom <= window.innerHeight;
      });
      if (visible) break;
      await page.mouse.wheel(0, 200);
      await page.waitForTimeout(150);
    }

    // The API pane itself is the scroll owner; the dashboard shell must not be doing the work.
    const apiScrollTop = await page.evaluate(() => {
      const scroller = document.querySelector('[role="tabpanel"] > div');
      return scroller ? scroller.scrollTop : -1;
    });
    expect(apiScrollTop).toBeGreaterThan(0);

    await expect(responseHeading).toBeInViewport({ ratio: 1 });
  });

  for (const viewport of [
    { width: 1917, height: 949 },
    { width: 1280, height: 520 },
  ]) {
    test(`studio never grows past its dashboard content box at ${viewport.width}x${viewport.height}`, async ({
      page,
    }) => {
      await page.setViewportSize(viewport);
      await gotoDashboardRoute(page, "/dashboard/playground");
      await expect(page.getByRole("tab", { name: /chat/i })).toBeVisible({ timeout: 15000 });

      const overflow = await page.evaluate(() => {
        const studio = document.querySelector('#main-content [data-slot="tabs"]');
        if (!studio) return null;
        // The dashboard scroll container is the first scrollable ancestor of the studio.
        let shell = studio.parentElement;
        while (shell && shell !== document.body) {
          const overflowY = getComputedStyle(shell).overflowY;
          if (overflowY === "auto" || overflowY === "scroll") break;
          shell = shell.parentElement;
        }
        if (!shell || shell === document.body) return null;
        const studioRect = studio.getBoundingClientRect();
        const shellRect = shell.getBoundingClientRect();
        return {
          studioBottom: studioRect.bottom,
          shellContentBottom: shellRect.bottom - parseFloat(getComputedStyle(shell).paddingBottom),
        };
      });

      expect(overflow).not.toBeNull();
      expect(overflow!.studioBottom).toBeLessThanOrEqual(overflow!.shellContentBottom + 1);
    });
  }
});
