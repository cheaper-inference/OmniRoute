import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";

import { handleAudioSpeech } from "../../../open-sse/handlers/audioSpeech.ts";
import { handleAudioTranscription } from "../../../open-sse/handlers/audioTranscription.ts";
import {
  PROXY_FETCH_NO_REPLAY,
  type FetchWithDispatcherOptions,
} from "../../../open-sse/utils/proxyFetchTransportSupport.ts";
import type { MediaWaveExpectation } from "./mediaProviderWave.ts";

export const API_KEY = "voice-unit-key";

export interface UpstreamCall {
  url: string;
  method: string;
  redirect?: RequestRedirect;
  /** Whether the request is never sent again once it may have arrived. */
  noReplay: boolean;
  headers: Record<string, string>;
  /** The JSON body, or the fields of a form with each file as its name. */
  body: unknown;
}

async function readBody({ body, headers }: RequestInit): Promise<unknown> {
  if (typeof body === "string") return JSON.parse(body);
  if (!body) return undefined;
  const form = await new Response(body, { headers }).formData();
  return Object.fromEntries(
    Array.from(form, ([name, value]) => [name, typeof value === "string" ? value : value.name])
  );
}

/** Answers the upstream requests in order. An Error, or a request too many, fails the network. */
export function mockUpstream(t: TestContext, ...replies: (Response | Error)[]): UpstreamCall[] {
  const calls: UpstreamCall[] = [];
  const fetchMock = async (url: string | URL, init: FetchWithDispatcherOptions = {}) => {
    calls.push({
      url: String(url),
      method: init.method ?? "GET",
      redirect: init.redirect,
      noReplay: init[PROXY_FETCH_NO_REPLAY] === true,
      headers: Object.fromEntries(new Headers(init.headers)),
      body: await readBody(init),
    });
    const reply = replies.shift() ?? new Error(`Unexpected request to ${url}`);
    if (reply instanceof Error) throw reply;
    return reply;
  };
  t.mock.method(globalThis, "fetch", fetchMock);
  return calls;
}

export function audioReply(contentType = "audio/mpeg"): Response {
  return new Response("audio", { headers: { "content-type": contentType } });
}

export function speak(body: Record<string, unknown>, apiKey = API_KEY): Promise<Response> {
  return handleAudioSpeech({ body: { input: "Hello", ...body }, credentials: { apiKey } });
}

interface TranscribeOptions {
  name?: string;
  type?: string;
  apiKey?: string;
  signal?: AbortSignal;
}

export function transcribe(
  fields: Record<string, string>,
  { name = "clip.wav", type = "audio/wav", apiKey = API_KEY, signal }: TranscribeOptions = {}
): Promise<Response> {
  const formData = new FormData();
  formData.set("file", new File(["audio"], name, { type }));
  for (const [field, value] of Object.entries(fields)) formData.set(field, value);
  return handleAudioTranscription({ formData, credentials: { apiKey }, signal });
}

export async function errorMessage(res: Response): Promise<string> {
  const { error } = (await res.json()) as { error: { message: string } };
  return error.message;
}

/** An error the provider documents, and the message the caller gets for it. */
export interface DocumentedError {
  status: number;
  body: unknown;
  message: string;
}

/** The provider's own message is kept. An opaque body, a network failure and the key are not. */
export async function assertSafeFailures(
  t: TestContext,
  send: () => Promise<Response>,
  { status, body, message }: DocumentedError
): Promise<void> {
  mockUpstream(
    t,
    Response.json(body, { status }),
    new Response(`Traceback /srv/app.py ${API_KEY}`, { status: 500 }),
    new Error(`connect ECONNREFUSED 10.0.0.9 ${API_KEY}`)
  );
  const documented = await send();
  assert.equal(documented.status, status);
  assert.equal(await errorMessage(documented), message);
  for (const expected of [500, 502]) {
    const res = await send();
    const text = await res.text();
    assert.equal(res.status, expected, text);
    assert.doesNotMatch(text, /srv|10\.0\.0\.9|voice-unit/);
  }
}

export interface SpeechCase {
  model: string;
  url: string;
  headers: Record<string, string>;
  /** The body the provider gets when the caller sends only a model and a text. */
  plain: unknown;
  /** Options of a /v1/audio/speech request, and the body they become. */
  options: Record<string, unknown>;
  body: unknown;
  /** The longest text the provider takes. */
  limit?: number;
  /** The provider's answer, when it is not the audio itself. */
  reply?: () => Response;
  error: DocumentedError;
}

/** The checks every speech provider has to pass, through the /v1/audio/speech handler. */
export function testSpeechProviders(cases: SpeechCase[]): void {
  for (const { model, url, headers, plain, options, body, limit, error, ...rest } of cases) {
    const reply = rest.reply ?? audioReply;

    test(`${model}: a speech request becomes the provider's own`, async (t) => {
      const calls = mockUpstream(t, reply(), reply());
      for (const request of [{ model }, { model, ...options }]) {
        const res = await speak(request);
        assert.equal(res.status, 200);
        assert.equal(await res.text(), "audio");
      }
      const sent = {
        url,
        method: "POST",
        redirect: "error",
        noReplay: true,
        headers: { "content-type": "application/json", ...headers },
      };
      assert.deepEqual(calls, [
        { ...sent, body: plain },
        { ...sent, body },
      ]);
    });

    test(`${model}: what the provider cannot do is refused before any call`, async (t) => {
      const calls = mockUpstream(t);
      const format = await speak({ model, response_format: "aiff" });
      assert.equal(format.status, 400);
      assert.match(await errorMessage(format), /must be one of: mp3, /);
      if (limit) {
        const long = await speak({ model, input: "a".repeat(limit + 1) });
        assert.equal(long.status, 400);
        assert.match(await errorMessage(long), new RegExp(`\\b${limit}\\b`));
      }
      assert.equal(calls.length, 0);
    });

    test(`${model}: failures keep only what is safe to show`, (t) =>
      assertSafeFailures(t, () => speak({ model }), error));
  }
}

/** What the voice providers have in common in a media wave. */
export function voiceWave(
  id: string,
  endpoints: MediaWaveExpectation["endpoints"],
  quota?: MediaWaveExpectation["quota"]
): MediaWaveExpectation {
  return {
    id,
    alias: id,
    collection: "AUDIO_ONLY_PROVIDERS",
    endpoints,
    quota,
    hasFree: true,
    keyless: false,
  };
}
