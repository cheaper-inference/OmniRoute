import { createHash, timingSafeEqual } from "node:crypto";
import {
  OPTIONS as chatCompletionsOptions,
  POST as chatCompletionsPost,
} from "@/app/api/v1/chat/completions/handler";
import { OPTIONS as messagesOptions, POST as messagesPost } from "@/app/api/v1/messages/handler";
import {
  GET as modelsGet,
  HEAD as modelsHead,
  OPTIONS as modelsOptions,
} from "@/app/api/v1/models/handler";
import { classifyRoute } from "@/server/authz/classify";
import {
  AUTHZ_HEADER_AUTH_ID,
  AUTHZ_HEADER_AUTH_KIND,
  AUTHZ_HEADER_AUTH_LABEL,
  AUTHZ_HEADER_AUTH_SCOPES,
  AUTHZ_HEADER_REQUEST_ID,
} from "@/server/authz/headers";
import { clientApiPolicy } from "@/server/authz/policies/clientApi";

const V1_FALLBACK_SECRET_HEADER = "x-omniroute-v1-fallback-secret";
const V1_FALLBACK_GO_HEADER = "x-omniroute-go-fallback";

function hasValidFallbackSecret(request: Request): boolean {
  const expected = process.env.OMNIROUTE_V1_FALLBACK_SECRET || "";
  if (!expected) return false;
  const provided = request.headers.get(V1_FALLBACK_SECRET_HEADER) ?? "";
  if (!provided) return false;
  const expectedHash = createHash("sha256").update(expected).digest();
  const providedHash = createHash("sha256").update(provided).digest();
  return timingSafeEqual(expectedHash, providedHash);
}

function normalizeFallbackPath(segments?: string[]): string {
  if (!Array.isArray(segments)) return "";
  return segments
    .map((segment) => segment.trim())
    .filter(Boolean)
    .join("/");
}

function methodNotAllowed(allowed: string[]): Response {
  return Response.json(
    {
      error: {
        message: "Method not allowed",
        type: "invalid_request_error",
        code: "method_not_allowed",
      },
    },
    {
      status: 405,
      headers: { Allow: allowed.join(", ") },
    }
  );
}

async function buildForwardedV1Request(request: Request, routePath: string): Promise<Request> {
  const inUrl = new URL(request.url, "http://127.0.0.1");
  const rewrittenUrl = new URL(`/api/v1/${routePath}${inUrl.search}`, inUrl.origin);
  const headers = new Headers(request.headers);

  headers.delete(V1_FALLBACK_SECRET_HEADER);
  headers.delete(V1_FALLBACK_GO_HEADER);
  if (
    headers.get(AUTHZ_HEADER_AUTH_KIND) === "management_key" &&
    headers.get(AUTHZ_HEADER_AUTH_ID) === "v1-fallback"
  ) {
    headers.delete(AUTHZ_HEADER_AUTH_KIND);
    headers.delete(AUTHZ_HEADER_AUTH_ID);
    headers.delete(AUTHZ_HEADER_AUTH_LABEL);
    headers.delete(AUTHZ_HEADER_AUTH_SCOPES);
  }

  const probeReq = new Request(rewrittenUrl.toString(), {
    method: request.method,
    headers,
  });
  const outcome = await clientApiPolicy.evaluate({
    request: probeReq,
    classification: classifyRoute(rewrittenUrl.pathname, request.method),
    requestId: headers.get(AUTHZ_HEADER_REQUEST_ID) ?? "v1-fallback-reauth",
  });
  if (outcome.allow && outcome.subject.kind === "sso_user") {
    headers.set(AUTHZ_HEADER_AUTH_KIND, "sso_user");
    headers.set(AUTHZ_HEADER_AUTH_ID, outcome.subject.id);
    if (outcome.subject.label) {
      headers.set(AUTHZ_HEADER_AUTH_LABEL, outcome.subject.label);
    }
    if (outcome.subject.scopes && outcome.subject.scopes.length > 0) {
      headers.set(AUTHZ_HEADER_AUTH_SCOPES, outcome.subject.scopes.join(","));
    }
  }

  const method = request.method.toUpperCase();
  const init: RequestInit & { duplex?: "half" } = {
    method: request.method,
    headers,
    signal: request.signal,
  };
  if (request.body && method !== "GET" && method !== "HEAD") {
    init.body = request.body;
    init.duplex = "half";
  }

  return new Request(rewrittenUrl.toString(), init);
}

type RouteContext = { params: Promise<{ path?: string[] }> };

async function dispatchFallback(request: Request, context: RouteContext): Promise<Response> {
  if (!hasValidFallbackSecret(request)) {
    return Response.json(
      {
        error: {
          message: "Unauthorized internal fallback request",
          type: "authentication_error",
          code: "unauthorized",
        },
      },
      { status: 401 }
    );
  }

  const resolvedParams = await context.params;
  const routePath = normalizeFallbackPath(resolvedParams?.path);
  const method = request.method.toUpperCase();

  switch (routePath) {
    case "chat/completions": {
      if (method === "POST") {
        return chatCompletionsPost(await buildForwardedV1Request(request, routePath));
      }
      if (method === "OPTIONS") return chatCompletionsOptions();
      return methodNotAllowed(["POST", "OPTIONS"]);
    }
    case "messages": {
      if (method === "POST") {
        return messagesPost(await buildForwardedV1Request(request, routePath), resolvedParams);
      }
      if (method === "OPTIONS") return messagesOptions();
      return methodNotAllowed(["POST", "OPTIONS"]);
    }
    case "models": {
      if (method === "GET") {
        return modelsGet(await buildForwardedV1Request(request, routePath));
      }
      if (method === "HEAD") return modelsHead();
      if (method === "OPTIONS") return modelsOptions();
      return methodNotAllowed(["GET", "HEAD", "OPTIONS"]);
    }
    default: {
      return Response.json(
        {
          error: {
            message: "Unknown fallback route",
            type: "not_found",
            code: "unknown_route",
          },
        },
        { status: 404 }
      );
    }
  }
}

export async function GET(request: Request, context: RouteContext) {
  return dispatchFallback(request, context);
}

export async function POST(request: Request, context: RouteContext) {
  return dispatchFallback(request, context);
}

export async function HEAD(request: Request, context: RouteContext) {
  return dispatchFallback(request, context);
}

export async function OPTIONS(request: Request, context: RouteContext) {
  return dispatchFallback(request, context);
}
