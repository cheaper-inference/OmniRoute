/**
 * Langfuse Plugin — emits generation traces for every LLM completion.
 *
 * Records model, provider, prompt, completion, token usage, latency,
 * and error details to Langfuse cloud or self-hosted. Streaming requests
 * are traced with prompt and token usage, without the completion text.
 *
 * @module langfuse
 */

let langfuseClient = null;

/** Streaming requests waiting for their other half, by requestId. */
const pendingStreams = new Map();
const MAX_PENDING_STREAMS = 1000;

/**
 * Lazy-init the Langfuse SDK. First trace request creates the client; the SDK
 * batches events and flushes per config.flushAt / config.flushInterval.
 */
async function getClient(config) {
  if (langfuseClient) return langfuseClient;
  if (!config.publicKey || !config.secretKey) return null;
  try {
    const { Langfuse } = await import("langfuse");
    langfuseClient = new Langfuse({
      publicKey: config.publicKey,
      secretKey: config.secretKey,
      baseUrl: config.host || "https://cloud.langfuse.com",
      flushAt: config.flushAt ?? 15,
      flushInterval: config.flushInterval ?? 10000,
    });
    return langfuseClient;
  } catch (err) {
    console.error("[langfuse] SDK import failed:", err.message);
    return null;
  }
}

function shouldSample(rate) {
  if (rate >= 1) return true;
  if (rate <= 0) return false;
  return Math.random() < rate;
}

function truncateBody(body, redact) {
  if (redact) return "[REDACTED]";
  if (body === undefined || body === null) return undefined;
  return body;
}

/** Token usage in either the OpenAI or the Anthropic / Responses field names. */
function toUsage(usage = {}) {
  const promptTokens = usage.prompt_tokens ?? usage.input_tokens;
  const completionTokens = usage.completion_tokens ?? usage.output_tokens;
  const totalTokens =
    usage.total_tokens ??
    (promptTokens === undefined && completionTokens === undefined
      ? undefined
      : (promptTokens ?? 0) + (completionTokens ?? 0));
  return { promptTokens, completionTokens, totalTokens };
}

async function emit(config, ctx, generation) {
  const client = await getClient(config);
  if (!client) return;

  const body = ctx.body || {};
  const model = body.model || ctx.model || "unknown";

  try {
    const trace = client.trace({
      name: `omniroute:${model}`,
      userId: ctx.userId,
      metadata: {
        provider: ctx.provider,
        requestId: ctx.requestId,
        omnirouteVersion: ctx.omnirouteVersion,
      },
    });
    trace.generation({
      name: "chat.completion",
      model,
      modelParameters: {
        temperature: body.temperature,
        max_tokens: body.max_tokens,
        top_p: body.top_p,
      },
      input: truncateBody(body.messages ?? body.input, config.redactBody),
      startTime: new Date(ctx.metadata?.__langfuseStart || Date.now()),
      endTime: new Date(),
      ...generation,
    });
  } catch (err) {
    console.error("[langfuse] trace emit failed:", err.message);
  }
}

/**
 * A streaming request is traced once both onResponse (the request context) and
 * onStreamComplete (the usage) have arrived, in whichever order. Unsampled requests
 * leave a lone completion behind, which the size limit evicts.
 */
async function joinStream(config, requestId, part) {
  const entry = { ...pendingStreams.get(requestId), ...part };
  if (!entry.ctx || !entry.completion) {
    pendingStreams.set(requestId, entry);
    if (pendingStreams.size > MAX_PENDING_STREAMS) {
      pendingStreams.delete(pendingStreams.keys().next().value);
    }
    return;
  }
  pendingStreams.delete(requestId);
  const { status, usage, errorCode } = entry.completion;
  const failed = Boolean(errorCode) || status >= 400;
  await emit(config, entry.ctx, {
    usage: toUsage(usage),
    ...(failed ? { level: "ERROR", statusMessage: errorCode || `HTTP ${status}` } : {}),
  });
}

/**
 * onRequest — mark trace start, capture request metadata.
 */
export async function onRequest(ctx) {
  const config = ctx?.config || {};
  if (config.enabled === false) return;
  if (!shouldSample(config.sampleRate ?? 1)) return;
  if (ctx?.metadata) {
    ctx.metadata.__langfuseStart = Date.now();
    ctx.metadata.__langfuseSampled = true;
  }
}

/**
 * onResponse — emit a Langfuse generation event with prompt, completion, usage.
 */
export async function onResponse(ctx) {
  const config = ctx?.config || {};
  if (config.enabled === false) return;
  if (!ctx?.metadata?.__langfuseSampled) return;

  const response = ctx.response || {};
  if (response.streamed) {
    await joinStream(config, ctx.requestId, { ctx });
    return;
  }

  const data = response.data || {};
  await emit(config, ctx, {
    output: truncateBody(
      data.choices?.[0]?.message ?? data.content ?? data.output,
      config.redactBody
    ),
    usage: toUsage(data.usage),
  });
}

/**
 * onStreamComplete — usage and status of a consumed stream.
 */
export async function onStreamComplete(event) {
  const config = event?.config || {};
  if (config.enabled === false || !event?.requestId) return;
  await joinStream(config, event.requestId, { completion: event });
}

/**
 * onError — emit a failed generation with error details.
 */
export async function onError(ctx) {
  const config = ctx?.config || {};
  if (config.enabled === false) return;
  if (!ctx?.metadata?.__langfuseSampled) return;

  const error = ctx.error || {};
  await emit(config, ctx, { level: "ERROR", statusMessage: error.message || String(error) });
}

/**
 * onShutdown — flush pending events before OmniRoute exits.
 */
export async function onShutdown() {
  if (!langfuseClient) return;
  try {
    await langfuseClient.shutdownAsync();
  } catch (err) {
    console.error("[langfuse] shutdown failed:", err.message);
  }
}
