export const MODEL_PROBE_CAPABILITIES = ["chat", "tools", "vision", "audioInput"] as const;
export const MODEL_PROBE_FILTERS = [...MODEL_PROBE_CAPABILITIES, "rateLimited", "failed"] as const;
export const MODEL_PROBE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const MODEL_PROBE_BATCH_SIZE = 6;

export type ModelProbeCapability = (typeof MODEL_PROBE_CAPABILITIES)[number];
export type ModelProbeFilter = (typeof MODEL_PROBE_FILTERS)[number];
export type ModelProbeVerdict =
  "answered" | "error" | "not_found" | "auth" | "timeout" | "rate_limited" | "unavailable";

export type ModelProbeTarget = { connectionId: string; model: string };
export type ModelProbeEvidence = { verdict: ModelProbeVerdict; probedAt: number };
export type ModelProbeCapabilities = Partial<Record<ModelProbeCapability, ModelProbeEvidence>>;
export type ModelProbeResult = ModelProbeTarget & { capabilities: ModelProbeCapabilities };

export function modelProbeKey({ connectionId, model }: ModelProbeTarget): string {
  return JSON.stringify([connectionId, model]);
}

export function isSettledProbe(evidence: ModelProbeEvidence | undefined, now: number): boolean {
  if (!evidence || !isFreshProbe(evidence, now)) return false;
  return ["answered", "not_found", "error"].includes(evidence.verdict);
}

export function isFreshProbe(evidence: ModelProbeEvidence, now: number): boolean {
  return now - evidence.probedAt < MODEL_PROBE_TTL_MS;
}

export function shouldPauseCapabilityProbes(capabilities: ModelProbeCapabilities): boolean {
  return Object.values(capabilities).some(
    ({ verdict }) => verdict === "auth" || verdict === "rate_limited"
  );
}

export function needsModelCapabilityProbe(
  cached: ModelProbeCapabilities | undefined,
  probeAudio: boolean,
  now: number
): boolean {
  if (!cached || !isSettledProbe(cached.chat, now)) return true;
  if (cached.chat?.verdict !== "answered") return false;
  const capabilities = probeAudio ? MODEL_PROBE_CAPABILITIES : MODEL_PROBE_CAPABILITIES.slice(0, 3);
  return capabilities.some((capability) => !isSettledProbe(cached[capability], now));
}
