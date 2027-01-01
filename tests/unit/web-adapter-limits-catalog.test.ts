import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

const dataDir = mkdtempSync(join(tmpdir(), "web-adapter-limits-catalog-"));
const previousDataDir = process.env.DATA_DIR;
const previousVideoSeconds = process.env.GEMINI_WEB_MAX_VIDEO_SECONDS;
process.env.DATA_DIR = dataDir;
process.env.GEMINI_WEB_MAX_VIDEO_SECONDS = "720";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createCombo } = await import("../../src/lib/db/combos.ts");
const { GET: publicCatalog } = await import("../../src/app/api/v1/models/route.ts");
const { GET: managementCatalog } = await import("../../src/app/api/models/catalog/route.ts");
const { enrichCatalogModelEntry } = await import("../../src/lib/modelMetadataRegistry.ts");

interface CatalogRow {
  id: string;
  adapter_limits?: Record<string, unknown>;
  account_context_window?: number | null;
  context_length?: number;
  output_modalities?: string[];
}

const CHATGPT_LIMITS = {
  max_prepared_prompt_characters: 24_000,
  max_attachments: 10,
  max_image_bytes: 20 * 1024 * 1024,
  max_file_bytes: 50 * 1024 * 1024,
  max_total_attachment_bytes: 50 * 1024 * 1024,
  attachment_scope: "request_history",
};

const GEMINI_LIMITS = {
  max_attachments: 10,
  max_non_video_file_bytes: 100 * 1024 * 1024,
  max_video_bytes: 2 * 1024 * 1024 * 1024,
  max_total_video_seconds: 720,
  video_duration_limit_mime_types: ["video/mp4", "video/quicktime", "video/3gpp"],
  attachment_scope: "last_user_message",
};

test.after(() => {
  resetDbInstance();
  rmSync(dataDir, { recursive: true, force: true });
  if (previousDataDir === undefined) delete process.env.DATA_DIR;
  else process.env.DATA_DIR = previousDataDir;
  if (previousVideoSeconds === undefined) delete process.env.GEMINI_WEB_MAX_VIDEO_SECONDS;
  else process.env.GEMINI_WEB_MAX_VIDEO_SECONDS = previousVideoSeconds;
});

test("public and dashboard catalogs report local web adapter limits independently of model tokens", async () => {
  for (const provider of ["chatgpt-web", "gemini-web", "chatgpt-web-codex", "gemini", "openai"]) {
    await createProviderConnection({
      provider,
      authType: "apikey",
      name: `${provider}-catalog-fixture`,
      apiKey: "synthetic-test-credential",
      isActive: true,
      testStatus: "active",
    });
  }
  await createCombo({
    name: "browser-limit-mixed-combo",
    strategy: "priority",
    models: ["chatgpt-web/gpt-6-thinking", "openai/gpt-4o"],
  });

  const response = await publicCatalog(new Request("http://localhost/v1/models"));
  assert.equal(response.status, 200);
  const { data: rows } = (await response.json()) as { data: CatalogRow[] };
  const chatgpt = rows.find(({ id }) => id === "chatgpt-web/gpt-6-thinking");
  const gemini = rows.find(({ id }) => /^(?:gweb|gemini-web)\//.test(id));
  assert.ok(chatgpt && gemini, "both web providers should expose an active chat model");
  assert.deepEqual(chatgpt.adapter_limits, CHATGPT_LIMITS);
  assert.deepEqual(gemini.adapter_limits, GEMINI_LIMITS);
  assert.equal(chatgpt.account_context_window, null);
  assert.equal(gemini.account_context_window, null);
  assert.notEqual(chatgpt.context_length, 24_000, "prompt characters are not context tokens");
  assert.notEqual(gemini.context_length, 720, "video seconds are not context tokens");
  assert.equal(chatgpt.output_modalities?.includes("image"), false);
  assert.equal(gemini.output_modalities?.includes("image"), false);

  for (const predicate of [
    (id: string) => id.startsWith("chatgpt-web-codex/"),
    (id: string) => /^(?:gemini|gem)\//.test(id),
    (id: string) => id.startsWith("openai/"),
    (id: string) => id === "browser-limit-mixed-combo",
  ]) {
    const other = rows.find(({ id }) => predicate(id));
    assert.ok(other, "the fixture should expose each comparison route");
    assert.equal(other.adapter_limits, undefined);
    assert.equal(other.account_context_window, undefined);
  }
  assert.equal(
    rows.some(({ id }) => id.startsWith("cgpt-web/")),
    false
  );

  const dashboard = await managementCatalog(new Request("http://localhost/api/models/catalog"));
  assert.equal(dashboard.status, 200);
  const { catalog } = (await dashboard.json()) as {
    catalog: Record<string, { models: CatalogRow[] }>;
  };
  const managementRows = Object.values(catalog).flatMap(({ models }) => models);
  for (const publicModel of [chatgpt, gemini]) {
    const dashboardModel = managementRows.find(({ id }) => id === publicModel.id);
    assert.deepEqual(dashboardModel?.adapter_limits, publicModel.adapter_limits);
    assert.equal(dashboardModel?.context_length, publicModel.context_length);
    assert.equal(dashboardModel?.account_context_window, null);
  }
});

test("adapter limits do not appear on specialty models or provider lookalikes", () => {
  for (const row of [
    { id: "chatgpt-web/gpt-6-thinking", owned_by: "chatgpt-web", type: "image" },
    { id: "chatgpt-web-preview/gpt-6-thinking", owned_by: "chatgpt-web-preview", type: "chat" },
    { id: "gemini-web-preview/gemini-3.1-pro", owned_by: "gemini-web-preview", type: "chat" },
    { id: "cgpt-web/gpt-6-thinking", owned_by: "cgpt-web", type: "chat" },
  ]) {
    const enriched: Record<string, unknown> = enrichCatalogModelEntry(row);
    assert.equal(enriched.adapter_limits, undefined, row.id);
    assert.equal(enriched.account_context_window, undefined, row.id);
  }
});

test("the ChatGPT Web prompt limit in the catalog follows the configured setting", () => {
  const previous = process.env.CHATGPT_WEB_MAX_PROMPT_CHARS;
  const reportedLimit = () =>
    enrichCatalogModelEntry<CatalogRow & Record<string, unknown>>({
      id: "chatgpt-web/gpt-6-thinking",
      owned_by: "chatgpt-web",
      type: "chat",
    }).adapter_limits?.max_prepared_prompt_characters;
  try {
    for (const [setting, expected] of [
      ["96000", 96_000],
      ["500", 24_000],
      ["200001", 24_000],
    ] as const) {
      process.env.CHATGPT_WEB_MAX_PROMPT_CHARS = setting;
      assert.equal(reportedLimit(), expected, setting);
    }
    delete process.env.CHATGPT_WEB_MAX_PROMPT_CHARS;
    assert.equal(reportedLimit(), 24_000);
  } finally {
    if (previous === undefined) delete process.env.CHATGPT_WEB_MAX_PROMPT_CHARS;
    else process.env.CHATGPT_WEB_MAX_PROMPT_CHARS = previous;
  }
});
