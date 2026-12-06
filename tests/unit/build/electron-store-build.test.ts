import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import sharp from "sharp";

const storeEnv = {
  MSSTORE_IDENTITY_NAME: "Example.OmniRoute",
  MSSTORE_PUBLISHER: "CN=Example Name, O=Example Organization",
  MSSTORE_PUBLISHER_DISPLAY_NAME: "Example & Company",
};

test("builds an explicit x64 Store target with one argument per identity value", async () => {
  const { buildStoreArgs } = await import("../../../scripts/build/electron-store-build.mjs");
  assert.deepEqual(buildStoreArgs(storeEnv), [
    "--win",
    "appx",
    "--x64",
    "--publish",
    "never",
    "-c.directories.output=../.build/electron-store",
    "-c.appx.identityName=Example.OmniRoute",
    "-c.appx.publisher=CN=Example Name, O=Example Organization",
    "-c.appx.publisherDisplayName=Example & Company",
  ]);
});

test("reports every missing Store identity value", async () => {
  const { buildStoreArgs } = await import("../../../scripts/build/electron-store-build.mjs");
  assert.throws(
    () => buildStoreArgs({}),
    /MSSTORE_IDENTITY_NAME, MSSTORE_PUBLISHER, MSSTORE_PUBLISHER_DISPLAY_NAME/
  );
  for (const key of Object.keys(storeEnv)) {
    assert.throws(() => buildStoreArgs({ ...storeEnv, [key]: " " }), new RegExp(key));
  }
});

test("Store tile images have the manifest names and dimensions", async () => {
  const tiles = [
    ["StoreLogo.png", 50, 50],
    ["Square150x150Logo.png", 150, 150],
    ["Square44x44Logo.png", 44, 44],
    ["Wide310x150Logo.png", 310, 150],
  ] as const;
  for (const [name, width, height] of tiles) {
    const tile = new URL(`../../../electron/assets/appx/${name}`, import.meta.url);
    const image = sharp(await readFile(tile));
    const metadata = await image.metadata();
    assert.equal(metadata.format, "png", name);
    assert.equal(metadata.width, width, name);
    assert.equal(metadata.height, height, name);
  }
});
