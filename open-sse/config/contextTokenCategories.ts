/**
 * Context-token breakdown categories shared by the engine's per-request measurement
 * (handlers/chatCore/contextTokenMeasurement.ts) and the dashboard analytics. They live
 * in open-sse so the engine does not import from src/ (boundary ratchet);
 * src/shared/constants/contextTokenBreakdown.ts re-exports them.
 */
export const CONTEXT_TOKEN_CATEGORIES = [
  "messages",
  "context",
  "tools",
  "mcp",
  "skills",
  "memory",
  "deferred",
] as const;

export type ContextTokenCounts = Record<(typeof CONTEXT_TOKEN_CATEGORIES)[number], number>;
