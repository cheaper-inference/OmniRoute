import type { CompressionEngine } from "./types.ts";
import { createCompressionStats } from "../stats.ts";
import type { CompressionResult } from "../types.ts";

export function compressWithStepConfig(
  this: CompressionEngine,
  body: Record<string, unknown>,
  config?: Record<string, unknown>
): CompressionResult {
  return this.apply(body, { stepConfig: config ?? {} });
}

export function compressedMessageResult(
  body: Record<string, unknown>,
  messages: unknown[],
  start: number,
  technique: string,
  rule: string
): CompressionResult {
  const newBody = { ...body, messages };
  const durationMs = Math.round(performance.now() - start);
  const stats = createCompressionStats(body, newBody, "stacked", [technique], [rule], durationMs);
  return { body: newBody, compressed: true, stats };
}
