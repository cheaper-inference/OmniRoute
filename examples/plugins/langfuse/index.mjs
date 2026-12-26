/**
 * Langfuse Plugin — emits generation traces for every LLM completion.
 *
 * Records model, provider, prompt, completion, token usage, latency,
 * and error details to Langfuse cloud or self-hosted. Streaming requests
 * are traced with prompt and token usage, without the completion text.
 *
 * Spans are posted as OTLP/HTTP JSON to Langfuse's OpenTelemetry endpoint,
 * so the plugin has no runtime dependency.
 *
 * @module langfuse
 */

import { randomBytes } from "node:crypto";

/** Streaming requests waiting for their other half, by requestId. */
const pendingStreams = new Map();
const MAX_PENDING_STREAMS = 1000;

/** Spans waiting for the next flush, and the config they are sent with. */
let buffer = [];
let bufferConfig = null;
let flushTimer = null;
const inFlight = new Set();
const SEND_TIMEOUT_MS = 10000;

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
  const input = usage.prompt_tokens ?? usage.input_tokens;
  const output = usage.completion_tokens ?? usage.output_tokens;
  const total =
    usage.total_tokens ??
    (input === undefined && output === undefined ? undefined : (input ?? 0) + (output ?? 0));
  return { input, output, total };
}

/** OTLP attribute list. Objects travel as JSON strings; empty values are left out. */
function toAttributes(values) {
  const attributes = [];
  for (const [key, value] of Object.entries(values)) {
    if (value === undefined || value === null) continue;
    const text = typeof value === "string" ? value : JSON.stringify(value);
    if (text === "{}") continue;
    attributes.push({ key, value: { stringValue: text } });
  }
  return attributes;
}

const toNanos = (ms) => `${Math.trunc(ms)}000000`;

function buildSpan(config, ctx, generation) {
  const body = ctx.body || {};
  const model = body.model || ctx.model || "unknown";
  return {
    traceId: randomBytes(16).toString("hex"),
    spanId: randomBytes(8).toString("hex"),
    name: "chat.completion",
    kind: 1,
    startTimeUnixNano: toNanos(ctx.metadata?.__langfuseStart || Date.now()),
    endTimeUnixNano: toNanos(Date.now()),
    attributes: toAttributes({
      "langfuse.trace.name": `omniroute:${model}`,
      "langfuse.user.id": ctx.userId,
      "langfuse.observation.type": "generation",
      "langfuse.observation.model.name": model,
      "langfuse.observation.model.parameters": {
        temperature: body.temperature,
        max_tokens: body.max_tokens,
        top_p: body.top_p,
      },
      "langfuse.observation.input": truncateBody(body.messages ?? body.input, config.redactBody),
      "langfuse.observation.output": generation.output,
      "langfuse.observation.usage_details": generation.usage,
      "langfuse.observation.level": generation.level,
      "langfuse.observation.status_message": generation.statusMessage,
      "langfuse.observation.metadata.provider": ctx.provider,
      "langfuse.observation.metadata.requestId": ctx.requestId,
      "langfuse.observation.metadata.omnirouteVersion": ctx.omnirouteVersion,
    }),
  };
}

/** One POST per batch. Only the status is logged: headers and bodies hold secrets or prompts. */
async function send(config, spans) {
  const host = String(config.host || "https://cloud.langfuse.com").replace(/\/+$/, "");
  const auth = Buffer.from(`${config.publicKey}:${config.secretKey}`).toString("base64");
  try {
    const response = await fetch(`${host}/api/public/otel/v1/traces`, {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
        "x-langfuse-ingestion-version": "4",
      },
      body: JSON.stringify({
        resourceSpans: [
          {
            resource: { attributes: toAttributes({ "service.name": "omniroute" }) },
            scopeSpans: [{ scope: { name: "omniroute-langfuse" }, spans }],
          },
        ],
      }),
      signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
    });
    await response.arrayBuffer();
    const line = `[langfuse] sent ${spans.length} span(s): HTTP ${response.status}`;
    if (response.ok) console.log(line);
    else console.error(line);
  } catch (err) {
    console.error(`[langfuse] sending ${spans.length} span(s) failed: ${err.name}`);
  }
}

function flush() {
  clearTimeout(flushTimer);
  flushTimer = null;
  if (buffer.length === 0) return;
  const request = send(bufferConfig, buffer);
  buffer = [];
  inFlight.add(request);
  request.finally(() => inFlight.delete(request));
}

/** Buffers a span; the batch leaves at config.flushAt spans or after config.flushInterval. */
function emit(config, ctx, generation) {
  if (!config.publicKey || !config.secretKey) return;
  try {
    buffer.push(buildSpan(config, ctx, generation));
  } catch (err) {
    console.error("[langfuse] trace emit failed:", err.message);
    return;
  }
  bufferConfig = config;
  if (buffer.length >= (config.flushAt ?? 15)) flush();
  else flushTimer ??= setTimeout(flush, config.flushInterval ?? 10000);
}

/**
 * A streaming request is traced once both onResponse (the request context) and
 * onStreamComplete (the usage) have arrived, in whichever order. Unsampled requests
 * leave a lone completion behind, which the size limit evicts.
 */
function joinStream(config, requestId, part) {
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
  emit(config, entry.ctx, {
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
 * onResponse — emit a Langfuse generation with prompt, completion, usage.
 */
export async function onResponse(ctx) {
  const config = ctx?.config || {};
  if (config.enabled === false) return;
  if (!ctx?.metadata?.__langfuseSampled) return;

  const response = ctx.response || {};
  if (response.streamed) {
    joinStream(config, ctx.requestId, { ctx });
    return;
  }

  const data = response.data || {};
  emit(config, ctx, {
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
  joinStream(config, event.requestId, { completion: event });
}

/**
 * onError — emit a failed generation with error details.
 */
export async function onError(ctx) {
  const config = ctx?.config || {};
  if (config.enabled === false) return;
  if (!ctx?.metadata?.__langfuseSampled) return;

  const error = ctx.error || {};
  emit(config, ctx, { level: "ERROR", statusMessage: error.message || String(error) });
}

/**
 * onShutdown — flush pending spans before OmniRoute exits.
 */
export async function onShutdown() {
  flush();
  await Promise.all(inFlight);
}
