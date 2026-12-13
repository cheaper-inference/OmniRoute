import { z } from "zod";
import { registerBuiltinCompressionEngines } from "../../open-sse/services/compression/engines/index.ts";
import { getCompressionEngine } from "../../open-sse/services/compression/engines/registry.ts";
import type { CompressionPipelineStep } from "../../open-sse/services/compression/types.ts";
import { stackedPipelineStepSchema } from "../../src/shared/validation/compressionConfigSchemas.ts";

const rawStepsSchema = z.array(z.record(z.string(), z.unknown()));
const stepConfigSchema = z.record(z.string(), z.unknown());

// The engine, the intensity and the allowed step keys follow the per-engine step contract the
// dashboard applies when it saves a stacked pipeline. The step config is checked by the engine's
// own validateConfig instead: that is the contract the runtime applies, and it accepts config the
// dashboard schema does not (for example the lite step config the lossy request policy builds).
function parseStep(step: Record<string, unknown>): CompressionPipelineStep {
  const { config, ...shape } = step;
  const parsed = stackedPipelineStepSchema.parse(shape) as CompressionPipelineStep;
  if (config === undefined) return parsed;

  const stepConfig = stepConfigSchema.parse(config);
  const validation = getCompressionEngine(parsed.engine)?.validateConfig(stepConfig);
  if (!validation?.valid) {
    const reason = validation?.errors.join("; ") ?? "engine is not registered";
    throw new Error(`invalid config for the ${parsed.engine} step: ${reason}`);
  }
  return { ...parsed, config: stepConfig };
}

/** Parse the --stacked-pipeline JSON. Throws on invalid JSON or on an invalid step. */
export function parseStackedPipelineArg(raw: string): CompressionPipelineStep[] {
  registerBuiltinCompressionEngines();
  return rawStepsSchema.parse(JSON.parse(raw)).map(parseStep);
}
