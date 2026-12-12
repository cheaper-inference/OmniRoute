import test from "node:test";
import assert from "node:assert/strict";

const { getModelLifecycleDecision, formatModelLifecycleMessage } =
  await import("../../open-sse/services/modelLifecycle.ts");
const { AUDIO_TRANSCRIPTION_PROVIDERS } = await import("../../open-sse/config/audioRegistry.ts");

// Mistral retires Mistral Medium 3.5 and Voxtral Mini Transcribe 2 on 2027-04-30
// ("Deprecated & retired models", https://docs.mistral.ai/getting-started/models/, #21894).
const BEFORE = new Date("2026-12-01T12:00:00.000Z");
const ON_SHUTDOWN = new Date("2027-04-30T00:00:00.000Z");

test("mistral-medium-3-5 warns until 2027-04-30 and points at Mistral Large 4 (#21894)", () => {
  const decision = getModelLifecycleDecision("mistral", "mistral-medium-3-5", BEFORE);
  assert.equal(decision.status, "deprecated");
  assert.equal(decision.action, "warn");
  assert.equal(decision.shutdownAt, "2027-04-30");
  assert.deepEqual(decision.replacement, { provider: "mistral", model: "mistral-large-4" });
});

test("mistral-medium-3-5 is rejected from 2027-04-30 with the replacement hint (#21894)", () => {
  const decision = getModelLifecycleDecision("mistral", "mistral-medium-3-5", ON_SHUTDOWN);
  assert.equal(decision.action, "reject");
  assert.match(formatModelLifecycleMessage(decision) || "", /mistral\/mistral-large-4/);
});

test("the Medium 3.5 shutdown stays on Mistral's own provider (#21894)", () => {
  const later = new Date("2027-05-15T00:00:00.000Z");
  assert.equal(getModelLifecycleDecision("nara", "mistral-medium-3-5", later).action, "allow");
});

test("Mistral transcription offers the documented Transcribe 3 id (#21894)", () => {
  const ids = AUDIO_TRANSCRIPTION_PROVIDERS.mistral.models.map((m: { id: string }) => m.id);
  assert.ok(ids.includes("voxtral-mini-transcribe-3-0"), ids.join(", "));
});

test("Voxtral Transcribe 2 rows say when they retire (#21894)", () => {
  for (const model of AUDIO_TRANSCRIPTION_PROVIDERS.mistral.models) {
    if (model.id === "voxtral-mini-2602" || model.id === "voxtral-mini-latest") {
      assert.match(model.name, /retires 2027-04-30/, model.id);
    }
  }
});
