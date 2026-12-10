import { z } from "zod";

export const claudeServerToolUseSchema = z.object({
  type: z.literal("server_tool_use"),
  id: z.string().trim().min(1),
  name: z.string().trim().min(1),
  input: z.record(z.string(), z.unknown()),
});
