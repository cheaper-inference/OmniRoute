import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import type { ToolStageOutcome } from "@/lib/guardrails/inboundToolGuard/toolStage";
import * as log from "../../utils/logger";
import { logHandlerRejection, type AdmissionRejectionLogEntry } from "../admissionRejectionLog";

export function rejectInboundToolCall(
  outcome: ToolStageOutcome,
  entry: AdmissionRejectionLogEntry
) {
  log.warn("GUARDRAIL", "Request blocked at the tool stage", {
    guardrail: outcome.guardrail,
    message: outcome.message,
  });
  return logHandlerRejection(
    errorResponse(
      HTTP_STATUS.BAD_REQUEST,
      outcome.message || "Request rejected: a tool call in this request was refused"
    ),
    entry
  );
}
