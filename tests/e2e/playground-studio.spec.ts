import { test, expect, type Locator, type Page } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";

interface ScrollMetrics {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  top: number;
  bottom: number;
}

async function scrollOuterContainer(
  page: Page,
  position: "top" | "bottom"
): Promise<ScrollMetrics> {
  return await page.evaluate((targetPosition) => {
    const main = document.getElementById("main-content");
    const shellScroller = main
      ? Array.from(main.children).find((child): child is HTMLElement => {
          if (!(child instanceof HTMLElement)) return false;
          const { overflowY } = window.getComputedStyle(child);
          return overflowY === "auto" || overflowY === "scroll";
        })
      : undefined;

    const scroller =
      shellScroller && shellScroller.scrollHeight > shellScroller.clientHeight
        ? shellScroller
        : ((document.scrollingElement as HTMLElement | null) ?? document.documentElement);

    scroller.scrollTop = targetPosition === "bottom" ? scroller.scrollHeight : 0;

    const rect =
      scroller === shellScroller
        ? scroller.getBoundingClientRect()
        : { top: 0, bottom: window.innerHeight };

    return {
      scrollTop: scroller.scrollTop,
      scrollHeight: scroller.scrollHeight,
      clientHeight: scroller.clientHeight,
      top: rect.top,
      bottom: rect.bottom,
    };
  }, position);
}

async function expectNoInnerFlowScroller(page: Page) {
  const overflowStates = await page.evaluate(() => {
    const studioRoot = document.querySelector<HTMLElement>('[data-slot="tabs"]');
    const panel = document.querySelector<HTMLElement>('[role="tabpanel"]');
    const panelRoot = panel?.firstElementChild as HTMLElement | null;
    const aside = document.querySelector<HTMLElement>('aside[aria-label="Config"]');
    const readOverflowY = (el: HTMLElement | null) =>
      el ? window.getComputedStyle(el).overflowY : null;
    return {
      studioOverflowY: readOverflowY(studioRoot),
      panelOverflowY: readOverflowY(panel),
      panelRootOverflowY: readOverflowY(panelRoot),
      asideOverflowY: readOverflowY(aside),
    };
  });

  expect(overflowStates.studioOverflowY).not.toBeNull();
  expect(overflowStates.panelOverflowY).not.toBeNull();
  expect(overflowStates.panelRootOverflowY).not.toBeNull();
  expect(overflowStates.asideOverflowY).not.toBeNull();
  expect(overflowStates.studioOverflowY).not.toMatch(/^(auto|scroll|hidden)$/);
  expect(overflowStates.panelOverflowY).not.toMatch(/^(auto|scroll|hidden)$/);
  expect(overflowStates.panelRootOverflowY).not.toMatch(/^(auto|scroll|hidden)$/);
  expect(overflowStates.asideOverflowY).not.toMatch(/^(auto|scroll|hidden)$/);
}

async function expectNoCompareColumnScroller(page: Page) {
  const columnOverflowStates = await page.evaluate(() => {
    const panel = document.querySelector<HTMLElement>('[role="tabpanel"]');
    const grid = panel?.querySelector<HTMLElement>(".grid") ?? null;
    const targets = grid
      ? [
          grid,
          ...Array.from(grid.children).filter((el): el is HTMLElement => el instanceof HTMLElement),
          ...Array.from(grid.querySelectorAll<HTMLElement>(":scope > div > div")),
        ]
      : [];
    return {
      hasGrid: Boolean(grid),
      overflowValues: targets.map((el) => window.getComputedStyle(el).overflowY),
    };
  });

  expect(columnOverflowStates.hasGrid).toBe(true);
  for (const overflowY of columnOverflowStates.overflowValues) {
    expect(overflowY).not.toMatch(/^(auto|scroll|hidden)$/);
  }
}

async function expectVisibleInBounds(
  page: Page,
  locator: Locator,
  bounds?: { top: number; bottom: number }
) {
  await expect(locator).toBeVisible({ timeout: 15000 });
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  if (!box || !viewport) return;

  const minTop = bounds ? Math.max(0, bounds.top - 2) : 0;
  const maxBottom = bounds ? Math.min(viewport.height + 2, bounds.bottom + 2) : viewport.height + 2;

  expect(box.width).toBeGreaterThan(0);
  expect(box.height).toBeGreaterThan(0);
  expect(box.y).toBeGreaterThanOrEqual(minTop);
  expect(box.y + box.height).toBeLessThanOrEqual(maxBottom);
}

async function expectBottomEdgeInBounds(
  page: Page,
  locator: Locator,
  bounds: { top: number; bottom: number }
) {
  await expect(locator).toBeVisible({ timeout: 15000 });
  const box = await locator.boundingBox();
  expect(box).not.toBeNull();
  const viewport = page.viewportSize();
  expect(viewport).not.toBeNull();
  if (!box || !viewport) return;

  const minTop = Math.max(0, bounds.top - 2);
  const maxBottom = Math.min(viewport.height + 2, bounds.bottom + 2);
  const bottomEdge = box.y + box.height;

  expect(box.width).toBeGreaterThan(0);
  expect(box.height).toBeGreaterThan(0);
  expect(bottomEdge).toBeGreaterThan(minTop);
  expect(bottomEdge).toBeLessThanOrEqual(maxBottom);
}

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

  test("scrolls Chat, API, Build, and Compare via the outer container in a constrained viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 600 });

    const longReply = Array.from(
      { length: 40 },
      (_, idx) => `Paragraph ${idx + 1}: Constrained viewport scroll verification content.`
    ).join("\n\n");

    await page.route("**/v1/models", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: [{ id: "openai/gpt-4o", object: "model", owned_by: "openai" }],
        }),
      });
    });

    await page.route("**/api/providers/client", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ connections: [] }),
      });
    });

    await page.route("**/api/providers", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ connections: [] }),
      });
    });

    await page.route("**/api/provider-nodes", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ nodes: [] }),
      });
    });

    await page.route("**/v1/chat/completions", async (route) => {
      const sseBody = [
        `data: ${JSON.stringify({
          id: "chatcmpl-scroll-1",
          object: "chat.completion.chunk",
          model: "openai/gpt-4o",
          choices: [
            { delta: { role: "assistant", content: longReply }, index: 0, finish_reason: null },
          ],
        })}`,
        `data: ${JSON.stringify({
          id: "chatcmpl-scroll-1",
          object: "chat.completion.chunk",
          model: "openai/gpt-4o",
          choices: [{ delta: {}, index: 0, finish_reason: "stop" }],
          usage: { prompt_tokens: 12, completion_tokens: 160 },
        })}`,
        "data: [DONE]",
        "",
      ].join("\n");

      await route.fulfill({
        status: 200,
        contentType: "text/event-stream",
        body: sseBody,
      });
    });

    await gotoDashboardRoute(page, "/dashboard/playground");

    const chatTab = page.getByRole("tab", { name: /^chat$/i });
    const apiTab = page.getByRole("tab", { name: /^api$/i });
    const buildTab = page.getByRole("tab", { name: /^build$/i });
    const compareTab = page.getByRole("tab", { name: /^compare$/i });
    await expect(chatTab).toBeVisible({ timeout: 15000 });

    // 1. Chat tab: outer scroll reaches the bottom composer + Send button without inner scrollbars.
    const chatPanel = page.getByRole("tabpanel").first();
    const chatComposer = chatPanel.locator('textarea[aria-label*="Type a message" i]');
    const chatSendButton = chatPanel.getByRole("button", { name: /^send$/i });
    await expect(chatComposer).toBeVisible({ timeout: 15000 });
    await expectNoInnerFlowScroller(page);

    const chatScroll = await scrollOuterContainer(page, "bottom");
    expect(chatScroll.scrollHeight).toBeGreaterThan(chatScroll.clientHeight);
    expect(chatScroll.scrollTop).toBeGreaterThan(0);

    await expectVisibleInBounds(page, chatComposer, chatScroll);
    await expectVisibleInBounds(page, chatSendButton, chatScroll);
    await chatComposer.fill("Hello from constrained viewport");
    await expect(chatSendButton).toBeEnabled();

    // 2. API tab: Send control and 400px Request/Response editors are reachable via outer scroll.
    await scrollOuterContainer(page, "top");
    await apiTab.click();
    await expect(apiTab).toHaveAttribute("aria-selected", "true");

    const apiPanel = page.getByRole("tabpanel").first();
    const apiSendButton = apiPanel.getByRole("button", { name: /^send$/i });
    await expectVisibleInBounds(page, apiSendButton);
    await expect(apiPanel.getByRole("heading", { name: /^request$/i })).toBeVisible({
      timeout: 15000,
    });
    await expect(apiPanel.getByRole("heading", { name: /^response$/i })).toBeVisible({
      timeout: 15000,
    });

    const apiEditors = apiPanel.locator("div.border.border-border.rounded-lg.overflow-hidden");
    await expect(apiEditors).toHaveCount(2, { timeout: 15000 });
    await expect
      .poll(async () => (await apiEditors.nth(0).boundingBox())?.height ?? 0, { timeout: 30000 })
      .toBeGreaterThanOrEqual(390);
    await expect
      .poll(async () => (await apiEditors.nth(1).boundingBox())?.height ?? 0, { timeout: 30000 })
      .toBeGreaterThanOrEqual(390);
    await expectNoInnerFlowScroller(page);

    const apiScroll = await scrollOuterContainer(page, "bottom");
    expect(apiScroll.scrollHeight).toBeGreaterThan(apiScroll.clientHeight);
    expect(apiScroll.scrollTop).toBeGreaterThan(0);

    await expectBottomEdgeInBounds(page, apiEditors.nth(0), apiScroll);
    await expectBottomEdgeInBounds(page, apiEditors.nth(1), apiScroll);

    // 3. Build tab: outer scroll reaches the Step 3 bottom prompt control without inner scrollbars.
    await scrollOuterContainer(page, "top");
    await buildTab.click();
    await expect(buildTab).toHaveAttribute("aria-selected", "true");

    const buildPanel = page.getByRole("tabpanel").first();
    await expect(
      buildPanel.getByRole("heading", { name: /what do you want to test/i })
    ).toBeVisible({ timeout: 15000 });
    await buildPanel.getByRole("button", { name: /^next$/i }).click();
    await expect(buildPanel.getByRole("heading", { name: /^configure$/i })).toBeVisible({
      timeout: 10000,
    });
    await buildPanel.getByRole("button", { name: /^next$/i }).click();

    const buildPrompt = buildPanel.locator('textarea[aria-label*="Enter your message" i]');
    const buildRunButton = buildPanel.getByRole("button", { name: /^run$/i });
    await expect(buildPrompt).toBeVisible({ timeout: 10000 });
    await expectNoInnerFlowScroller(page);

    const buildScroll = await scrollOuterContainer(page, "bottom");
    expect(buildScroll.scrollHeight).toBeGreaterThan(buildScroll.clientHeight);
    expect(buildScroll.scrollTop).toBeGreaterThan(0);

    await expectVisibleInBounds(page, buildPrompt, buildScroll);
    await buildPrompt.fill("Test structured output");
    await expect(buildRunButton).toBeEnabled();

    // 4. Compare tab: flows with Config via the outer container without internal column or pane scrollbars.
    await scrollOuterContainer(page, "top");
    await compareTab.click();
    await expect(compareTab).toHaveAttribute("aria-selected", "true");

    const comparePanel = page.getByRole("tabpanel").first();
    const comparePrompt = comparePanel.locator('textarea[aria-label="User prompt"]');
    const runAllButton = comparePanel.getByRole("button", { name: /run all/i });
    await expect(comparePrompt).toBeVisible({ timeout: 15000 });
    await expectNoInnerFlowScroller(page);
    await expectNoCompareColumnScroller(page);

    // Even before running a prompt, a tall Config pane scrolls via the outer container.
    const compareInitialScroll = await scrollOuterContainer(page, "bottom");
    expect(compareInitialScroll.scrollHeight).toBeGreaterThan(compareInitialScroll.clientHeight);
    expect(compareInitialScroll.scrollTop).toBeGreaterThan(0);

    await scrollOuterContainer(page, "top");
    await comparePrompt.fill("Write a long response to verify outer scrolling");
    await expect(runAllButton).toBeEnabled();
    await runAllButton.click();

    await expect(comparePanel.getByText(/Paragraph 40:/i)).toBeVisible({ timeout: 15000 });
    await expectNoInnerFlowScroller(page);
    await expectNoCompareColumnScroller(page);

    const compareScroll = await scrollOuterContainer(page, "bottom");
    expect(compareScroll.scrollHeight).toBeGreaterThan(compareScroll.clientHeight);
    expect(compareScroll.scrollTop).toBeGreaterThan(0);
    await expectVisibleInBounds(page, comparePanel.getByText(/Paragraph 40:/i), compareScroll);
  });
});
