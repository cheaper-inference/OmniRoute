/**
 * #24547: ElevenLabs' Default voices expire on December 31, 2026. The expiring IDs
 * come from https://elevenlabs.io/docs/help-center/product/voices/my-voices/what-are-default-voices
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { after, test } from "node:test";

import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { closeDbInstance } from "../../src/lib/db/core.ts";

after(() => closeDbInstance());

const EXPIRING_VOICE_IDS = `
  CwhRBWXzGAHq8TQ4Fs17 EXAVITQu4vr4xnSDxMaL FGY2WhTYpPnrIDTdsKH5 IKne3meq5aSn9XLyUdCD
  JBFqnCBsd6RMkjVDRZzb N2lVS1w4EtoT3dr4eOWO SAz9YHcvj6GT2YYXdXww SOYHLrjzK2X1ezoPC6cr
  TX3LPaxmHKxFdv7VOQHJ Xb7hH8MSUJpSbSDYk0k2 XrExE9yKIg1WjnnlVkGX bIHbv24MWmeRgasZH58o
  cgSgspJ2msm6clMCkdW9 cjVigY5qzO86Huf0OWal iP95p4xoKVk53GoZ742B nPczCjzI2devNBz1zQrb
  onwK4e9ZLuTAKqWW03F9 pFZP5JQG7iQjIQuC4Bku pqHfZKP75CvOlQylNhV4
`
  .trim()
  .split(/\s+/);

for (const [voice, id] of [
  ["nova", "ThT5KcBeYPX3keUQqHPh"], // Dorothy
  ["Bella", "ThT5KcBeYPX3keUQqHPh"],
  ["fable", "ErXwobaYiN019PkySvjV"], // Antoni
  ["Brian", "ErXwobaYiN019PkySvjV"],
]) {
  test(`ElevenLabs speech with the voice ${voice} uses a voice that does not expire`, async (t) => {
    const urls: string[] = [];
    t.mock.method(globalThis, "fetch", async (url: unknown) => {
      urls.push(String(url));
      return new Response(new Uint8Array([1]), { headers: { "content-type": "audio/mpeg" } });
    });
    const response = await handleAudioSpeech({
      body: { model: "elevenlabs/eleven_multilingual_v2", input: "hello", voice },
      credentials: { apiKey: "xi-key" },
    });
    assert.equal(response.status, 200);
    assert.deepEqual(urls, [`https://api.elevenlabs.io/v1/text-to-speech/${id}`]);
  });
}

test("no expiring voice is left in the voice map or in the media page presets", () => {
  assert.equal(EXPIRING_VOICE_IDS.length, 19);
  for (const file of [
    "open-sse/handlers/elevenLabsVoiceMap.ts",
    "src/app/(dashboard)/dashboard/cache/media/MediaPageClient.tsx",
  ]) {
    const source = readFileSync(new URL(`../../${file}`, import.meta.url), "utf8");
    assert.deepEqual(
      EXPIRING_VOICE_IDS.filter((id) => source.includes(id)),
      [],
      file
    );
  }
});
