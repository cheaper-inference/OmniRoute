import { compactVerify } from "jose";
import { z } from "zod";
import { runWithEndUserAttribution } from "@omniroute/open-sse/utils/endUserAttributionContext.ts";
import {
  isOpenWebUiIdentityHeader,
  OPEN_WEBUI_USER_ASSERTION_HEADER,
} from "@omniroute/open-sse/utils/openWebUiIdentityHeaders.ts";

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
  iss: z.literal("open-webui"),
  sub: opaqueUserId,
  iat: z.number().int().nonnegative(),
  exp: z.number().int().nonnegative(),
  nbf: z.number().optional(),
});
const maximumLifetimeSeconds = 300;
const clockToleranceSeconds = 5;
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { fatal: true });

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
    // This signed metering assertion is not a dashboard session or an API credential.
    // Verify its JWS signature, then validate the claims specifically for attribution.
    const { payload, protectedHeader } = await compactVerify(assertion, encoder.encode(secret), {
      algorithms: ["HS256"],
    });
    if (protectedHeader.b64 === false) return null;
    const parsed = claimsSchema.safeParse(JSON.parse(decoder.decode(payload)));
    if (!parsed.success) return null;
    const { sub, iat, exp, nbf } = parsed.data;
    const now = Math.floor(Date.now() / 1000);
    if (
      exp <= now ||
      exp <= iat ||
      exp - iat > maximumLifetimeSeconds ||
      iat > now + clockToleranceSeconds ||
      (nbf !== undefined && nbf > now + clockToleranceSeconds)
    )
      return null;
    return sub;
  } catch {
    // An invalid or expired assertion has no effect on ordinary API-key admission.
    return null;
  }
}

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
    const identity = subject && policy ? { subject, keyIds: policy.keyIds } : null;
    return await runWithEndUserAttribution(identity, () => handler(clean, ...args));
  };
}
