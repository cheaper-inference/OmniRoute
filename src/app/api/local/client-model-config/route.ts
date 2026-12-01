import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import {
  getModelConfig,
  modelConfigChange,
  modelConfigClient,
  ModelConfigError,
  updateModelConfig,
} from "@/lib/cli-helper/clientModelConfig";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";

import {
  checkLocalClientOrigin,
  localClientJson as json,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

function failure(error: unknown) {
  if (error instanceof ModelConfigError) return json({ error: error.message }, error.status);
  return json({ error: "Could not process the native model config" }, 500);
}

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const client = modelConfigClient.safeParse(new URL(request.url).searchParams.get("client"));
  if (!client.success) return json({ error: "Unsupported client" }, 400);
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  try {
    return json(getModelConfig(client.data));
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const parsed = await readLocalClientJson(request, 256 * 1024);
  if (parsed.error) return parsed.error;
  const input = modelConfigChange.safeParse(parsed.body);
  if (!input.success) return json({ error: "Invalid model config change" }, 400);
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return json({ error: writeGuard }, 403);
  try {
    const result = updateModelConfig(input.data);
    const { ipAddress, requestId } = getAuditRequestContext(request);
    logAuditEvent({
      action: `client.models.${input.data.action}`,
      target: input.data.client,
      resourceType: "client_config",
      ipAddress,
      requestId,
      status: "success",
    });
    return json(result);
  } catch (error) {
    return failure(error);
  }
}
