import { z } from "zod";

import { HTTP_STATUS } from "../../config/constants.ts";
import { readErrorBodyText } from "../../utils/error.ts";

const LEGACY_LIMIT = "max_tokens";
const COMPLETION_LIMIT = "max_completion_tokens";
const TOKEN_LIMIT_FIELDS = [LEGACY_LIMIT, COMPLETION_LIMIT] as const;
const unsupportedTokenLimit = z.object({
  error: z.object({ code: z.literal("unsupported_parameter"), param: z.enum(TOKEN_LIMIT_FIELDS) }),
});
const MAX_CACHED_DEPLOYMENTS = 256;
// Bounded, process-local preferences. Foundry v1 shares one URL across deployments.
const completionDeployments = new Set<string>();

function rememberCompletionLimit(key: string, response: Response): void {
  if (!response.ok) return;
  completionDeployments.add(key);
  if (completionDeployments.size > MAX_CACHED_DEPLOYMENTS) {
    const oldest = completionDeployments.values().next();
    if (!oldest.done) completionDeployments.delete(oldest.value);
  }
}

function useCompletionLimit(body: Record<string, unknown>): void {
  if (body[COMPLETION_LIMIT] === undefined) body[COMPLETION_LIMIT] = body[LEGACY_LIMIT];
  delete body[LEGACY_LIMIT];
}

async function rejectsParameter(
  response: Response,
  parameter: (typeof TOKEN_LIMIT_FIELDS)[number]
): Promise<boolean> {
  if (response.status !== HTTP_STATUS.BAD_REQUEST) return false;
  try {
    const parsed = unsupportedTokenLimit.safeParse(
      JSON.parse(await readErrorBodyText(response.clone()))
    );
    return parsed.success && parsed.data.error.param === parameter;
  } catch {
    return false;
  }
}

type Send = (bodyString: string) => Promise<Response>;
type Serialize = (body: Record<string, unknown>) => string | Promise<string>;

export function createAzureTokenLimitRecovery(
  provider: string,
  model: string,
  signal: AbortSignal | null | undefined
) {
  if (provider !== "azure-openai" && provider !== "azure-ai") return null;
  // Also retains the selected name across an intra-URL rate-limit retry in this execute call.
  let retryPreference: { key: string; useCompletion: boolean } | undefined;

  return {
    prepare(url: string, body: unknown) {
      if (
        !url.split("?", 1)[0].endsWith("/chat/completions") ||
        !body ||
        typeof body !== "object" ||
        Array.isArray(body)
      ) {
        return null;
      }
      const record = body as Record<string, unknown>;
      const hasLegacyLimit = record[LEGACY_LIMIT] !== undefined;
      const hasExplicitCompletion = record[COMPLETION_LIMIT] !== undefined;
      if (!hasLegacyLimit && !hasExplicitCompletion) return null;

      const deployment = typeof record.model === "string" ? record.model : model;
      const key = JSON.stringify([url, deployment]);
      const preferCompletion =
        retryPreference?.key === key
          ? retryPreference.useCompletion
          : completionDeployments.has(key);
      const usingCompletionLimit = hasLegacyLimit && preferCompletion;
      if (usingCompletionLimit) useCompletionLimit(record);
      const parameter = usingCompletionLimit ? COMPLETION_LIMIT : LEGACY_LIMIT;

      return {
        // Dropping either limit in generic 400 recovery can silently remove a caller's budget.
        protectedFields: TOKEN_LIMIT_FIELDS,
        async retry(response: Response, send: Send, serialize: Serialize) {
          if (retryPreference) {
            if (retryPreference.key === key && usingCompletionLimit) {
              rememberCompletionLimit(key, response);
            }
            return null;
          }
          if (!hasLegacyLimit || signal?.aborted) return null;
          if (!(await rejectsParameter(response, parameter)) || signal?.aborted) return null;

          const nextBody = { ...record };
          if (usingCompletionLimit) {
            completionDeployments.delete(key);
            if (hasExplicitCompletion) return null;
            nextBody[LEGACY_LIMIT] = record[COMPLETION_LIMIT];
            delete nextBody[COMPLETION_LIMIT];
          } else {
            useCompletionLimit(nextBody);
          }

          const bodyString = await serialize(nextBody);
          if (signal?.aborted) return null;
          retryPreference = { key, useCompletion: !usingCompletionLimit };
          const retried = await send(bodyString);
          if (!usingCompletionLimit) rememberCompletionLimit(key, retried);
          return { response: retried, body: nextBody, bodyString };
        },
      };
    },
  };
}
