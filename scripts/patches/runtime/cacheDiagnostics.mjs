import diagnostics from "node:diagnostics_channel";
import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { createWriteStream, mkdirSync } from "node:fs";
import { join } from "node:path";
import { StringDecoder } from "node:string_decoder";
import { resolveDataDir } from "../data-dir.mjs";
import { createTokenBreakdownObserver } from "./tokenBreakdown.mjs";

const MAX_FRAME = 256 * 1024;
const REASONS = new Set([
  "tools_changed",
  "model_changed",
  "settings_changed",
  "input_changed",
  "cache_expired",
  "no_matching_prefix",
]);
const number = (x) => (typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : null);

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
      data: [],
      dropping: false,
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
      if (body && typeof body === "object" && !Array.isArray(body)) counter?.submit(s.id, raw);
      else if (counter) send({ phase: "token_breakdown", id: s.id, state: "invalid_json" });
      raw.fill(0);
    }
    if (s.bodyState === "oversized" && counter)
      send({ phase: "token_breakdown", id: s.id, state: "oversized" });
    s.chunks.length = 0;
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
    const itemHashes = items.slice(0, 256).map((x) => hash(x));
    const summary = {
      bodyState: s.bodyState,
      bytes: s.bytes,
      model,
      itemCount: items.length,
      toolsCount: Array.isArray(body?.tools) ? body.tools.length : 0,
      instructions: body ? hash(instructions) : null,
      tools: body ? hash(body.tools ?? []) : null,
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
    const h = response.headers ?? [];
    for (let i = 0; i < h.length; i += 2) {
      const name = String(h[i]).toLowerCase(),
        value = String(h[i + 1]).toLowerCase();
      if (name === "content-type") s.mode = value.includes("text/event-stream") ? "sse" : "json";
      if (name === "content-encoding" && value !== "identity") s.mode = "encoded";
    }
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
  const line = (s, text) => {
    if (!text) {
      if (s.data.length) harvest(s, s.data.join("\n"));
      s.data.length = 0;
      return;
    }
    if (text.startsWith("data:")) {
      const value = text.slice(5).trimStart();
      if (s.data.reduce((n, x) => n + x.length, 0) + value.length <= MAX_FRAME) s.data.push(value);
      else s.data.length = 0;
    }
  };
  subscribe("bodyChunkReceived", ({ request, chunk }) => {
    const s = pending.get(request);
    if (!s || s.mode === "encoded") return;
    const text = s.decoder.write(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    if (s.mode === "json") {
      if (!s.dropping && s.line.length + text.length <= MAX_FRAME) s.line += text;
      else {
        s.line = "";
        s.dropping = true;
      }
      return;
    }
    let start = 0;
    for (let i = 0; i < text.length; i++)
      if (text[i] === "\n") {
        const segment = text.slice(start, i);
        start = i + 1;
        if (!s.dropping && s.line.length + segment.length <= MAX_FRAME)
          line(s, (s.line + segment).replace(/\r$/, ""));
        s.line = "";
        s.dropping = false;
      }
    const tail = text.slice(start);
    if (!s.dropping && s.line.length + tail.length <= MAX_FRAME) s.line += tail;
    else {
      s.line = "";
      s.dropping = true;
    }
  });
  const finish = (request, outcome) => {
    const s = pending.get(request);
    if (!s) return;
    if (s.mode === "json" && !s.dropping) harvest(s, s.line);
    if (s.mode === "sse") {
      if (s.line && !s.dropping) line(s, s.line);
      line(s, "");
    }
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
    s.data.length = 0;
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
    clearInterval(sweep);
    for (const [c, cb] of subscriptions) c.unsubscribe(cb);
    pending.clear();
    previous.clear();
    key.fill(0);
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
      warned = false;
    stream.on("drain", () => {
      writable = true;
    });
    stream.on("error", () => {
      writable = false;
      if (!warned) {
        warned = true;
        console.error("[CACHE_DIAG] Private diagnostic file unavailable.");
      }
    });
    const stop = installCacheDiagnostics({
      emit(record) {
        if (!writable || stream.destroyed || bytes >= 10 * 1024 * 1024) return;
        const text = JSON.stringify(record) + "\n";
        bytes += Buffer.byteLength(text);
        writable = stream.write(text);
      },
    });
    stream.write(
      JSON.stringify({
        timestamp: new Date().toISOString(),
        component: "CACHE_DIAG",
        phase: "startup",
        version: 4,
        pid: process.pid,
        transport: "undici",
        tokenBreakdown: process.env.OMNIROUTE_TOKEN_BREAKDOWN !== "0",
        maxFileBytes: 10485760,
      }) + "\n"
    );
    process.once("beforeExit", () => {
      stop();
      stream.end();
    });
    console.log(
      "[CACHE_DIAG] Private cache diagnostics enabled; numeric token breakdown available unless opted out; prompt text and credentials are not logged."
    );
  } catch {
    console.error("[CACHE_DIAG] Private diagnostic file initialization failed.");
  }
}

if (process.execArgv.includes(import.meta.url)) startFileObserver();
