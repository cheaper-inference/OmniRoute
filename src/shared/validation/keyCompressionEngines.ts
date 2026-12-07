import { z } from "zod";
import { ENGINE_IDS } from "@omniroute/open-sse/services/compression/engineCatalog.ts";
import type { CompressionEngineId } from "@omniroute/open-sse/services/compression/types.ts";

const knownEngineIds = new Set(ENGINE_IDS);

export const keyCompressionEnginesSchema = z
  .array(
    z.custom<CompressionEngineId>(
      (value) => typeof value === "string" && knownEngineIds.has(value),
      "Unknown compression engine"
    )
  )
  .max(ENGINE_IDS.length)
  .refine((engines) => new Set(engines).size === engines.length, "Duplicate compression engine")
  .nullable();
