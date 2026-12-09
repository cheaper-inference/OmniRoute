import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getRequestPeerLocality, isAuthenticated } from "@/shared/utils/apiAuth";
import {
  formatValidationMessage,
  isValidationFailure,
  validateBody,
} from "@/shared/validation/helpers";
import { getNgrokTunnelStatus, startNgrokTunnel, stopNgrokTunnel } from "@/lib/ngrokTunnel";
import { toPublicSafeTunnelError } from "@/lib/api/publicSafeTunnelError";

export const dynamic = "force-dynamic";

const actionSchema = z.object({
  action: z.enum(["enable", "disable"]),
  authToken: z.string().optional(),
});

function unauthorized() {
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}

/**
 * An authToken in the body opens the tunnel on whatever ngrok account owns that token, and
 * this route stays reachable remotely. So a body token is accepted only from the callers the
 * LOCAL_ONLY routes accept (loopback or private LAN, never through a reverse proxy); a remote
 * caller enables the tunnel with the server's NGROK_AUTHTOKEN.
 */
function refuseRemoteBodyToken(request: NextRequest, authToken: string | undefined) {
  if (!authToken?.trim() || getRequestPeerLocality(request) !== "remote") return null;
  return NextResponse.json(
    {
      error:
        "An ngrok authtoken in the request body is accepted only from this machine or its local network. Set NGROK_AUTHTOKEN on the server to enable the tunnel remotely.",
    },
    { status: 403 }
  );
}

export async function GET(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return unauthorized();
  }

  try {
    const status = await getNgrokTunnelStatus();
    return NextResponse.json(status);
  } catch (error) {
    return NextResponse.json(
      toPublicSafeTunnelError(
        error,
        "Failed to load the ngrok tunnel status.",
        "tunnels/ngrok GET"
      ),
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated(request))) {
    return unauthorized();
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const validation = validateBody(actionSchema, rawBody);
  if (isValidationFailure(validation)) {
    // validateBody() returns { success, error } — it has no `response` field, so
    // the previous `return validation.response` returned undefined and Next
    // answered with a framework 500 instead of this 400.
    return NextResponse.json({ error: formatValidationMessage(validation.error) }, { status: 400 });
  }

  const parsed = validation.data;

  if (parsed.action === "enable") {
    const refusal = refuseRemoteBodyToken(request, parsed.authToken);
    if (refusal) return refusal;
  }

  try {
    const status =
      parsed.action === "enable"
        ? await startNgrokTunnel(parsed.authToken)
        : await stopNgrokTunnel();

    return NextResponse.json({
      success: true,
      action: parsed.action,
      status,
    });
  } catch (error) {
    return NextResponse.json(
      toPublicSafeTunnelError(error, "Failed to update the ngrok tunnel.", "tunnels/ngrok POST"),
      { status: 500 }
    );
  }
}
