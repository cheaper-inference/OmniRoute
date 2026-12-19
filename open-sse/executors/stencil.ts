import { ANTHROPIC_VERSION_HEADER } from "../config/anthropicHeaders.ts";
import { PROVIDERS } from "../config/constants.ts";
import { stencilRoute } from "../config/providers/registry/stencil/index.ts";
import { stripClaudeSystemBillingLine } from "../utils/claudeBillingLine.ts";
import { BaseExecutor, type ExecutorLog, type ProviderCredentials } from "./base.ts";
import { getAccessToken, NO_REFRESH_NEEDED } from "../services/tokenRefresh.ts";
import { applyStreamUsageOptions } from "./streamUsageOptions.ts";

// BaseExecutor keeps all three translated payloads intact. DefaultExecutor applies
// Chat Completions rewrites (including stream_options) to native Messages bodies.
export class StencilExecutor extends BaseExecutor {
  constructor() {
    super("stencil", PROVIDERS.stencil);
  }

  async refreshCredentials(credentials: ProviderCredentials, log: ExecutorLog | null) {
    if (!credentials.refreshToken) return NO_REFRESH_NEEDED;
    return getAccessToken(this.provider, credentials, log);
  }

  buildUrl(model: string) {
    return stencilRoute(model).url;
  }

  buildHeaders(...args: Parameters<BaseExecutor["buildHeaders"]>) {
    const [credentials, stream, , model, , body] = args;
    const headers = super.buildHeaders(...args);
    if (
      this.buildUrlForBody(model ?? "", body, stream ?? true, 0, credentials) ===
      this.config.messagesUrl
    ) {
      headers["anthropic-version"] = ANTHROPIC_VERSION_HEADER;
    }
    return headers;
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ) {
    const payload = super.transformRequest(model, body, stream, credentials);
    if (!payload || typeof payload !== "object" || Array.isArray(payload)) return payload;
    const record = payload as Record<string, unknown>;
    const target = typeof record.model === "string" && record.model ? record.model : model;
    const { format } = stencilRoute(target);
    if (format === "claude") stripClaudeSystemBillingLine(record);
    return applyStreamUsageOptions(
      record,
      format === "openai" && stream && record.stream !== false,
      credentials?.providerSpecificData?.disableStreamOptions
    );
  }
}
