import { isRegisteredFeatureFlagEnabled } from "../utils/registeredFeatureFlag.ts";
import { buildOllamaChatUrl } from "../../src/lib/providerModels/ollamaCapabilities.ts";
import type { ExecuteInput, ExecutorExecuteResult, ProviderCredentials } from "./base.ts";
import { DefaultExecutor } from "./default.ts";
import { canUseOllamaLocalNativeChat, toOllamaLocalNativeChat } from "./ollamaLocalRequest.ts";

const FLAG = "OLLAMA_NATIVE_CHAT_ENABLED";

/**
 * ollama-local over Ollama's native /api/chat, behind the default-off OLLAMA_NATIVE_CHAT_ENABLED
 * flag. Ollama's /v1 endpoint has no num_ctx field and silently truncates a long prompt; the
 * native endpoint takes options.num_ctx. With the flag off, or for a request the native mapper
 * cannot carry, every method is the DefaultExecutor one.
 */
export class OllamaLocalExecutor extends DefaultExecutor {
  constructor() {
    super("ollama-local");
  }

  /** The native chat URL, or null when this request stays on /v1/chat/completions. */
  private nativeUrl(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials | null
  ): string | null {
    if (!isRegisteredFeatureFlagEnabled(FLAG) || !canUseOllamaLocalNativeChat(body)) return null;
    const compatUrl = super.buildUrl(model, stream, 0, credentials);
    const url = buildOllamaChatUrl(compatUrl);
    return url === compatUrl ? null : url;
  }

  buildUrlForBody(
    model: string,
    body: unknown,
    stream: boolean,
    urlIndex = 0,
    credentials: ProviderCredentials | null = null
  ): string {
    return (
      this.nativeUrl(model, body, stream, credentials) ??
      super.buildUrlForBody(model, body, stream, urlIndex, credentials)
    );
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const cleaned = super.transformRequest(model, body, stream, credentials);
    return this.nativeUrl(model, body, stream, credentials)
      ? toOllamaLocalNativeChat(cleaned, model, stream)
      : cleaned;
  }

  buildHeaders(...args: Parameters<DefaultExecutor["buildHeaders"]>): Record<string, string> {
    const [credentials, stream, , model, , body] = args;
    const headers = super.buildHeaders(...args);
    if (stream && this.nativeUrl(model ?? "", body, stream, credentials)) {
      headers.Accept = "application/x-ndjson";
    }
    return headers;
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason Response mapping only: every attempt, payload and retry stays in the base recovery loop (super.execute); a successful native /api/chat response is then translated to the OpenAI shape.
   * @executorRecoveryTest tests/unit/ollama-local-native-chat.test.ts
   */
  async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const result = await super.execute(input);
    if (result instanceof Response || !result.response.ok) return result;
    const compatUrl = super.buildUrl(input.model, input.stream, 0, input.credentials);
    if (!result.url || result.url === compatUrl || result.url !== buildOllamaChatUrl(compatUrl)) {
      return result;
    }
    const { fromOllamaNativeChat } = await import("./ollamaCloudResponse.ts");
    return { ...result, response: fromOllamaNativeChat(result.response, input.model) };
  }
}
