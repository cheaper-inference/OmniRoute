import { NextResponse } from "next/server";
import { z } from "zod";
import { requireManagementAuth } from "@/lib/api/requireManagementAuth";
import { sanitizeErrorMessage } from "@omniroute/open-sse/utils/error.ts";
import {
  CodexResetCreditError,
  consumeCodexResetCredit,
  listCodexResetCredits,
} from "@/lib/usage/codexResetCredits";
import {
  GrokResetCreditError,
  consumeGrokResetCredit,
  listGrokResetCredits,
} from "@/lib/usage/grokResetCredits";
import {
  ClaudeResetCreditError,
  consumeClaudeResetCredit,
  listClaudeResetCredits,
} from "@/lib/usage/claudeResetCredits";
import { getProviderConnectionById } from "@/lib/db/providers";
import { isConnectionUnavailableToAuxiliaryActivity } from "@/lib/exclusiveLeaseIsolation";
import { redeemCodexAppServerResetCredit } from "@/lib/usage/codexAppServerReset";
import {
  CodexAppServerQuotaError,
  isCodexAppServerQuotaConnection,
  listCodexAppServerResetCredits,
} from "@omniroute/open-sse/services/usage/codexAppServer.ts";

const ConnectionIdSchema = z.string().trim().min(1).max(256);

const CodexResetCreditBodySchema = z.object({
  connectionId: ConnectionIdSchema,
  idempotencyKey: z.string().trim().min(1).max(256),
  creditId: z.string().trim().min(1).max(512).optional(),
});

function isResetCreditError(
  error: unknown
): error is
  CodexResetCreditError | GrokResetCreditError | ClaudeResetCreditError | CodexAppServerQuotaError {
  return (
    error instanceof CodexResetCreditError ||
    error instanceof GrokResetCreditError ||
    error instanceof ClaudeResetCreditError ||
    error instanceof CodexAppServerQuotaError
  );
}

function buildErrorResponse(error: unknown) {
  const status = isResetCreditError(error) ? error.status : 500;
  const code = isResetCreditError(error) ? error.code : "reset_credit_failed";
  const message = isResetCreditError(error)
    ? sanitizeErrorMessage(error.message) || "Reset-credit request failed."
    : "Reset-credit request failed.";
  if (error instanceof CodexAppServerQuotaError) {
    console.error("[API] /api/usage/codex-reset-credit error:", code, message);
    return NextResponse.json(
      {
        ok: false,
        code,
        error: message,
        usage: error.usage,
        appServerCacheFloorAt: error.usage?.fetchedAt,
      },
      { status }
    );
  }
  console.error("[API] /api/usage/codex-reset-credit error:", error);
  return NextResponse.json({ ok: false, code, error: message }, { status });
}

function unsupportedResetCreditProvider(provider: string | null) {
  return NextResponse.json(
    {
      ok: false,
      code: provider ? "unsupported_reset_credit_provider" : "connection_not_found",
      error: provider
        ? "Reset credits are only available for Codex, Grok, and Claude accounts."
        : "Connection not found.",
    },
    { status: provider ? 400 : 404 }
  );
}

async function resolveResetCreditConnection(request: Request, connectionId: string) {
  const connection = await getProviderConnectionById(connectionId);
  if (!isCodexAppServerQuotaConnection(connection)) return connection;

  const authError = await requireManagementAuth(request, { alwaysRequireAuth: true });
  if (authError) return authError;

  if (await isConnectionUnavailableToAuxiliaryActivity(connectionId)) {
    throw new CodexAppServerQuotaError(
      409,
      "exclusive_lease_active",
      "Reset-credit operations are deferred while an exclusive lease is active."
    );
  }
  return connection;
}

export async function GET(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const parsed = ConnectionIdSchema.safeParse(
      new URL(request.url).searchParams.get("connectionId")
    );
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, code: "invalid_connection_id", error: "Invalid connectionId." },
        { status: 400 }
      );
    }
    const connection = await resolveResetCreditConnection(request, parsed.data);
    if (connection instanceof Response) return connection;
    if (connection && isCodexAppServerQuotaConnection(connection)) {
      const result = await listCodexAppServerResetCredits(
        parsed.data,
        connection.providerSpecificData
      );
      return NextResponse.json({ ok: true, ...result });
    }
    const provider = typeof connection?.provider === "string" ? connection.provider : null;
    if (provider === "grok-cli") {
      const result = await listGrokResetCredits(parsed.data);
      return NextResponse.json({ ok: true, ...result });
    }
    if (provider === "codex") {
      const result = await listCodexResetCredits(parsed.data);
      return NextResponse.json({ ok: true, ...result });
    }
    if (provider === "claude") {
      const result = await listClaudeResetCredits(parsed.data);
      return NextResponse.json({ ok: true, ...result });
    }
    return unsupportedResetCreditProvider(provider);
  } catch (error) {
    return buildErrorResponse(error);
  }
}

export async function POST(request: Request) {
  const authError = await requireManagementAuth(request);
  if (authError) return authError;

  try {
    const raw = await request.json().catch(() => ({}));
    const parsed = CodexResetCreditBodySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, code: "invalid_request_body", error: "Invalid request body." },
        { status: 400 }
      );
    }

    const { connectionId, idempotencyKey, creditId } = parsed.data;
    const connection = await resolveResetCreditConnection(request, connectionId);
    if (connection instanceof Response) return connection;
    if (connection && isCodexAppServerQuotaConnection(connection)) {
      const result = await redeemCodexAppServerResetCredit(
        connection,
        connectionId,
        idempotencyKey,
        creditId
      );
      return NextResponse.json({ ok: true, ...result });
    }
    const provider = typeof connection?.provider === "string" ? connection.provider : null;
    if (provider === "grok-cli") {
      const result = await consumeGrokResetCredit(
        parsed.data.connectionId,
        parsed.data.idempotencyKey,
        parsed.data.creditId
      );
      return NextResponse.json({ ok: true, ...result });
    }
    if (provider === "codex") {
      const result = await consumeCodexResetCredit(
        parsed.data.connectionId,
        parsed.data.idempotencyKey,
        parsed.data.creditId
      );
      return NextResponse.json({ ok: true, ...result });
    }
    if (provider === "claude") {
      const result = await consumeClaudeResetCredit(
        parsed.data.connectionId,
        parsed.data.idempotencyKey,
        parsed.data.creditId
      );
      return NextResponse.json({ ok: true, ...result });
    }
    return unsupportedResetCreditProvider(provider);
  } catch (error) {
    return buildErrorResponse(error);
  }
}
