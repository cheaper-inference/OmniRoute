import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  ClientMcpError,
  clientMcpClient,
  clientMcpMutation,
  clientMcpName,
  getClientMcpConnection,
  listClientMcp,
  mutateClientMcp,
} from "@/lib/cli-helper/clientMcp";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";

import {
  checkLocalClientOrigin,
  localClientJson as json,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

function failed(error: unknown, read: boolean) {
  if (error instanceof ClientMcpError) {
    return json({ error: error.message }, error.status);
  }
  return json(
    { error: read ? "Could not read the MCP config" : "Could not apply the MCP change" },
    500
  );
}

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const params = new URL(request.url).searchParams;
  const client = clientMcpClient.safeParse(params.get("client"));
  if (!client.success) return json({ error: "Unsupported MCP client" }, 400);
  const name = params.has("server") ? clientMcpName.safeParse(params.get("server")) : null;
  if (name && !name.success) return json({ error: "Invalid MCP server name" }, 400);
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(name ? getClientMcpConnection(client.data, name.data) : listClientMcp(client.data));
  } catch (error) {
    return failed(error, true);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 2 * 1024 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientMcpMutation.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid MCP change" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  const { ipAddress, requestId } = getAuditRequestContext(request);
  const audit = {
    action: "cli.client_mcp_change",
    target: input.data.client,
    resourceType: "cli_config",
    ipAddress,
    requestId,
    details: { action: input.data.action },
  };
  try {
    const result = mutateClientMcp(input.data);
    logAuditEvent({ ...audit, status: "success" });
    return json(result);
  } catch (error) {
    logAuditEvent({ ...audit, status: "failure" });
    return failed(error, false);
  }
}
