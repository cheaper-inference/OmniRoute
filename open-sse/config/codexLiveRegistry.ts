/** Native Codex signaling capability. This is separate from the text and WebSocket catalogs. */
export const CODEX_LIVE_MODEL = "gpt-live-1.1-codex";
export const CODEX_LIVE_MODEL_ID = `codex/${CODEX_LIVE_MODEL}`;
// Keep 1.1 as the default for existing internal callers and smoke clients.
export const CODEX_LIVE_MODELS = [CODEX_LIVE_MODEL, "gpt-live-1.2-codex"] as const;
export type CodexLiveModel = (typeof CODEX_LIVE_MODELS)[number];
const targets = CODEX_LIVE_MODELS.map(
  (model) =>
    ({
      model,
      id: `codex/${model}`,
      alias: `cx/${model}`,
    }) as const
);
export type CodexLiveTarget = (typeof targets)[number];

export const CODEX_LIVE_ENDPOINT = "codex-live";
export const CODEX_LIVE_VOICES = ["cove", "ember", "spruce", "juniper"] as const;
export type CodexLiveVoice = (typeof CODEX_LIVE_VOICES)[number];
export const CODEX_LIVE_SIGNALING_ENDPOINT = {
  path: "/v1/realtime/calls",
  method: "POST",
  transport: "webrtc",
} as const;

export function resolveCodexLiveModel(
  provider: string,
  model: string
): CodexLiveTarget | undefined {
  if (provider !== "codex" && provider !== "cx") return undefined;
  return targets.find(
    (target) => model === target.model || model === target.id || model === target.alias
  );
}

export function isCodexLiveModel(provider: string, model: string): boolean {
  return !!resolveCodexLiveModel(provider, model);
}

export function isCanonicalCodexLiveId(id: unknown): boolean {
  return typeof id === "string" && targets.some((target) => target.id === id);
}
