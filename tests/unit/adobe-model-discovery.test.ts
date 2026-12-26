import assert from "node:assert/strict";
import test from "node:test";

import { parseAdobeModelsDiscovery } from "../../open-sse/services/adobeFireflyModels.ts";

test("discovery preserves version order and prioritizes image over video and audio", () => {
  const rows = parseAdobeModelsDiscovery({
    models: [
      { modelId: " ", modelVersions: { invalid: {} } },
      {
        modelId: " sample ",
        modelVersions: {
          disabled: { enabled: false },
          first: { outputModality: ["audio", "VIDEO", "Image"], modelCaiDisplayName: "Fallback" },
          second: { outputModality: ["Audio", "video"] },
          third: { outputModality: ["text"] },
        },
      },
    ],
  });
  assert.deepEqual(
    rows.map(({ modelId, modelVersion, displayName, modality }) => [
      modelId,
      modelVersion,
      displayName,
      modality,
    ]),
    [
      ["sample", "first", "Fallback", "image"],
      ["sample", "second", "second", "video"],
      ["sample", "third", "third", "unknown"],
    ]
  );
});
