import { z } from "zod";
import { registerBuiltinCompressionEngines } from "../../open-sse/services/compression/engines/index.ts";
import { getCompressionEngine } from "../../open-sse/services/compression/engines/registry.ts";
import type { CompressionEngine } from "../../open-sse/services/compression/engines/types.ts";
import type { CompressionPipelineStep } from "../../open-sse/services/compression/types.ts";
import { stackedPipelineStepSchema } from "../../src/shared/validation/compressionConfigSchemas.ts";

const rawStepsSchema = z.array(z.record(z.string(), z.unknown()));
const stepConfigSchema = z.record(z.string(), z.unknown());

// Set by the runtime's safe default pipeline on its lite step (lossyRequestPolicy.ts); the lite
// engine reads it, but it is request-scoped and not one of the settings the engine offers.
const LITE_REQUEST_SCOPED_KEYS = ["preserveToolWhitespace"];

// The lite validator ignores keys it does not know, so a misspelled lite setting would pass it.
function unknownLiteKeys(engine: CompressionEngine, stepConfig: Record<string, unknown>): string[] {
  const offered = new Set([
    ...engine.getConfigSchema().map((field) => field.key),
    ...LITE_REQUEST_SCOPED_KEYS,
  ]);
  return Object.keys(stepConfig)
    .filter((key) => !offered.has(key))
    .map((key) => `${key} is not a lite step setting`);
}

function stepConfigErrors(engineId: string, stepConfig: Record<string, unknown>): string[] {
  const engine = getCompressionEngine(engineId);
  if (!engine) return ["engine is not registered"];
  const errors = engine.validateConfig(stepConfig).errors;
  return engineId === "lite" ? [...errors, ...unknownLiteKeys(engine, stepConfig)] : errors;
}

// A step must pass both the per-engine step contract the dashboard applies when it saves a
// stacked pipeline and the engine's own validateConfig, the contract the runtime applies; each is
// stricter than the other for some engines. The one exception is the lite step config: the lite
// engine reads a key the dashboard schema does not offer (preserveToolWhitespace above), so a lite
// config is checked against the lite engine's settings and validator instead.
function parseStep(step: Record<string, unknown>): CompressionPipelineStep {
  const { config, ...shape } = step;
  const parsed = stackedPipelineStepSchema.parse(
    shape.engine === "lite" ? shape : step
  ) as CompressionPipelineStep;
  if (config === undefined) return parsed;

  const stepConfig = stepConfigSchema.parse(config);
  const errors = stepConfigErrors(parsed.engine, stepConfig);
  if (errors.length > 0) {
    throw new Error(`invalid config for the ${parsed.engine} step: ${errors.join("; ")}`);
  }
  return { ...parsed, config: stepConfig };
}

/** Parse the --stacked-pipeline JSON. Throws on invalid JSON or on an invalid step. */
export function parseStackedPipelineArg(raw: string): CompressionPipelineStep[] {
  registerBuiltinCompressionEngines();
  return rawStepsSchema.parse(JSON.parse(raw)).map(parseStep);
}
