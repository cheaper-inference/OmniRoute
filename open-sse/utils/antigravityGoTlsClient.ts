import http from "node:http";
import { z } from "zod";

export const ANTIGRAVITY_GO_TLS_FLAG = "ANTIGRAVITY_GO_TLS_TRANSPORT_ENABLED";

export interface AntigravityGoTargetMeta {
  url: string;
  method: string;
  headers: [string, string][];
  proxyUrl?: string;
  redirect?: string;
  connectGuard?: string;
  blockBenchmarkRange?: boolean;
}

export interface AntigravityGoBridgeLike {
  send(
    meta: AntigravityGoTargetMeta,
    body: Uint8Array | null,
    signal?: AbortSignal | null
  ): Promise<Response>;
}

export class AntigravityGoBridgeError extends Error {
  code: string;
  isPreSend: boolean;
  isBridgeUnavailable: boolean;

  constructor(
    message: string,
    options: { code: string; isPreSend?: boolean; isBridgeUnavailable?: boolean }
  ) {
    super(message);
    this.name = "AntigravityGoBridgeError";
    this.code = options.code;
    this.isPreSend = options.isPreSend === true;
    this.isBridgeUnavailable = options.isBridgeUnavailable === true;
  }
}

const BRIDGE_ENDPOINT_KEY = Symbol.for("omniroute.antigravityGoTls.endpoint");
// This private hop must never inherit the process-wide environment proxy.
const LOOPBACK_AGENT = new http.Agent({ keepAlive: true });
const NULL_BODY_STATUSES = new Set([204, 205, 304]);
const bridgeResponseMetaSchema = z.object({
  status: z.number().int().min(200).max(599),
  statusText: z.string().optional().default(""),
  headers: z
    .array(z.tuple([z.string(), z.string()]))
    .optional()
    .default([]),
});

const PRE_SEND_BRIDGE_CODES = new Set([
  "ECONNREFUSED",
  "ENOTFOUND",
  "EAI_AGAIN",
  "ENETUNREACH",
  "ERR_TLS_CERT",
  "ERR_PROXY_CONFIG",
  "ERR_INVALID_META",
]);

interface BridgeEndpoint {
  port: number;
  token: string;
}

// Next.js can load startup instrumentation and route code in separate bundles.
const processState = globalThis as typeof globalThis & {
  [BRIDGE_ENDPOINT_KEY]?: BridgeEndpoint;
};
let bridgeOverrideForTest: AntigravityGoBridgeLike | null = null;

export function setAntigravityGoBridgeForTest(bridge: AntigravityGoBridgeLike | null): void {
  bridgeOverrideForTest = bridge;
}

export function publishAntigravityGoBridgeEndpoint(endpoint: BridgeEndpoint): () => void {
  processState[BRIDGE_ENDPOINT_KEY] = endpoint;
  return () => {
    if (processState[BRIDGE_ENDPOINT_KEY] === endpoint) delete processState[BRIDGE_ENDPOINT_KEY];
  };
}

export function hasAntigravityGoBridge(): boolean {
  return Boolean(bridgeOverrideForTest || processState[BRIDGE_ENDPOINT_KEY]);
}

function toAsciiJson(value: unknown): string {
  return JSON.stringify(value).replace(/[\u007f-\uffff]/g, (ch) => {
    return `\\u${ch.charCodeAt(0).toString(16).padStart(4, "0")}`;
  });
}

function createAbortError(signal?: AbortSignal | null): unknown {
  if (signal?.reason !== undefined) return signal.reason;
  return new DOMException("The operation was aborted.", "AbortError");
}

function bridgeIoError(err: Error, isPreSend = false): AntigravityGoBridgeError {
  const code = (err as NodeJS.ErrnoException).code || "ERR_BRIDGE_IO";
  return new AntigravityGoBridgeError("Antigravity Go TLS bridge connection failed", {
    code,
    isPreSend,
    isBridgeUnavailable: isPreSend && (code === "ECONNREFUSED" || code === "ECONNRESET"),
  });
}

type BridgeErrorPayload = { code: string; message: string; afterResponse: boolean };

function parseErrorPayload(raw: string): BridgeErrorPayload {
  try {
    const parsed = JSON.parse(raw) as {
      code?: unknown;
      message?: unknown;
      afterResponse?: unknown;
    };
    return {
      code: typeof parsed.code === "string" ? parsed.code : "ERR_NETWORK",
      message: typeof parsed.message === "string" ? parsed.message : "Bridge request failed",
      // The bridge already received an upstream response (a followed redirect): never replay.
      afterResponse: parsed.afterResponse === true,
    };
  } catch {
    return { code: "ERR_NETWORK", message: "Bridge request failed", afterResponse: false };
  }
}

function buildWebHeaders(pairs: [string, string][]): Headers {
  const headers = new Headers();
  for (const [k, v] of pairs) {
    try {
      headers.append(k, v);
    } catch {
      // ignore invalid header entries defensively
    }
  }
  return headers;
}

function createBridgeBodyStream(
  res: http.IncomingMessage,
  remainder: Buffer,
  signal?: AbortSignal | null
): ReadableStream<Uint8Array> {
  let cancelBody: (() => void) | undefined;
  return new ReadableStream<Uint8Array>({
    start(controller) {
      let settled = false;

      function detach() {
        signal?.removeEventListener("abort", onAbort);
        res.off("data", onData);
        res.off("end", onEnd);
        res.off("close", onClose);
        res.off("error", onError);
      }

      function settle(error?: unknown) {
        if (settled) return;
        settled = true;
        detach();
        if (error === undefined) controller.close();
        else controller.error(error);
      }

      function onAbort() {
        res.destroy();
        settle(createAbortError(signal));
      }

      function onData(chunk: Buffer) {
        if (!settled) controller.enqueue(new Uint8Array(chunk));
      }

      function onEnd() {
        settle();
      }

      function onClose() {
        if (signal?.aborted) settle(createAbortError(signal));
        else if (res.complete) settle();
        else {
          settle(
            new AntigravityGoBridgeError("Antigravity Go TLS upstream stream interrupted", {
              code: "ECONNRESET",
            })
          );
        }
      }

      function onError(err: Error) {
        settle(signal?.aborted ? createAbortError(signal) : bridgeIoError(err));
      }

      cancelBody = () => {
        settled = true;
        detach();
      };
      if (remainder.length > 0) onData(remainder);
      if (signal?.aborted) {
        onAbort();
        return;
      }
      signal?.addEventListener("abort", onAbort, { once: true });
      res.on("data", onData);
      res.on("end", onEnd);
      res.on("close", onClose);
      res.on("error", onError);
      if (res.readableEnded) onEnd();
    },
    cancel() {
      cancelBody?.();
      res.destroy();
    },
  });
}

function createUpstreamResponse(
  res: http.IncomingMessage,
  line: Buffer,
  remainder: Buffer,
  method: string,
  signal?: AbortSignal | null
): Response {
  const { status, statusText, headers } = bridgeResponseMetaSchema.parse(
    JSON.parse(line.toString("utf8"))
  );
  const noBody = method.toUpperCase() === "HEAD" || NULL_BODY_STATUSES.has(status);
  const body = noBody ? null : createBridgeBodyStream(res, remainder, signal);
  const response = new Response(body, {
    status,
    statusText,
    // The schema already checked every pair as two strings; zod infers a looser tuple type here.
    headers: buildWebHeaders(headers as [string, string][]),
  });
  if (noBody) {
    res.once("error", () => res.destroy());
    res.resume();
  }
  return response;
}

function readBridgeResponse(
  res: http.IncomingMessage,
  method: string,
  signal?: AbortSignal | null
): Promise<Response> {
  return new Promise((resolve, reject) => {
    let buffered: Buffer = Buffer.alloc(0);

    function detach() {
      res.off("data", onData);
      res.off("end", onIncomplete);
      res.off("close", onIncomplete);
      res.off("error", onError);
    }

    function onIncomplete() {
      detach();
      reject(
        new AntigravityGoBridgeError("Go TLS bridge closed before response metadata", {
          code: "ECONNRESET",
        })
      );
    }

    function onError(err: Error) {
      detach();
      reject(bridgeIoError(err));
    }

    function onData(chunk: Buffer) {
      buffered = buffered.length > 0 ? Buffer.concat([buffered, chunk]) : chunk;
      const newline = buffered.indexOf(0x0a);
      if (newline === -1) return;

      detach();
      try {
        resolve(
          createUpstreamResponse(
            res,
            buffered.subarray(0, newline),
            buffered.subarray(newline + 1),
            method,
            signal
          )
        );
      } catch {
        res.destroy();
        reject(
          new AntigravityGoBridgeError("Invalid bridge metadata", { code: "ERR_ENCODE_META" })
        );
      }
    }

    res.on("data", onData);
    res.once("end", onIncomplete);
    res.once("close", onIncomplete);
    res.once("error", onError);
  });
}

function readBridgeFailure(res: http.IncomingMessage): Promise<never> {
  return new Promise((_, reject) => {
    const chunks: Buffer[] = [];
    res.on("data", (chunk: Buffer) => chunks.push(chunk));
    res.once("end", () => {
      const { code, message, afterResponse } = parseErrorPayload(
        Buffer.concat(chunks).toString("utf8")
      );
      const isPreSend = !afterResponse && PRE_SEND_BRIDGE_CODES.has(code);
      reject(new AntigravityGoBridgeError(message, { code, isPreSend }));
    });
    res.once("error", (err) => reject(bridgeIoError(err)));
  });
}

function waitForBridgeResponse(
  req: http.ClientRequest,
  method: string,
  signal?: AbortSignal | null
): Promise<Response> {
  return new Promise((resolve, reject) => {
    let requestFinished = false;
    let responseReceived = false;

    function cleanup() {
      signal?.removeEventListener("abort", onAbort);
    }

    function fail(err: unknown) {
      cleanup();
      reject(err);
    }

    function onAbort() {
      req.destroy();
      fail(createAbortError(signal));
    }

    signal?.addEventListener("abort", onAbort, { once: true });
    req.once("finish", () => {
      requestFinished = true;
    });
    req.on("error", (err) => {
      fail(
        signal?.aborted
          ? createAbortError(signal)
          : bridgeIoError(err, !requestFinished && !responseReceived)
      );
    });
    req.once("response", (res) => {
      responseReceived = true;
      const response =
        res.statusCode === 200 ? readBridgeResponse(res, method, signal) : readBridgeFailure(res);
      void response.then((upstream) => {
        cleanup();
        resolve(upstream);
      }, fail);
    });
  });
}

function requestBridgeHandle(
  handle: BridgeEndpoint,
  meta: AntigravityGoTargetMeta,
  body: Uint8Array | null,
  signal?: AbortSignal | null
): Promise<Response> {
  if (signal?.aborted) return Promise.reject(createAbortError(signal));

  const headers: Record<string, string> = {
    "X-Bridge-Token": handle.token,
    "X-Target-Meta": toAsciiJson(meta),
  };
  if (body?.byteLength) headers["Content-Length"] = String(body.byteLength);
  else if (meta.method !== "GET" && meta.method !== "HEAD") headers["Content-Length"] = "0";

  const req = http.request({
    agent: LOOPBACK_AGENT,
    hostname: "127.0.0.1",
    port: handle.port,
    path: "/fetch",
    method: "POST",
    headers,
  });
  const response = waitForBridgeResponse(req, meta.method, signal);
  if (body?.byteLength) req.end(Buffer.from(body.buffer, body.byteOffset, body.byteLength));
  else req.end();
  return response;
}

export async function sendViaAntigravityGoBridge(
  meta: AntigravityGoTargetMeta,
  body: Uint8Array | null,
  signal?: AbortSignal | null
): Promise<Response | null> {
  if (bridgeOverrideForTest) {
    return bridgeOverrideForTest.send(meta, body, signal);
  }
  const handle = processState[BRIDGE_ENDPOINT_KEY];
  if (!handle) return null;
  return requestBridgeHandle(handle, meta, body, signal);
}
