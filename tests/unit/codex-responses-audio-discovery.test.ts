import assert from "node:assert/strict";
import test from "node:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "codex-media-"));
process.env.DATA_DIR = dir;
await import("../_helpers/offlineCatalogDiscovery.ts");
const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { createProviderConnection, getProviderConnections, updateProviderConnection } =
  await import("../../src/lib/db/providers.ts");
const { persistDiscoveredModels } = await import("../../src/lib/providerModels/modelDiscovery.ts");
const { normalizeCodexModelsResponse: parse } =
  await import("../../src/app/api/providers/[id]/models/discovery/codex.ts");
const { requestMediaRequirements, nonImageMediaFailures } =
  await import("../../open-sse/services/combo/mediaCompatibility.ts");
const { getResolvedModelCapabilities } = await import("../../src/lib/modelCapabilities.ts");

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
  // b is active and does not declare audio: an unpinned request could land on it.
  assert.deepEqual(failures(null, [audio]), ["audio"]);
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

const connectCodex = (name: string) =>
  createProviderConnection({ provider: "codex", authType: "oauth", name, isActive: true });
const syncCodex = (id: string, items: string[]) =>
  persistDiscoveredModels("codex", id, parse(catalog(items)));
const inlineAudio = { type: "input_audio", audio_url: "data:audio/wav;base64,UklGRg==" };
const unpinnedFailures = () =>
  nonImageMediaFailures(
    { provider: "codex", providerId: "codex", modelStr: `cx/${slug}`, connectionId: null },
    requestMediaRequirements({ input: [{ role: "user", content: [inlineAudio] }] })
  );
// The Audio Bridge reads the model capability without a connection.
const bridgeSeesNativeAudio = () => getResolvedModelCapabilities(`cx/${slug}`).supportsAudio;
const setActive = (id: string, isActive: boolean) => updateProviderConnection(id, { isActive });

async function onlyTheseCodexAccounts() {
  for (const connection of await getProviderConnections({ provider: "codex" })) {
    await setActive(String(connection.id), false);
  }
  const c = await connectCodex("audio-c");
  const d = await connectCodex("text-d");
  await syncCodex(c.id, modalities);
  await syncCodex(d.id, ["text", "image"]);
  return { c, d };
}

test("unpinned audio stays off while any active Codex account lacks it, and the bridge keeps transcribing", async () => {
  await onlyTheseCodexAccounts();
  assert.deepEqual(unpinnedFailures(), ["audio"]);
  assert.notEqual(bridgeSeesNativeAudio(), true);
});

test("disabled Codex accounts neither grant nor block unpinned audio", async () => {
  const { c, d } = await onlyTheseCodexAccounts();
  await setActive(d.id, false);
  assert.deepEqual(unpinnedFailures(), []);
  assert.equal(bridgeSeesNativeAudio(), true);
  await setActive(c.id, false);
  assert.deepEqual(unpinnedFailures(), ["audio"]);
  assert.notEqual(bridgeSeesNativeAudio(), true);
});

test("unpinned audio is native once every active Codex account declares it", async () => {
  const { d } = await onlyTheseCodexAccounts();
  await syncCodex(d.id, modalities);
  assert.deepEqual(unpinnedFailures(), []);
  assert.equal(bridgeSeesNativeAudio(), true);
});

// The app-server transport refuses inline audio (codex.ts), so a Codex account on it
// never counts as native audio, even when its live catalog declares it (#23657 review).
test("a Codex account on the app-server transport never counts as native audio", async () => {
  const { c, d } = await onlyTheseCodexAccounts();
  await updateProviderConnection(d.id, { providerSpecificData: { codexTransport: "app-server" } });
  await syncCodex(d.id, modalities);
  assert.notEqual(bridgeSeesNativeAudio(), true);
  assert.deepEqual(unpinnedFailures(), ["audio"]);
  const pinnedFailures = (connectionId: string) =>
    nonImageMediaFailures(
      { provider: "codex", providerId: "codex", modelStr: `cx/${slug}`, connectionId },
      requestMediaRequirements({ input: [{ role: "user", content: [inlineAudio] }] })
    );
  assert.deepEqual(pinnedFailures(d.id), ["audio"]);
  assert.deepEqual(pinnedFailures(c.id), []);
});
