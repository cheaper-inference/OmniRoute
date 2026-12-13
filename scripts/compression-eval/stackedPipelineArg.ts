import { z } from "zod";
import type { CompressionPipelineStep } from "../../open-sse/services/compression/types.ts";
import { stackedPipelineStepSchema } from "../../src/shared/validation/compressionConfigSchemas.ts";

// The same per-engine step contract the dashboard applies when it saves a stacked pipeline,
// so every step an operator can save (engine, optional intensity, optional config) also runs
// in the eval unchanged.
const stackedPipelineArgSchema = z.array(stackedPipelineStepSchema);

/** Parse the --stacked-pipeline JSON. Throws on invalid JSON or on an invalid step. */
export function parseStackedPipelineArg(raw: string): CompressionPipelineStep[] {
  return stackedPipelineArgSchema.parse(JSON.parse(raw)) as CompressionPipelineStep[];
}
