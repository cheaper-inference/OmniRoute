import assert from "node:assert/strict";
import { createServer } from "node:net";
import test, { type TestContext } from "node:test";

assert.ok(process.env.DATA_DIR, "Set DATA_DIR to an isolated temp directory");
process.env.REQUIRE_API_KEY = "false";
process.env.NO_PROXY = "";
process.env.no_proxy = "";

const { resetDbInstance } = await import("../../src/lib/db/core.ts");
const { waitForCallLogSaves } = await import("../../src/lib/usage/callLogs.ts");
const { createProviderConnection } = await import("../../src/lib/db/providers.ts");
const { createProxyAndAssign, updateProxy } = await import("../../src/lib/db/proxies.ts");
const { resolveProxyForRequest } = await import("../../open-sse/utils/proxyFetch.ts");
const { POST: postWebFetch } = await import("../../src/app/api/v1/web/fetch/route.ts");
const { POST: postSpeech } = await import("../../src/app/api/v1/audio/speech/route.ts");
const { POST: postTranscription } =
  await import("../../src/app/api/v1/audio/transcriptions/route.ts");
const { handleVideoGeneration } = await import("../../open-sse/handlers/videoGeneration.ts");

test.after(async () => {
  await waitForCallLogSaves(2000);
  resetDbInstance();
});

async function proxyListener(t: TestContext) {
  const server = createServer((socket) => socket.end());
  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  assert.ok(address && typeof address === "object");
  t.after(() => new Promise<void>((resolve) => server.close(() => resolve())));
  return address.port;
}

async function assignConnection(provider: string, port: number) {
  const connection = await createProviderConnection({
    provider,
    authType: "apikey",
    name: provider,
    apiKey: `test-${provider}`,
    isActive: true,
    testStatus: "active",
  });
  const { proxy } = await createProxyAndAssign(
    { name: `proxy-${provider}`, type: "http", host: "127.0.0.1", port },
    { scope: "account", scopeId: String(connection.id) }
  );
  return { connectionId: String(connection.id), proxyId: proxy.id };
}

function jsonRequest(endpoint: string, body: object) {
  return new Request(`http://localhost/v1/${endpoint}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

function fetchRequest(provider?: string) {
  return jsonRequest("web/fetch", { url: "https://example.com", provider });
}

test("web fetch binds the primary and the alternate provider to their own proxies", async (t) => {
  const first = await proxyListener(t);
  const second = await proxyListener(t);
  await assignConnection("firecrawl", first);
  await assignConnection("jina-reader", second);
  const attempts: Array<{ host: string; url: string }> = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    const host = new URL(url).hostname;
    attempts.push({ host, url: resolveProxyForRequest(url).proxyUrl });
    return host === "api.firecrawl.dev"
      ? Response.json({ error: "rate limited" }, { status: 429 })
      : Response.json({ data: { content: "from Jina", links: [] } });
  });

  const response = await postWebFetch(fetchRequest());
  assert.equal(response.status, 200);
  assert.equal((await response.json()).content, "from Jina");
  assert.deepEqual(attempts, [
    { host: "api.firecrawl.dev", url: `http://127.0.0.1:${first}` },
    { host: "r.jina.ai", url: `http://127.0.0.1:${second}` },
  ]);
});

test("web fetch fails closed when the assigned proxy is inactive", async (t) => {
  const { proxyId } = await assignConnection("tavily-search", await proxyListener(t));
  await updateProxy(proxyId, { status: "inactive" });
  const fetch = t.mock.method(globalThis, "fetch", async () =>
    Response.json({ results: [{ raw_content: "should not be fetched" }] })
  );
  const blocked = await postWebFetch(fetchRequest("tavily-search"));
  assert.equal(blocked.status, 503);
  assert.equal(fetch.mock.callCount(), 0);
});

test("speech and transcription use the proxy of their shared OpenAI connection", async (t) => {
  const port = await proxyListener(t);
  await assignConnection("openai", port);
  const proxyUrls: string[] = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = String(input);
    proxyUrls.push(resolveProxyForRequest(url).proxyUrl);
    return url.endsWith("/speech")
      ? new Response("audio", { headers: { "content-type": "audio/mpeg" } })
      : Response.json({ text: "hello" });
  });

  const speech = await postSpeech(
    jsonRequest("audio/speech", { model: "openai/tts-1", input: "hello", voice: "alloy" })
  );
  assert.equal(speech.status, 200);
  assert.equal(await speech.text(), "audio");
  const form = new FormData();
  form.set("model", "openai/whisper-1");
  form.set("file", new Blob(["audio"], { type: "audio/wav" }), "test.wav");
  const transcription = await postTranscription(
    new Request("http://localhost/v1/audio/transcriptions", { method: "POST", body: form })
  );
  assert.equal(transcription.status, 200);
  assert.deepEqual(await transcription.json(), { text: "hello" });
  assert.deepEqual(proxyUrls, Array<string>(2).fill(`http://127.0.0.1:${port}`));
});

test("video generation applies the connection proxy to submission and polling", async (t) => {
  const port = await proxyListener(t);
  const { connectionId } = await assignConnection("kie", port);
  const upstream: Array<{ path: string; proxyUrl: string }> = [];
  t.mock.method(globalThis, "fetch", async (input: RequestInfo | URL) => {
    const url = new URL(String(input));
    upstream.push({ path: url.pathname, proxyUrl: resolveProxyForRequest(url.href).proxyUrl });
    return url.pathname.endsWith("/createTask")
      ? Response.json({ code: 200, data: { taskId: "test-job" } })
      : Response.json({
          code: 200,
          data: {
            state: "success",
            resultJson: '{"resultUrls":["https://example.com/video.mp4"]}',
          },
        });
  });

  const result = await handleVideoGeneration({
    body: { model: "kie/kling-3.0/video", prompt: "test video" },
    credentials: { apiKey: "test-kie", connectionId },
    log: null,
  });
  assert.equal(result.success, true, JSON.stringify({ result, upstream }));
  assert.deepEqual(upstream, [
    { path: "/api/v1/jobs/createTask", proxyUrl: `http://127.0.0.1:${port}` },
    { path: "/api/v1/jobs/recordInfo", proxyUrl: `http://127.0.0.1:${port}` },
  ]);
});
