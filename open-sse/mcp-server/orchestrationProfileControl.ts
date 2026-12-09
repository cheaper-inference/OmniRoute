import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { z } from "zod";
import { hasMcpHttpAuthContext } from "./httpAuthContext.ts";
import { logToolCall } from "./audit.ts";
import { toSafeMcpErrorMessage } from "./errorMessage.ts";
import { recordToolScopes } from "./scopeToolsList.ts";
import {
  orchestrationBindSessionTool,
  orchestrationCancelScopeTool,
  orchestrationGetActivityTool,
  orchestrationGetProfileTool,
  orchestrationPatchProfileTool,
} from "./schemas/orchestrationProfiles.ts";

type Caller = Readonly<{ clientId: string; token: string; scopes: readonly string[] }>;
type Extra = { authInfo?: Caller };
type Tool =
  | typeof orchestrationGetProfileTool
  | typeof orchestrationPatchProfileTool
  | typeof orchestrationBindSessionTool
  | typeof orchestrationGetActivityTool
  | typeof orchestrationCancelScopeTool;
type Handler<T extends Tool> = (
  args: z.infer<T["inputSchema"]>,
  caller: Caller
) => Promise<z.infer<T["outputSchema"]>>;

export type McpOrchestrationControl = {
  getProfile: Handler<typeof orchestrationGetProfileTool>;
  patchProfile: Handler<typeof orchestrationPatchProfileTool>;
  bindSession: Handler<typeof orchestrationBindSessionTool>;
  getActivity: Handler<typeof orchestrationGetActivityTool>;
  cancelScope: Handler<typeof orchestrationCancelScopeTool>;
};

export class McpOrchestrationControlError extends Error {
  constructor(
    readonly code: string,
    message: string,
    readonly currentRevision?: number
  ) {
    super(message);
    this.name = "McpOrchestrationControlError";
  }
}

function denied(extra: Extra, requiredScope: string): boolean {
  const caller = extra.authInfo;
  return (
    !hasMcpHttpAuthContext() ||
    !caller?.clientId ||
    !caller.token ||
    !caller.scopes.includes(requiredScope)
  );
}

function errorResult(error: unknown) {
  const fallback = "The orchestration control operation is unavailable.";
  const safe =
    error instanceof McpOrchestrationControlError
      ? {
          code: error.code,
          message: toSafeMcpErrorMessage(error, fallback),
          currentRevision: error.currentRevision,
        }
      : { code: "orchestration_control_unavailable", message: fallback };
  return {
    isError: true,
    content: [{ type: "text" as const, text: JSON.stringify(safe) }],
  };
}

function register<Input, Output extends Record<string, unknown>>(
  server: McpServer,
  tool: Readonly<{
    name: string;
    description: string;
    inputSchema: z.ZodType<Input> & { shape: z.ZodRawShape };
    outputSchema: z.ZodType<Output>;
    scopes: readonly [string];
  }>,
  handler: (args: Input, caller: Caller) => Promise<Output>
): void {
  recordToolScopes(tool.name, tool.scopes);
  server.registerTool(
    tool.name,
    { description: tool.description, inputSchema: tool.inputSchema.shape },
    async (raw: unknown, extra: Extra) => {
      const started = Date.now();
      if (denied(extra, tool.scopes[0]) || !extra.authInfo) {
        await logToolCall(tool.name, {}, null, Date.now() - started, false, "scope_denied");
        return errorResult(
          new McpOrchestrationControlError(
            "scope_denied",
            "This tool requires its own scope on an authenticated OmniRoute API key."
          )
        );
      }
      const input = tool.inputSchema.safeParse(raw);
      if (!input.success) {
        return errorResult(
          new McpOrchestrationControlError(
            "invalid_arguments",
            "Invalid orchestration control arguments."
          )
        );
      }
      try {
        const output = tool.outputSchema.parse(await handler(input.data, extra.authInfo));
        await logToolCall(tool.name, {}, null, Date.now() - started, true);
        return {
          content: [{ type: "text" as const, text: JSON.stringify(output) }],
          structuredContent: output,
        };
      } catch (error) {
        await logToolCall(
          tool.name,
          {},
          null,
          Date.now() - started,
          false,
          "orchestration_control_error"
        );
        return errorResult(error);
      }
    }
  );
}

export function registerOrchestrationProfileControl(
  server: McpServer,
  control: McpOrchestrationControl
): void {
  register(server, orchestrationGetProfileTool, control.getProfile);
  register(server, orchestrationPatchProfileTool, control.patchProfile);
  register(server, orchestrationBindSessionTool, control.bindSession);
  register(server, orchestrationGetActivityTool, control.getActivity);
  register(server, orchestrationCancelScopeTool, control.cancelScope);
}
