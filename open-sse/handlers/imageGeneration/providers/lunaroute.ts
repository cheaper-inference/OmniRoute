import { sanitizeErrorMessage } from "../../../utils/error.ts";
import { rememberImageDispatchFallbackClassification } from "../fallbackClassification.ts";

export const LUNAROUTE_IMAGE_UPLOAD_URL = "https://gw.lunaroute.com/v1/images/uploads";
export const LUNAROUTE_IMAGE_EDIT_URL = "https://gw.lunaroute.com/v1/images/edits";
export const LUNAROUTE_MAX_EDIT_REFERENCES = 4;

interface LunaRouteImageReference {
  bytes: Buffer;
  mime: string;
}

interface LunaRouteImageCredentials {
  apiKey?: string | null;
  accessToken?: string | null;
}

interface LunaRouteImageEditOptions {
  model: string;
  prompt: string;
  images: LunaRouteImageReference[];
  credentials?: LunaRouteImageCredentials | null;
  size?: string | null;
  responseFormat?: string | null;
  options?: Record<string, unknown>;
  signal?: AbortSignal | null;
}

type LunaRouteImageEditResult =
  | { success: true; data: unknown }
  | { success: false; status: number; error: string; submissionState?: "not-submitted" };

/** Build the authenticated content headers required by LunaRoute's image endpoints. */
function bearerHeaders(token: string, contentType: string): Record<string, string> {
  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": contentType,
  };
}

/** Extract a safe, user-facing error message from a failed LunaRoute response. */
function upstreamError(text: string, fallback: string): string {
  if (!text) return fallback;
  try {
    const parsed = JSON.parse(text) as {
      error?: string | { message?: string };
      message?: string;
    };
    const message =
      typeof parsed.error === "string"
        ? parsed.error
        : typeof parsed.error?.message === "string"
          ? parsed.error.message
          : typeof parsed.message === "string"
            ? parsed.message
            : fallback;
    return sanitizeErrorMessage(message);
  } catch {
    return sanitizeErrorMessage(text);
  }
}

/** Preserve the public error string while retaining raw diagnostic verdict privately. */
async function upstreamFailure(response: Response, fallback: string) {
  const text = await response.text().catch(() => "");
  return rememberImageDispatchFallbackClassification(
    { success: false as const, status: response.status, error: upstreamError(text, fallback) },
    text
  );
}

/**
 * A rejected fetch (connection reset, DNS, abort) becomes a classified failure result so the
 * image combo loop can fall back to the next target instead of aborting the request.
 */
function transportFailure(
  error: unknown,
  signal: AbortSignal | null | undefined,
  label: string
): { status: number; error: string } {
  if (signal?.aborted) return { status: 499, error: `${label} cancelled` };
  const message = error instanceof Error ? error.message : String(error);
  const timedOut = (error as { name?: unknown } | null)?.name === "AbortError";
  return {
    status: timedOut ? 504 : 502,
    error: `${label} failed: ${sanitizeErrorMessage(message || "request failed")}`,
  };
}

/** Upload one source image and return the LunaRoute-owned image id. */
async function uploadImage(
  image: LunaRouteImageReference,
  token: string,
  signal?: AbortSignal | null
): Promise<{ id: string } | Extract<LunaRouteImageEditResult, { success: false }>> {
  let response: Response;
  try {
    response = await fetch(LUNAROUTE_IMAGE_UPLOAD_URL, {
      method: "POST",
      headers: bearerHeaders(token, image.mime || "application/octet-stream"),
      body: new Uint8Array(image.bytes),
      signal: signal ?? undefined,
    });
  } catch (error) {
    return { success: false, ...transportFailure(error, signal, "LunaRoute image upload") };
  }
  if (!response.ok) {
    return upstreamFailure(response, "LunaRoute image upload failed");
  }

  const payload = (await response.json().catch(() => null)) as { id?: unknown } | null;
  if (typeof payload?.id !== "string" || !payload.id) {
    return { success: false, status: 502, error: "LunaRoute image upload returned no image id" };
  }
  return { id: payload.id };
}

/** Serialize the edit request with the uploaded IDs and supported options. */
function buildEditBody(input: LunaRouteImageEditOptions, imageIds: string[]) {
  const passthrough = input.options ?? {};
  const body: Record<string, unknown> = {
    model: input.model,
    prompt: input.prompt,
    image_ids: imageIds,
  };
  for (const field of ["steps", "guidance", "negative_prompt", "seed", "output_format"] as const) {
    if (passthrough[field] !== undefined) body[field] = passthrough[field];
  }
  if (input.size) body.size = input.size;
  if (input.responseFormat) body.response_format = input.responseFormat;
  return body;
}

/**
 * Execute LunaRoute's stateful edit contract: upload every source image first,
 * then submit the returned ids to `/v1/images/edits`.
 */
export async function handleLunaRouteImageEdit(
  input: LunaRouteImageEditOptions
): Promise<LunaRouteImageEditResult> {
  const token = input.credentials?.apiKey || input.credentials?.accessToken;
  if (!token) {
    return {
      success: false,
      status: 401,
      error: "Missing LunaRoute API key",
      submissionState: "not-submitted",
    };
  }
  if (input.images.length === 0) {
    return { success: false, status: 400, error: "LunaRoute image edit requires an image" };
  }
  if (input.images.length > LUNAROUTE_MAX_EDIT_REFERENCES) {
    return {
      success: false,
      status: 400,
      error: `LunaRoute image edit supports at most ${LUNAROUTE_MAX_EDIT_REFERENCES} reference images`,
    };
  }

  const imageIds: string[] = [];
  for (const image of input.images) {
    const uploaded = await uploadImage(image, token, input.signal);
    if (!("id" in uploaded)) return uploaded;
    imageIds.push(uploaded.id);
  }

  let response: Response;
  try {
    response = await fetch(LUNAROUTE_IMAGE_EDIT_URL, {
      method: "POST",
      headers: bearerHeaders(token, "application/json"),
      body: JSON.stringify(buildEditBody(input, imageIds)),
      signal: input.signal ?? undefined,
    });
  } catch (error) {
    return { success: false, ...transportFailure(error, input.signal, "LunaRoute image edit") };
  }
  if (!response.ok) {
    return upstreamFailure(response, "LunaRoute image edit failed");
  }

  const data = await response.json().catch(() => null);
  if (data === null) {
    return { success: false, status: 502, error: "LunaRoute image edit returned invalid JSON" };
  }
  return { success: true, data };
}
