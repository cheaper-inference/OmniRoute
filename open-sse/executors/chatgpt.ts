import { z } from "zod";
import {
  BaseExecutor,
  type ExecuteInput,
  type ProviderCredentials,
  type ExecutorLog,
} from "./base.ts";
import { hoistOpenAIResponsesInstructionsToInput } from "./default/openaiResponsesInstructions.ts";
import { PROVIDERS } from "../config/constants.ts";
import { hasChatGptPlanScope } from "../config/chatgpt.ts";
import { sanitizeCodexWebSearchAction } from "../services/responsesInputSanitizer.ts";
import {
  getAccessToken,
  isRejectedRefreshToken,
  runWithOnPersist,
} from "../services/tokenRefresh.ts";
import { throwIfVacuumBlocksRefresh } from "../services/tokenRefresh/refreshNotStarted.ts";
import { errorResponse } from "../utils/error.ts";
import { deriveCodexConversationCacheKey } from "./codex/promptCacheKey.ts";

const record = z.record(z.string(), z.unknown());
const bodySchema = record;
const OMIT_FIELDS = [
  "background",
  "conversation",
  "max_output_tokens",
  "max_tokens",
  "max_completion_tokens",
  "max_tool_calls",
  "metadata",
  "moderation",
  "multi_agent",
  "prompt",
  "prompt_cache_retention",
  "safety_identifier",
  "temperature",
  "top_logprobs",
  "top_p",
  "truncation",
  "user",
  "previous_response_id",
];
const ALLOWED_TOOLS = new Set([
  "function",
  "custom",
  "namespace",
  "web_search",
  "web_search_preview",
]);

function checkTools(value: unknown, depth = 0): void {
  if (!Array.isArray(value) || depth > 5) throw new Error("Invalid ChatGPT tools.");
  for (const item of value) {
    const tool = record.parse(item);
    if (!ALLOWED_TOOLS.has(String(tool.type)))
      throw new Error(`ChatGPT does not support tool type: ${String(tool.type).slice(0, 60)}`);
    if (tool.type === "namespace") checkTools(tool.tools, depth + 1);
  }
}

export function prepareChatGptRequest(model: string, source: unknown) {
  const body: Record<string, unknown> = {
    ...bodySchema.parse(source),
    model,
    store: false,
    stream: true,
  };
  for (const key of Object.keys(body)) if (key.startsWith("_")) delete body[key];
  for (const key of OMIT_FIELDS) delete body[key];
  const input =
    typeof body.input === "string"
      ? [{ role: "user", content: body.input }]
      : Array.isArray(body.input)
        ? body.input
        : [];
  body.input = input.map((value) => {
    const item = record.parse(sanitizeCodexWebSearchAction(value));
    if (item.type === "additional_tools") checkTools(item.tools);
    // Preserve opaque reasoning and tool items; normalize only message roles and web-search actions.
    return item.role === "system" ? { ...item, role: "developer" } : { ...item };
  });
  if (body.tools !== undefined) {
    checkTools(body.tools);
    const tools = body.tools as Record<string, unknown>[];
    const clientTools = tools.filter((tool) => tool.type === "function" || tool.type === "custom");
    body.tools = tools.filter((tool) => tool.type !== "function" && tool.type !== "custom");
    if (clientTools.length)
      (body.input as unknown[]).unshift({
        type: "additional_tools",
        role: "developer",
        tools: clientTools,
      });
  }
  return body;
}

/**
 * Returns the request as the conversation anchor sees it: without the `additional_tools`
 * item that {@link prepareChatGptRequest} prepends. That item is payload packaging, not
 * conversation content, so adding or removing tools must not change the derived key.
 * @param request - Prepared ChatGPT request body.
 * @returns The request with `additional_tools` input items left out.
 */
function withoutToolPackaging(request: Record<string, unknown>): Record<string, unknown> {
  if (!Array.isArray(request.input)) return request;
  const input = request.input.filter((item) => record.parse(item).type !== "additional_tools");
  return { ...request, input };
}

/**
 * Moves top-level `instructions` into `input` as a developer message with the OpenAI provider's
 * own hoist: GPT-6.2 does not cache `instructions` on this API (#20846). The hoist writes to the
 * front of `input`, so leading `additional_tools` items are set aside to keep the tools first.
 * @param request - Prepared ChatGPT request body.
 * @returns The request with its text system prompt right after the leading tools.
 */
function moveInstructionsAfterTools(request: Record<string, unknown>): Record<string, unknown> {
  const input = request.input as Record<string, unknown>[];
  const firstOther = input.findIndex((item) => item.type !== "additional_tools");
  const toolCount = firstOther === -1 ? input.length : firstOther;
  const moved = hoistOpenAIResponsesInstructionsToInput({
    ...request,
    input: input.slice(toolCount),
  });
  return { ...moved, input: [...input.slice(0, toolCount), ...moved.input] };
}

function isRejectedLogin(credentials: ProviderCredentials): boolean {
  return isRejectedRefreshToken("chatgpt", credentials.refreshToken, credentials);
}

/** A rejected token needs a new login instead: the end of the VACUUM would not renew it. */
function throwIfVacuumHoldsLogin(credentials: ProviderCredentials): void {
  if (!isRejectedLogin(credentials)) throwIfVacuumBlocksRefresh();
}

/**
 * A 401 expires the account, so it needs a refusal of the session. A token endpoint outage is not
 * one. Neither is `null` while a refresh token is stored: that refresh ran out of time, unless
 * the token was rejected before.
 */
function refreshFailureResponse(
  failure: { error?: string; status?: unknown } | null,
  credentials: ProviderCredentials
): Response {
  const temporary = failure
    ? failure.error === "temporary_refresh_error" && Number(failure.status) >= 500
    : Boolean(credentials.refreshToken) && !isRejectedLogin(credentials);
  return temporary
    ? errorResponse(503, "ChatGPT session refresh is temporarily unavailable.")
    : errorResponse(401, "ChatGPT session could not be refreshed. Sign in again.");
}

export class ChatGptExecutor extends BaseExecutor {
  constructor() {
    super("chatgpt", PROVIDERS.chatgpt);
  }

  buildUrl() {
    return "https://api.openai.com/v1/responses";
  }

  buildHeaders(credentials: ProviderCredentials) {
    return {
      "Content-Type": "application/json",
      Accept: "text/event-stream",
      Authorization: `Bearer ${credentials.accessToken}`,
      "User-Agent": "OmniRoute",
    };
  }

  /**
   * Builds the public Responses payload and gives it a per-conversation `prompt_cache_key`.
   * A client key is kept; otherwise one is derived from the turn-1 anchor (#23635), and the
   * base executor repeats it as the `session_id` header. The key is derived before the system
   * prompt moves into `input`, so a client's own developer message still counts in it.
   * @param model - Upstream model id.
   * @param body - Client request body.
   * @param _stream - Unused; ChatGPT requests always stream.
   * @param credentials - Connection credentials that scope the derived key per account.
   * @returns The request body sent upstream.
   */
  transformRequest(
    model: string,
    body: unknown,
    _stream?: boolean,
    credentials?: ProviderCredentials | null
  ) {
    const request = prepareChatGptRequest(model, body);
    // Without a stable key the Responses API picks a new one per request and later turns miss the cache.
    const clientKey = request.prompt_cache_key;
    if (typeof clientKey !== "string" || !clientKey.trim()) {
      const derived = deriveCodexConversationCacheKey(withoutToolPackaging(request), credentials);
      if (derived) request.prompt_cache_key = derived;
    }
    return moveInstructionsAfterTools(request);
  }

  async refreshCredentials(credentials: ProviderCredentials, log: ExecutorLog | null) {
    return getAccessToken("chatgpt", credentials, log);
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason Only gates the request before dispatch (session refresh, plan-usage scope, unsupported input or tools); every accepted payload delegates to the base recovery loop unchanged.
   * @executorRecoveryTest tests/unit/chatgpt-siwc.test.ts
   */
  async execute(input: ExecuteInput) {
    // Re-check the granted scope after rotation; a refresh can narrow permissions.
    let credentials = input.credentials;
    if (this.needsRefresh(credentials)) {
      let updated: Awaited<ReturnType<typeof getAccessToken>>;
      try {
        updated = await runWithOnPersist(
          input.onCredentialsRefreshed
            ? async (patch) => {
                await input.onCredentialsRefreshed!(patch);
              }
            : null,
          () => this.refreshCredentials(credentials, input.log || null)
        );
      } catch {
        return errorResponse(503, "ChatGPT session refresh is temporarily unavailable.");
      }
      if (!updated?.accessToken) {
        throwIfVacuumHoldsLogin(credentials);
        return refreshFailureResponse(updated, credentials);
      }
      credentials = { ...credentials, ...updated };
    }
    if (!hasChatGptPlanScope(credentials.providerSpecificData?.scopes))
      return errorResponse(
        403,
        "ChatGPT plan usage has not been authorized. Sign in again and enable plan usage."
      );
    try {
      prepareChatGptRequest(input.model, input.body);
    } catch {
      return errorResponse(
        400,
        "This request contains unsupported ChatGPT input or tools. Check the ChatGPT preview limitations."
      );
    }
    return super.execute({ ...input, credentials, stream: true });
  }
}
