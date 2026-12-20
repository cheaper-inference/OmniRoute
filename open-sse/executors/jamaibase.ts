import { PROVIDERS } from "../config/constants.ts";
import { buildJamaiBaseProjectHeaders } from "../config/providers/registry/jamaibase/index.ts";
import { createErrorResult, parseUpstreamError } from "../utils/error.ts";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";

export class JamaiBaseExecutor extends BaseExecutor {
  constructor() {
    super("jamaibase", PROVIDERS.jamaibase);
  }

  override buildHeaders(credentials: ProviderCredentials, stream = true): Record<string, string> {
    return {
      ...super.buildHeaders(credentials, stream),
      ...buildJamaiBaseProjectHeaders(credentials.providerSpecificData?.projectId),
    };
  }

  override transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const transformed = super.transformRequest(model, body, stream, credentials);
    if (!transformed || typeof transformed !== "object" || Array.isArray(transformed)) {
      return transformed;
    }
    const request: Record<string, unknown> = { ...transformed, model, stream };
    delete request.response_format;
    return request;
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason The base executor handles transport and retries. Only the final upstream error body is replaced.
   * @executorRecoveryTest tests/unit/jamaibase-executor.test.ts
   */
  override async execute(input: ExecuteInput) {
    const result = await super.execute(input);
    if (result instanceof Response || result.response.status < 400) return result;

    // JamAI Base can echo request headers and exception details in its error envelope.
    const { statusCode, message, retryAfterMs } = await parseUpstreamError(
      result.response,
      this.provider
    );
    return {
      ...result,
      response: createErrorResult(
        statusCode,
        typeof message === "string" ? message : "",
        retryAfterMs
      ).response,
    };
  }
}
