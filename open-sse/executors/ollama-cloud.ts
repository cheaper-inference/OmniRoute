import type { ExecuteInput, ExecutorExecuteResult, ProviderCredentials } from "./base.ts";
import { DefaultExecutor } from "./default.ts";
import { canUseOllamaNativeChat, toOllamaNativeChat } from "./ollamaCloudRequest.ts";

const NATIVE_CHAT_URL = "https://ollama.com/api/chat";

export class OllamaCloudExecutor extends DefaultExecutor {
  constructor() {
    super("ollama-cloud");
  }

  private usesNativeChat(body: unknown, credentials: ProviderCredentials | null): boolean {
    return !credentials?.providerSpecificData?.baseUrl && canUseOllamaNativeChat(body);
  }

  buildUrlForBody(
    model: string,
    body: unknown,
    stream: boolean,
    urlIndex = 0,
    credentials: ProviderCredentials | null = null
  ): string {
    if (this.usesNativeChat(body, credentials)) return NATIVE_CHAT_URL;
    return super.buildUrlForBody(model, body, stream, urlIndex, credentials);
  }

  transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const cleaned = super.transformRequest(model, body, stream, credentials);
    return this.usesNativeChat(body, credentials)
      ? toOllamaNativeChat(cleaned, model, stream)
      : cleaned;
  }

  buildHeaders(...args: Parameters<DefaultExecutor["buildHeaders"]>): Record<string, string> {
    const [credentials, stream, , , , body] = args;
    const headers = super.buildHeaders(...args);
    if (stream && this.usesNativeChat(body, credentials)) headers.Accept = "application/x-ndjson";
    return headers;
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason Response mapping only: every attempt, payload and retry stays in the base recovery loop (super.execute); a successful native /api/chat response is then translated to the OpenAI shape, keeping prompt_eval_cached_count as cached tokens.
   * @executorRecoveryTest tests/unit/ollama-cloud-native-chat.test.ts
   */
  async execute(input: ExecuteInput): Promise<ExecutorExecuteResult> {
    const result = await super.execute(input);
    if (result instanceof Response || result.url !== NATIVE_CHAT_URL || !result.response.ok)
      return result;
    const { fromOllamaNativeChat } = await import("./ollamaCloudResponse.ts");
    return { ...result, response: fromOllamaNativeChat(result.response, input.model) };
  }
}
