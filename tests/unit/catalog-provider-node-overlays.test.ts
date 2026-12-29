import assert from "node:assert/strict";
import { test } from "node:test";

import {
  customOverlayEndpointFields,
  overlayEndpoints,
} from "../../src/app/api/v1/models/catalogNodeModality.ts";

const discovered = { supported_endpoints: ["embeddings"] };

test("a legacy chat placeholder leaves discovered endpoints and format intact", () => {
  const fields = customOverlayEndpointFields(
    { supportedEndpoints: ["chat"], apiFormat: "chat-completions" },
    discovered
  );
  assert.equal(fields.apiFormat, undefined);
  assert.deepEqual(overlayEndpoints(fields.endpoints), {});
});

test("defaulted endpoints yield without discarding a custom format", () => {
  const fields = customOverlayEndpointFields(
    { supportedEndpoints: ["chat"], endpointCapabilitySource: "defaulted", apiFormat: "responses" },
    discovered
  );
  assert.deepEqual(fields, { endpoints: undefined, apiFormat: "responses" });
});

test("a manual speech endpoint replaces the discovered modality and supplies its subtype", () => {
  const fields = customOverlayEndpointFields({ supportedEndpoints: ["audio-speech"] }, discovered);
  assert.deepEqual(overlayEndpoints(fields.endpoints), {
    supported_endpoints: ["audio-speech"],
    type: "audio",
    subtype: "speech",
  });
});

test("declared chat endpoints remain explicit without a specialty type", () => {
  const fields = customOverlayEndpointFields(
    {
      supportedEndpoints: ["chat"],
      endpointCapabilitySource: "declared",
      apiFormat: "chat-completions",
    },
    discovered
  );
  assert.equal(fields.apiFormat, "chat-completions");
  assert.deepEqual(overlayEndpoints(fields.endpoints), { supported_endpoints: ["chat"] });
});

test("non-array endpoints and non-string formats cannot overwrite discovered fields", () => {
  assert.deepEqual(
    customOverlayEndpointFields({ supportedEndpoints: "chat", apiFormat: 42 }, discovered),
    {
      endpoints: undefined,
      apiFormat: undefined,
    }
  );
});
