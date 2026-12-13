import diagnostics from "node:diagnostics_channel";
import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { createWriteStream, mkdirSync } from "node:fs";
import { join } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { resolveDataDir } from "../data-dir.mjs";
import { createTokenBreakdownObserver, getToolDefinitions } from "./tokenBreakdown.mjs";

const MAX_FRAME = 256 * 1024;
const MAX_EVENT_FIELDS = 4096;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const REASONS = new Set([
  "tools_changed",
  "model_changed",
  "settings_changed",
  "input_changed",
  "cache_expired",
  "no_matching_prefix",
]);
const number = (x) => (typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : null);

function responseMode(headers) {
  let type;
  let encoded = false;
  const read = (key, value) => {
    const name = String(key).toLowerCase();
    if (name === "content-type") type = String(value).toLowerCase();
    if (name === "content-encoding") {
      encoded ||= String(value)
        .split(",")
        .some((coding) => {
          const encoding = coding.trim().toLowerCase();
          return encoding !== "" && encoding !== "identity";
        });
    }
  };

  if (Array.isArray(headers)) {
    for (let i = 0; i + 1 < headers.length; i += 2) read(headers[i], headers[i + 1]);
  } else {
    for (const [name, value] of Object.entries(headers ?? {})) read(name, value);
  }

  if (encoded) return "encoded";
  return type === undefined || type.includes("text/event-stream") ? "sse" : "json";
}

// Passive observation only: never add headers, consume streams, or alter inference.
export function installCacheDiagnostics({
  emit,
  maxBodyBytes = 8 * 1024 * 1024,
  tokenBreakdown = process.env.OMNIROUTE_TOKEN_BREAKDOWN !== "0",
} = {}) {
  if (typeof emit !== "function") throw new TypeError("An emit callback is required");
  const key = randomBytes(32),
    pending = new Map(),
    previous = new Map(),
    subscriptions = [];
  let active = true;
  const hash = (value) =>
    createHmac("sha256", key)
      .update(typeof value === "string" ? value : JSON.stringify(value ?? null))
      .digest("hex")
      .slice(0, 24);
  const send = (record) => {
    try {
      emit({ timestamp: new Date().toISOString(), component: "CACHE_DIAG", ...record });
    } catch {
      /* never break inference */
    }
  };
  const counter = tokenBreakdown ? createTokenBreakdownObserver({ emit: send }) : null;
  const subscribe = (name, fn) => {
    const channel = diagnostics.channel(`undici:request:${name}`);
    const callback = (message) => {
      if (!active) return;
      try {
        fn(message);
      } catch {
        send({ phase: "observer_error", category: "invalid_event" });
      }
    };
    channel.subscribe(callback);
    subscriptions.push([channel, callback]);
  };
  subscribe("create", ({ request }) => {
    const url = new URL(request.path, String(request.origin));
    if (request.method !== "POST" || url.protocol !== "https:") return;
    const provider =
      url.hostname === "api.openai.com" &&
      /^\/v1\/(responses|chat\/completions)$/.test(url.pathname)
        ? "openai"
        : url.hostname === "chatgpt.com" &&
            /^\/backend-api\/codex\/responses(?:\/lite)?$/.test(url.pathname)
          ? "codex"
          : null;
    if (!provider) return;
    if (pending.size >= 8) {
      send({ phase: "skipped", category: "concurrency_cap", provider });
      return;
    }
    const headers = Array.isArray(request.headers) ? request.headers : [],
      identity = [];
    for (let i = 0; i < headers.length; i += 2) {
      if (
        ["authorization", "chatgpt-account-id", "openai-organization", "openai-project"].includes(
          String(headers[i]).toLowerCase()
        )
      )
        identity.push(headers[i], headers[i + 1]);
    }
    const s = {
      id: randomUUID(),
      provider,
      scope: hash(identity),
      chunks: [],
      bytes: 0,
      bodyState: "pending",
      request: null,
      decoder: new StringDecoder("utf8"),
      line: "",
      lineBytes: 0,
      data: [],
      dataBytes: 0,
      dropping: false,
      discardEvent: false,
      skipLF: false,
      usage: null,
      status: null,
      mode: "sse",
      started: Date.now(),
    };
    pending.set(request, s);
  });
  subscribe("bodyChunkSent", ({ request, chunk }) => {
    const s = pending.get(request);
    if (!s) return;
    const b = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    s.bytes += b.length;
    if (s.bytes > maxBodyBytes) {
      s.chunks.length = 0;
      s.bodyState = "oversized";
    } else if (s.bodyState !== "oversized") s.chunks.push(Buffer.from(b));
  });
  subscribe("bodySent", ({ request }) => {
    const s = pending.get(request);
    if (!s) return;
    let body;
    if (s.bodyState !== "oversized") {
      const raw = Buffer.concat(s.chunks);
      try {
        body = JSON.parse(raw.toString("utf8"));
        s.bodyState = "parsed";
      } catch {
        s.bodyState = "invalid_json";
      }
      if (body && typeof body === "object" && !Array.isArray(body)) {
        counter?.submit(s.id, raw);
      } else {
        body = undefined;
        if (counter) {
          const state = s.bodyState === "parsed" ? "unsupported_body" : "invalid_json";
          send({ phase: "token_breakdown", id: s.id, state });
        }
      }
      raw.fill(0);
    }
    if (s.bodyState === "oversized" && counter)
      send({ phase: "token_breakdown", id: s.id, state: "oversized" });
    s.chunks.length = 0;
    if (!active) return;
    const items = Array.isArray(body?.input)
      ? body.input
      : Array.isArray(body?.messages)
        ? body.messages
        : [];
    const model =
      typeof body?.model === "string" && /^(gpt-|o\d)[a-zA-Z0-9._-]{1,80}$/.test(body.model)
        ? body.model
        : "unrecognized";
    const instructions =
      body?.instructions ?? items.filter((x) => x?.role === "system" || x?.role === "developer");
    const tools = getToolDefinitions(body);
    const itemHashes = items.slice(0, 256).map((x) => hash(x));
    const summary = {
      bodyState: s.bodyState,
      bytes: s.bytes,
      model,
      itemCount: items.length,
      toolsCount: tools.length,
      instructions: body ? hash(instructions) : null,
      tools: body ? hash(tools) : null,
      inputHead: body
        ? hash(JSON.stringify(body.input ?? body.messages ?? "").slice(0, 8192))
        : null,
      cacheKey: body?.prompt_cache_key ? hash(body.prompt_cache_key) : null,
      cacheModeExplicit: body?.prompt_cache_options?.mode === "explicit",
      options: body
        ? hash({
            tier: body.service_tier,
            reasoning: body.reasoning ?? body.reasoning_effort,
            cache: body.prompt_cache_options,
          })
        : null,
    };
    const group = `${s.provider}:${s.scope}:${model}`,
      prior = previous.get(group);
    let comparison = null;
    if (prior && body) {
      let commonItems = 0;
      while (
        commonItems < Math.min(itemHashes.length, prior.itemHashes.length) &&
        itemHashes[commonItems] === prior.itemHashes[commonItems]
      )
        commonItems++;
      comparison = {
        priorId: prior.id,
        instructionsSame: summary.instructions === prior.summary.instructions,
        toolsSame: summary.tools === prior.summary.tools,
        inputHeadSame: summary.inputHead === prior.summary.inputHead,
        optionsSame: summary.options === prior.summary.options,
        cacheKeySame: summary.cacheKey === prior.summary.cacheKey,
        commonItems,
        comparedItemsCapped: items.length > 256,
        mayBeDifferentSession: true,
      };
    }
    if (body) {
      if (previous.size >= 64) previous.delete(previous.keys().next().value);
      previous.set(group, { id: s.id, summary, itemHashes });
    }
    s.request = summary;
    send({
      phase: "sent",
      id: s.id,
      provider: s.provider,
      scope: s.scope,
      request: summary,
      comparison,
    });
  });
  subscribe("headers", ({ request, response }) => {
    const s = pending.get(request);
    if (!s) return;
    s.status = number(response.statusCode);
    s.mode = responseMode(response.headers);
  });
  const harvest = (s, text) => {
    let x;
    try {
      x = JSON.parse(text);
    } catch {
      return;
    }
    const u = x?.response?.usage ?? x?.usage;
    if (u && typeof u === "object") {
      s.usage = {
        input_tokens: number(u.input_tokens ?? u.prompt_tokens),
        output_tokens: number(u.output_tokens ?? u.completion_tokens),
        cached_tokens: number(
          u.input_tokens_details?.cached_tokens ??
            u.prompt_tokens_details?.cached_tokens ??
            u.cache_read_input_tokens ??
            u.cached_tokens
        ),
        cache_write_tokens: number(
          u.input_tokens_details?.cache_write_tokens ??
            u.prompt_tokens_details?.cache_write_tokens ??
            u.cache_creation_input_tokens
        ),
        reasoning_tokens: number(
          u.output_tokens_details?.reasoning_tokens ?? u.completion_tokens_details?.reasoning_tokens
        ),
      };
    }
    const reason =
      x?.response?.prompt_cache_diagnostics?.reason ?? x?.prompt_cache_diagnostics?.reason;
    if (REASONS.has(reason)) s.reason = reason;
  };
  const resetData = (s) => {
    s.data.length = 0;
    s.dataBytes = 0;
  };
  const discardEvent = (s) => {
    s.discardEvent = true;
    resetData(s);
  };
  const append = (s, text) => {
    if (!text || s.dropping) return;
    const bytes = s.lineBytes + Buffer.byteLength(text);
    if (s.discardEvent || bytes > MAX_FRAME) {
      s.line = "";
      s.dropping = true;
      return;
    }
    s.line += text;
    s.lineBytes = bytes;
  };
  const finishLine = (s) => {
    const { line, dropping } = s;
    s.line = "";
    s.lineBytes = 0;
    s.dropping = false;
    if (dropping) {
      discardEvent(s);
    } else if (!line) {
      if (!s.discardEvent && s.data.length) harvest(s, s.data.join("\n"));
      resetData(s);
      s.discardEvent = false;
    } else if (!s.discardEvent && (line === "data" || line.startsWith("data:"))) {
      const value = line.slice(line[5] === " " ? 6 : 5);
      const bytes = s.dataBytes + Buffer.byteLength(value) + (s.data.length ? 1 : 0);
      if (bytes > MAX_FRAME || s.data.length >= MAX_EVENT_FIELDS) {
        discardEvent(s);
      } else {
        s.data.push(value);
        s.dataBytes = bytes;
      }
    }
  };
  subscribe("bodyChunkReceived", ({ request, chunk }) => {
    const s = pending.get(request);
    if (!s || s.mode === "encoded" || (s.mode === "json" && s.dropping)) return;
    const text = s.decoder.write(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    if (!text) return;
    if (s.mode === "json") {
      append(s, text);
      return;
    }

    // Treat CRLF as one delimiter even when the network splits it across chunks.
    let start = s.skipLF && text[0] === "\n" ? 1 : 0;
    s.skipLF = text.endsWith("\r");
    const breaks = /\r\n|[\r\n]/g;
    breaks.lastIndex = start;
    let match;
    while ((match = breaks.exec(text)) !== null) {
      append(s, text.slice(start, match.index));
      finishLine(s);
      start = breaks.lastIndex;
    }
    append(s, text.slice(start));
  });
  const finish = (request, outcome) => {
    const s = pending.get(request);
    if (!s) return;
    if (s.mode === "json" && !s.dropping) harvest(s, s.line);
    send({
      phase: "complete",
      id: s.id,
      provider: s.provider,
      status: s.status,
      durationMs: Date.now() - s.started,
      outcome,
      request: s.request ?? { bodyState: s.bodyState, bytes: s.bytes },
      usage: s.usage,
      cacheMissReason: s.reason ?? null,
      responseEncodingUnsupported: s.mode === "encoded",
    });
    s.chunks.length = 0;
    s.line = "";
    resetData(s);
    pending.delete(request);
  };
  subscribe("trailers", ({ request }) => finish(request, "received"));
  subscribe("error", ({ request }) => finish(request, "transport_error"));
  const sweep = setInterval(() => {
    for (const [r, s] of pending)
      if (Date.now() - s.started > 120000) finish(r, "observation_timeout");
  }, 30000);
  sweep.unref();
  return () => {
    if (active) {
      active = false;
      clearInterval(sweep);
      for (const [c, cb] of subscriptions) c.unsubscribe(cb);
      pending.clear();
      previous.clear();
      key.fill(0);
    }
    return counter?.stop();
  };
}

function startFileObserver() {
  if (process.env.OMNIROUTE_CACHE_DIAGNOSTICS === "0") return;
  const dir = join(resolveDataDir(), "logs", "cache-diagnostics");
  try {
    mkdirSync(dir, { recursive: true });
    const name = `cache_${new Date().toISOString().replace(/[:.]/g, "-")}_${process.pid}_${randomUUID().slice(0, 8)}.jsonl`;
    const stream = createWriteStream(join(dir, name), {
      flags: "wx",
      mode: 0o600,
      encoding: "utf8",
      highWaterMark: 64 * 1024,
    });
    let bytes = 0,
      writable = true,
      closed = false,
      warned = false;
    const close = () => {
      if (closed) return;
      closed = true;
      process.removeListener("beforeExit", close);
      stop();
      if (!stream.destroyed) stream.end();
    };
    const write = (record) => {
      if (closed || !writable || stream.destroyed) return;
      const text = JSON.stringify(record) + "\n";
      const size = Buffer.byteLength(text);
      if (size > MAX_FILE_BYTES - bytes) {
        close();
        return;
      }
      bytes += size;
      writable = stream.write(text);
      if (bytes === MAX_FILE_BYTES) close();
    };
    const stop = installCacheDiagnostics({ emit: write });
    stream.on("drain", () => {
      writable = true;
    });
    stream.on("error", () => {
      close();
      if (!warned) {
        warned = true;
        console.error("[CACHE_DIAG] Private diagnostic file unavailable.");
      }
    });
    stream.once("close", close);
    process.once("beforeExit", close);
    write({
      timestamp: new Date().toISOString(),
      component: "CACHE_DIAG",
      phase: "startup",
      version: 4,
      pid: process.pid,
      transport: "undici",
      tokenBreakdown: process.env.OMNIROUTE_TOKEN_BREAKDOWN !== "0",
      maxFileBytes: MAX_FILE_BYTES,
    });
    console.log(
      "[CACHE_DIAG] Private cache diagnostics enabled; numeric token breakdown available unless opted out; prompt text and credentials are not logged."
    );
  } catch {
    console.error("[CACHE_DIAG] Private diagnostic file initialization failed.");
  }
}

if (process.execArgv.includes(import.meta.url)) startFileObserver();
