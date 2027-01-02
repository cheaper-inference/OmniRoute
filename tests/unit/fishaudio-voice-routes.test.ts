import test from "node:test";
import assert from "node:assert/strict";

const { isFishAudioVoiceProvider, isSafeFishAudioVoiceId } =
  await import("../../src/app/api/v1/_shared/fishAudioProxy.ts");

test("Fish Audio voice management only accepts the Fish provider", () => {
  assert.equal(isFishAudioVoiceProvider("fishaudio"), true);
  assert.equal(isFishAudioVoiceProvider("elevenlabs"), false);
  assert.equal(isFishAudioVoiceProvider("fishaudio/../evil"), false);
});

test("Fish Audio voice IDs reject traversal and URL-like input", () => {
  assert.equal(isSafeFishAudioVoiceId("abc_DEF-123"), true);
  assert.equal(isSafeFishAudioVoiceId("../secret"), false);
  assert.equal(isSafeFishAudioVoiceId("https://example.com"), false);
  assert.equal(isSafeFishAudioVoiceId("voice/id"), false);
});

test("voice item handlers validate both fields from the promised route context", async () => {
  const { GET, PATCH, DELETE } =
    await import("../../src/app/api/v1/providers/[provider]/voices/[voiceId]/route.ts");
  for (const [method, handler] of Object.entries({ GET, PATCH, DELETE })) {
    for (const [provider, voiceId, expected] of [
      ["other", "voice-1", "not supported for provider: other"],
      ["fishaudio", "voice/id", "Invalid Fish Audio voice ID"],
    ]) {
      const request = new Request("http://localhost/v1/providers/fishaudio/voices/voice-1", {
        method,
      });
      const response = await handler(request, { params: Promise.resolve({ provider, voiceId }) });
      assert.equal(response.status, 400, method);
      assert.ok((await response.text()).includes(expected), method);
    }
  }
});
