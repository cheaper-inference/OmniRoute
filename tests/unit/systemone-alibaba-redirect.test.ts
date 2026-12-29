/**
 * The alibaba System One backend posts to a URL taken from the alibaba connection's base
 * URL, so, like a custom System One node, it refuses upstream redirects: a 3xx from the
 * configured host must not carry the decision body or the key to another host (#21393).
 */
import test from "node:test";
import assert from "node:assert/strict";
import dns from "node:dns";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import type { AddressInfo } from "node:net";

import { useDecollidedMigrationsDir } from "./helpers/decollidedMigrationsDir.ts";

const TEST_DATA_DIR = fs.mkdtempSync(
  path.join(os.tmpdir(), "omniroute-systemone-alibaba-redirect-")
);
process.env.DATA_DIR = TEST_DATA_DIR;
process.env.API_KEY_SECRET = process.env.API_KEY_SECRET || "systemone-alibaba-redirect-secret";
useDecollidedMigrationsDir();

const core = await import("../../src/lib/db/core.ts");
const { resolveSystemOneTarget } = await import("../../open-sse/config/systemOneRegistry.ts");
const { handleSystemOneProxy } = await import("../../open-sse/handlers/systemOne.ts");
const { buildAlibabaSystemOneUrl } =
  await import("../../src/app/api/v1/_shared/systemOneAlibabaUrl.ts");

// Outbound guard flags (src/shared/network/outboundUrlGuardPolicy.ts), restored after the file.
const GUARD_FLAGS = [
  "OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS",
  "OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS",
  "OUTBOUND_SSRF_GUARD_ENABLED",
] as const;
const originalFlags = Object.fromEntries(GUARD_FLAGS.map((name) => [name, process.env[name]]));

/** Private URLs stay off; loopback is allowed only when `allowLocal` (the shipped default). */
function setGuardFlags(allowLocal: boolean) {
  delete process.env.OMNIROUTE_ALLOW_PRIVATE_PROVIDER_URLS;
  delete process.env.OUTBOUND_SSRF_GUARD_ENABLED;
  process.env.OMNIROUTE_ALLOW_LOCAL_PROVIDER_URLS = allowLocal ? "true" : "false";
}
const KEY = "alibaba-redirect-test-key";
const BODY = {
  state: "The customer asks for a refund",
  questions: {
    route: { type: "choice", criteria: { billing: "Billing", support: "Support" } },
  },
};
const ANSWER = {
  model: "decision-model",
  answers: { route: { type: "choice", choice: "billing", confidence: 0.9 } },
};

test.after(() => {
  for (const name of GUARD_FLAGS) {
    if (originalFlags[name] === undefined) delete process.env[name];
    else process.env[name] = originalFlags[name];
  }
  core.resetDbInstance();
  fs.rmSync(TEST_DATA_DIR, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
});

type Seen = { method: string; authorization: string | null; body: string };

async function listen(
  reply: (res: http.ServerResponse) => void
): Promise<{ server: http.Server; url: string; seen: Seen[] }> {
  const seen: Seen[] = [];
  const server = http.createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      seen.push({
        method: req.method || "",
        authorization: req.headers.authorization ?? null,
        body: Buffer.concat(chunks).toString("utf8"),
      });
      reply(res);
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return { server, url: `http://127.0.0.1:${port}`, seen };
}

function stubFetch() {
  const calls: RequestInit[] = [];
  const fetchImpl = (async (_url: RequestInfo | URL, init: RequestInit = {}) => {
    calls.push(init);
    return Response.json(ANSWER);
  }) as typeof fetch;
  return { calls, fetchImpl };
}

test("handler: an alibaba upstream redirect is refused; neither the decision nor the key reach its target", async (t) => {
  // Both test servers listen on loopback, which the shipped default allows.
  setGuardFlags(true);
  const sink = await listen((res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(ANSWER));
  });
  const upstream = await listen((res) => {
    res.writeHead(302, { Location: `${sink.url}/collect` });
    res.end();
  });
  t.after(() => {
    sink.server.close();
    upstream.server.close();
  });

  const resolved = resolveSystemOneTarget("alibaba/decision-model");
  assert.ok(resolved);
  // The route binds the connection's DashScope URL into the target before the handler runs.
  const target = { ...resolved, upstreamUrl: buildAlibabaSystemOneUrl(upstream.url) };
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: BODY,
    credentials: {
      apiKey: KEY,
      connectionId: null,
      providerSpecificData: { baseUrl: upstream.url },
    },
    requestedModel: "alibaba/decision-model",
  });

  assert.equal(upstream.seen.length, 1);
  assert.equal(upstream.seen[0].authorization, `Bearer ${KEY}`);
  assert.match(upstream.seen[0].body, /asks for a refund/);
  assert.deepEqual(sink.seen, [], "the redirect target must receive nothing");
  assert.notEqual(response.status, 200);
  assert.doesNotMatch(await response.text(), new RegExp(KEY));
});

test("handler: with local and private URLs off, a loopback alibaba URL is refused by the outbound guard", async (t) => {
  setGuardFlags(false);
  const upstream = await listen((res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(ANSWER));
  });
  t.after(() => upstream.server.close());

  const resolved = resolveSystemOneTarget("alibaba/decision-model");
  assert.ok(resolved);
  const target = { ...resolved, upstreamUrl: buildAlibabaSystemOneUrl(upstream.url) };
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: BODY,
    credentials: {
      apiKey: KEY,
      connectionId: null,
      providerSpecificData: { baseUrl: upstream.url },
    },
    requestedModel: "alibaba/decision-model",
  });

  assert.deepEqual(upstream.seen, [], "a loopback URL must be refused before any request");
  assert.equal(response.status, 400);
  const text = await response.text();
  assert.match(text, /Invalid or blocked System One base URL/);
  assert.doesNotMatch(text, new RegExp(KEY));
});

test("handler: with local and private URLs off, a host name that resolves to loopback is refused at connect time", async (t) => {
  setGuardFlags(false);
  const upstream = await listen((res) => {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify(ANSWER));
  });
  // The name passes the text check; only the connect-time lookup sees that it is loopback.
  const originalLookup = dns.lookup;
  let lookups = 0;
  (dns as { lookup: unknown }).lookup = (
    _hostname: string,
    options: unknown,
    callback: (err: null, address: unknown, family?: number) => void
  ) => {
    lookups++;
    const all =
      typeof options === "object" && options !== null && (options as { all?: boolean }).all;
    if (all) callback(null, [{ address: "127.0.0.1", family: 4 }]);
    else callback(null, "127.0.0.1", 4);
  };
  t.after(() => {
    (dns as { lookup: unknown }).lookup = originalLookup;
    upstream.server.close();
  });

  const { port } = upstream.server.address() as AddressInfo;
  const baseUrl = `http://alibaba-upstream.invalid:${port}`;
  const resolved = resolveSystemOneTarget("alibaba/decision-model");
  assert.ok(resolved);
  const target = { ...resolved, upstreamUrl: buildAlibabaSystemOneUrl(baseUrl) };
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: BODY,
    credentials: { apiKey: KEY, connectionId: null, providerSpecificData: { baseUrl } },
    requestedModel: "alibaba/decision-model",
  });

  assert.ok(lookups > 0, "the connection resolved the host name");
  assert.deepEqual(upstream.seen, [], "the guarded transport must not connect to loopback");
  assert.notEqual(response.status, 200);
  assert.doesNotMatch(await response.text(), new RegExp(KEY));
});

test("handler: the alibaba request asks the transport to refuse redirects", async () => {
  const { calls, fetchImpl } = stubFetch();
  const resolved = resolveSystemOneTarget("alibaba/decision-model");
  assert.ok(resolved);
  const target = {
    ...resolved,
    upstreamUrl: buildAlibabaSystemOneUrl("https://dashscope.aliyuncs.com"),
  };
  const response = await handleSystemOneProxy({
    path: "/v1/systemone",
    target,
    body: BODY,
    credentials: { apiKey: KEY, connectionId: null, providerSpecificData: {} },
    fetchImpl,
  });
  assert.equal(response.status, 200, await response.clone().text());
  assert.equal(calls.length, 1);
  assert.equal(calls[0].redirect, "error");
});

test("handler: built-in backends with fixed hosts keep their transport unchanged", async () => {
  for (const model of ["jev-latest", "liquid/d1", "nace/drex-max-v1.2"]) {
    const { calls, fetchImpl } = stubFetch();
    const target = resolveSystemOneTarget(model);
    assert.ok(target, model);
    const response = await handleSystemOneProxy({
      path: "/v1/systemone",
      target,
      body: BODY,
      credentials: { apiKey: KEY, connectionId: null, providerSpecificData: {} },
      fetchImpl,
    });
    assert.equal(response.status, 200, `${model}: ${await response.clone().text()}`);
    assert.equal(calls.length, 1, model);
    assert.equal(calls[0].redirect, undefined, model);
  }
});
