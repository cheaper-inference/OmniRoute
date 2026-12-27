import { echoModelInObject } from "../../services/responseModelEcho.ts";
import type { PersistAttemptLogsArgs } from "./attemptLogging.ts";
import { prepareDispatchBody } from "./executeProviderRequest.ts";
import type { createManagedLeaseFence } from "./managedLeaseFence.ts";
import { isJsonRecord } from "./nonStreamingResponseParse.ts";
import {
  attemptPiiCacheRead,
  discardPiiCacheWrite,
  piiCacheHeaderContext,
  piiExactCacheAllowsCurrentOutputPolicy,
} from "./piiExactCache.ts";

type PreparedDispatch = Awaited<ReturnType<typeof prepareDispatchBody>>;
type ReplayOptions = Parameters<typeof attemptPiiCacheRead>[0];
type ReplayBody = NonNullable<ReturnType<typeof attemptPiiCacheRead>>["maskedResponse"];

export function createPiiCacheDispatchState(piiTokensMinted: boolean) {
  let initial: { prepared: PreparedDispatch; source: string; connection: string } | undefined;
  let headers: readonly [string, string] | undefined;
  return {
    prepare(prepared: PreparedDispatch, body: unknown, connection: string) {
      initial = { prepared, source: JSON.stringify(body), connection };
    },
    bindHeaders(upstream: string, client: string) {
      headers = [upstream, client];
      return headers;
    },
    checkHeader<T extends Record<string, string> | null | undefined>(value: T, index: 0 | 1): T {
      if (headers && piiCacheHeaderContext(value) !== headers[index]) {
        discardPiiCacheWrite();
        headers = undefined;
      }
      return value;
    },
    consume(
      requestedModel: string,
      effectiveModel: string,
      currentConnectionId: () => string | null | undefined,
      body: () => unknown
    ): PreparedDispatch | undefined {
      const first = initial;
      initial = undefined;
      if (
        first &&
        first.connection === currentConnectionId() &&
        requestedModel === effectiveModel &&
        first.source === JSON.stringify(body())
      )
        return first.prepared;
      if (piiTokensMinted) discardPiiCacheWrite();
      return undefined;
    },
  };
}

interface LookupOptions
  extends
    Pick<
      ReplayOptions,
      "piiTokensMinted" | "provider" | "model" | "endpoint" | "connectionId" | "lease"
    >,
    ReturnType<typeof createManagedLeaseFence> {
  dispatch: ReturnType<typeof createPiiCacheDispatchState>;
  deps: Parameters<typeof prepareDispatchBody>[0];
  callerId: string;
  connectionId: string;
  requestedModel: string;
  echoModel: string | null | undefined;
  translatedBody: () => unknown;
  buildUpstreamHeadersForExecute: (model: string) => Record<string, string>;
  getExecutorClientHeaders: () => Record<string, string> | null | undefined;
  abandonDispatch: () => void;
  logConvertedResponse: (response: ReplayBody) => void;
  persistAttemptLogs: (args: PersistAttemptLogsArgs) => void;
  finalizeHit: (response: ReplayBody) => void;
}

/** Stage the first dispatch and check the existing cache at the same pre-provider boundary. */
export async function runPiiExactCacheLookup(opts: LookupOptions) {
  try {
    // A failed preparation is still classified by the ordinary provider leg.
    const prepared = await prepareDispatchBody(opts.deps, opts.model).catch(() => null);
    if (prepared) opts.dispatch.prepare(prepared, opts.translatedBody(), opts.connectionId);
    if (!(
      prepared &&
      prepared.logprobs !== true &&
      !prepared.tools &&
      !prepared.functions &&
      (prepared.n === undefined || prepared.n === 1) &&
      (await piiExactCacheAllowsCurrentOutputPolicy())
    ))
      return;
    try {
      opts.assertManagedLeaseFence(opts.connectionId);
    } catch (error) {
      const code = opts.getManagedLeaseFenceErrorCode(
        isJsonRecord(error) && typeof error.code === "string" ? error.code : undefined
      );
      if (!code) throw error;
      opts.abandonDispatch();
      return opts.managedLeaseFenceErrorResult(code);
    }
    const headerContext = opts.dispatch.bindHeaders(
      piiCacheHeaderContext(opts.buildUpstreamHeadersForExecute(opts.model)),
      piiCacheHeaderContext(opts.getExecutorClientHeaders())
    );
    const hit = attemptPiiCacheRead({
      stream: false,
      piiTokensMinted: opts.piiTokensMinted,
      maskedBody: prepared,
      callerId: opts.callerId,
      provider: opts.provider,
      model: opts.model,
      endpoint: opts.endpoint,
      connectionId: opts.connectionId,
      headerContext,
      lease: opts.lease,
    });
    if (!hit) return;

    return finalizeCacheHit(opts, hit);
  } catch (error) {
    opts.abandonDispatch();
    throw error;
  }
}

function finalizeCacheHit(
  opts: LookupOptions,
  hit: NonNullable<ReturnType<typeof attemptPiiCacheRead>>
) {
  // Match semantic-hit finalization without awaiting after the policy/lease checks.
  const response = hit.maskedResponse;
  echoModelInObject(response, opts.requestedModel);
  if (opts.echoModel) echoModelInObject(response, opts.echoModel);
  opts.logConvertedResponse(response);
  opts.persistAttemptLogs({
    status: 200,
    tokens: response.usage,
    responseBody: response,
    providerRequest: null,
    providerResponse: null,
    clientResponse: response,
    // The two log buckets distinguish cached replies from upstream calls.
    // Use the existing cache bucket for accounting. The response header
    // distinguishes exact hits from semantic hits.
    cacheSource: "semantic",
  });
  opts.finalizeHit(response);
  return {
    success: true as const,
    providerEvidence: "cache-replay" as const,
    response: new Response(JSON.stringify(response), {
      status: hit.response.status,
      headers: hit.response.headers,
    }),
  };
}
