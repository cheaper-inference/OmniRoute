/**
 * Catch-all fallback for /api/* — issue #6424.
 *
 * Extends the /v1/* catch-all (#6405) to the whole /api/ tree. Without this
 * route, unknown paths under /api/context/*, /api/settings/*, /api/admin/*
 * (etc.) fell through to the Next.js app-router `not-found.tsx`, which
 * returned the dashboard HTML shell (~463 KB) to CLI/SDK callers instead of a
 * JSON 404. Combined with the management-auth boundary, this made an
 * "unknown route" indistinguishable from a "wrong scope" failure.
 *
 * Static / dynamic segments under /api/ take precedence over this catch-all
 * in Next.js App Router matching, so real routes are unaffected.
 */

export {
  GET,
  POST,
  PUT,
  PATCH,
  DELETE,
  HEAD,
  OPTIONS,
} from "@/app/api/v1/[...omnirouteCatchAll]/route";
