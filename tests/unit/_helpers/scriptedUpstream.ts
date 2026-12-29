import type { TestContext } from "node:test";

import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "@omniroute/open-sse/utils/proxyFetchTransportSupport.ts";

export interface UpstreamCall {
  url: string;
  init: RequestInit;
}

/** A plain object is sent as JSON, an Error fails the network, a function sees the request. */
export type Reply =
  Response | Error | Record<string, unknown> | ((init: RequestInit) => Promise<Response>);

const { setTimeout: realSetTimeout, clearTimeout: realClearTimeout } = globalThis;

/** Answers the upstream requests in order. The last reply is repeated, unless it is a Response. */
export function scriptUpstream(t: TestContext, ...replies: Reply[]): UpstreamCall[] {
  const calls: UpstreamCall[] = [];
  t.mock.method(globalThis, "fetch", async (url: string | URL, init: RequestInit = {}) => {
    calls.push({ url: String(url), init });
    const reply = replies.length > 1 ? replies.shift() : replies[0];
    if (reply instanceof Error) throw reply;
    if (typeof reply === "function") return reply(init);
    return reply instanceof Response ? reply : Response.json(reply);
  });
  return calls;
}

export const header = ({ init }: UpstreamCall, name: string) => new Headers(init.headers).get(name);
export const sentBody = ({ init }: UpstreamCall) => JSON.parse(String(init.body));

/** Whether the network layer may not send the request again after a transport error. */
export const isNeverReplayed = ({ init }: UpstreamCall) =>
  (init as FetchWithDispatcherOptions)[PROXY_FETCH_NO_REPLAY] === true;

/** Calls `end` once the request's own signal aborts. The test gives up after 2 s. */
function hang({ signal }: RequestInit, end: (reason: unknown) => void): void {
  if (signal?.aborted) return end(signal.reason);
  const giveUp = realSetTimeout(() => end(new Error("still open after 2 s")), 2_000);
  signal?.addEventListener("abort", () => {
    realClearTimeout(giveUp);
    end(signal.reason);
  });
}

/** A request the provider never answers. */
export const unanswered = (init: RequestInit) =>
  new Promise<Response>((_resolve, reject) => hang(init, reject));

/** The headers and `text` arrive, and the body never ends. */
export const unfinished =
  (text = "", answer: ResponseInit = {}) =>
  async (init: RequestInit) =>
    new Response(
      new ReadableStream({
        start(controller) {
          if (text) controller.enqueue(new TextEncoder().encode(text));
          hang(init, (reason) => controller.error(reason));
        },
      }),
      answer
    );

/** Ends every AbortSignal.timeout after a few milliseconds. */
export function shortenTimeouts(t: TestContext, ms = 30): void {
  const timeout = AbortSignal.timeout.bind(AbortSignal);
  t.mock.method(AbortSignal, "timeout", () => timeout(ms));
}

/** A wait of a second or more ends at once. */
export function skipLongWaits(t: TestContext): void {
  t.mock.method(globalThis, "setTimeout", (callback: () => void, ms = 0) => {
    if (ms < 1_000) return realSetTimeout(callback, ms);
    callback();
    return 0;
  });
}

/** Every wait ends at once and moves the clock, 1 ms early as a real timer may be. */
export function recordWaits(t: TestContext): number[] {
  const waits: number[] = [];
  let now = Date.now();
  t.mock.method(Date, "now", () => now);
  t.mock.method(globalThis, "setTimeout", (callback: () => void, ms = 0) => {
    waits.push(ms);
    now += Math.max(ms - 1, 1);
    callback();
    return 0;
  });
  return waits;
}
