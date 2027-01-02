import { redactProxyValue } from "@/shared/utils/proxySecrets";
import { resolveProxyForConnection } from "@/lib/db/settings";

/** Effective proxy of one connection, credentials redacted. */
export async function readResolvedProxy(connectionId: string): Promise<Response> {
  const resolved = await resolveProxyForConnection(connectionId);
  return Response.json(
    resolved ? { ...resolved, proxy: redactProxyValue(resolved.proxy) } : resolved
  );
}
