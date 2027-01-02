import { handleChat } from "@/sse/handlers/chat";
import { initTranslators } from "@omniroute/open-sse/translator/index.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { withChatAdmission } from "@/shared/middleware/withChatAdmission";
import { enforceClientApiRouteAuth } from "@/shared/utils/clientApiRouteAuth";
import {
  cancelPersistentResponse,
  parseResponsesLifecycleSubpath,
  resolveVerifiedResponseOwner,
  retrievePersistentResponse,
  steerBodySchema,
  steerPersistentResponse,
} from "@/lib/responses/persistentLifecycle";
import { filterStoredResponse } from "@/lib/responses/storedResponseFilters";

let initialized = false;

async function ensureInitialized() {
  if (!initialized) {
    await initTranslators();
    initialized = true;
    console.log("[SSE] Translators initialized for /v1/responses/*");
  }
}

export async function OPTIONS() {
  return new Response(null, {
    headers: {
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "*",
    },
  });
}

/**
 * GET /v1/responses/:id - Retrieve an owner-scoped Background or Persistent response.
 */
async function getHandler(request: Request) {
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  const parsed = parseResponsesLifecycleSubpath(request.url);
  if (parsed.kind !== "retrieve") {
    return errorResponse(404, "Response endpoint not found.");
  }

  const owner = await resolveVerifiedResponseOwner(request);
  const response = await retrievePersistentResponse(parsed.responseId, owner.ownerKeyId);
  return await filterStoredResponse(response, request);
}

/**
 * POST /v1/responses/:path* - OpenAI Responses lifecycle actions (`cancel`, `steer`)
 * and general Responses subpaths (e.g. `compact`) via native passthrough.
 */
async function postHandler(request: Request) {
  // Defense-in-depth: the authz proxy (src/proxy.ts) is the primary gate, but
  // its matcher can miss path variants (e.g. uppercase /V1/ aliases), so the
  // handler enforces authentication independently.
  const authRejection = await enforceClientApiRouteAuth(request);
  if (authRejection) return authRejection;

  const parsed = parseResponsesLifecycleSubpath(request.url);
  if (parsed.kind === "cancel") {
    const owner = await resolveVerifiedResponseOwner(request);
    const response = await cancelPersistentResponse(parsed.responseId, owner.ownerKeyId);
    return await filterStoredResponse(response, request);
  }
  if (parsed.kind === "steer") {
    const owner = await resolveVerifiedResponseOwner(request);
    let rawBody: unknown = null;
    try {
      rawBody = await request.json();
    } catch {
      return errorResponse(400, "Invalid JSON body");
    }
    const validated = steerBodySchema.safeParse(rawBody);
    if (!validated.success) {
      return errorResponse(
        400,
        "Invalid steer payload: expected non-empty `input` string or item array."
      );
    }
    const response = await steerPersistentResponse(
      parsed.responseId,
      owner.ownerKeyId,
      validated.data
    );
    return await filterStoredResponse(response, request);
  }

  await ensureInitialized();
  return await handleChat(request);
}

export const GET = getHandler;
export const POST = withChatAdmission(postHandler);
