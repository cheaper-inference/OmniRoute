import { constants, createCipheriv, createHash, publicEncrypt, randomUUID } from "node:crypto";
import { z } from "zod";

import { QWENWORK_MODELS } from "../config/qwenwork.ts";
import type { ProviderCredentials } from "../executors/base.ts";
import { fetchQwenwork, qwenworkOrigin, type QwenworkProvider } from "./qwenwork.ts";

// COSY's public key wraps the ephemeral key for the authenticated account envelope.
const COSY_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDA8iMH5c02LilrsERw9t6Pv5Nc
4k6Pz1EaDicBMpdpxKduSZu5OANqUq8er4GM95omAGIOPOh+Nx0spthYA2BqGz+l
6HRkPJ7S236FZz73In/KVuLnwI8JJ2CbuJap8kvheCCZpmAWpb/cPx/3Vr/J6I17
XcW+ML9FoCI6AOvOzwIDAQAB
-----END PUBLIC KEY-----`;
const COSY_VERSION = "1.1.59";

const md5 = (value: Buffer) => createHash("md5").update(value).digest("hex");

export function qwenworkSignedHeaders(url: URL, body: Buffer, credentials: ProviderCredentials) {
  const { userId, machineId } = credentials.providerSpecificData ?? {};
  if (
    !credentials.accessToken ||
    typeof userId !== "string" ||
    typeof machineId !== "string" ||
    !userId ||
    !machineId
  ) {
    throw new Error("QwenWork device credentials are missing.");
  }
  const key = Buffer.from(randomUUID().slice(0, 16));
  const cipher = createCipheriv("aes-128-cbc", key, key);
  const info = Buffer.concat([
    cipher.update(
      JSON.stringify({
        uid: userId,
        security_oauth_token: credentials.accessToken,
        name: "",
        aid: "",
        email: credentials.email ?? "",
      })
    ),
    cipher.final(),
  ]).toString("base64");
  const wrappedKey = publicEncrypt(
    { key: COSY_PUBLIC_KEY, padding: constants.RSA_PKCS1_PADDING },
    key
  ).toString("base64");
  const payload = Buffer.from(
    JSON.stringify({
      version: "v1",
      requestId: randomUUID(),
      info,
      cosyVersion: COSY_VERSION,
      ideVersion: "",
    })
  ).toString("base64");
  const timestamp = String(Math.floor(Date.now() / 1000));
  const path = url.pathname.replace(/^\/algo(?=\/)/, "");
  const signature = md5(
    Buffer.concat([
      Buffer.from(`${payload}\n${wrappedKey}\n${timestamp}\n`),
      body,
      Buffer.from(`\n${path}`),
    ])
  );
  return {
    Authorization: `Bearer COSY.${payload}.${signature}`,
    "Cosy-Key": wrappedKey,
    "Cosy-User": userId,
    "Cosy-Date": timestamp,
    "Cosy-Version": COSY_VERSION,
    "Cosy-Machineid": machineId,
    "Cosy-Machinetoken": machineId,
    "Cosy-Machinetype": "5",
    "Cosy-Machineos": "x86_64_windows",
    "Cosy-Clienttype": "6",
    "Cosy-Clientip": "127.0.0.1",
    "Cosy-Bodyhash": md5(body),
    "Cosy-Bodylength": String(body.length),
    "Cosy-Sigpath": path,
    "Cosy-Data-Policy": "disagree",
    "Cosy-Scene": "qwork",
    "Cosy-Business-Product": "qoder_work",
    "Cosy-Business-Type": "agent",
    "Cosy-Organization-Id": "",
    "Cosy-Organization-Tags": "",
    "Login-Version": "v2",
    "X-Request-Id": randomUUID(),
  };
}

const modelSchema = z
  .object({
    key: z.string().trim().min(1),
    display_name: z.string().optional(),
    max_input_tokens: z.coerce.number().positive().optional(),
    max_output_tokens: z.coerce.number().nonnegative().optional(),
    is_reasoning: z.boolean().optional(),
    source: z.string().optional(),
  })
  .passthrough();
const catalogSchema = z.object({ qwork: z.array(z.unknown()) });
type ModelConfig = z.infer<typeof modelSchema>;
type Catalog = { source: "api" | "local_catalog"; configs: ModelConfig[] };
export class QwenworkCatalogAuthError extends Error {
  constructor(readonly status: number) {
    super("QwenWork rejected the device token.");
  }
}

// Keyed by the account (no token in the key, hashed or not); an entry only serves the
// access token it was fetched with, so a rotated token refetches as before.
const cache = new Map<string, { expiresAt: number; catalog: Catalog; accessToken: string }>();

function parseCatalog(rows: unknown[]) {
  const configs = new Map<string, ModelConfig>();
  for (const row of rows) {
    const parsed = modelSchema.safeParse(row);
    if (!parsed.success || parsed.data.key === "auto" || parsed.data.key === "default") continue;
    configs.set(parsed.data.key, parsed.data);
  }
  return [...configs.values()];
}

export async function getQwenworkCatalog(
  provider: QwenworkProvider,
  credentials: ProviderCredentials,
  options: { signal?: AbortSignal; force?: boolean; proxy?: unknown } = {}
): Promise<Catalog | null> {
  const origin = qwenworkOrigin(provider, credentials.providerSpecificData?.enterpriseHost);
  if (!origin || !credentials.accessToken) return null;
  const accessToken = credentials.accessToken;
  const key = JSON.stringify([
    provider,
    origin,
    credentials.connectionId ?? null,
    credentials.providerSpecificData?.userId ?? null,
  ]);
  const cached = cache.get(key);
  if (
    !options.force &&
    cached &&
    cached.accessToken === accessToken &&
    cached.expiresAt > Date.now()
  ) {
    return cached.catalog;
  }

  const url = new URL("/algo/api/v2/model/list", origin);
  const response = await fetchQwenwork(
    url,
    {
      headers: {
        ...qwenworkSignedHeaders(url, Buffer.alloc(0), credentials),
        Accept: "application/json",
        "Accept-Encoding": "identity",
      },
      signal: options.signal,
    },
    options.proxy
  );
  const catalog = await readCatalog(provider, response);
  if (catalog && catalog.configs.length > 0) {
    cache.delete(key);
    if (cache.size >= 256) cache.delete(cache.keys().next().value);
    cache.set(key, { catalog, accessToken, expiresAt: Date.now() + 60_000 });
  }
  return catalog;
}

async function readCatalog(
  provider: QwenworkProvider,
  response: Response
): Promise<Catalog | null> {
  if (!response.ok) {
    await response.body?.cancel();
    if (response.status === 401 || response.status === 403) {
      throw new QwenworkCatalogAuthError(response.status);
    }
    if (provider !== "qwenwork-enterprise" || response.status !== 503) return null;
    return {
      source: "local_catalog",
      configs: QWENWORK_MODELS.map((model) => ({
        key: model.id,
        display_name: model.name,
        max_input_tokens: model.contextLength,
      })),
    };
  }
  const parsed = catalogSchema.safeParse(await response.json());
  if (!parsed.success) return null;
  return { source: "api", configs: parseCatalog(parsed.data.qwork) };
}
