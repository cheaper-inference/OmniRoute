import { getProviderConnectionById, updateProviderConnection } from "@/lib/db/providers";
import { getAccessToken } from "@/sse/services/tokenRefresh";
import { needsRefresh, nextExpiry } from "../../../../(dashboard)/dashboard/grok-bot/token";

type GrokBotTokenSource = {
  id?: unknown;
  accessToken?: unknown;
  refreshToken?: unknown;
  expiresAt?: unknown;
  tokenExpiresAt?: unknown;
};

type GrokBotToken = { accessToken: string } | { error: "reauth_required" };
const reauth = { error: "reauth_required" } as const;

function credentials(connection: GrokBotTokenSource) {
  return {
    accessToken: typeof connection.accessToken === "string" ? connection.accessToken : "",
    refreshToken: typeof connection.refreshToken === "string" ? connection.refreshToken : "",
    expiresAt: typeof connection.expiresAt === "string" ? connection.expiresAt : null,
    tokenExpiresAt:
      typeof connection.tokenExpiresAt === "string" ? connection.tokenExpiresAt : null,
  };
}

export async function grokBotToken(
  connection: GrokBotTokenSource,
  nowMs = Date.now()
): Promise<GrokBotToken> {
  const id = typeof connection.id === "string" ? connection.id : "";
  if (!id) return reauth;
  const snapshot = credentials(connection);
  if (!needsRefresh(snapshot, nowMs)) {
    const { accessToken } = snapshot;
    return { accessToken };
  }
  if (!snapshot.refreshToken) return reauth;

  try {
    return await refreshStoredConnection(id, nowMs);
  } catch {
    return reauth;
  }
}

// A cached dashboard row may predate a rotation or a new sign-in.
async function refreshStoredConnection(id: string, nowMs: number): Promise<GrokBotToken> {
  const row = await getProviderConnectionById(id);
  if (row?.provider !== "grok-bot") return reauth;
  const current = credentials(row);
  if (!needsRefresh(current, nowMs)) {
    const { accessToken } = current;
    return { accessToken };
  }
  if (!current.refreshToken) return reauth;
  const input = { ...current, connectionId: id };
  const result = await getAccessToken("grok-bot", input, async (pair) => {
    // The shared service holds the connection mutex until this write finishes.
    const { accessToken, refreshToken } = pair;
    const expectedRefreshToken = input.refreshToken;
    const expiresAt = nextExpiry(pair.expiresAt ?? "", Date.now());
    const saved = await updateProviderConnection(
      id,
      { accessToken, refreshToken, expiresAt, tokenExpiresAt: expiresAt },
      { expectedRefreshToken, keepRefusal: true, skipModelCatalog: true }
    );
    if (!saved) throw new Error("The agent connection changed during refresh");
  });
  if (!result?.accessToken || result.error) return reauth;
  const saved = await getProviderConnectionById(id);
  if (saved?.provider !== "grok-bot" || saved.accessToken !== result.accessToken) return reauth;
  const { accessToken } = result;
  return { accessToken };
}
