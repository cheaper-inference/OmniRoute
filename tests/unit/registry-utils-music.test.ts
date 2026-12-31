import assert from "node:assert/strict";
import test from "node:test";

import {
  getAllMusicModels,
  getMusicProvider,
  parseMusicModel,
} from "@omniroute/open-sse/config/musicRegistry.ts";

test("Music catalog aliases and canonical IDs resolve to the same registered model", () => {
  const aliases = getAllMusicModels().filter(({ id }) => id.startsWith("stx/"));
  assert.ok(aliases.length > 0);
  for (const { id, name, provider } of aliases) {
    const model = id.slice("stx/".length);
    assert.equal(provider, "syntx");
    assert.deepEqual(parseMusicModel(id), { provider, model });
    assert.deepEqual(parseMusicModel(`syntx/${model}`), { provider, model });
    const registered = getMusicProvider(provider);
    assert.equal(registered?.alias, "stx");
    assert.equal(registered?.models.find((entry) => entry.id === model)?.name, name);
  }
});

test("Music lookup distinguishes an unprefixed catalog model from an unknown provider", () => {
  const known = parseMusicModel("lyria-002");
  assert.equal(known.provider, "vertex");
  assert.equal(getMusicProvider(known.provider)?.format, "vertex-lyria");
  assert.equal(getMusicProvider("unlisted-music-provider"), null);
  assert.deepEqual(parseMusicModel("unlisted-music-model"), {
    provider: null,
    model: "unlisted-music-model",
  });
});
