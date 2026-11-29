import { CONTEXT_LENGTH_EXCEEDED_CODE } from "../../config/errorConfig.ts";

/** Recognize the specific Copilot context rejection within its generic validation code. */
export function classifyCopilotContextError(
  provider: string | null,
  status: number,
  code: unknown,
  message: string | undefined
): { status: number; code: string } | null {
  if (
    status === 400 &&
    (provider === "github" || provider === "ghe-copilot") &&
    code === "invalid_request_body" &&
    message?.startsWith("Your input exceeds the context window of this model.")
  ) {
    return { status, code: CONTEXT_LENGTH_EXCEEDED_CODE };
  }
  return null;
}
