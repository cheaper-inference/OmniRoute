import { z } from "zod";

function createChaosRunSchema(requiredMessage: string) {
  return z.object({
    task: z.string().min(1, requiredMessage).max(100_000, "task too long"),
    providers: z.array(z.string().min(1)).max(50).optional(),
    mode: z.enum(["parallel", "collaborative"]).optional(),
    systemPrompt: z.string().max(10_000).optional(),
    maxTokens: z.number().int().min(256).max(128_000).optional(),
  });
}

export const dashboardRunSchema = createChaosRunSchema("Task is required");
export const skillRunSchema = createChaosRunSchema("task is required");
