import { z } from "zod";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";

const chatPromptSchema = z
  .union([z.string(), z.array(z.string())])
  .transform((prompt) => (Array.isArray(prompt) ? prompt.join("\n") : prompt))
  .pipe(z.string().min(1));

export function normalizeChatPrompt(
  body: Record<string, unknown>
): Record<string, unknown> | Response {
  if (!("prompt" in body) || "messages" in body || "input" in body) return body;

  const { prompt, ...rest } = body;
  const parsed = chatPromptSchema.safeParse(prompt);
  if (!parsed.success) {
    return errorResponse(HTTP_STATUS.BAD_REQUEST, "prompt: Expected a non-empty string");
  }

  return { ...rest, messages: [{ role: "user", content: parsed.data }] };
}
