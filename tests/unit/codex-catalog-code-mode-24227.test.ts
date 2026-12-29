/**
 * #24227: Code Mode and multi-agent are cleared in the Codex catalog for every model that is not
 * on the Codex provider. A `code_mode` override opts one model, combo or auto route in.
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

const HOME = fs.mkdtempSync(path.join(os.tmpdir(), "omniroute-code-mode-"));
process.env.DATA_DIR = path.join(HOME, "data");
const realHomedir = os.homedir;
os.homedir = () => HOME;

const core = await import("../../src/lib/db/core.ts");
const nodes = await import("../../src/lib/db/providers/nodes.ts");
const route = await import("../../src/app/api/model-capability-overrides/route.ts");
const { codexDesktopCatalogResponse, getCodexDesktopTemplatePath } =
  await import("../../src/lib/cliTools/codexDesktopCatalog.ts");
const { readCatalogChatModels } = await import("../../src/lib/cliTools/codexModelCatalog.ts");
const { getCodexCatalogPath, writeCodexModelCatalog } =
  await import("../../src/lib/cliTools/codexModelCatalogWriter.ts");

test.after(() => {
  os.homedir = realHomedir;
  core.closeDbInstance();
  fs.rmSync(HOME, { recursive: true, force: true });
});

type Entry = Record<string, unknown> & { slug: string };
const bundledEntry = (slug: string, priority: number, extra: object = {}) => ({
  slug,
  priority,
  visibility: "list",
  supported_in_api: true,
  supported_reasoning_levels: [],
  experimental_supported_tools: [],
  context_window: 272000,
  ...extra,
});
const bundled = {
  models: [
    bundledEntry("gpt-5.6-sol", 2, {
      tool_mode: "code_mode_only",
      multi_agent_version: "v2",
      use_responses_lite: true,
      experimental_supported_tools: ["clock"],
    }),
    bundledEntry("gpt-old", 9, { tool_mode: "code_mode_only", multi_agent_version: "v1" }),
    bundledEntry("gpt-5.5", 12),
  ],
};
const IDS = [
  "codex/gpt-5.6-sol",
  "codex/gpt-5.5",
  "cc/claude-sonnet-5-6",
  "claude/claude-sonnet-5-6",
  "cc/claude-haiku-5-5",
  "mynode/kimi",
  "auto/cheap",
  "auto",
  "my-combo",
  "team/cheap",
  "other/gpt-5.6-sol",
];

async function desktopCatalog(models: { models: Entry[] } | object = bundled): Promise<Entry[]> {
  const template = getCodexDesktopTemplatePath(path.join(HOME, ".codex"));
  fs.mkdirSync(path.dirname(template), { recursive: true });
  fs.writeFileSync(template, JSON.stringify(models));
  const response = await codexDesktopCatalogResponse(Response.json({ data: rows() }));
  assert.equal(response.status, 200);
  return ((await response.json()) as { models: Entry[] }).models;
}

/** A combo name can contain a slash; the listing marks combos and auto routes by their owner. */
const COMBOS = ["auto", "auto/cheap", "my-combo", "team/cheap"];
const rows = () => IDS.map((id) => ({ id, ...(COMBOS.includes(id) ? { owned_by: "combo" } : {}) }));

/** The catalog file that OmniRoute writes for the Codex CLI. */
async function writtenCatalog(): Promise<Entry[]> {
  const codexDir = path.join(HOME, "cli");
  fs.mkdirSync(codexDir, { recursive: true });
  await writeCodexModelCatalog({
    codexDir,
    selectedModels: [],
    listModels: async () => readCatalogChatModels({ data: rows() }),
    loadBundled: async () => bundled as never,
  });
  return JSON.parse(fs.readFileSync(getCodexCatalogPath(codexDir), "utf8")).models;
}

const optedIn = (entries: Entry[]) =>
  entries
    .filter((entry) => IDS.includes(entry.slug) && !entry.slug.startsWith("codex/"))
    .filter((entry) => entry.tool_mode !== null || entry.multi_agent_version !== null)
    .map((entry) => entry.slug);

async function patch(target: string, value: unknown = true, key = "code_mode") {
  const response = await route.PATCH(
    new Request("http://localhost/api/model-capability-overrides", {
      method: "PATCH",
      body: JSON.stringify({ target, key, value }),
    })
  );
  assert.equal(response.status, 200, await response.clone().text());
}
async function remove(target: string) {
  const query = new URLSearchParams({ target, key: "code_mode" });
  const url = `http://localhost/api/model-capability-overrides?${query}`;
  assert.equal((await route.DELETE(new Request(url, { method: "DELETE" }))).status, 200);
}

test("without an opt-in every other provider keeps the plain shell tools", async () => {
  await patch("claude/claude-sonnet-5-6", true, "tool_calling"); // another override is no opt-in
  const entries = await desktopCatalog();
  assert.deepEqual(optedIn(entries), []);
  const codex = entries.find((entry) => entry.slug === "codex/gpt-5.6-sol");
  assert.equal(codex?.use_responses_lite, true, "codex entries are not changed");
  assert.deepEqual(optedIn(await writtenCatalog()), []);
});

test("an opted-in entry gets Code Mode and multi-agent like Codex's first model", async () => {
  await nodes.createProviderNode({
    id: "openai-compatible-chat-1",
    type: "openai-compatible",
    name: "My node",
    prefix: "mynode",
    baseUrl: "https://example.test/v1",
  });
  const targets = [
    "claude/claude-sonnet-5-6",
    "mynode/kimi",
    "auto/cheap",
    "combo/auto",
    "combo/my-combo",
    "combo/team/cheap",
  ];
  for (const target of targets) await patch(target);

  const expected = [
    "auto",
    "auto/cheap",
    "cc/claude-sonnet-5-6",
    "claude/claude-sonnet-5-6",
    "my-combo",
    "mynode/kimi",
    "team/cheap",
  ];
  for (const entries of [await desktopCatalog(), await writtenCatalog()]) {
    assert.deepEqual(optedIn(entries).sort(), expected);
    for (const entry of entries.filter(({ slug }) => expected.includes(slug))) {
      assert.equal(entry.tool_mode, "code_mode_only");
      assert.equal(entry.multi_agent_version, "v2");
      assert.equal(entry.use_responses_lite, false, "only the Codex backend understands it");
      assert.deepEqual(entry.experimental_supported_tools, []);
    }
  }

  await patch("mynode/kimi", false);
  for (const target of targets.filter((entry) => entry !== "mynode/kimi")) await remove(target);
  assert.deepEqual(optedIn(await desktopCatalog()), []);
});

test("a Codex version without Code Mode models leaves an opted-in entry as it was", async () => {
  await patch("claude/claude-sonnet-5-6");
  const plain = { models: [bundledEntry("gpt-5.5", 12)] };
  assert.deepEqual(optedIn(await desktopCatalog(plain)), []);
  await remove("claude/claude-sonnet-5-6");
});

test("an override for a codex model does not change its entry", async () => {
  const before = await desktopCatalog();
  await patch("codex/gpt-5.5");
  assert.deepEqual(await desktopCatalog(), before);
  await remove("codex/gpt-5.5");
});

test("an override for a provider's model does not reach a combo with the same name", async () => {
  await patch("team/cheap");
  assert.deepEqual(optedIn(await desktopCatalog()), []);
  await remove("team/cheap");
});
