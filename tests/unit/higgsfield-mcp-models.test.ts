import test from "node:test";
import assert from "node:assert/strict";
import {
  capabilitiesForHiggsfieldMcpModel,
  parseHiggsfieldMcpModelsExplorePage,
} from "../../src/lib/providers/higgsfieldMcpModels.ts";

test("parseHiggsfieldMcpModelsExplorePage reads complete JSON pages", () => {
  const page = parseHiggsfieldMcpModelsExplorePage(
    JSON.stringify({
      items: [
        { id: "soul_2", name: "Higgsfield Soul 2.0", output_type: "image" },
        { id: "kling3_0", name: "Kling v3.0", output_type: "video" },
      ],
      next_page_token: "cursor-2",
    })
  );
  assert.equal(page.items.length, 2);
  assert.equal(page.items[0]?.id, "soul_2");
  assert.equal(page.items[1]?.output_type, "video");
  assert.equal(page.nextPageToken, "cursor-2");
});

test("parseHiggsfieldMcpModelsExplorePage salvages truncated parameter blobs", () => {
  const truncated =
    '{"items":[{"id":"gpt_image_2_6","name":"GPT Image 2.6","provider_name":"OpenAI","description":"x","output_type":"image","parameters":[{"name":"quality","required":"optional","type":"string","description":"Rendering quality.","opti';
  const page = parseHiggsfieldMcpModelsExplorePage(truncated);
  assert.equal(page.items.length, 1);
  assert.deepEqual(page.items[0], {
    id: "gpt_image_2_6",
    name: "GPT Image 2.6",
    output_type: "image",
  });
  assert.equal(page.nextPageToken, null);
});

test("capabilitiesForHiggsfieldMcpModel maps audio TTS without transcription tags", () => {
  assert.deepEqual(
    capabilitiesForHiggsfieldMcpModel("audio", "text2speech_v2", "Text to Speech V2"),
    {
      apiFormat: "audio-speech",
      supportedEndpoints: ["audio-speech"],
      supportsVision: false,
      modelType: "audio",
    }
  );
});

test("capabilitiesForHiggsfieldMcpModel maps music ids to the music endpoint", () => {
  assert.deepEqual(capabilitiesForHiggsfieldMcpModel("audio", "sonilo_music", "Sonilo Music"), {
    apiFormat: "audio-speech",
    supportedEndpoints: ["music"],
    supportsVision: false,
    modelType: "audio",
  });
});
