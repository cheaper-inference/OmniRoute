/**
 * Validate an opaque Codex personal access token before it is stored.
 * The account endpoint is the source of identity. A failed check stores nothing
 * and never echoes the token or the upstream body.
 */

import { z } from "zod";
import {
  CODEX_PAT_AUTH_METHOD,
  CODEX_PAT_REPLACEMENT_MESSAGE,
  CODEX_WHOAMI_URL,
  redactSecret,
} from "@omniroute/open-sse/services/codexAccountHeaders.ts";

const whoamiSchema = z
  .object({
    email: z.string().trim().min(1).nullable().optional(),
    chatgpt_user_id: z.string().trim().min(1),
    chatgpt_account_id: z.string().trim().min(1),
    chatgpt_plan_type: z.string().trim().min(1),
    chatgpt_account_is_fedramp: z.boolean(),
  })
  .passthrough();

export type CodexPatMetadata = {
  email?: string;
  chatgptUserId: string;
  chatgptAccountId: string;
  chatgptPlanType: string;
  chatgptAccountIsFedramp: boolean;
};

export type CodexPatValidation =
  { ok: true; metadata: CodexPatMetadata } | { ok: false; status: number; message: string };

type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export async function validateCodexPersonalAccessToken(
  token: string,
  fetchImpl: FetchLike = globalThis.fetch
): Promise<CodexPatValidation> {
  const response = await fetchWhoami(token, fetchImpl);
  if (response.ok === false) return response;
  return readWhoami(response.response);
}

/** Fields for createProviderConnection. No refresh token is ever included. */
export function codexPatConnectionFields(
  accessToken: string,
  metadata: CodexPatMetadata,
  name?: string
) {
  return {
    provider: "codex" as const,
    authType: "access_token" as const,
    accessToken,
    ...(metadata.email ? { email: metadata.email } : {}),
    name: name || metadata.email || metadata.chatgptUserId,
    testStatus: "active" as const,
    isActive: true,
    providerSpecificData: {
      authMethod: CODEX_PAT_AUTH_METHOD,
      chatgptAccountId: metadata.chatgptAccountId,
      workspaceId: metadata.chatgptAccountId,
      chatgptUserId: metadata.chatgptUserId,
      chatgptPlanType: metadata.chatgptPlanType,
      chatgptAccountIsFedramp: metadata.chatgptAccountIsFedramp,
    },
  };
}

export function safePatError(error: unknown, token: string): string {
  const message = error instanceof Error ? error.message : String(error);
  return redactSecret(message, token);
}

async function fetchWhoami(
  token: string,
  fetchImpl: FetchLike
): Promise<{ ok: true; response: Response } | { ok: false; status: number; message: string }> {
  try {
    const response = await fetchImpl(CODEX_WHOAMI_URL, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/json",
      },
    });
    if (response.ok) return { ok: true, response };
    await response.text().catch(() => "");
    return { ok: false, status: 401, message: CODEX_PAT_REPLACEMENT_MESSAGE };
  } catch {
    return { ok: false, status: 502, message: CODEX_PAT_REPLACEMENT_MESSAGE };
  }
}

async function readWhoami(response: Response): Promise<CodexPatValidation> {
  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return { ok: false, status: 400, message: CODEX_PAT_REPLACEMENT_MESSAGE };
  }

  const parsed = whoamiSchema.safeParse(payload);
  if (!parsed.success) {
    return { ok: false, status: 400, message: CODEX_PAT_REPLACEMENT_MESSAGE };
  }

  const email = parsed.data.email ?? undefined;
  return {
    ok: true,
    metadata: {
      ...(email ? { email } : {}),
      chatgptUserId: parsed.data.chatgpt_user_id,
      chatgptAccountId: parsed.data.chatgpt_account_id,
      chatgptPlanType: parsed.data.chatgpt_plan_type,
      chatgptAccountIsFedramp: parsed.data.chatgpt_account_is_fedramp,
    },
  };
}
