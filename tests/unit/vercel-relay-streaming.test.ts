import assert from "node:assert/strict";
import { timingSafeEqual } from "node:crypto";
import test from "node:test";
import vm from "node:vm";
import {
  POST,
  __buildRelayFunctionForTest,
} from "../../src/app/api/settings/proxy/vercel-deploy/route.ts";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import { relayTransport } from "../../open-sse/utils/proxyFetchTransportSupport.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";

test.after(() => resetDbInstance());

test("the deployment describes a plan-aware Node function at the rewritten path", async (t) => {
  let files: Record<string, string> = {};
  t.mock.method(globalThis, "fetch", async (_input: unknown, init: RequestInit) => {
    const body = JSON.parse(String(init.body)) as { files: { file: string; data: string }[] };
    files = Object.fromEntries(body.files.map(({ file, data }) => [file, data]));
    // Stop before polling, creating a project or saving a proxy.
    return Response.json({}, { status: 400 });
  });
  const response = await POST(
    new Request("http://localhost/api/settings/proxy/vercel-deploy", {
      method: "POST",
      body: JSON.stringify({ token: "synthetic-deployment-input", projectName: "fixture" }),
    })
  );
  assert.equal(response.status, 400);
  assert.equal((await response.json()).error.type, "upstream_error");
  const config = JSON.parse(files["vercel.json"]);
  assert.equal(config.fluid, true);
  assert.deepEqual(config.rewrites, [{ source: "/(.*)", destination: "/api/relay" }]);
  assert.deepEqual(config.functions["api/relay.js"], {
    maxDuration: "max",
    supportsCancellation: true,
  });
  const pkg = JSON.parse(files["package.json"]);
  assert.equal(pkg.type, "module");
  assert.ok(pkg.dependencies.undici);
  assert.doesNotMatch(files["api/relay.js"], /runtime:\s*["']edge["']/);
});

const target = "https://model.example/v1/responses";
const relay = { type: "vercel", host: "relay.example", relayAuth: "fixture" };

function loadRelay(send: typeof fetch) {
  const source = __buildRelayFunctionForTest(relay.relayAuth);
  const context = {
    Request,
    Response,
    Headers,
    URL,
    Buffer,
    timingSafeEqual,
    dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
    fetch: send,
    Agent: class {},
    handler: undefined,
  };
  vm.runInNewContext(
    source.replace(/^import .* from ".*";\r?\n?/gm, "").replace("export default ", "handler = "),
    context
  );
  return (context.handler as unknown as { fetch: (request: Request) => Promise<Response> }).fetch;
}

function relayRequest(signal?: AbortSignal) {
  return new Request("https://relay.example", {
    headers: {
      "x-relay-target": "https://model.example",
      "x-relay-path": "/v1/responses",
      "x-relay-auth": relay.relayAuth,
      "content-type": "application/json",
    },
    method: "POST",
    body: "{}",
    signal,
  });
}

test("the Node handler forwards the request stream, incremental SSE and cancellation", async () => {
  const client = new AbortController();
  const request = relayRequest(client.signal);
  const stream = new TransformStream<Uint8Array, Uint8Array>();
  const writer = stream.writable.getWriter();
  const send = loadRelay(async (url, options) => {
    assert.equal(url, target);
    assert.equal(options?.method, "POST");
    assert.equal(options?.body, request.body);
    assert.equal(options?.signal, request.signal);
    assert.equal(new Headers(options?.headers).has("x-relay-auth"), false);
    return new Response(stream.readable, { headers: { "content-type": "text/event-stream" } });
  });
  const result = await send(request);
  assert.equal(result.headers.get("content-type"), "text/event-stream");
  const reader = result.body!.getReader();
  for (const text of ["data: thinking\n\n", "data: answer\n\n"]) {
    const chunk = new TextEncoder().encode(text);
    const sent = writer.write(chunk);
    assert.deepEqual((await reader.read()).value, chunk);
    await sent;
  }
  client.abort();
  assert.equal(request.signal.aborted, true);
  await reader.cancel();
});

test("the Node handler preserves provider errors and checks relay access before forwarding", async () => {
  let calls = 0;
  const send = loadRelay(async () => {
    calls++;
    return new Response("busy", { status: 429, headers: { "retry-after": "60" } });
  });
  const unauthorized = relayRequest();
  unauthorized.headers.delete("x-relay-auth");
  assert.equal((await send(unauthorized)).status, 401);
  assert.equal(calls, 0);
  const response = await send(relayRequest());
  assert.equal(response.status, 429);
  assert.equal(response.headers.get("retry-after"), "60");
  assert.equal(await response.text(), "busy");
});

test("a Vercel model POST can wait past 25 s and 300 s and the caller still owns the stream", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  const client = new AbortController();
  const response = await runWithProxyContext(relay, () =>
    proxyFetch(
      target,
      { method: "POST", body: "{}", signal: client.signal },
      {
        recordTraffic: () => {},
        undiciFetch: async (url, options) => {
          assert.equal(url, "https://" + relay.host);
          const signal = options?.signal;
          assert.ok(signal);
          t.mock.timers.tick(301_000);
          assert.equal(signal.aborted, false);
          const body = new ReadableStream<Uint8Array>({
            start(controller) {
              signal.addEventListener("abort", () => controller.close(), { once: true });
            },
          });
          return new Response(body);
        },
      }
    )
  );
  client.abort();
  assert.equal((await response.body!.getReader().read()).done, true);
});

test("only Vercel generation gets a longer response-start window, subject to operator limits", () => {
  const headers = new Headers();
  const sse = new Headers({ accept: "text/event-stream" });
  for (const type of ["deno", "cloudflare"]) {
    assert.equal(relayTransport(type, "POST", sse, 99_000).timeoutMs, 29_000);
  }
  assert.equal(relayTransport("vercel", "GET", headers, 99_000).timeoutMs, 29_000);
  assert.equal(relayTransport("vercel", "GET", sse, 99_000).timeoutMs, 99_000);
  assert.equal(relayTransport("vercel", "post", headers, 12_000).timeoutMs, 12_000);
  assert.equal(relayTransport("vercel", "POST", headers, 999_000).timeoutMs, 800_000);
});

test("the Node handler clears decoded size and encoding only for supported coding chains", async () => {
  for (const coding of ["x-gzip", "gzip, br", "BR, Deflate", "zstd", "gzip, custom", "identity"]) {
    const decoded = !coding.includes("custom") && coding !== "identity";
    const response = await loadRelay(
      async () =>
        new Response("body", {
          headers: {
            "content-encoding": coding,
            "content-length": "4",
            "content-type": "text/plain",
          },
        })
    )(relayRequest());
    assert.equal(response.headers.get("content-encoding"), decoded ? null : coding);
    assert.equal(response.headers.get("content-length"), decoded ? null : "4");
    assert.equal(response.headers.get("content-type"), "text/plain");
    assert.equal(await response.text(), "body");
  }
});
