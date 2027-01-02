/**
 * The three generated relay workers run here in node:vm and get the same requests. The Deno and
 * Vercel ones run on runtimes that can resolve names, so both also check the resolved addresses.
 */
import assert from "node:assert/strict";
import { timingSafeEqual } from "node:crypto";
import { test } from "node:test";
import vm from "node:vm";

import { __buildRelayWorkerForTest } from "../../src/app/api/settings/proxy/deno-deploy/route.ts";
import { __buildRelayFunctionForTest } from "../../src/app/api/settings/proxy/vercel-deploy/route.ts";
import { buildCloudflareWorkerScript } from "../../src/lib/proxyRelay/cloudflareWorkerScript.ts";

type RelayHandler = (request: Request) => Promise<Response>;
type Lookup = (host: string) => Promise<Array<{ address: string }>>;

const RELAY_AUTH = "a".repeat(16);
const PUBLIC_ADDRESS = "93.184.216.34";
const lookupOf =
  (...addresses: string[]): Lookup =>
  async () =>
    addresses.map((address) => ({ address }));

/** Loads one worker; "sent" collects the URLs it asks its runtime to fetch. */
function load(type: string, lookup: Lookup = lookupOf(PUBLIC_ADDRESS)) {
  const sent: string[] = [];
  let handler: RelayHandler | undefined;
  const context: Record<string, unknown> = {
    URL,
    Buffer,
    Headers,
    Response,
    timingSafeEqual,
    dnsLookup: lookup,
    Agent: class {},
    fetch: async (url: string) => {
      sent.push(url);
      return new Response("answer");
    },
    OMNIROUTE_RELAY_AUTH: RELAY_AUTH,
    Deno: { serve: (served: RelayHandler) => (handler = served) },
    addEventListener: (
      _type: string,
      listener: (event: { request: Request; respondWith: (r: Promise<Response>) => void }) => void
    ) => {
      handler = (request) => new Promise((respondWith) => listener({ request, respondWith }));
    },
  };
  const script = {
    cloudflare: () => buildCloudflareWorkerScript(),
    deno: () => __buildRelayWorkerForTest(RELAY_AUTH),
    vercel: () => __buildRelayFunctionForTest(RELAY_AUTH),
  }[type]!();
  vm.runInNewContext(
    script.replace(/^import .* from ".*";$/gm, "").replace("export default ", "__exported = "),
    context
  );
  handler ??= (context.__exported as { fetch: RelayHandler }).fetch;
  return { handler, sent };
}

function relayRequest(target: string, auth: string | null = RELAY_AUTH) {
  const headers = new Headers({ "x-relay-target": target, "x-relay-path": "/v1/models" });
  if (auth !== null) headers.set("x-relay-auth", auth);
  return new Request("https://relay.example/", { headers });
}

for (const type of ["cloudflare", "deno", "vercel"]) {
  test(type + ": answers only to its own secret", async () => {
    const { handler, sent } = load(type);
    for (const auth of [
      null,
      "",
      RELAY_AUTH.slice(0, -1),
      RELAY_AUTH + "0",
      RELAY_AUTH.slice(0, -1) + "0",
      "1" + RELAY_AUTH.slice(1),
    ]) {
      const response = await handler(relayRequest("https://provider.example", auth));
      assert.equal(response.status, 401, String(auth));
    }
    assert.deepEqual(sent, []);
    const response = await handler(relayRequest("https://provider.example"));
    assert.equal(response.status, 200);
    assert.deepEqual(sent, ["https://provider.example/v1/models"]);
  });
}

for (const type of ["deno", "vercel"]) {
  test(type + ": the resolved addresses follow the same rule as the host", async () => {
    for (const lookup of [
      lookupOf("127.0.0.1"),
      lookupOf("169.254.169.254"),
      lookupOf("fd00::1"),
      lookupOf(PUBLIC_ADDRESS, "10.0.0.5"),
      lookupOf(),
      async () => Promise.reject(new Error("ENOTFOUND")),
    ]) {
      const { handler, sent } = load(type, lookup);
      const response = await handler(relayRequest("https://provider.example"));
      assert.equal(response.status, 403);
      assert.deepEqual(sent, []);
    }
  });
}

test("deno: an address as the host needs no brackets to be looked up", async () => {
  const asked: string[] = [];
  const { handler, sent } = load("deno", async (host) => {
    asked.push(host);
    return [{ address: host }];
  });
  const response = await handler(relayRequest("https://[2606:4700::1111]"));
  assert.equal(response.status, 200);
  assert.deepEqual(asked, ["2606:4700::1111"]);
  assert.deepEqual(sent, ["https://[2606:4700::1111]/v1/models"]);
});
