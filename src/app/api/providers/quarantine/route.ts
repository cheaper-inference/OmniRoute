import { NextResponse } from "next/server";
import { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { readSubjectFromHeaders } from "@/server/authz/assertAuth";
import { isValidationFailure, validateBody } from "@/shared/validation/helpers";
import {
  quarantineConnection,
  readConnectionQuarantine,
  unlockQuarantine,
} from "@/lib/db/securityQuarantine";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error";
import {
  QuarantineInputError,
  SecurityQuarantineError,
  type QuarantineActor,
} from "@omniroute/open-sse/services/securityQuarantine.ts";

// /api/providers/quarantine — hold every connection that points at one origin, and
// release them again.
//
// A compromised relay serves every account configured against it, so the operator has
// to be able to take that whole group out of rotation in one step. The group is decided
// by the server from each connection's own settings; the caller names one connection
// and never the members.

const ACTIONS = ["hold", "unlock"] as const;

/** The id bounds the storage pre-check; a longer one is a caller mistake, not a store fault. */
const CONNECTION_ID_MAX = 200;

const holdOrUnlockSchema = z.object({
  action: z.enum(ACTIONS).optional(),
  reason: z.string().trim().min(1, "reason is required"),
  connectionId: z.string().trim().min(1).max(CONNECTION_ID_MAX).optional(),
  origin: z.string().trim().min(1).optional(),
  incidentId: z.string().trim().min(1).optional(),
  reactivate: z.boolean().optional(),
});

/** The audit actor is the authenticated subject, never the credential it presented. */
function actorFromRequest(request: Request): QuarantineActor {
  const subject = readSubjectFromHeaders(request.headers);
  // A delegated key is still a key: recording it as an internal service would
  // overstate what acted.
  const kind: QuarantineActor["kind"] =
    subject.kind === "client_api_key" || subject.kind === "management_key"
      ? "api_key"
      : "dashboard";
  return { kind, id: subject.id };
}

function refusal(status: number, message: string, code?: string) {
  return NextResponse.json(
    { success: false, error: sanitizeErrorMessage(message), code },
    { status }
  );
}

function failure(error: unknown) {
  // Both classes already carry the status their cause maps to, except for a connection
  // that no longer exists: the runtime reads that as "unavailable", a caller reads 404.
  if (error instanceof SecurityQuarantineError && error.code === "target_missing") {
    return refusal(404, "connection not found", error.code);
  }
  if (error instanceof QuarantineInputError || error instanceof SecurityQuarantineError) {
    return refusal(error.status, error.message, error.code);
  }
  throw error;
}

/** Record the operator action in the compliance log next to the domain audit row. */
function audit(
  request: Request,
  action: "quarantined" | "released",
  actor: QuarantineActor,
  target: string,
  metadata: Record<string, unknown>
) {
  const context = getAuditRequestContext(request);
  logAuditEvent({
    action: `provider.credentials.${action}`,
    actor: actor.id,
    target,
    resourceType: "provider_credentials",
    status: "success",
    ipAddress: context.ipAddress || undefined,
    requestId: context.requestId,
    metadata,
  });
}

// The tier list only runs in the proxy; a direct handler call must still refuse an
// anonymous caller on an instance that never enabled login.
const AUTH = { alwaysRequireAuth: true } as const;

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request, AUTH);
  if (authError) return authError;

  const connectionId = new URL(request.url).searchParams.get("connectionId")?.trim();
  if (!connectionId) return refusal(400, "connectionId is required");
  // The service rejects an over-long id deeper down, where the parse error would be
  // reported as a storage failure. It is a caller mistake, so answer as one.
  if (connectionId.length > CONNECTION_ID_MAX) return refusal(400, "connectionId is too long");
  try {
    return NextResponse.json({ success: true, status: readConnectionQuarantine(connectionId) });
  } catch (error) {
    return failure(error);
  }
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request, AUTH);
  if (authError) return authError;

  let parsed: unknown;
  try {
    parsed = await request.json();
  } catch {
    return refusal(400, "Invalid JSON body");
  }

  const validation = validateBody(holdOrUnlockSchema, parsed);
  if (isValidationFailure(validation)) {
    return NextResponse.json({ success: false, error: validation.error }, { status: 400 });
  }
  const body = validation.data;
  // An unrecognised action must not fall through to holding a connection.
  const action = body.action ?? "hold";
  const actor = actorFromRequest(request);

  try {
    if (action === "unlock") {
      if (!body.origin || !body.incidentId) {
        return refusal(400, "origin and incidentId are required");
      }
      const result = unlockQuarantine({
        origin: body.origin,
        incidentId: body.incidentId,
        reason: body.reason,
        reactivate: body.reactivate === true,
        actor,
      });
      audit(request, "released", actor, body.origin, {
        incidentId: result.incidentId,
        retainedLegacyRows: result.retainedLegacyRows,
        members: result.members.length,
      });
      return NextResponse.json({ success: true, result });
    }

    if (!body.connectionId) return refusal(400, "connectionId is required");
    const result = quarantineConnection({
      connectionId: body.connectionId,
      reason: body.reason,
      actor,
    });
    audit(request, "quarantined", actor, result.origin, {
      incidentId: result.incidentId,
      added: result.addedConnectionIds.length,
    });
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return failure(error);
  }
}
