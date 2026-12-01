import { isLocalRequestAllowed } from "@/lib/security/localEndpoints";
import { AUTHZ_HEADER_PEER_LOCALITY } from "@/server/authz/headers";
import {
  readRequestBodyWithLimit,
  RequestBodyTooLargeError,
} from "@/shared/middleware/bodySizeGuard";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";

export function localClientJson(body: unknown, status = 200) {
  if (
    status >= 400 &&
    body &&
    typeof body === "object" &&
    "error" in body &&
    typeof body.error === "string"
  ) {
    body = { ...body, error: sanitizeErrorMessage(body.error) };
  }
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export function checkLocalClientOrigin(request: Request): Response | null {
  // The authz pipeline replaces this header with its verified socket-peer verdict.
  const locality = request.headers.get(AUTHZ_HEADER_PEER_LOCALITY);
  const local =
    locality !== null || process.env.NODE_ENV === "production"
      ? locality === "loopback"
      : isLocalRequestAllowed().allowed;
  if (!local)
    return localClientJson({ error: "Client management requires a local connection." }, 403);

  const origin = request.headers.get("origin");
  const site = request.headers.get("sec-fetch-site");
  const url = new URL(request.url);
  const host = request.headers.get("host") ?? url.host;
  if ((origin && origin !== `${url.protocol}//${host}`) || (site && site !== "same-origin")) {
    return localClientJson({ error: "Client management requires a same-origin request." }, 403);
  }
  return null;
}

export async function readLocalClientJson(request: Request, limit: number) {
  const mediaType = request.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase();
  if (mediaType !== "application/json" || !request.body) {
    return { error: localClientJson({ error: "Expected an application/json body" }, 415) };
  }
  try {
    const bytes = await readRequestBodyWithLimit(request, limit);
    const body: unknown = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
    return { body };
  } catch (error) {
    return {
      error:
        error instanceof RequestBodyTooLargeError
          ? localClientJson({ error: "Request body exceeds the size limit" }, 413)
          : localClientJson({ error: "Malformed JSON body" }, 400),
    };
  }
}
