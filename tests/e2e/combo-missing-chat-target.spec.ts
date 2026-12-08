import { expect, test, type Locator, type Page } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";
import { chooseSearchableOption } from "./helpers/searchableSelect";

const chatModel = { id: "fixture-chat", name: "Fixture Chat", supportedEndpoints: ["chat"] };
const embeddingModel = {
  id: "fixture-embedding",
  name: "Fixture Embedding",
  supportedEndpoints: ["embeddings"],
};

async function addTarget(page: Page, dialog: Locator, modelId: string) {
  await chooseSearchableOption(page, dialog.getByTestId("combo-builder-provider"), "openai");
  await chooseSearchableOption(page, dialog.getByTestId("combo-builder-model"), modelId);
  await dialog.getByTestId("combo-builder-add-step").click();
}

for (const { mode, width } of [
  { mode: "guided", width: 320 },
  { mode: "expert", width: 768 },
  { mode: "guided", width: 1920 },
  { mode: "expert", width: 3840 },
] as const) {
  test(`shows why a capability-only combo cannot be saved in ${mode} mode at ${width}px`, async ({
    page,
  }) => {
    const submissions: unknown[] = [];
    const provider = {
      providerId: "openai",
      displayName: "OpenAI",
      connectionCount: 1,
      models: [chatModel, embeddingModel],
      connections: [{ id: "fixture-openai", label: "Fixture", status: "active", priority: 1 }],
    };
    const fixtureApis: Record<string, object> = {
      "/api/settings": { comboConfigMode: mode },
      "/api/settings/proxy": { combos: {} },
      "/api/providers": {
        connections: [{ id: "fixture-openai", provider: "openai", testStatus: "active" }],
      },
      "/api/provider-nodes": { nodes: [] },
      "/api/models/alias": { aliases: {} },
      "/api/combos/builder/options": { providers: [provider], comboRefs: [] },
      "/api/provider-models": { models: { openai: provider.models } },
      "/api/combos/metrics": { metrics: {} },
      "/api/pricing": {},
    };
    await page.route("**/api/**", async (route) => {
      const request = route.request();
      const path = new URL(request.url()).pathname;
      if (path === "/api/combos") {
        if (request.method() === "POST") {
          const payload = request.postDataJSON();
          submissions.push(payload);
          return route.fulfill({ status: 201, json: { ...payload, id: "fixture-combo" } });
        }
        return route.fulfill({ json: { combos: [] } });
      }
      if (Object.hasOwn(fixtureApis, path)) {
        return route.fulfill({ json: fixtureApis[path] });
      }
      await route.fallback();
    });

    await page.setViewportSize({ width, height: width === 3840 ? 2160 : 900 });
    const login = await page.request.post("/api/auth/login", {
      data: {
        password:
          process.env.OMNIROUTE_E2E_PASSWORD ||
          process.env.INITIAL_PASSWORD ||
          "omniroute-e2e-password",
      },
    });
    expect(login.ok()).toBe(true);
    await gotoDashboardRoute(page, "/dashboard/combos", { waitUntil: "domcontentloaded" });
    await page
      .getByRole("button", { name: /create combo/i })
      .first()
      .click();

    const dialog = page.getByRole("dialog", { name: /create combo/i });
    const next = dialog.getByTestId("combo-builder-next");
    const create = dialog.getByRole("button", { name: /create combo/i });
    const chatRequired = /add at least one chat target/i;
    await dialog.getByTestId("combo-name-input").fill("embedding-feedback-fixture");
    await dialog.getByRole("tab", { name: "Embeddings" }).click();
    await addTarget(page, dialog, embeddingModel.id);
    if (mode === "guided") {
      await next.click();
      await next.click();
    }

    await expect(create).toBeVisible();
    if (await create.isEnabled()) await create.click();
    await expect(dialog.getByText(chatRequired)).toBeVisible({ timeout: 5_000 });
    await expect(create).toBeDisabled();
    await expect(create).toHaveAccessibleDescription(chatRequired);
    expect(submissions).toEqual([]);

    await dialog.getByRole("tab", { name: "Chat", exact: true }).click();
    await addTarget(page, dialog, chatModel.id);
    if (mode === "guided") {
      await next.click();
      await next.click();
    }

    await expect(dialog.getByText(chatRequired)).toHaveCount(0);
    await expect(create).toBeEnabled();
    await create.click();
    await expect(dialog).toBeHidden();
    expect(submissions).toEqual([
      expect.objectContaining({
        models: [expect.objectContaining({ model: `openai/${chatModel.id}` })],
        routes: expect.objectContaining({
          embeddings: expect.objectContaining({
            models: [expect.objectContaining({ model: `openai/${embeddingModel.id}` })],
          }),
        }),
      }),
    ]);
  });
}
