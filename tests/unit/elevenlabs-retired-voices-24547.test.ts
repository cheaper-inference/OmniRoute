import assert from "node:assert/strict";
import test, { after } from "node:test";
import { handleAudioSpeech } from "../../open-sse/handlers/audioSpeech.ts";
import { closeDbInstance } from "../../src/lib/db/core.ts";
import { RETIRED_DEFAULT_VOICE_IDS } from "../helpers/elevenLabsDefaultVoices.ts";

after(() => closeDbInstance());

const RACHEL = "21m00Tcm4TlvDq8ikWAM";
const ANTONI = "ErXwobaYiN019PkySvjV";
const DOROTHY = "ThT5KcBeYPX3keUQqHPh";

/** The voice ID the speech request to ElevenLabs carries for a client's `voice`. */
async function voiceSentUpstream(voice?: string): Promise<string> {
  const originalFetch = globalThis.fetch;
  const urls: string[] = [];
  globalThis.fetch = (async (input) => {
    urls.push(String(input));
    return new Response(new Uint8Array([1, 2, 3]), {
      status: 200,
      headers: { "content-type": "audio/mpeg" },
    });
  }) as typeof fetch;
  try {
    const response = await handleAudioSpeech({
      body: { model: "elevenlabs/eleven_multilingual_v2", input: "hello", voice },
      credentials: { apiKey: "xi-key" },
    });
    assert.equal(response.status, 200);
  } finally {
    globalThis.fetch = originalFetch;
  }
  assert.equal(urls.length, 1);
  return urls[0].split("/").at(-1) ?? "";
}

// nova, Bella, fable and Brian are covered in elevenlabs-expiring-voices-24547.test.ts.
const EXPECTED: Array<[voice: string | undefined, voiceId: string]> = [
  [undefined, RACHEL],
  // OpenAI voice names.
  ["alloy", RACHEL],
  ["echo", ANTONI],
  ["onyx", ANTONI],
  ["shimmer", DOROTHY],
  // ElevenLabs display names.
  ["Rachel", RACHEL],
  ["Adam", ANTONI],
  ["Antoni", ANTONI],
  ["Dorothy", DOROTHY],
];

for (const [voice, voiceId] of EXPECTED) {
  test(`ElevenLabs voice ${voice ?? "(none)"} does not use a retired Default voice`, async () => {
    const sent = await voiceSentUpstream(voice);
    assert.equal(
      RETIRED_DEFAULT_VOICE_IDS[sent],
      undefined,
      `${sent} is the retired voice ${RETIRED_DEFAULT_VOICE_IDS[sent]}`
    );
    assert.equal(sent, voiceId);
  });
}

test("a voice ID the client sends is still passed on as it came", async () => {
  assert.equal(await voiceSentUpstream("EXAVITQu4vr4xnSDxMaL"), "EXAVITQu4vr4xnSDxMaL");
});
