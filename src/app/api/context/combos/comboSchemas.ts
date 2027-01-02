import { z } from "zod";

import {
  cavemanIntensitySchema,
  outputStyleSelectionSchema,
  stackedPipelineStepSchema,
} from "@/shared/validation/compressionConfigSchemas";

export const pipelineStepSchema = stackedPipelineStepSchema;

const comboFields = {
  name: z.string().trim().min(1).max(120),
  description: z.string().max(1000).optional(),
  pipeline: z.array(pipelineStepSchema).min(1).optional(),
  languagePacks: z.array(z.string().trim().min(1)).optional(),
  outputMode: z.boolean().optional(),
  outputStyles: z.array(outputStyleSelectionSchema).optional(),
  outputModeIntensity: cavemanIntensitySchema.optional(),
  isDefault: z.boolean().optional(),
};

export const compressionComboCreateSchema = z
  .object({
    id: z.string().trim().min(1).optional(),
    ...comboFields,
  })
  .strict();

export const compressionComboUpdateSchema = z
  .object({
    ...comboFields,
    name: comboFields.name.optional(),
  })
  .strict();
