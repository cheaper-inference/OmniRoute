export const SPEECH_ENDPOINT = "audio-speech";

export function isCustomSpeechModel(value: unknown): value is { id: string; name?: unknown } {
  const model = value as { id?: unknown; apiFormat?: unknown; supportedEndpoints?: unknown };
  return (
    typeof model?.id === "string" &&
    model.id.trim() !== "" &&
    model.apiFormat === SPEECH_ENDPOINT &&
    Array.isArray(model.supportedEndpoints) &&
    model.supportedEndpoints.length === 1 &&
    model.supportedEndpoints[0] === SPEECH_ENDPOINT
  );
}
