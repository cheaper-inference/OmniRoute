import fs from "node:fs";
import path from "node:path";

import { DATA_DIR } from "@/lib/db/core";
import { HIGGSFIELD_OAUTH_CONFIG } from "../constants/oauth";

const CACHE_FILE = "higgsfield-oauth-dcr.json";

type DcrCache = {
  clientId: string;
  redirectUri: string;
  registeredAt: number;
};

function cachePath(): string {
  return path.join(DATA_DIR || path.join(process.cwd(), "data"), CACHE_FILE);
}

function readCache(): DcrCache | null {
  try {
    const raw = fs.readFileSync(cachePath(), "utf8");
    const parsed = JSON.parse(raw) as Partial<DcrCache>;
    if (
      typeof parsed.clientId === "string" &&
      parsed.clientId.length > 0 &&
      typeof parsed.redirectUri === "string" &&
      parsed.redirectUri.length > 0
    ) {
      return {
        clientId: parsed.clientId,
        redirectUri: parsed.redirectUri,
        registeredAt: typeof parsed.registeredAt === "number" ? parsed.registeredAt : 0,
      };
    }
  } catch {
    // miss / corrupt → re-register
  }
  return null;
}

function writeCache(cache: DcrCache): void {
  const dir = path.dirname(cachePath());
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(cachePath(), JSON.stringify(cache), "utf8");
}

/**
 * Ensure a DCR public client_id for the fixed loopback redirect_uri.
 * Mutates HIGGSFIELD_OAUTH_CONFIG.clientId so buildAuthUrl/exchangeToken see it.
 */
export async function ensureHiggsfieldOauthClient(redirectUri: string): Promise<string> {
  const cached = readCache();
  if (cached && cached.redirectUri === redirectUri) {
    HIGGSFIELD_OAUTH_CONFIG.clientId = cached.clientId;
    return cached.clientId;
  }

  const response = await fetch(HIGGSFIELD_OAUTH_CONFIG.registrationUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_name: "OmniRoute",
      redirect_uris: [redirectUri],
      token_endpoint_auth_method: "none",
      grant_types: ["authorization_code", "refresh_token"],
      response_types: ["code"],
      scope: HIGGSFIELD_OAUTH_CONFIG.scope,
    }),
  });

  if (!response.ok) {
    const body = await response.text().catch(() => "");
    throw new Error(
      `Higgsfield MCP DCR failed (${response.status}): ${body.slice(0, 300) || response.statusText}`
    );
  }

  const payload = (await response.json()) as { client_id?: unknown };
  const clientId = typeof payload.client_id === "string" ? payload.client_id.trim() : "";
  if (!clientId) {
    throw new Error("Higgsfield MCP DCR response omitted client_id");
  }

  writeCache({ clientId, redirectUri, registeredAt: Date.now() });
  HIGGSFIELD_OAUTH_CONFIG.clientId = clientId;
  return clientId;
}
