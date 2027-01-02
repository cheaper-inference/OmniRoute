import assert from "node:assert/strict";
import test from "node:test";
import {
  getAllModerationModels,
  MODERATION_PROVIDERS,
} from "../../open-sse/config/moderationRegistry.ts";
import { getAllOcrModels, OCR_PROVIDERS } from "../../open-sse/config/ocrRegistry.ts";

for (const [kind, providers, list] of [
  ["moderation", MODERATION_PROVIDERS, getAllModerationModels],
  ["OCR", OCR_PROVIDERS, getAllOcrModels],
] as const) {
  test(`${kind} lists only registry keys and preserves model order and IDs`, (t) => {
    const before = list();
    const fixture = {
      ...providers.mistral,
      id: "internal",
      alias: "short",
      models: [
        { id: "org/z", name: "Z" },
        { id: "a", name: "A" },
      ],
    };
    assert.equal(providers.fixture, undefined);
    providers.fixture = fixture;
    t.after(() => {
      delete providers.fixture;
    });

    const models = list();
    assert.deepEqual(models, [
      ...before,
      { id: "fixture/org/z", name: "Z", provider: "fixture" },
      { id: "fixture/a", name: "A", provider: "fixture" },
    ]);
    models[before.length].name = "changed";
    assert.equal(list()[before.length].name, "Z");
  });
}
