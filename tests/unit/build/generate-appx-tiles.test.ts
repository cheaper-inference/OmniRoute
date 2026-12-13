import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, readdir, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

import { APPX_TILES, generateAppxTiles } from "../../../scripts/build/generate-appx-tiles.mjs";

const source = fileURLToPath(new URL("../../../electron/assets/icon.png", import.meta.url));
const expectedTiles = [
  ["StoreLogo.png", 50, 50],
  ["Square150x150Logo.png", 150, 150],
  ["Square44x44Logo.png", 44, 44],
  ["Wide310x150Logo.png", 310, 150],
] as const;

async function sha256(url: URL): Promise<string> {
  const bytes = await readFile(url);
  return createHash("sha256").update(bytes).digest("hex");
}

test("generateAppxTiles writes the four Store tile sizes from the app icon", async (t) => {
  const outputDir = await mkdtemp(join(tmpdir(), "omniroute-appx-tiles-"));
  t.after(() => rm(outputDir, { recursive: true, force: true }));

  const committed = expectedTiles.map(
    ([name]) => new URL(`../../../electron/assets/appx/${name}`, import.meta.url)
  );
  const before = await Promise.all(committed.map((url) => sha256(url)));
  const mtimesBefore = await Promise.all(committed.map(async (url) => (await stat(url)).mtimeMs));

  await generateAppxTiles({ source, outputDir });

  const after = await Promise.all(committed.map((url) => sha256(url)));
  const mtimesAfter = await Promise.all(committed.map(async (url) => (await stat(url)).mtimeMs));
  assert.deepEqual(after, before);
  assert.deepEqual(mtimesAfter, mtimesBefore);

  const written = (await readdir(outputDir)).sort();
  assert.deepEqual(written, expectedTiles.map(([name]) => name).sort());
  for (const [name, width, height] of expectedTiles) {
    const metadata = await sharp(join(outputDir, name)).metadata();
    assert.equal(metadata.format, "png", name);
    assert.equal(metadata.width, width, name);
    assert.equal(metadata.height, height, name);
  }
});

test("committed AppX tiles match APPX_TILES", async () => {
  assert.deepEqual(
    APPX_TILES,
    expectedTiles.map(([name, width, height]) => [name, width, height])
  );
  for (const tile of APPX_TILES) {
    const name = String(tile[0]);
    const width = Number(tile[1]);
    const height = Number(tile[2]);
    const file = new URL(`../../../electron/assets/appx/${name}`, import.meta.url);
    const metadata = await sharp(await readFile(file)).metadata();
    assert.equal(metadata.format, "png", name);
    assert.equal(metadata.width, width, name);
    assert.equal(metadata.height, height, name);
  }
});
