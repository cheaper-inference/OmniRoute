import { AsyncLocalStorage } from "node:async_hooks";
import { jwtVerify } from "jose";
import { z } from "zod";
import {
  isOpenWebUiIdentityHeader,
  OPEN_WEBUI_USER_ASSERTION_HEADER,
} from "@/shared/constants/openWebUiIdentityHeaders";

export const opaqueUserId = z
  .string()
  .regex(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
const policySchema = z.object({
  secret: z.string().regex(/^[A-Za-z0-9_-]{43,128}$/),
  keyIds: z
    .array(opaqueUserId)
    .min(1)
    .max(16)
    .refine((ids) => ids.length === new Set(ids).size),
});
const claimsSchema = z.object({
  sub: opaqueUserId,
  iat: z.number().int().nonnegative(),
  exp: z.number().int().nonnegative(),
});
const maximumLifetimeSeconds = 300;
const encoder = new TextEncoder();

export function readEndUserPolicy(env: NodeJS.ProcessEnv = process.env) {
  const secret = env.OPENWEBUI_USAGE_SIGNING_SECRET;
  const keys = env.OPENWEBUI_USAGE_API_KEY_IDS;
  if (
    !secret ||
    !keys ||
    keys.length > 16 * 38 ||
    secret === env.JWT_SECRET ||
    secret === env.API_KEY_SECRET
  ) {
    return null;
  }
  const policy = policySchema.safeParse({ secret, keyIds: keys.split(",").map((id) => id.trim()) });
  return policy.success
    ? { secret: policy.data.secret, keyIds: new Set(policy.data.keyIds) }
    : null;
}

/** Only return the verified subject. Other claims never become usage metadata. */
async function verifySubject(assertion: string, secret: string): Promise<string | null> {
  if (assertion.length > 4096) return null;
  try {
    const { payload } = await jwtVerify(assertion, encoder.encode(secret), {
      algorithms: ["HS256"],
      issuer: "open-webui",
      requiredClaims: ["sub", "iat", "exp"],
      maxTokenAge: maximumLifetimeSeconds,
      clockTolerance: 5,
    });
    const parsed = claimsSchema.safeParse(payload);
    if (!parsed.success) return null;
    const { sub, iat, exp } = parsed.data;
    return exp > Math.floor(Date.now() / 1000) && exp > iat && exp - iat <= maximumLifetimeSeconds
      ? sub
      : null;
  } catch {
    // An invalid or expired assertion has no effect on ordinary API-key admission.
    return null;
  }
}

type UsageActor = {
  subject: string;
  keyIds: ReadonlySet<string>;
  admittedKey: string | null;
};
const actorStorage = new AsyncLocalStorage<UsageActor | null>();

/**
 * Strip protected identity headers before parsing, plugins, logging or upstream work.
 * The assertion alone does not grant API access.
 */
export function withEndUserAttribution<Args extends unknown[], Result>(
  handler: (request: Request, ...args: Args) => Result
) {
  return async (request: Request, ...args: Args): Promise<Awaited<Result>> => {
    const assertion = request.headers.get(OPEN_WEBUI_USER_ASSERTION_HEADER);
    const identityHeaders = [...request.headers.keys()].filter(isOpenWebUiIdentityHeader);
    let clean = request;
    if (identityHeaders.length) {
      const headers = new Headers(request.headers);
      for (const name of identityHeaders) headers.delete(name);
      clean = new Request(request, { headers });
    }

    const policy = assertion ? readEndUserPolicy() : null;
    const subject = assertion && policy ? await verifySubject(assertion, policy.secret) : null;
    const actor = subject && policy ? { subject, keyIds: policy.keyIds, admittedKey: null } : null;
    return await actorStorage.run(actor, () => handler(clean, ...args));
  };
}

/** Called only after the existing key policy admits a request that permits logging. */
export function admitEndUserKey(keyId: string): void {
  const actor = actorStorage.getStore();
  if (actor?.keyIds.has(keyId) && actor.admittedKey === null) actor.admittedKey = keyId;
}

export function getVerifiedEndUserId(apiKeyId: string | null): string | null {
  const actor = actorStorage.getStore();
  return actor && apiKeyId && apiKeyId === actor.admittedKey ? actor.subject : null;
}

/** Streaming callbacks can run in a different context, including another request. */
export function bindEndUserAttribution<Args extends unknown[], Result>(
  handler: (...args: Args) => Result
): (...args: Args) => Result {
  const actor = actorStorage.getStore() ?? null;
  return (...args: Args) => actorStorage.run(actor, () => handler(...args));
}
