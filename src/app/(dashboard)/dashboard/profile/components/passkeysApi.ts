import type { PublicKeyCredentialCreationOptionsJSON } from "@simplewebauthn/browser";

export type PasskeyMode = "off" | "on" | "only";

export interface PublicPasskey {
  id: string;
  name: string;
  rpId: string;
  deviceType: string;
  backedUp: boolean;
  createdAt: string;
  lastUsedAt: string | null;
}

export interface PasskeyList {
  mode: PasskeyMode;
  max: number;
  passkeys: PublicPasskey[];
}

/** ok with the parsed body, or the server's error text. */
export type ApiResult<T = unknown> = { ok: boolean; body?: T; message?: string | null };

export function isPasskeyMode(value: string): value is PasskeyMode {
  return value === "off" || value === "on" || value === "only";
}

function readMessage(data: unknown): string | null {
  if (!data || typeof data !== "object") return null;
  const error = (data as { error?: unknown }).error;
  if (typeof error === "string" && error) return error;
  if (error && typeof error === "object" && "message" in error) {
    const message = (error as { message?: unknown }).message;
    if (typeof message === "string" && message) return message;
  }
  return null;
}

async function call<T = unknown>(url: string, init?: RequestInit): Promise<ApiResult<T>> {
  const res = await fetch(url, init);
  const body: unknown = await res.json().catch(() => ({}));
  return res.ok ? { ok: true, body: body as T } : { ok: false, message: readMessage(body) };
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(body),
});

const credentialUrl = (id: string) => `/api/auth/passkey/credentials/${encodeURIComponent(id)}`;

export function normalizePasskeyList(list: Partial<PasskeyList>): PasskeyList {
  return {
    mode: typeof list.mode === "string" && isPasskeyMode(list.mode) ? list.mode : "off",
    max: typeof list.max === "number" ? list.max : 20,
    passkeys: Array.isArray(list.passkeys) ? list.passkeys : [],
  };
}

export const passkeysApi = {
  list: () => call<Partial<PasskeyList>>("/api/auth/passkey/credentials"),
  saveMode: (mode: PasskeyMode, currentPassword: string) =>
    call("/api/settings", json("PATCH", { passkeyMode: mode, currentPassword })),
  rename: (id: string, name: string) => call(credentialUrl(id), json("PATCH", { name })),
  remove: (id: string) => call(credentialUrl(id), { method: "DELETE" }),
};

function ceremonyCancelled(err: unknown): boolean {
  const name = err && typeof err === "object" && "name" in err ? String(err.name) : "";
  return name === "NotAllowedError" || name === "AbortError";
}

/** Options → browser ceremony → verify. "cancelled" when the person dismissed the prompt. */
export async function registerPasskey(
  name: string,
  currentPassword: string
): Promise<ApiResult & { cancelled?: boolean }> {
  const options = await call(
    "/api/auth/passkey/register/options",
    json("POST", { currentPassword, name })
  );
  if (!options.ok) return options;
  const { startRegistration } = await import("@simplewebauthn/browser");
  let attestation: unknown;
  try {
    attestation = await startRegistration({
      optionsJSON: options.body as PublicKeyCredentialCreationOptionsJSON,
    });
  } catch (err) {
    return ceremonyCancelled(err) ? { ok: false, cancelled: true } : { ok: false, message: null };
  }
  return call(
    "/api/auth/passkey/register/verify",
    json("POST", { ...(attestation as object), currentPassword, name })
  );
}
