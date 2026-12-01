import {
  ClientInstructionsError,
  clientInstructionsId,
  clientInstructionsUpdate,
  getClientInstructions,
  MAX_CLIENT_INSTRUCTIONS_BYTES,
  updateClientInstructions,
} from "@/lib/cli-helper/clientInstructions";
import { requireCliToolsAuth } from "@/lib/api/requireCliToolsAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { ensureCliConfigWriteAllowed } from "@/shared/services/cliRuntime";
import {
  checkLocalClientOrigin,
  localClientJson,
  readLocalClientJson,
} from "../clientResourceRequest";

export const runtime = "nodejs";

const headers = { "Cache-Control": "no-store" };
const MAX_BODY_BYTES = MAX_CLIENT_INSTRUCTIONS_BYTES * 6 + 512;

function errorResponse(status: number, message: string) {
  return localClientJson({ error: message }, status);
}

function handleError(error: unknown) {
  if (error instanceof ClientInstructionsError) {
    return errorResponse(error.status, error.message);
  }
  return errorResponse(500, "Unable to access the client instructions file or its backup.");
}

export async function GET(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const params = new URL(request.url).searchParams;
  const client = clientInstructionsId.safeParse(params.get("client"));
  if (!client.success || params.size !== 1)
    return errorResponse(400, "Unknown instructions client.");
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;

  try {
    return Response.json(getClientInstructions(client.data), { headers });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: Request) {
  const locality = checkLocalClientOrigin(request);
  if (locality) return locality;
  const blocked = await requireCliToolsAuth(request, { alwaysRequireAuth: true });
  if (blocked) return blocked;
  const body = await readLocalClientJson(request, MAX_BODY_BYTES);
  if (body.error) return body.error;
  const parsed = clientInstructionsUpdate.safeParse(body.body);
  if (!parsed.success) return errorResponse(400, "Invalid client instructions request.");
  const writeGuard = ensureCliConfigWriteAllowed();
  if (writeGuard) return errorResponse(403, writeGuard);
  try {
    const result = updateClientInstructions(parsed.data);
    const context = getAuditRequestContext(request);
    logAuditEvent({
      action: `client.instructions.${parsed.data.action}`,
      target: parsed.data.client,
      resourceType: "client_instructions",
      status: "success",
      requestId: context.requestId,
      ipAddress: context.ipAddress || undefined,
    });
    return Response.json(result, { headers });
  } catch (error) {
    return handleError(error);
  }
}
