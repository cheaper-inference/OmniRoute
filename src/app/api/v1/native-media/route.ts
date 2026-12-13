import { z } from "zod";
import { getApiKeyRequestScope, resolveEffectiveApiKeyId } from "@/app/api/v1/_helpers/apiKeyScope";
import { isExclusiveLeaseManagedKey } from "@/sse/services/leaseContext";
import { enforceApiKeyPolicy } from "@/shared/utils/apiKeyPolicy";
import { decisionSchema } from "@/lib/nativeMedia/admission";
import { mediaGateway } from "@/lib/nativeMedia/codex";
import { readBody } from "@/lib/nativeMedia/staging";
import { mediaErrorResponse } from "@/lib/nativeMedia/errors";
import { MediaError } from "@omniroute/open-sse/handlers/chatCore/nativeMediaContract.ts";

const id = z.string().uuid();
const file = z
  .object({ mime: z.enum(["audio/mpeg", "video/mp4"]), size: z.number().int().positive() })
  .strict();
const identity = {
  sessionId: z.string().min(1).max(256),
  promptId: z.string().min(1).max(256),
  model: z.string().min(1).max(256),
  question: z.string().min(1).max(32768),
};
const operation = z.discriminatedUnion("action", [
  z
    .object({ ...identity, action: z.literal("check"), files: z.array(file).min(1).max(2) })
    .strict(),
  z
    .object({
      ...identity,
      action: z.literal("prepare"),
      decision: decisionSchema,
      files: z
        .array(
          file.extend({
            sha256: z.string().regex(/^[a-f0-9]{64}$/),
          })
        )
        .min(1)
        .max(2),
    })
    .strict(),
  z.object({ action: z.enum(["commit", "release"]), selectionId: id }).strict(),
]);
const stageHeaders = z.object({ selectionId: id, index: z.enum(["0", "1"]) });
function invalid(): never {
  throw new MediaError("invalid", "Use the installed /omni-media helper with MP3 or MP4 files.");
}
function ok(result: unknown) {
  return Response.json(result, { headers: { "cache-control": "no-store" } });
}
async function readOperation(request: Request) {
  if (
    !request.body ||
    request.headers.get("content-type")?.split(";")[0].trim() !== "application/json"
  )
    invalid();
  const chunks = [];
  const signal = AbortSignal.any([request.signal, AbortSignal.timeout(15000)]);
  for await (const chunk of readBody(request.body, 128 * 1024, signal)) chunks.push(chunk);
  try {
    return operation.parse(
      JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(Buffer.concat(chunks)))
    );
  } catch {
    invalid();
  }
}

type Operation = z.infer<typeof operation>;

function uploadHeaders(request: Request) {
  const parsed = stageHeaders.safeParse({
    selectionId: request.headers.get("x-omni-selection-id"),
    index: request.headers.get("x-omni-file-index"),
  });
  if (!parsed.success) invalid();
  return parsed.data;
}

async function requireOwner(request: Request, input: Operation | null) {
  const scope = await getApiKeyRequestScope(request);
  if (scope.rejection || !scope.apiKeyId)
    throw new MediaError("unavailable", "Use a valid OmniRoute API key.", 401);
  const policy = await enforceApiKeyPolicy(request, input && "model" in input ? input.model : null);
  if (policy.rejection)
    throw new MediaError(
      policy.rejection.status === 429 || policy.rejection.status >= 500
        ? "unavailable"
        : "unsupported",
      "Check API key permissions and limits.",
      policy.rejection.status
    );
  const owner = resolveEffectiveApiKeyId(scope, policy.apiKeyInfo);
  if (!owner || !policy.apiKeyInfo || policy.apiKeyInfo.id !== owner)
    throw new MediaError("unavailable", "Use an authenticated OmniRoute API key.", 401);
  verifyModelScope(policy.apiKeyInfo, input);
  return owner;
}
function verifyModelScope(
  key: NonNullable<Awaited<ReturnType<typeof enforceApiKeyPolicy>>["apiKeyInfo"]>,
  input: Operation | null
) {
  const { allowedEndpoints, forcedModel } = key;
  if (input?.action !== "release" && isExclusiveLeaseManagedKey(key))
    throw new MediaError("unsupported", "Exclusive lease keys cannot use original media.", 403);
  if (allowedEndpoints?.length && !allowedEndpoints.includes("chat"))
    throw new MediaError("unsupported", "This API key also needs Messages access.", 403);
  if (input && "model" in input && forcedModel && input.model !== forcedModel)
    throw new MediaError("unsupported", "Select the exact model required by the API key.", 403);
}

async function handle(request: Request) {
  try {
    if (request.method === "PUT") {
      const { selectionId, index } = uploadHeaders(request);
      const owner = await requireOwner(request, null);
      await mediaGateway.stage(owner, selectionId, Number(index), request);
      return ok({ selectionId });
    }
    const input = await readOperation(request);
    const owner = await requireOwner(request, input);
    if (input.action === "check") return ok(await mediaGateway.check(owner, request, input));
    if (input.action === "prepare") return ok(await mediaGateway.prepare(owner, request, input));
    if (input.action === "commit") await mediaGateway.commit(owner, input.selectionId, request);
    else await mediaGateway.release(owner, input.selectionId);
    return ok({ selectionId: input.selectionId });
  } catch (error) {
    return mediaErrorResponse(error);
  }
}

export async function POST(request: Request) {
  return handle(request);
}
export async function PUT(request: Request) {
  return handle(request);
}
