import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  changeClientPluginLibrary,
  clientPluginLibraryRequest,
  getClientPluginLibrary,
} from "@/lib/cli-helper/clientPluginLibrary";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";

import {
  checkLocalClientOrigin,
  localClientJson as json,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(await getClientPluginLibrary());
  } catch {
    return json({ error: "Could not access the local plugin library." }, 500);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 24 * 1024);
  if (parsed.error) return parsed.error;
  const input = clientPluginLibraryRequest.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid plugin library action." }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);

  try {
    const result = await changeClientPluginLibrary(input.data);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: `cli.plugin_library.${input.data.action}`,
      target: input.data.client ?? "library",
      resourceType: "cli_config",
      status: result.results.every((item) => item.ok) ? "success" : "failure",
      details: { selected: input.data.ids.length },
      ipAddress,
      requestId,
    });
    return json(result);
  } catch {
    return json({ error: "Could not verify the plugin library action." }, 500);
  }
}
