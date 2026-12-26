import { HTTP_STATUS, PROVIDERS } from "../config/constants.ts";
import { INFERBASE_AUTO_MODEL } from "../config/providers/registry/inferbase/index.ts";
import { errorResponse } from "../utils/error.ts";
import { BaseExecutor, type ExecuteInput, type ProviderCredentials } from "./base.ts";

export class InferbaseExecutor extends BaseExecutor {
  constructor() {
    super("inferbase", PROVIDERS.inferbase);
  }

  override transformRequest(
    model: string,
    body: unknown,
    stream: boolean,
    credentials: ProviderCredentials
  ): unknown {
    const transformed = super.transformRequest(model, body, stream, credentials);
    return transformed && typeof transformed === "object" && !Array.isArray(transformed)
      ? { ...transformed, model }
      : transformed;
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason The base executor handles transport and retry. This override only rejects unsupported models before dispatch and replaces the terminal 402 body.
   * @executorRecoveryTest tests/unit/inferbase-executor.test.ts
   */
  override async execute(input: ExecuteInput) {
    if (input.model !== INFERBASE_AUTO_MODEL) {
      return errorResponse(400, "Inferbase supports only the auto routing model in OmniRoute.");
    }

    const result = await super.execute(input);
    if (result instanceof Response || result.response.status !== HTTP_STATUS.PAYMENT_REQUIRED) {
      return result;
    }

    void result.response.body?.cancel().catch(() => undefined);
    return {
      ...result,
      response: errorResponse(
        HTTP_STATUS.PAYMENT_REQUIRED,
        "Inferbase refused the request because a plan or spending limit was reached, or credit was insufficient."
      ),
    };
  }
}
