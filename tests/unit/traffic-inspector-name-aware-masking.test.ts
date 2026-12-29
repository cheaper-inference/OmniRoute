/**
 * The Traffic Inspector masks credentials by name as well as by shape. A value is masked when it
 * sits in a query parameter, a JSON string field or a header whose name says it is a credential
 * (key, token, secret, password, signature, auth), even if it is short and has no known prefix.
 * The buffer, the HAR export and the header sanitizer all use the same name rule.
 *
 * Run with:
 *   node --import tsx/esm --test tests/unit/traffic-inspector-name-aware-masking.test.ts
 */
import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

import { maskSecret } from "../../src/mitm/maskSecrets.ts";
import { sanitizeHeaders } from "../../src/mitm/sanitizeHeaders.ts";
import { TrafficBuffer, globalTrafficBuffer } from "../../src/mitm/inspector/buffer.ts";
import { startHttpProxyServer } from "../../src/mitm/inspector/httpProxyServer.ts";
import { toHar } from "../../src/lib/inspector/harExport.ts";
import type { InterceptedRequest } from "../../src/mitm/inspector/types.ts";

const V1 = "synthetic-value-alpha-0001";
const V2 = "synthetic-value-beta-0002";
const V3 = "synthetic-value-gamma-0003";

function entry(over: Partial<InterceptedRequest> = {}): InterceptedRequest {
  return {
    id: "11111111-1111-4111-8111-111111111111",
    source: "http-proxy",
    timestamp: "2026-01-01T00:00:00.000Z",
    method: "POST",
    host: "api.example.test",
    path: "/v1/x",
    requestHeaders: {},
    requestBody: null,
    requestSize: 0,
    responseHeaders: {},
    responseBody: null,
    responseSize: 0,
    status: 200,
    ...over,
  };
}

test("the buffer masks credential query parameters and keeps the rest of the path", () => {
  const buffer = new TrafficBuffer();
  buffer.push(
    entry({ path: `/v1/models/m:generate?key=${V1}&alt=sse&access_token=${V2}&model=gemini-pro` })
  );
  const [stored] = buffer.list();
  assert.ok(!stored.path.includes(V1) && !stored.path.includes(V2), stored.path);
  assert.equal(
    stored.path,
    "/v1/models/m:generate?key=[REDACTED]&alt=sse&access_token=[REDACTED]&model=gemini-pro"
  );
});

test("an updated buffer entry has its query masked too", () => {
  const buffer = new TrafficBuffer();
  buffer.push(entry({ path: "/v1/x" }));
  buffer.update(entry().id, entry({ path: `/v1/x?api_key=${V1}` }));
  assert.ok(!buffer.get(entry().id)?.path.includes(V1));
});

test("a path with no query string is stored unchanged", () => {
  const buffer = new TrafficBuffer();
  buffer.push(entry({ path: "/v1/chat/completions" }));
  assert.equal(buffer.list()[0].path, "/v1/chat/completions");
});

test("the HAR export masks a credential query parameter and named JSON fields", () => {
  const har = toHar([
    entry({
      path: `/v1/x?key=${V1}&alt=sse`,
      requestBody: JSON.stringify({
        api_key: V2,
        model: "m",
        nested: { clientSecret: V3 },
        max_tokens: "5",
      }),
      responseBody: JSON.stringify({ access_token: V1, ok: true }),
    }),
  ]);
  const text = JSON.stringify(har);
  for (const value of [V1, V2, V3]) assert.ok(!text.includes(value), `${value} is in the HAR`);
  const request = har.log.entries[0].request;
  assert.ok(request.url.includes("alt=sse"));
  assert.match(request.postData?.text ?? "", /"model":"m"/);
  assert.match(request.postData?.text ?? "", /"max_tokens":"5"/);
});

test("maskSecret masks short string values of credential-named JSON fields", () => {
  const masked = maskSecret(
    JSON.stringify({ password: V1, "x-api-key": V2, refresh_token: V3, name: "kept" })
  );
  for (const value of [V1, V2, V3]) assert.ok(!masked.includes(value), masked);
  assert.match(masked, /"name":"kept"/);
});

test("maskSecret leaves prose and fields with ordinary names alone", () => {
  const text = JSON.stringify({ keyword: V1, author: V2, note: "the key to success" });
  assert.equal(maskSecret(text), text);
  assert.equal(
    maskSecret("the key to success, a token gesture"),
    "the key to success, a token gesture"
  );
});

test("maskSecret keeps masking Bearer values and prefixed keys", () => {
  assert.equal(maskSecret("Bearer abc.def-ghi"), "Bearer ***");
  const prefixed = "sk-" + "a1B2c3D4".repeat(4);
  assert.ok(!maskSecret(`{"note":"${prefixed}"}`).includes(prefixed));
});

test("sanitizeHeaders masks any header whose name says it is a credential", () => {
  const out = sanitizeHeaders({
    "x-session-token": V1,
    "x-amz-security-token": V2,
    "x-custom-secret": V3,
    "content-type": "application/json",
    "x-ratelimit-remaining-tokens": "999",
    accept: "*/*",
  });
  for (const name of ["x-session-token", "x-amz-security-token", "x-custom-secret"]) {
    assert.ok(![V1, V2, V3].includes(out[name]), `${name} kept its value`);
  }
  assert.equal(out["content-type"], "application/json");
  assert.equal(out["x-ratelimit-remaining-tokens"], "999");
  assert.equal(out.accept, "*/*");
});

test("the HTTP proxy keeps the query masked while the upstream response is pending", async () => {
  let released = false;
  let releaseUpstream = (): void => {};
  let markArrived = (): void => {};
  const arrived = new Promise<void>((resolve) => (markArrived = resolve));
  const upstream = http.createServer((_req, res) => {
    releaseUpstream = () => {
      if (released) return;
      released = true;
      res.end("ok");
    };
    markArrived();
  });
  await new Promise<void>((resolve) => upstream.listen(0, "127.0.0.1", () => resolve()));
  const upstreamHost = `127.0.0.1:${(upstream.address() as { port: number }).port}`;
  const handle = await startHttpProxyServer(0);
  try {
    const status = new Promise<number>((resolve, reject) => {
      const req = http.request(
        {
          host: "127.0.0.1",
          port: handle.port,
          method: "GET",
          path: `http://${upstreamHost}/v1/x?key=${V1}&alt=sse`,
          headers: { host: upstreamHost },
        },
        (res) => {
          res.resume();
          res.on("end", () => resolve(res.statusCode ?? 0));
        }
      );
      req.on("error", reject);
      req.end();
    });
    await arrived;
    const pending = globalTrafficBuffer
      .list()
      .find((r) => r.host === upstreamHost && r.status === "in-flight");
    assert.ok(pending, "the request is in the buffer while the upstream response is pending");
    assert.equal(pending.path, "/v1/x?key=[REDACTED]&alt=sse");
    releaseUpstream();
    assert.equal(await status, 200);
  } finally {
    releaseUpstream();
    await handle.stop();
    upstream.closeAllConnections();
    upstream.close();
  }
});
