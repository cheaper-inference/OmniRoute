// Shared Antigravity model catalog — single source of truth for both surfaces.
//
// `agy` (CLI) and `antigravity` (IDE) share the same backend. Adding a model
// to both surfaces = one edit here. Each surface can still diverge via an
// explicit add/remove delta in its own file (currently both deltas are empty).

export const ANTIGRAVITY_SHARED_MODELS = Object.freeze([
  // contextLength and maxOutputTokens are the `maxTokens` and `maxOutputTokens` that
  // `:fetchAvailableModels` returns on a consumer account (Google AI Pro, 2026-12-05). A
  // GCP-project account is routed to Vertex AI and reports lower limits.
  // Gemini 4 Carbon tiers (advertised by live `:fetchAvailableModels` for Pro/Ultra plans)
  {
    id: "gemini-4-carbon-high",
    name: "Gemini 4 Carbon (High)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-carbon-medium",
    name: "Gemini 4 Carbon (Medium)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-carbon-low",
    name: "Gemini 4 Carbon (Low)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  // Gemini 4 Neon tiers (advertised by live `:fetchAvailableModels` for Pro/Ultra plans)
  {
    id: "gemini-4-neon-xhigh",
    name: "Gemini 4 Neon (Extra High)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-neon-high",
    name: "Gemini 4 Neon (High)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-neon-medium",
    name: "Gemini 4 Neon (Medium)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-neon-low",
    name: "Gemini 4 Neon (Low)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  // Gemini 4 Hydrogen tiers (advertised by live `:fetchAvailableModels` on CLI 1.5.18+)
  {
    id: "gemini-4-hydrogen-xhigh",
    name: "Gemini 4 Hydrogen (XHigh)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-hydrogen-high",
    name: "Gemini 4 Hydrogen (High)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-hydrogen-medium",
    name: "Gemini 4 Hydrogen (Medium)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "gemini-4-hydrogen-low",
    name: "Gemini 4 Hydrogen (Low)",
    contextLength: 1048576,
    maxOutputTokens: 262144,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  // Claude 5.5 tiers (advertised by live `:fetchAvailableModels` on CLI 1.3.4+)
  {
    id: "claude-opus-5-5-high",
    name: "Claude Opus 5.5 (High)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "claude-opus-5-5-medium",
    name: "Claude Opus 5.5 (Medium)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "claude-opus-5-5-low",
    name: "Claude Opus 5.5 (Low)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "claude-sonnet-5-5-high",
    name: "Claude Sonnet 5.5 (High)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "claude-sonnet-5-5-medium",
    name: "Claude Sonnet 5.5 (Medium)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
  {
    id: "claude-sonnet-5-5-low",
    name: "Claude Sonnet 5.5 (Low)",
    contextLength: 1000000,
    maxOutputTokens: 128000,
    supportsReasoning: true,
    supportsVision: true,
    toolCalling: true,
  },
]);

/**
 * Build a surface-specific catalog from the shared base plus an explicit delta.
 * This preserves the ability for agy/antigravity to diverge in the future while
 * keeping today's single-edit maintenance path.
 */
export function buildSurfaceCatalog<T extends { id: string }>(
  base: readonly T[],
  delta: { add?: readonly T[]; remove?: readonly string[] } = {}
): readonly T[] {
  const removed = new Set(delta.remove ?? []);
  const added = delta.add ?? [];
  const filtered = base.filter((m) => !removed.has(m.id));
  return Object.freeze([...filtered, ...added]);
}
