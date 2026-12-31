import { z } from "zod";

// HTTP and MCP validate the block identifier separately.
export function ccrQueryOptions() {
  return {
    mode: z.enum(["full", "head", "tail", "lines", "grep", "stats"]).optional(),
    n: z.number().int().positive().max(10_000).optional(),
    start: z.number().int().positive().optional(),
    end: z.number().int().positive().optional(),
    pattern: z.string().max(512).optional(),
    unique: z.boolean().optional(),
  };
}
