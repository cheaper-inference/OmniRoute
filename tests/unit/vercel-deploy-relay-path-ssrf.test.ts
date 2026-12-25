// SSRF regression guard for the Vercel relay worker (lockstep with the Deno
// Deploy relay fix; PR #4643 / deno-deploy follow-up).
//
// The generated Vercel function reads an attacker-controlled `x-relay-path`
// header and previously appended it to the (validated) `x-relay-target` origin
// via string concatenation: `fetch(target.replace(/\/$/, "") + relayPath)`.
// That is bypassable via userinfo (`/x@evil.com`), a backslash (`\evil.com`), or
// a protocol-relative path (`//evil.com/x`) — the same hole the Deno worker had.
//
// The fix reuses the SAME pure `resolveRelayTarget()` guard (exported from the
// deno-deploy route, embedded into both workers via Function#toString). This
// test mirrors `deno-deploy-relay-path-ssrf.test.ts`: it asserts the generated
// Vercel worker no longer string-concatenates the path and embeds the guard.
// The pure-function behavior itself is covered once in the deno test (same
// function); here we focus on the Vercel worker wiring.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { timingSafeEqual } from "node:crypto";
import vm from "node:vm";
import { resolveRelayTarget } from "../../src/app/api/settings/proxy/deno-deploy/route";
import { __buildRelayFunctionForTest } from "../../src/app/api/settings/proxy/vercel-deploy/route";

const TARGET = "https://api.anthropic.com";

describe("vercel relay reuses the SSRF-safe resolveRelayTarget guard", () => {
  it("accepts a legitimate absolute path", () => {
    const r = resolveRelayTarget(TARGET, "/v1/foo");
    assert.equal(r.ok, true);
    if (r.ok) assert.equal(r.url, "https://api.anthropic.com/v1/foo");
  });

  it("rejects //evil.com/x (host swap)", () => {
    const r = resolveRelayTarget(TARGET, "//evil.com/x");
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.status, 403);
  });

  it("rejects /x@evil.com (userinfo)", () => {
    const r = resolveRelayTarget(TARGET, "/x@evil.com");
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.status, 403);
  });

  it("rejects \\evil.com (backslash)", () => {
    const r = resolveRelayTarget(TARGET, "\\evil.com");
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.status, 403);
  });

  it("rejects a value without a leading '/'", () => {
    const r = resolveRelayTarget(TARGET, "evil.com/x");
    assert.equal(r.ok, false);
    if (!r.ok) assert.equal(r.status, 403);
  });
});

describe("buildRelayFunction — generated Vercel worker has no string-concat SSRF hole", () => {
  it("does not append relayPath to target by string concatenation", () => {
    const worker = __buildRelayFunctionForTest("deadbeefcafe");
    assert.ok(
      !worker.includes("+ relayPath"),
      "Vercel worker must not contain `+ relayPath` string concatenation"
    );
    assert.ok(
      !/\.replace\(\s*\/\\?\/\$\/\s*,\s*["']{2}\s*\)\s*\+\s*relayPath/.test(worker),
      "Vercel worker must not append relayPath to target by string concatenation"
    );
  });

  it("embeds the resolveRelayTarget guard and fetches the resolved url", () => {
    const worker = __buildRelayFunctionForTest("deadbeefcafe");
    assert.ok(
      worker.includes("resolveRelayTarget"),
      "the Vercel worker must call the shared resolveRelayTarget guard"
    );
    assert.ok(
      worker.includes("resolved.url"),
      "the Vercel worker must fetch the SSRF-validated resolved url"
    );
  });

  it("ships the Node Web handler and keeps the Edge runtime disabled", () => {
    const worker = __buildRelayFunctionForTest("deadbeefcafe");
    assert.ok(worker.includes("export default { fetch: handler }"));
    assert.ok(worker.includes('from "undici"'));
    assert.ok(!worker.includes('runtime: "edge"'));
  });
});

function loadVercelHandler(
  relayAuth: string,
  {
    dnsLookup,
    fetchImpl,
  }: {
    dnsLookup: (
      hostname: string,
      options: { all: true }
    ) => Promise<Array<{ address: string; family: number }>>;
    fetchImpl: typeof fetch;
  }
) {
  const source = __buildRelayFunctionForTest(relayAuth)
    .replace(/^import .* from ".*";\r?\n?/gm, "")
    .replace("export default ", "__exported = ");
  const context: Record<string, unknown> = {
    Request,
    Response,
    Headers,
    URL,
    Buffer,
    Agent: class {},
    dnsLookup,
    timingSafeEqual,
    fetch: fetchImpl,
    __exported: undefined,
  };
  vm.runInNewContext(source, context);
  return (context.__exported as { fetch: (req: Request) => Promise<Response> }).fetch;
}

describe("buildRelayFunction — DNS SSRF and timing-safe auth guards", () => {
  it("uses dns.lookup({ all: true }) and crypto.timingSafeEqual in generated code", () => {
    const worker = __buildRelayFunctionForTest("deadbeefcafe");
    assert.match(worker, /dnsLookup\([^)]*\{\s*all:\s*true\s*\}/);
    assert.match(worker, /timingSafeEqual\(/);
  });

  it("refuses hostnames that resolve to loopback or private IPs (e.g. 127.0.0.1.nip.io)", async () => {
    for (const addresses of [
      [{ address: "127.0.0.1", family: 4 }],
      [
        { address: "93.184.216.34", family: 4 },
        { address: "::1", family: 6 },
      ],
      [{ address: "10.0.0.5", family: 4 }],
      [],
    ]) {
      let fetched = 0;
      const handler = loadVercelHandler("deadbeefcafe", {
        dnsLookup: async (_host, opts) => {
          assert.deepEqual(opts, { all: true });
          return addresses;
        },
        fetchImpl: async () => {
          fetched++;
          return new Response("ok", { status: 200 });
        },
      });
      const res = await handler(
        new Request("https://relay.example", {
          headers: {
            "x-relay-target": "https://127.0.0.1.nip.io",
            "x-relay-path": "/v1/messages",
            "x-relay-auth": "deadbeefcafe",
          },
        })
      );
      assert.equal(res.status, 403);
      assert.equal(fetched, 0);
    }
  });

  it("refuses target when dnsLookup rejects", async () => {
    let fetched = 0;
    const handler = loadVercelHandler("deadbeefcafe", {
      dnsLookup: async () => {
        throw Object.assign(new Error("ENOTFOUND"), { code: "ENOTFOUND" });
      },
      fetchImpl: async () => {
        fetched++;
        return new Response("ok", { status: 200 });
      },
    });
    const res = await handler(
      new Request("https://relay.example", {
        headers: {
          "x-relay-target": "https://missing.example",
          "x-relay-path": "/v1/messages",
          "x-relay-auth": "deadbeefcafe",
        },
      })
    );
    assert.equal(res.status, 403);
    assert.equal(fetched, 0);
  });

  it("checks x-relay-auth with timingSafeEqual semantics and forwards public hosts", async () => {
    let fetched = 0;
    const handler = loadVercelHandler("deadbeefcafe", {
      dnsLookup: async () => [{ address: "93.184.216.34", family: 4 }],
      fetchImpl: async () => {
        fetched++;
        return new Response("ok", { status: 200 });
      },
    });
    for (const badAuth of ["", "short", "deadbeefcaff", "deadbeefcafee"]) {
      const res = await handler(
        new Request("https://relay.example", {
          headers: {
            "x-relay-target": "https://api.anthropic.com",
            "x-relay-path": "/v1/messages",
            ...(badAuth ? { "x-relay-auth": badAuth } : {}),
          },
        })
      );
      assert.equal(res.status, 401);
    }
    const ok = await handler(
      new Request("https://relay.example", {
        headers: {
          "x-relay-target": "https://api.anthropic.com",
          "x-relay-path": "/v1/messages",
          "x-relay-auth": "deadbeefcafe",
        },
      })
    );
    assert.equal(ok.status, 200);
    assert.equal(fetched, 1);
  });
});
