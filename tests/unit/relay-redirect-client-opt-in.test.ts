/**
 * A relay script and the OmniRoute that calls it can come from different versions: the app is
 * rolled back, two instances share one relay, or a relay is not redeployed after an upgrade. The
 * script hands a redirect back only to a client that announces, at the end of `x-relay-path`, that
 * it follows each hop itself. Every other client keeps what it had: the relay follows the redirect
 * and the client never sees a 3xx, which its own fetch would follow outside the relay,
 * `x-relay-auth` included. The provider never sees the announcement, whatever the relay version.
 *
 * The three generated scripts run here for real, with undici's fetch, against a local provider.
 */
import assert from "node:assert/strict";
import { timingSafeEqual } from "node:crypto";
import { createServer, type IncomingHttpHeaders } from "node:http";
import type { AddressInfo } from "node:net";
import { after, before, beforeEach, describe, it } from "node:test";
import vm from "node:vm";
import { fetch as undiciFetch } from "undici";

// Registers the SSRF guard that every redirect hop must pass.
import "../../open-sse/executors/dispatchPin.ts";
import { buildVercelRelayHeaders } from "../../open-sse/utils/proxyDispatcher.ts";
import { proxyFetch, runWithProxyContext } from "../../open-sse/utils/proxyFetch.ts";
import { __buildRelayWorkerForTest } from "../../src/app/api/settings/proxy/deno-deploy/route.ts";
import { __buildRelayFunctionForTest } from "../../src/app/api/settings/proxy/vercel-deploy/route.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { buildCloudflareWorkerScript } from "../../src/lib/proxyRelay/cloudflareWorkerScript.ts";

type RelayHandler = (request: Request) => Promise<Response>;

const RELAY_AUTH = "deadbeefcafe";
const PROVIDER = "https://provider.example";
const ANNOUNCEMENT = "#relay-redirect=manual";
const REDIRECT_STATUSES = [301, 302, 303, 307, 308];

let localProvider = "";
let seen: Array<{ method?: string; url?: string; headers: IncomingHttpHeaders }> = [];

/** `/start/<status>?to=<path>` redirects to that path; anything else answers 200. */
const provider = createServer((request, response) => {
  seen.push({ method: request.method, url: request.url, headers: request.headers });
  request.resume();
  const url = new URL(request.url ?? "/", PROVIDER);
  const status = /^\/start\/(\d{3})$/.exec(url.pathname)?.[1];
  if (status) response.writeHead(Number(status), { location: url.searchParams.get("to") ?? "/v2" });
  response.end("answer");
});

/** The runtime fetch of a relay, with the public provider host mapped to the local server. */
const relayRuntimeFetch = ((url: string, init: RequestInit & { dispatcher?: unknown }) => {
  const { dispatcher: _agent, ...options } = init;
  return undiciFetch(url.replace(PROVIDER, localProvider), options as never);
}) as unknown as typeof fetch;

const runtime = () => ({ Request, Response, Headers, URL, Buffer, fetch: relayRuntimeFetch });

const relays: Record<string, { script: string; load: (script: string) => RelayHandler }> = {
  cloudflare: {
    script: buildCloudflareWorkerScript(),
    load: (script) => {
      let handler: RelayHandler | undefined;
      const addEventListener = (
        _type: string,
        listener: (event: {
          request: Request;
          respondWith: (response: Promise<Response>) => void;
        }) => void
      ) => {
        handler = (request) =>
          new Promise((resolve) => listener({ request, respondWith: (sent) => resolve(sent) }));
      };
      vm.runInNewContext(script, {
        ...runtime(),
        addEventListener,
        OMNIROUTE_RELAY_AUTH: RELAY_AUTH,
      });
      return handler!;
    },
  },
  deno: {
    script: __buildRelayWorkerForTest(RELAY_AUTH),
    load: (script) => {
      let handler: RelayHandler | undefined;
      const serve = (served: RelayHandler) => {
        handler = served;
      };
      vm.runInNewContext(script.replace(/^import .* from ".*";\r?\n?/gm, ""), {
        ...runtime(),
        dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
        Deno: { serve },
      });
      return handler!;
    },
  },
  vercel: {
    script: __buildRelayFunctionForTest(RELAY_AUTH),
    load: (script) => {
      const context: Record<string, unknown> = {
        ...runtime(),
        timingSafeEqual,
        dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
        Agent: class {},
        exported: undefined,
      };
      const source = script
        .replace(/^import .* from ".*";\r?\n?/gm, "")
        .replace("export default ", "exported = ");
      vm.runInNewContext(source, context);
      return (context.exported as { fetch: RelayHandler }).fetch;
    },
  },
};

/** The script of a relay deployed before the announcement existed: it always follows. */
function scriptBeforeAnnouncement(script: string) {
  const old = script.replace(
    /const redirect = relayPath\.endsWith\(.*;/,
    'const redirect = "follow";'
  );
  assert.notEqual(old, script, "the script no longer reads the announcement where expected");
  return old;
}

/** What an OmniRoute from before the announcement sends: the three relay controls, no more. */
function oldClientRequest(path: string, init: RequestInit = {}) {
  return new Request("https://relay.example", {
    ...init,
    headers: buildVercelRelayHeaders(PROVIDER + path, RELAY_AUTH),
  });
}

function announcingRequest(path: string) {
  const request = oldClientRequest(path);
  request.headers.set("x-relay-path", path + ANNOUNCEMENT);
  return request;
}

/** Sends a GET from this OmniRoute through the relay; returns what the relay was asked for. */
async function sendThroughRelay(type: string, handler: RelayHandler, path: string) {
  const relayPaths: Array<string | null> = [];
  const undiciFetch = async (url: string, init: RequestInit & { dispatcher?: unknown }) => {
    const { dispatcher: _agent, ...options } = init;
    const request = new Request(url, options);
    relayPaths.push(request.headers.get("x-relay-path"));
    return handler(request);
  };
  const response = await runWithProxyContext(
    { type, host: "relay.example", relayAuth: RELAY_AUTH },
    () =>
      proxyFetch(
        PROVIDER + path,
        { method: "GET" },
        { recordTraffic: () => {}, undiciFetch: undiciFetch as never }
      )
  );
  return { response, relayPaths };
}

/** The URLs the provider got, after checking that nothing in them or the headers names a relay. */
function providerUrls() {
  for (const { url, headers } of seen) {
    assert.ok(!url?.includes("relay"), `the provider saw ${url}`);
    assert.deepEqual(
      Object.keys(headers).filter((name) => name.startsWith("x-relay")),
      []
    );
  }
  return seen.map((request) => request.url);
}

const isRedirect = (status: number) => status >= 300 && status < 400;

before(async () => {
  await new Promise<void>((resolve) => provider.listen(0, "127.0.0.1", resolve));
  localProvider = `http://127.0.0.1:${(provider.address() as AddressInfo).port}`;
});

beforeEach(() => {
  seen = [];
});

after(async () => {
  provider.closeAllConnections();
  await new Promise((resolve) => provider.close(resolve));
  resetDbInstance();
});

for (const [type, { script, load }] of Object.entries(relays)) {
  describe(`${type} relay script and the version of its client`, () => {
    for (const status of REDIRECT_STATUSES) {
      it(`follows a ${status} by itself for a client that announces nothing`, async () => {
        const response = await load(script)(oldClientRequest(`/start/${status}?to=/v2`));
        assert.equal(response.status, 200);
        assert.equal(await response.text(), "answer");
        assert.deepEqual(providerUrls(), [`/start/${status}?to=/v2`, "/v2"]);
      });

      it(`hands a ${status} back to a client that announces it follows each hop`, async () => {
        const response = await load(script)(announcingRequest(`/start/${status}?to=/v2`));
        assert.equal(response.status, status);
        assert.equal(response.headers.get("location"), "/v2");
        assert.deepEqual(
          providerUrls(),
          [`/start/${status}?to=/v2`],
          "the relay must not follow the redirect"
        );
      });
    }

    it("fails instead of answering 3xx when the body of an old client cannot be sent again", async () => {
      const request = oldClientRequest("/start/307?to=/v2", { method: "POST", body: "{}" });
      const status = await load(script)(request).then(
        (response) => response.status,
        () => "failed" as const
      );
      assert.ok(status === "failed" || !isRedirect(status), `the old client saw ${status}`);
    });

    it("lets OmniRoute follow a same-origin redirect with an email address in the query", async () => {
      const target = "/v2?email=user@example.com";
      const start = `/start/302?to=${encodeURIComponent(target)}`;
      const { response, relayPaths } = await sendThroughRelay(type, load(script), start);
      assert.equal(response.status, 200);
      assert.deepEqual(
        relayPaths,
        [start + ANNOUNCEMENT, target + ANNOUNCEMENT],
        "each hop goes through the relay"
      );
      assert.deepEqual(providerUrls(), [start, target]);
    });

    it("shows the provider nothing new when the relay was not redeployed", async () => {
      const handler = load(scriptBeforeAnnouncement(script));
      const start = "/start/302?to=/v2";
      const { response, relayPaths } = await sendThroughRelay(type, handler, start);
      assert.equal(response.status, 200);
      assert.deepEqual(providerUrls(), [start, "/v2"]);
      assert.deepEqual(relayPaths, [start + ANNOUNCEMENT], "the relay followed the redirect");
    });
  });
}
