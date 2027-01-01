import { createLogger } from "@/shared/utils/logger";
import {
  claimDeployment,
  DeploymentError,
  inspectDeployment,
  promoteDeployment,
  releaseDeployment,
  type WorkerIdentity,
} from "@/lib/db/proxies/cloudflareDeployments";
import {
  buildCloudflareWorkerScript,
  buildCloudflareWorkerUploadRequest,
} from "./cloudflareWorkerScript";
import { checkCloudflareRelay } from "./cloudflareCheck";

const log = createLogger("proxy/cloudflare-deployment");
const base = process.env.CLOUDFLARE_API_BASE || "https://api.cloudflare.com/client/v4";

type DeployInput = WorkerIdentity & { apiToken: string; replaceAuth?: boolean };
type CloudflareReply = {
  success?: boolean;
  result?: unknown;
  errors?: { code?: number }[];
};

function cloudflareClient(input: DeployInput, signal: AbortSignal) {
  const root = base + "/accounts/" + input.accountId + "/workers";
  return async (path: string, init: RequestInit = {}, checkMissing = false) => {
    signal.throwIfAborted();
    const response = await fetch(root + path, {
      ...init,
      signal,
      redirect: "error",
      cache: "no-store",
      headers: { Authorization: "Bearer " + input.apiToken, ...init.headers },
    });
    const body = (await response.json().catch(() => null)) as CloudflareReply | null;
    if (checkMissing && response.status === 404 && body?.errors?.some((e) => e.code === 10007))
      return null;
    if (!response.ok || body?.success !== true || !body.result) {
      throw new DeploymentError(
        response.status >= 400 && response.status < 500 ? response.status : 502,
        "Cloudflare could not complete the Worker operation. Check the account and Worker permissions."
      );
    }
    return body.result;
  };
}

type Client = ReturnType<typeof cloudflareClient>;
async function verifyCustomDomain(api: Client, host: string, projectName: string) {
  const query = new URLSearchParams({
    hostname: host.toLowerCase(),
    service: projectName,
    environment: "production",
  });
  const domains = await api("/domains?" + query);
  const matches =
    Array.isArray(domains) &&
    domains.length === 1 &&
    domains[0]?.enabled === true &&
    domains[0].hostname === host.toLowerCase() &&
    domains[0].service === projectName &&
    domains[0].environment === "production";
  if (!matches)
    throw new DeploymentError(
      409,
      "The selected custom domain is not an enabled domain for this production Worker."
    );
}

async function verifyTarget(input: DeployInput, api: Client, script: string) {
  const { proxy, current } = inspectDeployment(input);
  const host = proxy?.host;
  if (host && !host.toLowerCase().endsWith(".workers.dev")) {
    await verifyCustomDomain(api, host, input.projectName);
    return { host, generation: current?.generation, enableDefault: false };
  }
  // Never overwrite an existing remote script during a new registration.
  if (!proxy && !current && (await api(script + "/settings", {}, true)) !== null) {
    throw new DeploymentError(
      409,
      "This Worker already exists. Select its registry entry or choose a different script name."
    );
  }
  const result = (await api("/subdomain")) as { subdomain?: unknown };
  if (typeof result.subdomain !== "string" || !/^[a-z0-9-]+$/.test(result.subdomain)) {
    throw new DeploymentError(409, "Set up a workers.dev subdomain before deploying.");
  }
  const expected = input.projectName + "." + result.subdomain + ".workers.dev";
  if (host && host.toLowerCase() !== expected)
    throw new DeploymentError(409, "The selected endpoint does not match this account and Worker.");
  return { host: host ?? expected, generation: current?.generation, enableDefault: true };
}

export async function deployCloudflareRelay(input: DeployInput, caller: AbortSignal) {
  const signal = AbortSignal.any([caller, AbortSignal.timeout(35_000)]);
  const api = cloudflareClient(input, signal);
  const script = "/scripts/" + input.projectName;
  let claim: ReturnType<typeof claimDeployment> | undefined;
  let stage: DeploymentStage = "preflight";
  try {
    log.debug("Checking selected Worker identity");
    const { host, generation, enableDefault } = await verifyTarget(input, api, script);
    signal.throwIfAborted();
    stage = "storage";
    claim = claimDeployment(input, host, input.replaceAuth === true, generation);
    const { operationId } = claim;
    log.info({ operationId }, "Prepared relay deployment");
    stage = "upload";
    const upload = buildCloudflareWorkerUploadRequest(buildCloudflareWorkerScript(), {
      body_part: "index.js",
      compatibility_date: "2026-03-20",
      observability: { enabled: true },
      bindings: [{ type: "secret_text", name: "OMNIROUTE_RELAY_AUTH", text: claim.auth }],
    });
    await api(script, { method: "PUT", headers: upload.headers, body: upload.body });
    if (enableDefault) {
      const domain = (await api(script + "/subdomain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ enabled: true }),
      })) as { enabled?: boolean };
      if (domain.enabled !== true)
        throw new DeploymentError(502, "The default Worker endpoint could not be enabled.");
    }
    stage = "verify";
    const relayUrl = "https://" + host;
    const verified = await checkCloudflareRelay(relayUrl, claim.auth, signal);
    signal.throwIfAborted();
    if (verified !== "accepted")
      throw new DeploymentError(
        502,
        "Worker verification is pending. Check the configured endpoint and retry."
      );
    stage = "promotion";
    const poolProxyId = promoteDeployment(claim);
    log.info({ operationId, proxyId: poolProxyId }, "Verified relay deployment");
    return { success: true as const, verified: true, relayUrl, poolProxyId };
  } catch (error) {
    return deploymentFailure(error, claim, stage, signal.aborted);
  }
}

type DeploymentStage = "preflight" | "storage" | "upload" | "verify" | "promotion";

function describeFailure(error: unknown, stage: DeploymentStage, aborted: boolean) {
  const storage = stage === "storage" || stage === "promotion";
  const known = error instanceof DeploymentError;
  const status = known ? error.status : aborted ? 504 : storage ? 500 : 502;
  const message = known
    ? error.message
    : storage
      ? "The local deployment could not be saved. Check storage and retry."
      : "The Worker operation did not complete. Check connectivity and retry.";
  return { status, message };
}

function deploymentFailure(
  error: unknown,
  claim: ReturnType<typeof claimDeployment> | undefined,
  stage: DeploymentStage,
  aborted: boolean
) {
  const operationId = claim?.operationId;
  if (claim) {
    try {
      releaseDeployment(claim);
    } catch {
      log.error(
        { operationId },
        "Could not release relay deployment claim. It will expire automatically."
      );
    }
  }
  const { status, message } = describeFailure(error, stage, aborted);
  log.warn({ operationId, status, stage }, "Relay deployment did not complete");
  return { success: false as const, status, message, operationId };
}
