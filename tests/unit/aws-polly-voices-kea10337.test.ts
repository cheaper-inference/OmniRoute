// KEA-10337 — Media > Text to Speech offered the OpenAI stock voices for AWS Polly. These tests
// pin the Polly list per engine and the fallback when the chosen engine lacks the voice.
import assert from "node:assert/strict";
import test from "node:test";

const { AWS_POLLY_VOICES, awsPollyVoiceList } =
  await import("../../src/app/(dashboard)/dashboard/cache/media/awsPollyVoices.ts");
const { AUDIO_SPEECH_PROVIDERS } = await import("../../open-sse/config/audioRegistry.ts");

const ids = (modelId: string) => awsPollyVoiceList(modelId).map((v) => v.id);

test("each Polly engine lists only its own voices, none of OpenAI's", () => {
  assert.deepEqual(ids("aws-polly/standard"), [
    "Joanna",
    "Matthew",
    "Salli",
    "Ivy",
    "Kendra",
    "Kimberly",
    "Joey",
  ]);
  assert.deepEqual(ids("aws-polly/long-form"), ["Danielle", "Gregory", "Ruth", "Patrick"]);
  assert.deepEqual(ids("aws-polly/generative"), [
    "Joanna",
    "Matthew",
    "Salli",
    "Danielle",
    "Ruth",
    "Stephen",
    "Tiffany",
    "Nate",
    "Kenneth",
  ]);
  assert.equal(ids("aws-polly/neural").length, 13);
  for (const openai of ["alloy", "echo", "fable", "onyx", "nova", "shimmer"]) {
    assert.ok(!AWS_POLLY_VOICES.some((v) => v.id === openai));
  }
});

test("every Polly model in the audio registry has voices, and a bare engine id works too", () => {
  for (const { id } of AUDIO_SPEECH_PROVIDERS["aws-polly"].models) {
    assert.ok(awsPollyVoiceList(`aws-polly/${id}`).length > 0, id);
    assert.deepEqual(awsPollyVoiceList(id), awsPollyVoiceList(`aws-polly/${id}`));
  }
  assert.deepEqual(awsPollyVoiceList("aws-polly/unknown"), []);
});

test("labels name the voice and its locale", () => {
  assert.deepEqual(awsPollyVoiceList("aws-polly/long-form")[0], {
    id: "Danielle",
    label: "Danielle (EN-US)",
  });
});
