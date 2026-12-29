import { expect, test } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";
import {
  chooseSearchableOption,
  expectPickerWheelToStayInsideList,
} from "./helpers/searchableSelect";

async function mockCombosPageApis(page: import("@playwright/test").Page) {
  await page.route("**/api/combos", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        combos: [
          {
            id: "combo-auto",
            name: "combo-auto",
            models: ["openai/gpt-4o-mini"],
            strategy: "auto",
            config: { candidatePool: ["openai", "anthropic"], modePack: "ship-fast" },
            isActive: true,
          },
          {
            id: "combo-priority",
            name: "combo-priority",
            models: ["anthropic/claude-sonnet-4-6"],
            strategy: "priority",
            isActive: true,
          },
        ],
      }),
    });
  });

  await page.route("**/api/combos/metrics", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ metrics: {} }),
    });
  });

  await page.route("**/api/providers", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        connections: [
          { id: "conn-openai", provider: "openai", name: "OpenAI", testStatus: "active" },
          {
            id: "conn-anthropic",
            provider: "anthropic",
            name: "Anthropic",
            testStatus: "active",
          },
        ],
      }),
    });
  });

  await page.route("**/api/provider-nodes", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ nodes: [] }),
    });
  });

  await page.route("**/api/settings/proxy", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ combos: {} }),
    });
  });

  await page.route("**/api/monitoring/health", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        circuitBreakers: [
          { provider: "openai", state: "CLOSED" },
          { provider: "anthropic", state: "OPEN", lastFailure: new Date().toISOString() },
        ],
      }),
    });
  });
}

async function mockBuilderApis(page: import("@playwright/test").Page) {
  await page.route("**/api/models/alias", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ aliases: {} }),
    });
  });

  await page.route("**/api/pricing", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({}),
    });
  });

  await page.route("**/api/settings/combo-defaults", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ comboDefaults: {} }),
    });
  });

  await page.route("**/api/combos/builder/options", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        providers: [
          {
            providerId: "openai",
            displayName: "OpenAI",
            connectionCount: 1,
            models: [{ id: "gpt-4o-mini", name: "gpt-4o-mini" }],
            connections: [{ id: "conn-openai", label: "OpenAI Main", status: "active" }],
          },
        ],
        comboRefs: [],
      }),
    });
  });
}

test.describe("Combo Unification", () => {
  test.beforeEach(async ({ page }) => {
    await mockCombosPageApis(page);
    await mockBuilderApis(page);
  });

  test("combos page exposes strategy tabs and intelligent panel", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/combos?filter=intelligent");

    await expect(
      page
        .locator("button")
        // KEA-7886: icons render as Lucide <svg data-icon>, not Material ligature text.
        .filter({ has: page.locator('svg[data-icon="layers"]') })
        .filter({ hasText: "All" })
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /intelligent/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /deterministic/i })).toBeVisible();
    await expect(page.getByText("Intelligent Routing Dashboard")).toBeVisible();
    await expect(page.getByText("Provider Scores")).toBeVisible();
  });

  test("legacy auto-combo route redirects to intelligent combos filter", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/auto-combo");
    await page.waitForURL(/\/dashboard\/combos\?filter=intelligent/);
    await expect(page).toHaveURL(/\/dashboard\/combos\?filter=intelligent/);
  });

  test("sidebar no longer shows auto combo entry", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/combos");

    const sidebar = page.locator("aside, nav").first();
    await expect(sidebar.getByText("Combos", { exact: true })).toBeVisible();
    await expect(sidebar.getByText("Auto Combo")).toHaveCount(0);
  });

  test("keeps mouse-wheel scrolling inside the provider and model option lists", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 520 });
    await page.route(/\/api\/settings$/, (route) =>
      route.fulfill({ json: { comboConfigMode: "guided" } })
    );
    const models = Array.from({ length: 24 }, (_, index) => ({
      id: `scroll-model-${index}`,
      name: `Scroll model ${index}`,
      supportedEndpoints: ["chat"],
    }));
    const providers = Array.from({ length: 24 }, (_, index) => ({
      providerId: index === 0 ? "openai" : `scroll-provider-${index}`,
      displayName: index === 0 ? "OpenAI" : `Scroll provider ${index}`,
      connectionCount: 1,
      models: index === 0 ? models : models.slice(0, 1),
      connections: [{ id: `conn-scroll-${index}`, label: "Test account", status: "active" }],
    }));
    await page.route("**/api/combos/builder/options", (route) =>
      route.fulfill({ json: { providers, comboRefs: [] } })
    );

    await gotoDashboardRoute(page, "/dashboard/combos");
    await page.getByRole("button", { name: /create combo/i }).click();
    const modal = page.getByRole("dialog", { name: "Create Combo", exact: true });
    const modalBody = modal.locator('[data-slot="modal-body"]');
    await modal.getByRole("textbox", { name: /combo name/i }).fill("wheel-scroll-builder");
    await modal.getByTestId("combo-builder-next").click();

    const provider = modal.getByTestId("combo-builder-provider");
    await provider.click();
    const list = page.getByRole("listbox");
    await expectPickerWheelToStayInsideList(page, list, modalBody);
    await list.getByRole("option", { name: /^OpenAI\b/ }).click();

    await modal.getByTestId("combo-builder-model").click();
    await page.getByRole("combobox", { name: "Search", exact: true }).fill("scroll model");
    await expectPickerWheelToStayInsideList(page, list, modalBody);
  });

  test("builder shows intelligent step when auto strategy is selected", async ({ page }) => {
    await gotoDashboardRoute(page, "/dashboard/combos");

    await page.getByRole("button", { name: /create combo/i }).click();
    // By role: the "Copy combo name" buttons on the combo cards also match a label lookup.
    const comboName = page.getByRole("textbox", { name: /combo name/i });
    await comboName.waitFor({ state: "visible" });
    await comboName.fill("e2e-auto-builder");
    await page.getByTestId("combo-builder-next").click();

    await page.getByTestId("combo-builder-provider").waitFor({ state: "visible" });
    await chooseSearchableOption(page, page.getByTestId("combo-builder-provider"), "openai");
    await page.getByTestId("combo-builder-model").waitFor({ state: "attached" });
    await chooseSearchableOption(page, page.getByTestId("combo-builder-model"), "gpt-4o-mini");
    await page.getByTestId("combo-builder-add-step").click();
    await page.getByTestId("combo-builder-next").click();

    await page.getByTestId("strategy-option-auto").waitFor({ state: "visible" });
    await page.getByTestId("strategy-option-auto").click();
    await page.getByTestId("combo-builder-next").click();

    await expect(page.getByText("Candidate Pool", { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText("Mode Pack", { exact: true })).toBeVisible({ timeout: 15000 });
    await expect(page.getByText("Exploration Rate", { exact: true })).toBeVisible({
      timeout: 15000,
    });
  });
});
