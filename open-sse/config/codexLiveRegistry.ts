/** Native Codex signaling capability. This is separate from the text and WebSocket catalogs. */
export const CODEX_LIVE_MODEL = "gpt-live-1.1-codex";
export const CODEX_LIVE_MODEL_ID = `codex/${CODEX_LIVE_MODEL}`;
export const CODEX_LIVE_ENDPOINT = "codex-live";
export const CODEX_LIVE_SIGNALING_ENDPOINT = {
  path: "/v1/realtime/calls",
  method: "POST",
  transport: "webrtc",
} as const;

export function isCodexLiveModel(provider: string, model: string): boolean {
  return (
    (provider === "codex" || provider === "cx") &&
    (model === CODEX_LIVE_MODEL ||
      model === CODEX_LIVE_MODEL_ID ||
      model === `cx/${CODEX_LIVE_MODEL}`)
  );
}
