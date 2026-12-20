import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "codex-media-"));
process.env.DATA_DIR = dir;
await import("../_helpers/offlineCatalogDiscovery.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { normalizeCodexModelsResponse: parse } =
  await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { requestMediaRequirements, nonImageMediaFailures } =
  await import("../../open-sse/services/combo/mediaCompatibility.ts");

test.after(() => {
  resetDbInstance();
  rmSync(dir, { force: true, recursive: true });
});

const slug = "gpt-6.3-astra";
const modalities = ["text", "image", "audio"];
const catalog = (input_modalities: unknown) => ({ models: [{ slug, input_modalities }] });

test("accept only supported inline modalities from the live Codex catalog", () => {
  const extra = catalog([...modalities, "audio", "video", "file"]);
  assert.equal(parse(extra)[0].supportsAudio, true);
  assert.equal(parse(extra, "github")[0].supportsAudio, undefined);
  for (const bad of [undefined, "audio", ["audio", 3], ["text", "image"]]) {
    assert.equal(parse(catalog(bad))[0].supportsAudio, undefined);
  }
});

test("Responses audio follows connection-specific discovery and withdrawal", async () => {
  const connect = (name: string) =>
    createProviderConnection({ provider: "codex", authType: "oauth", name, isActive: true });
  const a = await connect("audio");
  const b = await connect("vision");
  assert.notEqual(a.id, b.id);
  const sync = (id: string, items: string[]) =>
    persistDiscoveredModels("codex", id, parse(catalog(items)));
  const audio = { type: "input_audio", audio_url: "data:audio/wav;base64,UklGRg==" };
  const image = { type: "input_image", image_url: "data:image/png;base64,iVBORw0KGgo=" };
  const failures = (connectionId: string | null, content: unknown[]) =>
    nonImageMediaFailures(
      { provider: "codex", providerId: "codex", modelStr: `cx/${slug}`, connectionId },
      requestMediaRequirements({ input: [{ role: "user", content }] })
    );
  await sync(b.id, ["text", "image"]);
  assert.deepEqual(failures(b.id, [audio]), ["audio"]);
  const files = (connectionId: string) =>
    nonImageMediaFailures(
      { provider: "codex", providerId: "codex", modelStr: `cx/${slug}`, connectionId },
      { requiresPdf: true, requiresFiles: true }
    );
  assert.deepEqual(files(b.id), []);
  await sync(a.id, modalities);
  assert.deepEqual(files(b.id), []);
  assert.deepEqual(files(a.id), []);
  assert.deepEqual(failures(a.id, [audio]), []);
  assert.deepEqual(failures(null, [audio]), []);
  assert.deepEqual(
    nonImageMediaFailures(
      { provider: "codex", providerId: "codex", modelStr: `cx/${slug}`, connectionId: a.id },
      { requiresVideo: true }
    ),
    ["video"]
  );
  assert.deepEqual(failures(a.id, [image, audio]), []);
  assert.deepEqual(failures(b.id, [image, audio]), ["audio"]);
  await sync(a.id, ["text", "image"]);
  assert.deepEqual(failures(a.id, [audio]), ["audio"]);
  assert.deepEqual(failures(null, [audio]), ["audio"]);
});
