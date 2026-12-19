import { expect, test, type Page } from "@playwright/test";
import { gotoDashboardRoute } from "./helpers/dashboardAuth";
import { chooseSearchableOption } from "./helpers/searchableSelect";

const models = [
  { id: "fixture-alpha", name: "Fixture Alpha", supportedEndpoints: ["chat"] },
  { id: "fixture-bravo", name: "Fixture Bravo", supportedEndpoints: ["chat"] },
  { id: "fixture-charlie", name: "Fixture Charlie", supportedEndpoints: ["chat"] },
  { id: "fixture-embedding", name: "Fixture Embedding", supportedEndpoints: ["embeddings"] },
];
const provider = {
  providerId: "openai",
  displayName: "OpenAI",
  connectionCount: 1,
  models,
  connections: [{ id: "fixture-openai", label: "Fixture", status: "active", priority: 1 }],
};

async function openBuilder(page: Page, mode: "guided" | "expert", width: number) {
  const submissions: unknown[] = [];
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
    if (Object.hasOwn(fixtureApis, path)) return route.fulfill({ json: fixtureApis[path] });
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
  await dialog.getByTestId("combo-name-input").fill("subset-fixture");
  const next = dialog.getByTestId("combo-builder-next");
  if (mode === "guided") await next.click();
  await dialog.getByRole("radio", { name: /global model search/i }).click();
  const search = dialog.getByRole("textbox", { name: /global model search/i });
  const selectModel = (name: string) =>
    dialog.getByRole("checkbox", { name: `Select Fixture ${name} from OpenAI`, exact: true });
  const addSelected = (count: number) =>
    dialog.getByRole("button", { name: `Add selected (${count})`, exact: true });

  const open = async () => {
    await page
      .getByRole("button", { name: /create combo/i })
      .first()
      .click();
  };
  return { dialog, next, search, selectModel, addSelected, submissions, open };
}

for (const { mode, width } of [
  { mode: "guided", width: 320 },
  { mode: "expert", width: 768 },
  { mode: "guided", width: 1920 },
  { mode: "expert", width: 3840 },
] as const) {
  test(`adds a chosen subset across global filters in ${mode} mode at ${width}px`, async ({
    page,
  }) => {
    const { dialog, next, search, selectModel, addSelected, submissions } = await openBuilder(
      page,
      mode,
      width
    );

    await expect(selectModel("Charlie")).toBeVisible({ timeout: 5000 });
    await expect(
      dialog.getByRole("button", { name: "Add: Fixture Charlie (OpenAI)", exact: true })
    ).toBeVisible();
    await selectModel("Charlie").focus();
    await page.keyboard.press("Space");
    await expect(selectModel("Charlie")).toBeChecked();
    await search.fill("alpha");
    await expect(selectModel("Charlie")).toHaveCount(0);
    await expect(addSelected(1)).toBeEnabled();
    await expect(
      dialog.getByRole("status").filter({ hasText: "1 selected outside these results" })
    ).toBeVisible();
    await selectModel("Alpha").check();
    await expect(addSelected(2)).toBeEnabled();
    await addSelected(2).click();
    await expect(addSelected(0)).toBeDisabled();
    await expect(selectModel("Alpha")).toBeDisabled();
    await expect(
      dialog.getByRole("button", { name: "Add again: Fixture Alpha (OpenAI)", exact: true })
    ).toBeVisible();

    await search.fill("");
    await expect(selectModel("Charlie")).toBeDisabled();
    await expect(selectModel("Bravo")).not.toBeChecked();
    await selectModel("Bravo").check();
    await dialog.getByRole("button", { name: "Clear selection" }).click();
    await expect(selectModel("Bravo")).not.toBeChecked();
    await expect(addSelected(0)).toBeDisabled();
    await selectModel("Bravo").check();
    await dialog.getByRole("tab", { name: "Embeddings", exact: true }).click();
    await expect(selectModel("Embedding")).toBeVisible();
    await expect(addSelected(0)).toBeDisabled();
    await selectModel("Embedding").check();
    await dialog.getByRole("tab", { name: /^Chat/ }).click();
    if (mode === "guided") await dialog.getByTestId("combo-builder-stage-steps").click();
    await expect(selectModel("Bravo")).not.toBeChecked();
    await expect(addSelected(0)).toBeDisabled();
    expect(submissions).toEqual([]);

    if (mode === "guided") {
      await next.click();
      await next.click();
    }
    await dialog.getByRole("button", { name: /create combo/i }).click();
    await expect(dialog).toBeHidden();
    expect(submissions).toEqual([
      expect.objectContaining({
        models: [
          expect.objectContaining({ model: "openai/fixture-charlie" }),
          expect.objectContaining({ model: "openai/fixture-alpha" }),
        ],
      }),
    ]);
  });
}

test("keeps pending selections through a Guided stage change and resets on close", async ({
  page,
}) => {
  const { dialog, search, selectModel, addSelected, open } = await openBuilder(page, "guided", 320);
  await selectModel("Charlie").check();
  await search.fill("alpha");
  await selectModel("Alpha").check();
  await dialog.getByTestId("combo-builder-stage-basics").click();
  await expect(search).toBeHidden();
  await dialog.getByTestId("combo-builder-stage-steps").click();
  await expect(selectModel("Alpha")).toBeChecked({ timeout: 2500 });
  await expect(addSelected(2)).toBeEnabled();
  await expect(
    dialog.getByRole("status").filter({ hasText: "1 selected outside these results" })
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await open();
  await dialog.getByTestId("combo-name-input").fill("reopened-fixture");
  await dialog.getByTestId("combo-builder-next").click();
  await dialog.getByRole("radio", { name: /global model search/i }).click();
  await expect(addSelected(0)).toBeDisabled();
  await search.fill("");
  await expect(selectModel("Charlie")).not.toBeChecked();
});

for (const mode of ["guided", "expert"] as const) {
  test(`consumes an exact pending step added through the detailed picker in ${mode} mode`, async ({
    page,
  }) => {
    const { dialog, search, selectModel, addSelected } = await openBuilder(page, mode, 768);
    await selectModel("Charlie").check();
    await search.fill("alpha");
    await selectModel("Alpha").check();
    await dialog.getByRole("radio", { name: /step by step/i }).click();
    await chooseSearchableOption(page, dialog.getByTestId("combo-builder-provider"), "openai");
    await chooseSearchableOption(page, dialog.getByTestId("combo-builder-model"), "fixture-alpha");
    await chooseSearchableOption(
      page,
      dialog.getByTestId("combo-builder-account"),
      "fixture-openai"
    );
    await dialog.getByTestId("combo-builder-add-step").click();
    await dialog.getByRole("radio", { name: /global model search/i }).click();
    await expect(addSelected(2)).toBeEnabled(); // Pinning an account is distinct from auto.
    await expect(selectModel("Alpha")).toBeChecked();
    await dialog.getByRole("button", { name: "Remove", exact: true }).click();

    await dialog.getByRole("radio", { name: /step by step/i }).click();
    await chooseSearchableOption(page, dialog.getByTestId("combo-builder-account"), "__auto__");
    await dialog.getByTestId("combo-builder-add-step").click();
    await dialog.getByRole("radio", { name: /global model search/i }).click();
    await expect(selectModel("Alpha")).toBeDisabled();
    await expect(addSelected(1)).toBeEnabled();

    await dialog.getByRole("button", { name: "Remove", exact: true }).click();
    await expect(selectModel("Alpha")).toBeEnabled();
    await expect(selectModel("Alpha")).not.toBeChecked({ timeout: 2500 });
    await expect(addSelected(1)).toBeEnabled();
    await expect(
      dialog.getByRole("status").filter({ hasText: "1 selected outside these results" })
    ).toBeVisible();
  });
}
