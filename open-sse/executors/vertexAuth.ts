import { readFile } from "node:fs/promises";
import { homedir } from "node:os";
import { join } from "node:path";
import { SignJWT, importPKCS8 } from "jose";
import { z } from "zod";
import { opaqueTokenFingerprint } from "../utils/opaqueTokenFingerprint.ts";
import { logger } from "../utils/logger.ts";
import { runWithDirectFetchContext } from "../utils/proxyFetch.ts";

interface ServiceAccount {
  type: string;
  project_id?: string;
  private_key_id?: string;
  private_key: string;
  client_email: string;
  [key: string]: unknown;
}

// OAuth scopes minted into the Vertex SA access token.
//   - cloud-platform authorizes Vertex AI (aiplatform.googleapis.com) for chat/image execution.
//   - generative-language.retriever is ADDITIONALLY required so model discovery can list the live
//     catalog from generativelanguage.googleapis.com/v1beta/models — without it that listing returns
//     403 ACCESS_TOKEN_SCOPE_INSUFFICIENT and discovery silently falls back to the static ~10-model
//     registry list. The extra scope is harmless for execution (cloud-platform still present) and for
//     projects where it isn't needed (the mint never validates scope availability).
export const VERTEX_OAUTH_SCOPES = [
  "https://www.googleapis.com/auth/cloud-platform",
  "https://www.googleapis.com/auth/generative-language.retriever",
] as const;

export function parseSAFromApiKey(apiKey: string): ServiceAccount {
  let parsed: ServiceAccount & { web?: unknown; installed?: unknown };
  try {
    parsed = JSON.parse(apiKey);
  } catch {
    throw new Error("Vertex AI requires a valid Service Account JSON as the API key");
  }
  if (parsed && typeof parsed === "object" && ("web" in parsed || "installed" in parsed)) {
    throw new Error(
      "OAuth client JSON is not a Service Account key; create a Service Account JSON key or provide an OAuth access token"
    );
  }
  return parsed;
}

/**
 * A Service Account credential is a JSON object (type/client_email/private_key). A Vertex AI
 * Express-mode API key is an opaque non-JSON string. Distinguishing them lets the executor
 * support BOTH: Service Account JSON (JWT → OAuth → project-scoped endpoint + Bearer auth) and
 * Express keys (project-less publisher endpoint + query-key auth), instead of failing every
 * Express key with "requires a valid Service Account JSON".
 */
export function looksLikeServiceAccountJson(apiKey: string): boolean {
  if (!apiKey || typeof apiKey !== "string") return false;
  try {
    const parsed = JSON.parse(apiKey);
    return !!parsed && typeof parsed === "object" && !Array.isArray(parsed);
  } catch {
    return false;
  }
}

/** True for a Vertex AI Express-mode API key (a non-empty, non-JSON, non-OAuth credential). */
export function isExpressApiKey(apiKey?: string | null): boolean {
  return (
    typeof apiKey === "string" && apiKey.trim().length > 0 && !looksLikeServiceAccountJson(apiKey)
  );
}

const TOKEN_URL = "https://oauth2.googleapis.com/token";
const METADATA_BASE_URL = "http://metadata.google.internal/computeMetadata/v1";
const LOCAL_ADC_FILE = "application_default_credentials.json";
const DEFAULT_REGION = "us-central1";
const PROJECT_ID_PATTERN = /^[a-z0-9][a-z0-9-]{0,62}$/i;

const tokenSchema = z.object({
  access_token: z.string().min(1),
  expires_in: z.number().nonnegative().optional(),
});

type GoogleToken = z.infer<typeof tokenSchema>;
type TokenCacheEntry = {
  token?: string;
  expiresAt?: number;
  pending?: Promise<string>;
};
const serviceAccountTokens = new Map<string, TokenCacheEntry>();
const runtimeToken: TokenCacheEntry = {};
const userTokens: { identity: string; entry: TokenCacheEntry } = { identity: "", entry: {} };

async function cachedToken(
  entry: TokenCacheEntry,
  mint: () => Promise<GoogleToken>
): Promise<string> {
  const now = Date.now();
  if (entry.token && (entry.expiresAt ?? 0) > now) return entry.token;
  entry.pending ??= mint()
    .then(({ access_token, expires_in }) => {
      const lifetime = (expires_in ?? 0) * 1000;
      entry.token = access_token;
      entry.expiresAt = now + lifetime - Math.min(60_000, lifetime / 2);
      return access_token;
    })
    .finally(() => {
      delete entry.pending;
    });
  return entry.pending;
}

async function exchangeGoogleToken(body: URLSearchParams): Promise<GoogleToken> {
  const response = await fetch(TOKEN_URL, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(10_000),
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });
  if (!response.ok) throw new Error(`Google token exchange failed (HTTP ${response.status})`);
  const token = tokenSchema.safeParse(await response.json());
  if (!token.success) throw new Error("Google token exchange returned an invalid access token");
  return token.data;
}

/** Cache identity only (never stored or logged): a rotated key or refresh token gets a fresh entry. */
function credentialFingerprint(value: string): string {
  return opaqueTokenFingerprint(value);
}

export async function getAccessToken(sa: ServiceAccount): Promise<string> {
  if (!sa.client_email || !sa.private_key) {
    throw new Error(
      "Service Account JSON is missing required fields (client_email or private_key)"
    );
  }
  const cacheKey = credentialFingerprint(JSON.stringify([sa.client_email, sa.private_key]));
  let entry = serviceAccountTokens.get(cacheKey);
  if (!entry) {
    entry = {};
    serviceAccountTokens.set(cacheKey, entry);
  }

  return cachedToken(entry, async () => {
    const privateKey = await importPKCS8(sa.private_key, "RS256");
    const now = Math.floor(Date.now() / 1000);
    const jwt = await new SignJWT({
      iss: sa.client_email,
      sub: sa.client_email,
      aud: TOKEN_URL,
      iat: now,
      exp: now + 3600,
      scope: VERTEX_OAUTH_SCOPES.join(" "),
    })
      .setProtectedHeader({ alg: "RS256", kid: sa.private_key_id })
      .sign(privateKey);

    const token = await exchangeGoogleToken(
      new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
        assertion: jwt,
      })
    );
    return { ...token, expires_in: token.expires_in ?? 3600 };
  });
}

const fileCredentialSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("service_account"),
    project_id: z.string().optional(),
    private_key_id: z.string().optional(),
    private_key: z.string().min(1),
    client_email: z.string().min(1),
  }),
  z.object({
    type: z.literal("authorized_user"),
    client_id: z.string().min(1),
    client_secret: z.string().min(1),
    refresh_token: z.string().min(1),
    quota_project_id: z
      .string()
      .regex(/^[a-z0-9][a-z0-9-]{0,62}$/i)
      .optional(),
  }),
]);
type FileCredential = z.infer<typeof fileCredentialSchema>;
type VertexAdcOptions = {
  projectId?: string | null;
  providerSpecificData?: Record<string, unknown> | null;
  /** Connection that borrows the server identity; only used for the one-time audit log. */
  connectionId?: string | null;
};

const adcLog = logger("VERTEX_ADC");
const loggedAdcConnections = new Set<string>();

/** Projects ADC may target, from OMNIROUTE_VERTEX_ADC_PROJECTS (comma-separated); empty = any. */
export function vertexAdcAllowedProjects(env: NodeJS.ProcessEnv = process.env): string[] {
  return (env.OMNIROUTE_VERTEX_ADC_PROJECTS ?? "")
    .split(",")
    .map((project) => project.trim().toLowerCase())
    .filter(Boolean);
}

function assertAdcProjectAllowed(projectId: string): string {
  const allowed = vertexAdcAllowedProjects();
  if (allowed.length > 0 && !allowed.includes(projectId.toLowerCase())) {
    throw new VertexAdcError(
      `Vertex AI ADC is not allowed for project ${projectId}. Add it to OMNIROUTE_VERTEX_ADC_PROJECTS.`
    );
  }
  return projectId;
}

/** One audit line per connection when it first borrows the server identity; never the token. */
function logAdcUseOnce(connectionId: string | null | undefined, projectId: string): void {
  const key = connectionId?.trim() || "(unsaved connection)";
  if (loggedAdcConnections.has(key)) return;
  loggedAdcConnections.add(key);
  adcLog.info("Connection uses the server Application Default Credentials", {
    connectionId: key,
    projectId,
  });
}

export class VertexAdcError extends Error {}

function localAdcPath(): string {
  const configDir = process.env.CLOUDSDK_CONFIG?.trim();
  const wellKnown =
    process.platform === "win32" && process.env.APPDATA
      ? join(process.env.APPDATA, "gcloud")
      : join(homedir(), ".config", "gcloud");
  return join(configDir || wellKnown, LOCAL_ADC_FILE);
}

async function readAdcFile(): Promise<FileCredential | null> {
  const explicitPath = process.env.GOOGLE_APPLICATION_CREDENTIALS?.trim();
  try {
    const raw = await readFile(explicitPath || localAdcPath(), "utf8");
    return fileCredentialSchema.parse(JSON.parse(raw));
  } catch (error) {
    if (!explicitPath && (error as NodeJS.ErrnoException).code === "ENOENT") return null;
    const source = explicitPath ? "GOOGLE_APPLICATION_CREDENTIALS" : LOCAL_ADC_FILE;
    throw new VertexAdcError(
      `Vertex AI ADC could not load a service account or authorized user from ${source}.`
    );
  }
}

function fileAccessToken(credential: FileCredential): Promise<string> {
  if (credential.type === "service_account") return getAccessToken(credential);
  const identity = credentialFingerprint(JSON.stringify(credential));
  if (userTokens.identity !== identity) {
    userTokens.identity = identity;
    userTokens.entry = {};
  }
  return cachedToken(userTokens.entry, () =>
    exchangeGoogleToken(
      new URLSearchParams({
        grant_type: "refresh_token",
        client_id: credential.client_id,
        client_secret: credential.client_secret,
        refresh_token: credential.refresh_token,
      })
    )
  );
}

async function fetchMetadata(
  path: "project/project-id" | "instance/service-accounts/default/token"
) {
  // Metadata belongs to the server's runtime. A connection's proxy must never see this request.
  const response = await runWithDirectFetchContext(() =>
    fetch(`${METADATA_BASE_URL}/${path}`, {
      headers: { "Metadata-Flavor": "Google" },
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(1500),
    })
  );
  if (!response.ok || response.headers.get("Metadata-Flavor") !== "Google") {
    throw new Error("Google Cloud metadata unavailable");
  }
  return response;
}

function asTrimmedString(value: unknown): string | undefined {
  return typeof value === "string" ? value.trim() || undefined : undefined;
}

function configuredAdcProject(options: VertexAdcOptions): string | undefined {
  return (
    asTrimmedString(options.projectId) ||
    asTrimmedString(options.providerSpecificData?.projectId) ||
    asTrimmedString(options.providerSpecificData?.project) ||
    asTrimmedString(process.env.GOOGLE_CLOUD_PROJECT) ||
    asTrimmedString(process.env.GCLOUD_PROJECT)
  );
}

function requiredAdcProject(projectId: string | undefined): string {
  if (!projectId || !PROJECT_ID_PATTERN.test(projectId)) {
    throw new VertexAdcError(
      "Vertex AI ADC requires a valid Google Cloud project ID. Set it on the connection or in GOOGLE_CLOUD_PROJECT."
    );
  }
  return projectId;
}

function adcRegion(configuredRegion: unknown): string {
  const region = asTrimmedString(configuredRegion) || DEFAULT_REGION;
  if (!/^[a-z][a-z0-9-]{0,63}$/.test(region)) {
    throw new VertexAdcError(
      "Vertex AI ADC requires a valid Vertex region (for example, us-central1)."
    );
  }
  return region;
}

/**
 * ADC lends the OmniRoute host's own Google Cloud identity to a dashboard connection, so it is
 * opt-in: an operator must enable it on the server before any connection can use it.
 */
export function isVertexAdcEnabled(env: NodeJS.ProcessEnv = process.env): boolean {
  const value = env.OMNIROUTE_VERTEX_ADC?.trim().toLowerCase();
  return value === "true" || value === "1";
}

export async function resolveVertexAdcCredentials(options: VertexAdcOptions) {
  if (!isVertexAdcEnabled()) {
    throw new VertexAdcError(
      "Vertex AI ADC is disabled on this server. Set OMNIROUTE_VERTEX_ADC=true to let connections use the server's Google Cloud credentials."
    );
  }
  const region = adcRegion(options.providerSpecificData?.region);
  const file = await readAdcFile();
  let projectId = configuredAdcProject(options);
  let accessToken: string;
  if (file) {
    // Refuse a non-listed project before asking Google for a token.
    projectId = assertAdcProjectAllowed(
      requiredAdcProject(
        projectId || (file.type === "service_account" ? file.project_id : undefined)
      )
    );
    try {
      accessToken = await fileAccessToken(file);
    } catch {
      throw new VertexAdcError(
        "Vertex AI ADC token exchange failed. Check the Google Cloud credentials on the server."
      );
    }
  } else {
    try {
      accessToken = await cachedToken(runtimeToken, async () =>
        tokenSchema.parse(
          await (await fetchMetadata("instance/service-accounts/default/token")).json()
        )
      );
    } catch {
      throw new VertexAdcError(
        "Vertex AI ADC is unavailable. Set GOOGLE_APPLICATION_CREDENTIALS, run gcloud auth application-default login, or attach a Google Cloud service account."
      );
    }
    projectId ||= await fetchMetadata("project/project-id")
      .then((response) => response.text())
      .then(asTrimmedString)
      .catch(() => undefined);
  }
  const allowedProject = assertAdcProjectAllowed(requiredAdcProject(projectId));
  logAdcUseOnce(options.connectionId, allowedProject);
  return {
    projectId: allowedProject,
    region,
    accessToken,
    quotaProjectId: file?.type === "authorized_user" ? file.quota_project_id : undefined,
  };
}
