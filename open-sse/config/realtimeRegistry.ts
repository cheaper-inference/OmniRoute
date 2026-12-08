/**
 * Models for the conversation WebSocket, from the OpenAI Realtime reference.
 * Translation, transcription, GPT-Live and the retired beta use other protocols.
 */
const REALTIME_MODELS: ReadonlyMap<string, ReadonlySet<string>> = new Map([
  [
    "openai",
    new Set([
      "gpt-realtime-2.1",
      "gpt-realtime-2.1-mini",
      "gpt-realtime-2",
      "gpt-realtime-1.5",
      "gpt-realtime",
      "gpt-realtime-2025-08-28",
      "gpt-realtime-mini",
      "gpt-realtime-mini-2025-12-15",
    ]),
  ],
]);

export function hasRealtimeAdapter(provider: string): boolean {
  return REALTIME_MODELS.has(provider);
}

export function isRealtimeModel(provider: string, model: string): boolean {
  const prefix = `${provider}/`;
  return (
    REALTIME_MODELS.get(provider)?.has(
      model.startsWith(prefix) ? model.slice(prefix.length) : model
    ) ?? false
  );
}

export function listRealtimeProviders(model: string): string[] {
  return [...REALTIME_MODELS]
    .filter(([, models]) => models.has(model))
    .map(([provider]) => provider);
}
