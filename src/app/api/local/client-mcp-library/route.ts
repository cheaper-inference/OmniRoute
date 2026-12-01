import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import { ClientMcpError } from "@/lib/cli-helper/clientMcp";
import {
  changeClientMcpLibrary,
  clientMcpLibraryRequest,
  getClientMcpLibrary,
} from "@/lib/cli-helper/clientMcpLibrary";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";

import {
  checkLocalClientOrigin,
  localClientJson as json,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

function failure(error: unknown) {
  if (error instanceof ClientMcpError) return json({ error: error.message }, error.status);
  return json({ error: "Could not access the local MCP library" }, 500);
}

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(getClientMcpLibrary());
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 128 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientMcpLibraryRequest.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid MCP library action" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  try {
    const result = changeClientMcpLibrary(input.data);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: `cli.mcp_library.${input.data.action}`,
      target: input.data.client ?? "library",
      resourceType: "cli_config",
      status: result.results.every((entry) => entry.ok) ? "success" : "failure",
      details: { selected: input.data.ids.length },
      ipAddress,
      requestId,
    });
    return json(result);
  } catch (error) {
    return failure(error);
  }
}
