import { NextResponse } from "next/server";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { getAuditRequestContext, logAuditEvent } from "@/lib/compliance/index";
import { readSubjectFromHeaders } from "@/server/authz/assertAuth";
import {
  quarantineConnection,
  readConnectionQuarantine,
  unlockQuarantine,
} from "@/lib/db/securityQuarantine";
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
type Action = (typeof ACTIONS)[number];

function trimmed(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const text = value.trim();
  return text === "" ? undefined : text;
}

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

function failure(error: unknown) {
  // Both classes already carry the status their cause maps to, except for a connection
  // that no longer exists: the runtime reads that as "unavailable", a caller reads 404.
  if (error instanceof SecurityQuarantineError && error.code === "target_missing") {
    return NextResponse.json(
      { success: false, error: "connection not found", code: error.code },
      { status: 404 }
    );
  }
  if (error instanceof QuarantineInputError || error instanceof SecurityQuarantineError) {
    return NextResponse.json(
      { success: false, error: error.message, code: error.code },
      { status: error.status }
    );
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

  const connectionId = trimmed(new URL(request.url).searchParams.get("connectionId"));
  if (!connectionId) {
    return NextResponse.json({ success: false, error: "connectionId is required" }, { status: 400 });
  }
  // The service rejects an over-long id deeper down, where the parse error would be
  // reported as a storage failure. It is a caller mistake, so answer as one.
  if (connectionId.length > 200) {
    return NextResponse.json({ success: false, error: "connectionId is too long" }, { status: 400 });
  }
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
    return NextResponse.json({ success: false, error: "Invalid JSON body" }, { status: 400 });
  }
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return NextResponse.json({ success: false, error: "Body must be an object" }, { status: 400 });
  }
  const body = parsed as Record<string, unknown>;

  // An unrecognised action must not fall through to holding a connection.
  const action = body.action === undefined ? "hold" : body.action;
  if (typeof action !== "string" || !ACTIONS.includes(action as Action)) {
    return NextResponse.json(
      { success: false, error: `action must be one of ${ACTIONS.join(", ")}` },
      { status: 400 }
    );
  }

  const reason = trimmed(body.reason);
  if (!reason) {
    return NextResponse.json({ success: false, error: "reason is required" }, { status: 400 });
  }
  const actor = actorFromRequest(request);

  try {
    if (action === "unlock") {
      const origin = trimmed(body.origin);
      const incidentId = trimmed(body.incidentId);
      if (!origin || !incidentId) {
        return NextResponse.json(
          { success: false, error: "origin and incidentId are required" },
          { status: 400 }
        );
      }
      const result = unlockQuarantine({
        origin,
        incidentId,
        reason,
        reactivate: body.reactivate === true,
        actor,
      });
      audit(request, "released", actor, origin, {
        incidentId: result.incidentId,
        retainedLegacyRows: result.retainedLegacyRows,
        members: result.members.length,
      });
      return NextResponse.json({ success: true, result });
    }

    const connectionId = trimmed(body.connectionId);
    if (!connectionId) {
      return NextResponse.json(
        { success: false, error: "connectionId is required" },
        { status: 400 }
      );
    }
    const result = quarantineConnection({ connectionId, reason, actor });
    audit(request, "quarantined", actor, result.origin, {
      incidentId: result.incidentId,
      added: result.addedConnectionIds.length,
    });
    return NextResponse.json({ success: true, result });
  } catch (error) {
    return failure(error);
  }
}
