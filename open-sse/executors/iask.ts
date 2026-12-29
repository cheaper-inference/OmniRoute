import { randomUUID } from "node:crypto";

import { MAX_TIMER_TIMEOUT_MS, PROVIDERS } from "../config/constants.ts";
import {
  getExecutorTimeoutMs,
  resolveConnectionTimeoutMs,
} from "../handlers/chatCore/upstreamTimeouts.ts";
import { redactSecret } from "../services/codexAccountHeaders.ts";
import { errorResponse } from "../utils/error.ts";
import { markNoSameConnectionReplayResponse } from "../utils/noReplayResponse.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  isPreSendConnectionError,
  type FetchWithDispatcherOptions,
} from "../utils/proxyFetchTransportSupport.ts";
import { buildSynthesizedTextStream } from "../utils/synthesizedTextStream.ts";
import { BaseExecutor, mergeUpstreamExtraHeaders, type ExecuteInput } from "./base.ts";
import { buildPrompt } from "./oneminai.ts";

/**
 * The signal of a request that may be billed. Its time limit ends a little before the one the chat
 * applies to the same connection: a request that the chat cancels carries no mark, and would be
 * sent again. A chat limit of 0 is no limit.
 */
export function billedRequestSignal(
  executor: BaseExecutor,
  { model, credentials, signal }: Pick<ExecuteInput, "model" | "credentials" | "signal">
): AbortSignal {
  const connectionMs = resolveConnectionTimeoutMs(credentials.providerSpecificData);
  const chatMs = getExecutorTimeoutMs(executor, executor.getProvider(), model, connectionMs);
  const limitMs = Math.floor(Math.min(chatMs - Math.min(1_000, chatMs / 10), MAX_TIMER_TIMEOUT_MS));
  const signals = [signal, limitMs > 0 ? AbortSignal.timeout(limitMs) : null];
  return AbortSignal.any(signals.filter(Boolean));
}

interface IaskReply {
  response?: { message?: unknown };
  error?: { message?: string };
}

/** iAsk (https://docs.iask.ai/reference) takes one prompt and returns one whole answer. */
export class IaskExecutor extends BaseExecutor {
  constructor() {
    super("iask", PROVIDERS.iask);
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason The body is one prompt with fixed options, so the base loop has no field to drop or clamp, and a billed request is not sent twice.
   * @executorRecoveryTest tests/unit/iask-executor.test.ts
   */
  async execute({ model, body, stream, credentials, signal, upstreamExtraHeaders }: ExecuteInput) {
    const url = this.config.baseUrl;
    const key = credentials.apiKey || credentials.accessToken || "";
    const headers: Record<string, string> = {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    };
    mergeUpstreamExtraHeaders(headers, upstreamExtraHeaders);
    const { messages } = body as { messages?: Parameters<typeof buildPrompt>[0] };
    const prompt = buildPrompt(messages);
    const transformedBody = { prompt, mode: "question", detail_level: "detailed", stream: false };
    const result = (response: Response) => ({ response, url, headers, transformedBody });
    if (!prompt.trim()) return result(errorResponse(400, "iAsk needs a message with text"));

    const init: FetchWithDispatcherOptions = {
      method: "POST",
      headers,
      body: JSON.stringify(transformedBody),
      redirect: "error",
      signal: billedRequestSignal(this, { model, credentials, signal }),
      // Billed by the answer: a request that may have arrived is not sent again.
      [PROXY_FETCH_NO_REPLAY]: true,
    };
    try {
      this.assertOutboundUrlAllowed(url);
      const response = await this.dispatchRequest(url, init, credentials);
      const reply = parseReply(await response.text());
      if (!response.ok) {
        const message = reply.error?.message || `iAsk returned HTTP ${response.status}`;
        return result(errorResponse(response.status, redactSecret(message, key)));
      }
      const content = reply.response?.message;
      if (typeof content !== "string" || !content.trim()) {
        const failure = errorResponse(502, "iAsk returned no answer");
        return result(markNoSameConnectionReplayResponse(failure));
      }

      const id = `chatcmpl-iask-${randomUUID()}`;
      const created = Math.floor(Date.now() / 1000);
      if (stream) return result(buildSynthesizedTextStream(content, model, id, created));
      const message = { role: "assistant", content };
      const choices = [{ index: 0, message, finish_reason: "stop" }];
      return result(Response.json({ id, object: "chat.completion", created, model, choices }));
    } catch (error) {
      if (signal?.aborted) throw error;
      return result(failureResponse(error));
    }
  }
}

/** Once the question was sent it may be billed, so it is not asked again on the same account. */
function failureResponse(error: unknown): Response {
  const timedOut = error instanceof Error && ["TimeoutError", "AbortError"].includes(error.name);
  const response = timedOut
    ? // This type says that the account itself is fine, so it does not have to cool down.
      errorResponse(504, "iAsk request timed out", { type: "upstream_timeout" })
    : errorResponse(502, "iAsk request failed");
  return isPreSendConnectionError(error) ? response : markNoSameConnectionReplayResponse(response);
}

/** A body that is not JSON has nothing to read. */
function parseReply(text: string): IaskReply {
  try {
    return (JSON.parse(text) as IaskReply | null) ?? {};
  } catch {
    return {};
  }
}
