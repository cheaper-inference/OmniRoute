import type { ExecuteInput } from "./base.ts";
import { DefaultExecutor } from "./default.ts";
import { MODAL_BASE_URL_REQUIRED } from "../config/modalBaseUrl.ts";
import { buildErrorBody } from "../utils/error.ts";

/** Sends requests to the Modal app of the connection. Without its address nothing is sent. */
export class ModalExecutor extends DefaultExecutor {
  constructor() {
    super("modal");
  }

  /**
   * @executorRecovery native
   * @executorRecoveryReason A connection with a Base URL delegates to the base recovery loop unchanged; one without it is refused before any payload is built or sent, so no recovery kind of the base loop can apply to it.
   * @executorRecoveryTest tests/unit/modal-executor-base-url.test.ts
   */
  async execute(input: ExecuteInput) {
    const baseUrl = input.credentials?.providerSpecificData?.baseUrl;
    if (typeof baseUrl === "string" && baseUrl.trim()) return super.execute(input);

    // A 400 is not a provider failure: no account cooldown and no circuit breaker.
    return {
      response: Response.json(buildErrorBody(400, MODAL_BASE_URL_REQUIRED), { status: 400 }),
      url: "",
      headers: {},
      transformedBody: input.body,
    };
  }
}
