import test, { mock } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { z } from "zod";

process.env.DATA_DIR = mkdtempSync(join(tmpdir(), "omniroute-music-"));

const { handleMusicGeneration } = await import("../../open-sse/handlers/musicGeneration.ts");
const { MUSIC_PROVIDERS } = await import("../../open-sse/config/musicRegistry.ts");

const fields = z.record(z.string(), z.unknown());
const workflow = z.object({ prompt: z.record(z.string(), z.object({ inputs: fields })) });
const geminiRequest = z.looseObject({
  contents: z.array(z.object({ parts: z.array(z.object({ text: z.string() })) })),
});
const musicResponse = z.object({
  success: z.boolean(),
  data: z.object({ data: z.array(fields) }),
});

const musicFailure = z.object({ success: z.boolean(), status: z.number(), error: z.unknown() });

function immediateTimeout<T extends unknown[]>(
  callback: (...args: T) => void,
  _ms: number,
  ...args: T
) {
  if (typeof callback === "function") callback(...args);
  return 0;
}

test("handleMusicGeneration rejects invalid model strings", async () => {
  const result = await handleMusicGeneration({
    body: { model: "invalid-music-model", prompt: "x" },
    credentials: null,
    log: null,
  });

  const failure = musicFailure.parse(result);
  assert.equal(failure.success, false);
  assert.equal(failure.status, 400);
  assert.ok(typeof failure.error === "string");
  assert.match(failure.error, /Invalid music model/);
});

test("handleMusicGeneration treats unknown provider prefixes as invalid music models", async () => {
  const result = await handleMusicGeneration({
    body: { model: "mystery/model-1", prompt: "x" },
    credentials: null,
    log: null,
  });

  const failure = musicFailure.parse(result);
  assert.equal(failure.success, false);
  assert.equal(failure.status, 400);
  assert.ok(typeof failure.error === "string");
  assert.match(failure.error, /Invalid music model: mystery\/model-1/);
});

test("handleMusicGeneration executes ComfyUI audio workflow and normalizes wav output", async () => {
  const originalFetch = globalThis.fetch;
  let promptBody: unknown;

  const timer = mock.method(globalThis, "setTimeout", immediateTimeout);
  globalThis.fetch = async (url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    const stringUrl = String(url);

    if (stringUrl === "http://localhost:8188/prompt") {
      promptBody = JSON.parse(String(options.body || "{}"));
      return new Response(JSON.stringify({ prompt_id: "music-1" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }

    if (stringUrl === "http://localhost:8188/history/music-1") {
      return new Response(
        JSON.stringify({
          "music-1": {
            outputs: {
              7: {
                audio: [{ filename: "track.wav", subfolder: "out", type: "output" }],
              },
            },
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }

    if (stringUrl.includes("/view?")) {
      return new Response(new Uint8Array([5, 6, 7]), { status: 200 });
    }

    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleMusicGeneration({
      body: {
        model: "comfyui/musicgen-medium",
        prompt: "ambient synth",
        negative_prompt: "distortion",
        duration: 18,
        steps: 55,
        cfg_scale: 9,
      },
      credentials: null,
      log: null,
    });

    const parsedBody = workflow.parse(promptBody);
    assert.equal(parsedBody.prompt["4"].inputs.seconds, 18);
    assert.equal(parsedBody.prompt["5"].inputs.steps, 55);
    assert.equal(parsedBody.prompt["5"].inputs.cfg, 9);
    assert.equal(parsedBody.prompt["2"].inputs.text, "ambient synth");
    assert.equal(parsedBody.prompt["3"].inputs.text, "distortion");
    const responseData = musicResponse.parse(result);
    assert.equal(responseData.success, true);
    const tracks = responseData.data.data;
    assert.deepEqual(tracks, [{ b64_json: "BQYH", format: "wav" }]);
  } finally {
    globalThis.fetch = originalFetch;
    timer.mock.restore();
  }
});

test("handleMusicGeneration polls KIE music tasks and returns audio URLs", async () => {
  const originalFetch = globalThis.fetch;
  let createBody: unknown;
  let pollUrl = "";

  globalThis.fetch = async (url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    const stringUrl = String(url);

    if (stringUrl === "https://api.kie.ai/api/v1/generate") {
      createBody = JSON.parse(String(options.body || "{}"));
      return new Response(JSON.stringify({ code: 200, data: { taskId: "kie-music-task" } }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }

    if (stringUrl.startsWith("https://api.kie.ai/api/v1/generate/record-info")) {
      pollUrl = stringUrl;
      return new Response(
        JSON.stringify({
          code: 200,
          data: {
            status: "SUCCESS",
            response: {
              sunoData: [{ audioUrl: "https://example.com/kie-music.mp3" }],
            },
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }

    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleMusicGeneration({
      body: {
        model: "kie/V4",
        prompt: "relaxing piano ambience",
      },
      credentials: { apiKey: "kie-key" },
      log: null,
    });

    const parsedBody = fields.parse(createBody);
    assert.equal(parsedBody.model, "V4");
    assert.equal(parsedBody.customMode, false);
    assert.equal(parsedBody.instrumental, true);
    assert.equal(parsedBody.prompt, "relaxing piano ambience");
    assert.match(pollUrl, /taskId=kie-music-task/);
    const responseData = musicResponse.parse(result);
    assert.equal(responseData.success, true);
    const tracks = responseData.data.data;
    assert.equal(tracks[0].url, "https://example.com/kie-music.mp3");
    assert.equal(tracks[0].format, "mp3");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleMusicGeneration rejects unsupported provider formats", async () => {
  const originalProvider = MUSIC_PROVIDERS.fakeprovider;

  MUSIC_PROVIDERS.fakeprovider = {
    id: "fakeprovider",
    baseUrl: "http://localhost:9999",
    authType: "none",
    authHeader: "none",
    format: "custom",
    models: [{ id: "broken-model", name: "Broken Model" }],
  };

  try {
    const result = await handleMusicGeneration({
      body: { model: "fakeprovider/broken-model", prompt: "x" },
      credentials: null,
      log: null,
    });

    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 400);
    assert.ok(typeof failure.error === "string");
    assert.match(failure.error, /Unsupported music format: custom/);
  } finally {
    if (originalProvider) {
      MUSIC_PROVIDERS.fakeprovider = originalProvider;
    } else {
      delete MUSIC_PROVIDERS.fakeprovider;
    }
  }
});

test("handleMusicGeneration returns unknown provider when registry lookup disappears after parsing", async () => {
  Object.defineProperty(MUSIC_PROVIDERS, "flakyprovider", {
    configurable: true,
    enumerable: true,
    get() {
      delete MUSIC_PROVIDERS.flakyprovider;
      return {
        id: "flakyprovider",
        baseUrl: "http://localhost:9999",
        authType: "none",
        authHeader: "none",
        format: "comfyui",
        models: [{ id: "ghost-model", name: "Ghost Model" }],
      };
    },
  });

  const result = await handleMusicGeneration({
    body: { model: "flakyprovider/ghost-model", prompt: "x" },
    credentials: null,
    log: null,
  });

  const failure = musicFailure.parse(result);
  assert.equal(failure.success, false);
  assert.equal(failure.status, 400);
  assert.ok(typeof failure.error === "string");
  assert.match(failure.error, /Unknown music provider: flakyprovider/);
});

test("handleMusicGeneration returns provider errors for ComfyUI failures and logs defaults", async () => {
  const originalFetch = globalThis.fetch;
  const logEntries: unknown[][] = [];
  let promptBody: unknown;

  const timer = mock.method(globalThis, "setTimeout", immediateTimeout);
  globalThis.fetch = async (url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    const stringUrl = String(url);

    if (stringUrl === "http://localhost:8188/prompt") {
      promptBody = JSON.parse(String(options.body || "{}"));
      return new Response(JSON.stringify({ prompt_id: "music-fail" }), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    }

    if (stringUrl === "http://localhost:8188/history/music-fail") {
      return new Response(
        JSON.stringify({
          "music-fail": {
            outputs: {
              7: {
                audio: [{ filename: "broken.wav", subfolder: "out", type: "output" }],
              },
            },
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } }
      );
    }

    if (stringUrl.includes("/view?")) {
      return new Response("missing output", { status: 500 });
    }

    throw new Error(`Unexpected URL: ${stringUrl}`);
  };

  try {
    const result = await handleMusicGeneration({
      body: {
        model: "comfyui/musicgen-medium",
        prompt: "slow piano",
      },
      credentials: null,
      log: {
        info: (...args: unknown[]) => logEntries.push(["info", ...args]),
        error: (...args: unknown[]) => logEntries.push(["error", ...args]),
      },
    });

    const parsedBody = workflow.parse(promptBody);
    assert.equal(parsedBody.prompt["4"].inputs.seconds, 10);
    assert.equal(parsedBody.prompt["5"].inputs.steps, 100);
    assert.equal(parsedBody.prompt["5"].inputs.cfg, 7);
    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 502);
    assert.ok(typeof failure.error === "string");
    assert.match(failure.error, /ComfyUI fetch output failed \(500\)/);
    assert.deepEqual(
      logEntries.map((entry) => entry[0]),
      ["info", "error"]
    );
    assert.ok(typeof logEntries[1][2] === "string");
    assert.match(logEntries[1][2], /comfyui error/i);
  } finally {
    globalThis.fetch = originalFetch;
    timer.mock.restore();
  }
});

test("handleMusicGeneration calls Gemini Lyria through :generateContent and normalizes inline audio", async () => {
  const originalFetch = globalThis.fetch;
  let requestedUrl: string | undefined;
  let requestedHeaders: Headers | undefined;
  let requestedBody: unknown;

  globalThis.fetch = async (url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    requestedUrl = String(url);
    requestedHeaders = new Headers(options.headers);
    requestedBody = JSON.parse(String(options.body || "{}"));
    return new Response(
      JSON.stringify({
        candidates: [
          {
            content: {
              role: "model",
              parts: [
                { text: "<instrumental>" },
                { inlineData: { mimeType: "audio/mpeg", data: "SUQzAAA" } },
              ],
            },
            finishReason: "STOP",
          },
        ],
      }),
      { status: 200, headers: { "content-type": "application/json" } }
    );
  };

  try {
    const result = await handleMusicGeneration({
      body: { model: "gemini/lyria-3-clip-preview", prompt: "short calm piano loop" },
      credentials: { apiKey: "gemini-key" },
      log: null,
    });

    assert.equal(
      requestedUrl,
      "https://generativelanguage.googleapis.com/v1beta/models/lyria-3-clip-preview:generateContent"
    );
    assert.equal(requestedHeaders?.get("x-goog-api-key"), "gemini-key");
    const parsedBody = geminiRequest.parse(requestedBody);
    assert.equal(parsedBody.contents[0].parts[0].text, "short calm piano loop");
    assert.equal(parsedBody.generationConfig, undefined);
    const responseData = musicResponse.parse(result);
    assert.equal(responseData.success, true);
    const tracks = responseData.data.data;
    assert.deepEqual(tracks, [{ b64_json: "SUQzAAA", format: "mp3" }]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleMusicGeneration surfaces Gemini Lyria upstream errors without swallowing the status", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(JSON.stringify({ error: { message: "model not found", status: "NOT_FOUND" } }), {
      status: 404,
      headers: { "content-type": "application/json" },
    });

  try {
    const result = await handleMusicGeneration({
      body: { model: "gemini/lyria-3-pro-preview", prompt: "x" },
      credentials: { apiKey: "gemini-key" },
      log: null,
    });

    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 404);
    assert.ok(typeof failure.error === "string");
    assert.match(failure.error, /model not found/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleMusicGeneration aborts the Gemini Lyria call with the client's request", async () => {
  const originalFetch = globalThis.fetch;
  const controller = new AbortController();
  let upstreamSignal: RequestInit["signal"];

  globalThis.fetch = async (_url: Parameters<typeof fetch>[0], options: RequestInit = {}) => {
    upstreamSignal = options.signal;
    controller.abort();
    throw Object.assign(new Error("This operation was aborted"), { name: "AbortError" });
  };

  try {
    const result = await handleMusicGeneration({
      body: { model: "gemini/lyria-3-pro-preview", prompt: "x" },
      credentials: { apiKey: "gemini-key" },
      log: null,
      signal: controller.signal,
    });

    assert.equal(upstreamSignal, controller.signal);
    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 499);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleMusicGeneration rejects a Gemini Lyria call without a key before reaching upstream", async () => {
  const originalFetch = globalThis.fetch;
  let upstreamCalls = 0;

  globalThis.fetch = async () => {
    upstreamCalls += 1;
    return new Response("{}", { status: 200 });
  };

  try {
    const result = await handleMusicGeneration({
      body: { model: "gemini/lyria-3-pro-preview", prompt: "x" },
      credentials: {},
      log: null,
    });

    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 401);
    assert.equal(upstreamCalls, 0);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("handleMusicGeneration reports a Gemini Lyria answer without audio as a 502", async () => {
  const originalFetch = globalThis.fetch;

  globalThis.fetch = async () =>
    new Response(
      JSON.stringify({ candidates: [{ content: { parts: [{ text: "<instrumental>" }] } }] }),
      { status: 200, headers: { "content-type": "application/json" } }
    );

  try {
    const result = await handleMusicGeneration({
      body: { model: "gemini/lyria-3-pro-preview", prompt: "x" },
      credentials: { apiKey: "gemini-key" },
      log: null,
    });

    const failure = musicFailure.parse(result);
    assert.equal(failure.success, false);
    assert.equal(failure.status, 502);
    assert.ok(typeof failure.error === "string");
    assert.match(failure.error, /no audio content/);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
