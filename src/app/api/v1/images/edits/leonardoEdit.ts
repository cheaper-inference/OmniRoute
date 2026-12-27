import { handleLeonardoImageGeneration } from "@omniroute/open-sse/handlers/imageGeneration/providers/leonardo.ts";
import {
  matchesLeonardoImageReference,
  readLeonardoImageReference,
} from "@omniroute/open-sse/handlers/imageGeneration/leonardoImageReference.ts";
import type {
  parseImageModel,
  getImageProvider,
} from "@omniroute/open-sse/config/imageRegistry.ts";
import { errorResponse } from "@omniroute/open-sse/utils/error.ts";
import { HTTP_STATUS } from "@omniroute/open-sse/config/constants.ts";
import { clearRecoveredProviderState } from "@/sse/services/auth";
import { runImageRequestWithAccounting } from "@/lib/usage/imageRequestAccounting";
import { editSuccessResponse } from "@/lib/images/editCost";
import * as log from "@/sse/utils/logger";
import { toJsonErrorPayload } from "@/shared/utils/upstreamError";
import {
  jsonResponse,
  editAccounting,
  imageEditPreflight,
  type EditAccountingBase,
} from "./editRequestHelpers.ts";
import type { EditInput } from "./editInput.ts";

/** #18671 / #18798: upload a file, or reuse a generated image on its original account. */
export async function handleLeonardoEditRequest({
  parsed,
  providerConfig,
  allowedConnections,
  resolvedModel,
  imageRef,
  apiKeyId,
  prompt,
  size,
  images,
  accounting,
}: {
  parsed: ReturnType<typeof parseImageModel>;
  providerConfig: NonNullable<ReturnType<typeof getImageProvider>>;
  allowedConnections: string[] | null;
  resolvedModel: string;
  imageRef: unknown;
  apiKeyId: string | null;
  prompt: string;
  size: string | null;
  images: EditInput["images"];
  accounting: EditAccountingBase;
}): Promise<Response> {
  const invalidRef = () =>
    errorResponse(HTTP_STATUS.BAD_REQUEST, "image_ref is invalid or unavailable for this request");
  const reference =
    imageRef === undefined ? null : await readLeonardoImageReference(imageRef, apiKeyId);
  if (
    imageRef !== undefined &&
    (!reference || (allowedConnections && !allowedConnections.includes(reference.connectionId)))
  ) {
    return invalidRef();
  }
  // Narrow the normal, quota-checked selection. Never force, probe or fall back to another account.
  const preflight = await imageEditPreflight(
    parsed.provider,
    reference ? [reference.connectionId] : allowedConnections,
    resolvedModel
  );
  if (preflight instanceof Response) {
    return reference && preflight.status === HTTP_STATUS.UNAUTHORIZED ? invalidRef() : preflight;
  }
  if (reference && !matchesLeonardoImageReference(reference, preflight.credentials)) {
    return invalidRef();
  }
  const result = await runImageRequestWithAccounting(
    editAccounting(accounting, parsed.provider, parsed.model, preflight.credentials),
    (requestApiKeyId) =>
      handleLeonardoImageGeneration({
        provider: parsed.provider,
        model: parsed.model,
        providerConfig,
        body: { prompt, size: size ?? undefined },
        credentials: preflight.credentials,
        log,
        initImage: reference ? null : (images[0] ?? null),
        initGenerationImageId: reference?.imageId ?? null,
        requestApiKeyId,
      })
  );
  if (result.success) {
    await clearRecoveredProviderState(preflight.credentials);
    return editSuccessResponse(accounting, parsed.provider, parsed.model, result.data);
  }
  return jsonResponse(
    toJsonErrorPayload(result.error, "Image edit provider error"),
    result.status ?? HTTP_STATUS.BAD_GATEWAY
  );
}
