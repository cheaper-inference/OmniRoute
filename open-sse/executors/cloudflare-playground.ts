/**
 * CloudflarePlaygroundExecutor — Cloudflare AI Playground (No Auth) provider
 *
 * Reverse-engineered access to the free, anonymous Cloudflare AI Playground
 * (https://playground.ai.cloudflare.com). No account, no API key, no cookies:
 * chat runs over a PartySocket WebSocket speaking Cloudflare's `cf_agent` RPC
 * protocol, and the only gate is a browser-grade TLS fingerprint on the WS
 * upgrade. This executor therefore drives a headless Chromium via Playwright,
 * opens the WebSocket *inside the page context* (only a real browser TLS stack
 * passes the upgrade), and translates the `cf_agent` frame stream into
 * OpenAI-format chat completion chunks.
 *
 * Protocol (captured live 2026-08-15):
 *   - Transport: wss://playground.ai.cloudflare.com/agents/playground/<room>?_pk=<uuid>
 *   - Resume:    {"type":"cf_agent_stream_resume_request"}
 *   - Config:    {"type":"rpc","method":"setConfig","args":[{model,temperature,stream}]}
 *   - Chat:      {"id":<cid>,"init":{"method":"POST","body":{messages,trigger}},"type":"cf_agent_use_chat_request"}
 *   - Stream:    start → start-step → (reasoning-start/delta/end)* → text-start →
 *                text-delta* → finish-step → finish{messageMetadata.finishReason} → {done:true}
 *   - Errors:    {"error":true,"body":"{message,details}","id":<cid>} — e.g.
 *                "3021: rate limiting: inference request per min rate reached"
 *
 * Notes:
 *   - The playground's system prompt is server-side (set via setConfig by the
 *     app itself); client `system` messages are dropped. Tool calls are not
 *     implemented (v1) — text-only chat.
 *   - Upstream rate limits arrive in-band as `error:true` frames. Non-streaming
 *     requests surface them as HTTP 429/502; streaming requests emit an SSE
 *     error chunk before `[DONE]` (the response status is already committed).
 *     A server-side chat timeout follows the same rule: streaming requests
 *     emit a `timeout_error` chunk before `[DONE]` instead of silently
 *     completing (#10494).
 *   - Set CLOUDFLARE_PLAYGROUND_CHROME_PATH to point at a full desktop Chrome
 *     binary when Playwright's bundled Chromium gets fingerprint-blocked.
 */
import { randomUUID } from "crypto";
import { BaseExecutor, type ExecuteInput } from "./base.ts";
import { containsMediaKind } from "../utils/mediaParts.ts";
import { isMissingBrowserExecutable } from "./browserExecutableCheck.ts";
import { makeExecutorErrorResult as makeErrorResult } from "../utils/error.ts";
import { connectObscuraBrowser } from "../services/obscura.ts";
import {
  importPlaywright,
  resolveCloudflareChromiumOverride,
} from "../utils/playwrightChromium.ts";
import type { Browser, Page } from "playwright";

export const PLAYGROUND_URL = "https://playground.ai.cloudflare.com/";
const PLAYGROUND_WS_BASE = "wss://playground.ai.cloudflare.com/agents/playground/";
const PLAYGROUND_UA =
  "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/150.0.0.0 Safari/537.36";
const BROWSER_ARGS = [
  "--disable-blink-features=AutomationControlled",
  "--no-first-run",
  "--no-default-browser-check",
];
const MODEL_PREFIX = "@cf/";
const DEFAULT_MODEL = "zai-org/glm-4.7-flash";
const DEFAULT_TEMPERATURE = 0.7;
const NAV_TIMEOUT_MS = 45_000;
const CHAT_TIMEOUT_MS = 120_000;
const BLOCKED_MESSAGE =
  "Cloudflare Playground blocked the headless browser (fingerprint check). Set CLOUDFLARE_PLAYGROUND_CHROME_PATH to a full desktop Chrome binary and retry.";

// ── Frame parsing & translation (pure — unit-tested against live captures) ──

export interface CfChatFrame {
  id?: string;
  type?: string;
  error?: boolean;
  done?: boolean;
  body?: unknown;
  seq?: number;
  replay?: boolean;
}

/** Parse a raw WS frame. Returns null for non-JSON / unrelated frames. */
export function parseCfFrame(raw: string): CfChatFrame | null {
  try {
    const msg = JSON.parse(raw) as CfChatFrame;
    if (msg && typeof msg === "object" && typeof msg.type === "string") return msg;
  } catch {
    /* non-JSON — ignore */
  }
  return null;
}

export interface CfStreamEvent {
  type: "role" | "content" | "reasoning" | "held" | "finish";
  value?: string;
  /** Only on `held`: the reasoning still held when the upstream ended (`value` is the content). */
  reasoning?: string;
}

/**
 * Some playground models (seen 2026-12-09 on mistral-small-3.1-24b-instruct, llama-4-scout-17b-16e-instruct and
 * qwen2.5-coder-32b-instruct) send every text delta twice, each copy with its own consecutive `seq` and no `replay`
 * flag ("P","P","ONG","ONG" -> "PPONGONG"), so the seq high-water mark cannot catch them. A single repeated token is
 * legitimate ("ha","ha"), so one pair proves nothing: deltas go out as they come unless the first two of a part are
 * equal; then they are held until the next pair, and only two identical pairs make the part doubled, after which the second of each pair is dropped. A pair that
 * does not match ends doubled mode and its delta is kept. Held deltas are released at the part's end.
 * Only those three models run the detector (DOUBLED_DELTA_MODELS): on any other model a reply that starts
 * "1","1","0","0" is real text and must come out as "1100", not "10".
 */
export class DeltaDoubling {
  private seen: string[] = [];
  private held: string[] = [];
  private mode: "probing" | "doubled" | "normal";
  private firstOfPair: string | null = null;
  private readonly enabled: boolean;

  /** `enabled: false` passes every delta through untouched. */
  constructor(enabled = true) {
    this.enabled = enabled;
    this.mode = enabled ? "probing" : "normal";
  }

  /** The text to emit now for this delta ("" to emit nothing yet). */
  push(delta: string): string {
    if (this.mode === "normal") return delta;
    if (this.mode === "doubled") {
      if (this.firstOfPair === null) {
        this.firstOfPair = delta;
        return delta;
      }
      const same = delta === this.firstOfPair;
      this.firstOfPair = null;
      if (same) return "";
      this.mode = "normal";
      return delta;
    }
    // probing: the first delta goes out at once; a second that differs settles it (normal, nothing held). Only when
    // the first two are equal is anything held, until the next pair says doubled (equal) or not (different).
    this.seen.push(delta);
    const n = this.seen.length;
    if (n === 1) return delta;
    if (n === 2) {
      if (delta !== this.seen[0]) {
        this.mode = "normal";
        return delta;
      }
      this.held.push(delta);
      return "";
    }
    this.held.push(delta);
    if (n < 4) return "";
    const [, , c, d] = this.seen;
    const held = this.held;
    this.held = [];
    if (c === d) {
      this.mode = "doubled";
      return c; // seen[1] and seen[3] were the copies
    }
    this.mode = "normal";
    return held.join("");
  }

  /** At the end of a text or reasoning part: whatever is still held, as sent. */
  flush(): string {
    const out = this.held.join("");
    this.held = [];
    this.seen = [];
    this.mode = this.enabled ? "probing" : "normal";
    this.firstOfPair = null;
    return out;
  }
}

/** The playground models recorded sending every delta twice (2026-12-09), without the `@cf/` prefix. */
const DOUBLED_DELTA_MODELS = new Set([
  "mistralai/mistral-small-3.1-24b-instruct",
  "meta/llama-4-scout-17b-16e-instruct",
  "qwen/qwen2.5-coder-32b-instruct",
]);

/** Whether `model` (with or without `@cf/`) is one of the models that double their deltas. */
export function sendsDoubledDeltas(model: string | undefined): boolean {
  if (!model) return false;
  return DOUBLED_DELTA_MODELS.has(
    model.startsWith(MODEL_PREFIX) ? model.slice(MODEL_PREFIX.length) : model
  );
}

/**
 * Translates `cf_agent_use_chat_response` frames for one chat id into
 * OpenAI-format stream events. Frames for other ids (RPC responses such as
 * `setConfig` also carry `done:true`!) and non-chat frame types
 * (`cf_agent_identity`, `cf_agent_state`, ...) are ignored.
 */
export class CfStreamParser {
  readonly chatId: string;
  done = false;
  text = "";
  reasoningText = "";
  finishReason: string | null = null;
  error: { status: number; message: string } | null = null;
  private seenStart = false;
  private maxSeq = -1;
  private doubled: { content: DeltaDoubling; reasoning: DeltaDoubling };

  constructor(chatId: string, model?: string) {
    this.chatId = chatId;
    const enabled = sendsDoubledDeltas(model);
    this.doubled = { content: new DeltaDoubling(enabled), reasoning: new DeltaDoubling(enabled) };
  }

  /**
   * `done` can arrive without text-end / reasoning-end: what DeltaDoubling still holds goes to the
   * stream as a `held` event too, not only to the non-stream text.
   */
  private releaseHeld(): CfStreamEvent | null {
    this.done = true;
    const reasoning = this.doubled.reasoning.flush();
    const content = this.doubled.content.flush();
    this.reasoningText += reasoning;
    this.text += content;
    if (!reasoning && !content) return null;
    return { type: "held", value: content, reasoning };
  }

  /**
   * Cloudflare Agents resumable streams tag chunks with a per-stream `seq` and
   * mark re-sent ones `replay: true`. Skip replayed chunks and any seq at or
   * below the high-water mark (never dedupe by text: repeated tokens are legit).
   */
  private isReplayedChunk(msg: CfChatFrame, body: Record<string, unknown>): boolean {
    if (msg.replay === true || body.replay === true) return true;
    const seq = typeof msg.seq === "number" ? msg.seq : body.seq;
    if (typeof seq !== "number" || !Number.isFinite(seq)) return false;
    if (seq <= this.maxSeq) return true;
    this.maxSeq = seq;
    return false;
  }

  /** Returns the SSE-relevant event, or null when the frame is ignorable. */
  push(raw: string): CfStreamEvent | null {
    const msg = parseCfFrame(raw);
    if (!msg || msg.type !== "cf_agent_use_chat_response" || msg.id !== this.chatId) return null;

    if (msg.error) {
      this.error = classifyError(msg.body);
      return null;
    }
    if (msg.done) return this.releaseHeld();

    let body: Record<string, unknown>;
    try {
      body =
        typeof msg.body === "string"
          ? (JSON.parse(msg.body) as Record<string, unknown>)
          : (msg.body as Record<string, unknown>);
    } catch {
      return null;
    }
    if (!body || typeof body.type !== "string") return null;

    if (
      (body.type === "text-delta" || body.type === "reasoning-delta") &&
      this.isReplayedChunk(msg, body)
    ) {
      return null;
    }

    switch (body.type) {
      case "start":
        if (this.seenStart) return null;
        this.seenStart = true;
        return { type: "role" };
      case "reasoning-delta": {
        const delta = typeof body.delta === "string" ? body.delta : "";
        if (!delta) return null;
        const out = this.doubled.reasoning.push(delta);
        if (!out) return null;
        this.reasoningText += out;
        return { type: "reasoning", value: out };
      }
      case "text-delta": {
        const delta = typeof body.delta === "string" ? body.delta : "";
        if (!delta) return null;
        const out = this.doubled.content.push(delta);
        if (!out) return null;
        this.text += out;
        return { type: "content", value: out };
      }
      case "reasoning-end": {
        const out = this.doubled.reasoning.flush();
        if (!out) return null;
        this.reasoningText += out;
        return { type: "reasoning", value: out };
      }
      case "text-end": {
        const out = this.doubled.content.flush();
        if (!out) return null;
        this.text += out;
        return { type: "content", value: out };
      }
      case "finish": {
        const meta = (body.messageMetadata ?? {}) as Record<string, unknown>;
        const reason = typeof meta.finishReason === "string" ? meta.finishReason : "stop";
        this.finishReason = reason;
        return { type: "finish", value: reason };
      }
      default:
        // reasoning-start/end, start-step, finish-step, text-start/end, heartbeat — ignored.
        return null;
    }
  }
}

/** SSE deltas for a `held` event: the reasoning first, then the content, as the parts came. */
function heldDeltas(event: CfStreamEvent): Array<Record<string, unknown>> {
  const deltas: Array<Record<string, unknown>> = [];
  if (event.reasoning) deltas.push({ reasoning_content: event.reasoning });
  if (event.value) deltas.push({ content: event.value });
  return deltas;
}

/** Map an in-band upstream error frame to an HTTP-ish status + clean message. */
function classifyError(body: unknown): { status: number; message: string } {
  let detail = "";
  if (typeof body === "string") {
    try {
      const parsed = JSON.parse(body) as Record<string, unknown>;
      detail = String(parsed.details || parsed.message || "");
    } catch {
      detail = body;
    }
  } else if (body && typeof body === "object") {
    const parsed = body as Record<string, unknown>;
    detail = String(parsed.details || parsed.message || "");
  }
  const status = /rate|limit|quota|throttl/i.test(detail) ? 429 : 502;
  return { status, message: detail || "Cloudflare Playground upstream error" };
}

// ── Message conversion ───────────────────────────────────────────────────────

export interface CfChatMessage {
  role: "user" | "assistant";
  parts: Array<{ type: "text"; text: string }>;
  id: string;
}

/**
 * Convert OpenAI-format messages to the playground's chat body shape.
 * `system` messages are dropped (the playground's persona is server-side) and
 * tool/image parts are flattened to text — v1 is text-only chat.
 */
export function toCfMessages(
  messages: Array<{ role?: string; content?: unknown }>
): CfChatMessage[] {
  const out: CfChatMessage[] = [];
  for (const message of messages ?? []) {
    if (message.role !== "user" && message.role !== "assistant") continue;
    let text = "";
    if (typeof message.content === "string") {
      text = message.content;
    } else if (Array.isArray(message.content)) {
      text = message.content
        .map((part) =>
          typeof part === "string" ? part : ((part as { text?: string })?.text ?? "")
        )
        .filter(Boolean)
        .join("\n");
    }
    if (!text) continue;
    out.push({ role: message.role, parts: [{ type: "text", text }], id: `m${out.length + 1}` });
  }
  return out;
}

/**
 * The Cloudflare Playground bridge uses text-only cf_agent chat parts. It has
 * no image-upload frame. Do not silently strip a client's image or launch a
 * browser for a request the bridge cannot fulfill (#16460).
 */
function isUnsupportedCfImagePart(value: unknown): boolean {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const part = value as Record<string, unknown>;
  return (
    part.type === "image_url" ||
    part.type === "input_image" ||
    part.type === "image" ||
    Object.hasOwn(part, "image_url")
  );
}

export function hasUnsupportedCfImageParts(messages: unknown): boolean {
  // Scan only known message/content/output/input envelopes. An iterative walk
  // catches deeply nested image parts without recursion overflow. The node
  // budget only bounds hot-path work: exhausting it fails OPEN (a long
  // text-only conversation is not evidence of an image), while a repeated
  // reference (impossible in parsed JSON) still fails closed.
  const pending: unknown[] = [messages];
  const visited = new WeakSet<object>();
  const maxNodes = 2048;
  let scanned = 0;
  while (pending.length > 0) {
    const value = pending.pop();
    if (!value || typeof value !== "object") continue;
    if (visited.has(value)) return true; // cycle or non-JSON repeated reference
    visited.add(value);
    if (++scanned > maxNodes) return false;
    if (Array.isArray(value)) {
      if (value.length > maxNodes) return false;
      for (const part of value) pending.push(part);
      continue;
    }
    if (isUnsupportedCfImagePart(value)) return true;
    const record = value as Record<string, unknown>;
    if (Array.isArray(record.images) && record.images.length > 0) return true;
    pending.push(record.content, record.output, record.input);
  }
  return false;
}

/**
 * A missing Playwright package/browser is a local runtime configuration
 * problem, not a transient Cloudflare upstream failure (#16460).
 */
export function classifyCfBrowserStartFailure(error: unknown): {
  status: number;
  message: string;
  fallbackHint?: "connection_cooldown";
} {
  const message = error instanceof Error ? error.message : String(error);
  if (isMissingBrowserExecutable(message)) {
    return {
      status: 503,
      fallbackHint: "connection_cooldown",
      message:
        "Cloudflare Playground needs Playwright and its Chromium browser. " +
        "Install the browser runtime (npm i playwright && npx playwright install chromium) " +
        "or use an OmniRoute browser-enabled deployment.",
    };
  }
  // Raw browser startup messages may contain local paths, proxy credentials,
  // or environment values. Never return them to a client (HR #12).
  return {
    status: 502,
    message: "Cloudflare Playground browser session failed. Check server logs for details.",
  };
}

// ── Transport ────────────────────────────────────────────────────────────────

export interface CfTransportConfig {
  model: string;
  messages: CfChatMessage[];
  temperature: number;
  signal?: AbortSignal | null;
}

export type CfTransportStartResult =
  | { ok: true }
  | { ok: false; status: number; message: string; fallbackHint?: "connection_cooldown" };

export interface CfTransport {
  start(config: CfTransportConfig): Promise<CfTransportStartResult>;
  frames(): AsyncGenerator<string>;
  close(): Promise<void>;
}

/** Open the anonymous playground session inside the browser page context. */
function openPlaygroundSession(args: {
  chatId: string;
  model: string;
  messages: CfChatMessage[];
  temperature: number;
  wsBase: string;
}): void {
  const { chatId, model, messages, temperature, wsBase } = args;
  const pk = crypto.randomUUID();
  const room = "playground-" + crypto.randomUUID().replace(/-/g, "").slice(0, 25);
  const socket = new WebSocket(wsBase + room + "?_pk=" + pk);
  const push = (raw: string) => {
    try {
      (window as unknown as { __cfpPush: (raw: string) => void }).__cfpPush(raw);
    } catch {
      /* page torn down */
    }
  };
  socket.onopen = () => {
    socket.send(JSON.stringify({ type: "cf_agent_stream_resume_request" }));
    socket.send(
      JSON.stringify({
        type: "rpc",
        id: "cfp-config",
        method: "setConfig",
        args: [{ model, temperature, stream: true }],
      })
    );
    socket.send(
      JSON.stringify({
        id: chatId,
        init: { method: "POST", body: JSON.stringify({ messages, trigger: "submit-message" }) },
        type: "cf_agent_use_chat_request",
      })
    );
  };
  socket.onmessage = (event: MessageEvent) => push(String(event.data));
  socket.onerror = () =>
    push(
      JSON.stringify({
        id: chatId,
        type: "cf_agent_use_chat_response",
        error: true,
        body: JSON.stringify({
          message: "Playground WebSocket error",
          details: "ws transport failed",
        }),
      })
    );
}

export class PlaywrightCfTransport implements CfTransport {
  private browser: Browser | null = null;
  private page: Page | null = null;
  private pending: string[] = [];
  private waiters: Array<(frame: string | null) => void> = [];
  private closed = false;
  private abortSignal: AbortSignal | null = null;
  private abortListener: (() => void) | null = null;

  constructor(
    private chatId: string,
    private chromeExecutablePath?: string
  ) {}

  async start(config: CfTransportConfig): Promise<CfTransportStartResult> {
    try {
      // #12274: prefer the shared Obscura browser (browser-grade TLS fingerprint
      // on the WS upgrade, ~30MB) over a full Chromium per request; fall back to
      // a direct Chromium launch when Obscura is unavailable.
      const obscura = await connectObscuraBrowser();
      const playwright = await importPlaywright();
      if (obscura) {
        this.browser = obscura.browser;
      } else {
        const executablePath = resolveCloudflareChromiumOverride(this.chromeExecutablePath);
        this.browser = await playwright.chromium.launch({
          ...(executablePath ? { executablePath } : {}),
          headless: true,
          args: BROWSER_ARGS,
        });
      }
      const context = await this.browser.newContext({ userAgent: PLAYGROUND_UA });
      const page = await context.newPage();
      this.page = page;
      await page.goto(PLAYGROUND_URL, { waitUntil: "domcontentloaded", timeout: NAV_TIMEOUT_MS });
      const title = await page.title().catch(() => "");
      if (title.includes("Attention Required")) {
        // #10494: this branch used to return without closing the browser it
        // just launched, leaking a Chromium process for every blocked
        // request. Close it on every non-success start path, same as the
        // catch block below.
        await this.close().catch(() => {});
        return { ok: false, status: 502, message: BLOCKED_MESSAGE };
      }
      await page.exposeFunction("__cfpPush", (raw: string) => {
        this.push(raw);
      });
      // Bundlers (esbuild/webpack keepNames) inject a `__name` helper call into
      // serialized function bodies; define it in the page context so
      // page.evaluate(openPlaygroundSession) doesn't throw ReferenceError.
      await page.evaluate(() => {
        (window as unknown as { __name?: unknown }).__name = (fn: unknown) => fn;
      });
      await page.evaluate(openPlaygroundSession, {
        ...config,
        chatId: this.chatId,
        wsBase: PLAYGROUND_WS_BASE,
      });
      if (config.signal) {
        this.abortSignal = config.signal;
        this.abortListener = () => {
          void this.close();
        };
        config.signal.addEventListener("abort", this.abortListener, { once: true });
      }
      return { ok: true };
    } catch (error) {
      await this.close().catch(() => {});
      return { ok: false, ...classifyCfBrowserStartFailure(error) };
    }
  }

  push(raw: string): void {
    const waiter = this.waiters.shift();
    if (waiter) waiter(raw);
    else this.pending.push(raw);
  }

  async *frames(): AsyncGenerator<string> {
    while (this.pending.length > 0 || !this.closed) {
      if (this.pending.length > 0) {
        yield this.pending.shift()!;
        continue;
      }
      const frame = await new Promise<string | null>((resolve) => this.waiters.push(resolve));
      if (frame === null) return;
      yield frame;
    }
  }

  async close(): Promise<void> {
    if (this.closed) return;
    this.closed = true;
    if (this.abortSignal && this.abortListener) {
      this.abortSignal.removeEventListener("abort", this.abortListener);
    }
    this.abortSignal = null;
    this.abortListener = null;
    for (const waiter of this.waiters.splice(0)) waiter(null);
    const browser = this.browser;
    this.browser = null;
    if (browser) await browser.close().catch(() => {});
  }
}

// ── Executor ─────────────────────────────────────────────────────────────────

function sseChunk(
  cid: string,
  created: number,
  model: string,
  payload: { delta?: Record<string, unknown>; finish_reason?: string | null; error?: unknown }
): string {
  const base = { id: cid, object: "chat.completion.chunk", created, model };
  if (payload.error) {
    return `data: ${JSON.stringify({ ...base, error: payload.error })}\n\n`;
  }
  return `data: ${JSON.stringify({
    ...base,
    choices: [
      { index: 0, delta: payload.delta ?? {}, finish_reason: payload.finish_reason ?? null },
    ],
  })}\n\n`;
}

export class CloudflarePlaygroundExecutor extends BaseExecutor {
  constructor(
    private transportFactory: (chatId: string) => CfTransport = (chatId) =>
      new PlaywrightCfTransport(chatId),
    // Injectable so tests can force the timeout branch without waiting
    // CHAT_TIMEOUT_MS (120s) for a real timer to fire.
    private chatTimeoutMs: number = CHAT_TIMEOUT_MS
  ) {
    super("cloudflare-playground", { id: "cloudflare-playground", baseUrl: PLAYGROUND_URL });
  }

  /** Execute Cloudflare text chat, rejecting media before opening its browser transport. */
  async execute(input: ExecuteInput) {
    const { body, signal, stream: wantStream } = input;
    const bodyObj = (body || {}) as Record<string, unknown>;
    if (hasUnsupportedCfImageParts(bodyObj.messages) || hasUnsupportedCfImageParts(bodyObj.input)) {
      return makeErrorResult(
        400,
        "Cloudflare Playground accepts text-only chat. Image inputs are not supported.",
        body,
        PLAYGROUND_URL
      );
    }
    const rawModel = (bodyObj.model as string) || DEFAULT_MODEL;
    if (
      ["audio", "video", "document", "file"].some((kind) =>
        containsMediaKind(
          [{ content: [bodyObj.messages, bodyObj.input, bodyObj.contents] }],
          kind as "audio" | "video" | "document" | "file"
        )
      )
    ) {
      return makeErrorResult(
        400,
        "Cloudflare Playground accepts text-only chat. Audio, video and file inputs are not supported.",
        body,
        PLAYGROUND_URL
      );
    }
    const model = rawModel.startsWith(MODEL_PREFIX) ? rawModel : MODEL_PREFIX + rawModel;
    const temperature =
      typeof bodyObj.temperature === "number" ? bodyObj.temperature : DEFAULT_TEMPERATURE;
    const chatId = `chatcmpl-cfp-${randomUUID().slice(0, 12)}`;
    const created = Math.floor(Date.now() / 1000);

    const transport = this.transportFactory(chatId);
    const started = await transport.start({
      model,
      messages: toCfMessages(
        (bodyObj.messages as Array<{ role?: string; content?: unknown }>) || []
      ),
      temperature,
      signal,
    });
    if (started.ok !== true) {
      return makeErrorResult(
        started.status,
        started.message,
        body,
        PLAYGROUND_URL,
        started.fallbackHint ? { "X-Omni-Fallback-Hint": started.fallbackHint } : undefined
      );
    }

    const timedOut = { current: false };
    const timer = setTimeout(() => {
      timedOut.current = true;
      void transport.close();
    }, this.chatTimeoutMs);

    try {
      if (!wantStream) {
        const parser = new CfStreamParser(chatId, model);
        for await (const raw of transport.frames()) {
          parser.push(raw);
          if (parser.error || parser.done) break;
        }
        if (parser.error) {
          return makeErrorResult(parser.error.status, parser.error.message, body, PLAYGROUND_URL);
        }
        if (timedOut.current && !parser.text) {
          return makeErrorResult(504, "Cloudflare Playground timed out", body, PLAYGROUND_URL);
        }
        const text = parser.text;
        const messagePayload: Record<string, unknown> = { role: "assistant", content: text };
        if (parser.reasoningText) {
          messagePayload.reasoning_content = parser.reasoningText;
        }
        return {
          response: new Response(
            JSON.stringify({
              id: chatId,
              object: "chat.completion",
              created,
              model: rawModel,
              choices: [
                {
                  index: 0,
                  message: messagePayload,
                  finish_reason: parser.finishReason ?? "stop",
                },
              ],
              usage: {
                prompt_tokens: 0,
                completion_tokens: Math.ceil((text.length + parser.reasoningText.length) / 4),
                total_tokens: 0,
              },
            }),
            { headers: { "Content-Type": "application/json" } }
          ),
          url: PLAYGROUND_URL,
          headers: {},
          transformedBody: body,
        };
      }

      // Streaming: translate cf_agent frames → OpenAI SSE chunks.
      const encoder = new TextEncoder();
      const responseStream = new ReadableStream<Uint8Array>({
        async start(controller) {
          const parser = new CfStreamParser(chatId, model);
          let roleSent = false;
          // The finish chunk waits for the loop to end: `done` (after `finish`) may still release held text.
          let finishReason: string | null = null;
          const enqueue = (payload: {
            delta?: Record<string, unknown>;
            finish_reason?: string | null;
            error?: unknown;
          }) => {
            controller.enqueue(encoder.encode(sseChunk(chatId, created, rawModel, payload)));
          };
          try {
            for await (const raw of transport.frames()) {
              if (signal?.aborted) break;
              const event = parser.push(raw);
              if (event) {
                if (event.type === "role" && !roleSent) {
                  enqueue({ delta: { role: "assistant" }, finish_reason: null });
                  roleSent = true;
                } else if (event.type === "reasoning") {
                  enqueue({ delta: { reasoning_content: event.value }, finish_reason: null });
                } else if (event.type === "content") {
                  enqueue({ delta: { content: event.value }, finish_reason: null });
                } else if (event.type === "held") {
                  for (const delta of heldDeltas(event)) enqueue({ delta, finish_reason: null });
                } else if (event.type === "finish") {
                  finishReason = event.value ?? "stop";
                }
              }
              if (parser.error) {
                enqueue({
                  error: {
                    message: parser.error.message,
                    type: "upstream_error",
                    code: `HTTP_${parser.error.status}`,
                  },
                });
                break;
              }
              if (parser.done || timedOut.current) break;
            }
            if (finishReason !== null) enqueue({ delta: {}, finish_reason: finishReason });
          } catch (error) {
            if (!signal?.aborted) controller.error(error);
          } finally {
            clearTimeout(timer);
            await transport.close().catch(() => {});
            // #10494: a timeout used to fall straight through to a bare
            // [DONE], so a client receiving an empty or partial stream saw
            // an ordinary successful completion. Emit an explicit error
            // chunk first (same shape as the parser.error branch above) so
            // the client can distinguish a timed-out/partial answer from a
            // real completion.
            if (timedOut.current) {
              try {
                enqueue({
                  error: {
                    message: "Cloudflare Playground timed out",
                    type: "timeout_error",
                    code: "HTTP_504",
                  },
                });
              } catch {
                /* stream already torn down */
              }
            }
            controller.enqueue(encoder.encode("data: [DONE]\n\n"));
            controller.close();
          }
        },
      });

      return {
        response: new Response(responseStream, {
          headers: {
            "Content-Type": "text/event-stream",
            "Cache-Control": "no-cache",
            Connection: "keep-alive",
          },
        }),
        url: PLAYGROUND_URL,
        headers: {},
        transformedBody: body,
      };
    } finally {
      if (!wantStream) {
        clearTimeout(timer);
        await transport.close().catch(() => {});
      }
    }
  }
}
