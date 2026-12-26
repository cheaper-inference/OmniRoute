import { BaseExecutor } from "./base.ts";
import { DefaultExecutor } from "./default.ts";
import { normalizeOpenAIChatUrl } from "./default/urlNormalizers.ts";
import { getModelTargetFormat } from "../config/providerModels.ts";
import { stripClaudeSystemBillingLine } from "../utils/claudeBillingLine.ts";

type Credentials = Parameters<DefaultExecutor["transformRequest"]>[3];

/**
 * DigitalOcean Serverless Inference serves Chat Completions, Responses and, for the
 * `anthropic-claude-*` models, the native Anthropic Messages API (POST /v1/messages).
 * Messages is the only surface where `cache_control` reaches the upstream (KEA-6323), so those
 * models speak it end to end. The per-model `targetFormat` (`getModelTargetFormat`) is the
 * single source of truth, the same tag chatCore reads to translate the body, which keeps URL,
 * headers and payload in lockstep. Every other model is left to DefaultExecutor.
 *
 * The DigitalOcean docs show only `Content-Type` and `Authorization: Bearer` for Messages, so
 * no `x-api-key` is sent and client `anthropic-beta` values are not forwarded. `anthropic-version`
 * follows the repo's Claude default (2023-06-01) so a gateway that requires it still accepts us.
 */
export class DigitalOceanExecutor extends DefaultExecutor {
  constructor() {
    super("digitalocean");
  }

  private usesMessages(model: string): boolean {
    return getModelTargetFormat(this.provider, model) === "claude";
  }

  buildUrl(
    model: string,
    stream: boolean,
    urlIndex = 0,
    credentials: Credentials | null = null
  ): string {
    if (!this.usesMessages(model)) return super.buildUrl(model, stream, urlIndex, credentials);
    const custom = credentials?.providerSpecificData?.baseUrl;
    if (typeof custom === "string" && custom.trim()) {
      return normalizeOpenAIChatUrl(custom).replace(/\/chat(?:\/completions)?\/?$/, "/messages");
    }
    return this.config.messagesUrl || this.config.baseUrl;
  }

  buildHeaders(...args: Parameters<DefaultExecutor["buildHeaders"]>): Record<string, string> {
    const [, stream, , model, , body] = args;
    const headers = super.buildHeaders(...args);
    const bodyModel = (body as { model?: unknown } | null | undefined)?.model;
    const target = typeof bodyModel === "string" && bodyModel ? bodyModel : (model ?? "");
    if (!this.usesMessages(target)) return headers;
    for (const name of Object.keys(headers)) {
      if (name.toLowerCase() === "anthropic-beta") delete headers[name];
    }
    headers["anthropic-version"] ??= "2023-06-01";
    headers["Accept"] = stream === false ? "application/json" : "text/event-stream";
    return headers;
  }

  transformRequest(model: string, body: unknown, stream: boolean, credentials: Credentials) {
    const record = body && typeof body === "object" && !Array.isArray(body) ? body : null;
    const requested = (record as { model?: unknown } | null)?.model;
    const target = typeof requested === "string" && requested ? requested : model;
    if (!record || !this.usesMessages(target)) {
      return super.transformRequest(model, body, stream, credentials);
    }
    // DefaultExecutor's OpenAI-only steps (stream_options, max_completion_tokens, tool-name
    // rewrites) do not apply to a Messages body, so only the shared cleanup runs.
    const cleaned = BaseExecutor.prototype.transformRequest.call(
      this,
      model,
      body,
      stream,
      credentials
    ) as Record<string, unknown>;
    // The per-request billing hash sits before the cache breakpoints and invalidates the prefix.
    stripClaudeSystemBillingLine(cleaned);
    return cleaned;
  }
}

export default DigitalOceanExecutor;
