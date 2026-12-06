import assert from "node:assert/strict";
import test from "node:test";

import {
  ANTIGRAVITY_CLI_FALLBACK_VERSION,
  ANTIGRAVITY_IDE_FALLBACK_VERSION,
  ANTIGRAVITY_VERSION_CACHE_TTL_MS,
  ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS,
  ANTIGRAVITY_VERSION_FETCH_TIMEOUT_MS,
  ANTIGRAVITY_VERSION_MAX_RESPONSE_BYTES,
  clearAntigravityVersionCaches,
  getCachedAntigravityCliVersion,
  getCachedAntigravityIdeVersion,
  resolveAntigravityCliVersion,
  resolveAntigravityIdeVersion,
  seedAntigravityCliVersionCache,
  seedAntigravityIdeVersionCache,
} from "../../open-sse/services/antigravityVersion.ts";

const originalDateNow = Date.now;

test.afterEach(() => {
  Date.now = originalDateNow;
  clearAntigravityVersionCaches();
});

test("IDE and CLI start with independent captured fallback versions", () => {
  assert.equal(getCachedAntigravityIdeVersion(), ANTIGRAVITY_IDE_FALLBACK_VERSION);
  assert.equal(getCachedAntigravityCliVersion(), ANTIGRAVITY_CLI_FALLBACK_VERSION);
  assert.equal(ANTIGRAVITY_IDE_FALLBACK_VERSION, "2.5.5");
  assert.equal(ANTIGRAVITY_CLI_FALLBACK_VERSION, "1.5.25");
});

test("IDE resolver reads the official updater feed and caches only the IDE version", async () => {
  const urls: string[] = [];
  const fetchMock = async (url: string | URL | Request) => {
    urls.push(String(url));
    return new Response(JSON.stringify([{ version: "2.6.0", execution_id: "ide-release" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  assert.equal(await resolveAntigravityIdeVersion(fetchMock as typeof fetch), "2.6.0");
  assert.equal(await resolveAntigravityIdeVersion(fetchMock as typeof fetch), "2.6.0");
  assert.equal(urls.length, 1);
  assert.equal(
    urls[0],
    "https://antigravity-auto-updater-974169037036.us-central1.run.app/releases"
  );
  assert.equal(getCachedAntigravityIdeVersion(), "2.6.0");
  assert.equal(getCachedAntigravityCliVersion(), "1.5.25");
});

test("IDE resolver selects the newest feed entry and never falls below its version floor", async () => {
  const mixedFeedFetch = async () =>
    new Response(
      JSON.stringify([
        { version: "2.0.0" },
        { version: "2.8.0" },
        { version: "2.6.0" },
        { version: "invalid" },
      ]),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  assert.equal(await resolveAntigravityIdeVersion(mixedFeedFetch as typeof fetch), "2.8.0");

  clearAntigravityVersionCaches();
  const staleFeedFetch = async () =>
    new Response(JSON.stringify([{ version: "2.0.0" }, { version: "1.23.2" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  assert.equal(
    await resolveAntigravityIdeVersion(staleFeedFetch as typeof fetch),
    ANTIGRAVITY_IDE_FALLBACK_VERSION
  );
  assert.equal(getCachedAntigravityIdeVersion(), ANTIGRAVITY_IDE_FALLBACK_VERSION);
});

test("IDE resolver keeps a newer cached version when a later feed response is older", async () => {
  let now = 1_000;
  Date.now = () => now;
  seedAntigravityIdeVersionCache("2.9.0", now);
  now += ANTIGRAVITY_VERSION_CACHE_TTL_MS + 1;

  const olderFeedFetch = async () =>
    new Response(JSON.stringify([{ version: "2.8.0" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  assert.equal(await resolveAntigravityIdeVersion(olderFeedFetch as typeof fetch), "2.9.0");
  assert.equal(getCachedAntigravityIdeVersion(), "2.9.0");
});

test("CLI resolver reads the official Google GitHub release and caches only the CLI version", async () => {
  const urls: string[] = [];
  const fetchMock = async (url: string | URL | Request) => {
    urls.push(String(url));
    return new Response(JSON.stringify({ tag_name: "v1.6.0", name: "1.6.0" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  };

  assert.equal(await resolveAntigravityCliVersion(fetchMock as typeof fetch), "1.6.0");
  assert.equal(await resolveAntigravityCliVersion(fetchMock as typeof fetch), "1.6.0");
  assert.equal(urls.length, 1);
  assert.equal(
    urls[0],
    "https://api.github.com/repos/google-antigravity/antigravity-cli/releases/latest"
  );
  assert.equal(getCachedAntigravityCliVersion(), "1.6.0");
  assert.equal(getCachedAntigravityIdeVersion(), "2.5.5");
});

test("IDE and CLI TTL refreshes are independent", async () => {
  let now = 1_000;
  Date.now = () => now;
  seedAntigravityCliVersionCache("1.3.4", now);

  const firstFetch = async () =>
    new Response(JSON.stringify([{ version: "2.6.0" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  const secondFetch = async () =>
    new Response(JSON.stringify([{ version: "2.7.0" }]), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

  assert.equal(await resolveAntigravityIdeVersion(firstFetch as typeof fetch), "2.6.0");
  now += ANTIGRAVITY_VERSION_CACHE_TTL_MS + 1;
  assert.equal(await resolveAntigravityIdeVersion(secondFetch as typeof fetch), "2.7.0");
  assert.equal(getCachedAntigravityCliVersion(), "1.3.4");
});

test("each resolver falls back only to its own last known good version", async () => {
  const failingFetch = async () => {
    throw new Error("network down");
  };

  assert.equal(
    await resolveAntigravityIdeVersion(failingFetch as typeof fetch),
    ANTIGRAVITY_IDE_FALLBACK_VERSION
  );
  assert.equal(
    await resolveAntigravityCliVersion(failingFetch as typeof fetch),
    ANTIGRAVITY_CLI_FALLBACK_VERSION
  );

  seedAntigravityIdeVersionCache("2.8.0", 0);
  seedAntigravityCliVersionCache("1.6.0", 0);
  assert.equal(await resolveAntigravityIdeVersion(failingFetch as typeof fetch), "2.8.0");
  assert.equal(await resolveAntigravityCliVersion(failingFetch as typeof fetch), "1.6.0");
});

test("concurrent requests coalesce within each product without crossing products", async () => {
  let ideCalls = 0;
  let cliCalls = 0;
  let releaseIde: (() => void) | undefined;
  let releaseCli: (() => void) | undefined;
  const ideGate = new Promise<void>((resolve) => {
    releaseIde = resolve;
  });
  const cliGate = new Promise<void>((resolve) => {
    releaseCli = resolve;
  });

  const ideFetch = async () => {
    ideCalls += 1;
    await ideGate;
    return new Response(JSON.stringify([{ version: "2.9.0" }]), { status: 200 });
  };
  const cliFetch = async () => {
    cliCalls += 1;
    await cliGate;
    return new Response(JSON.stringify({ tag_name: "1.6.0" }), { status: 200 });
  };

  const ideOne = resolveAntigravityIdeVersion(ideFetch as typeof fetch);
  const ideTwo = resolveAntigravityIdeVersion(ideFetch as typeof fetch);
  const cliOne = resolveAntigravityCliVersion(cliFetch as typeof fetch);
  const cliTwo = resolveAntigravityCliVersion(cliFetch as typeof fetch);
  releaseIde?.();
  releaseCli?.();

  assert.deepEqual(await Promise.all([ideOne, ideTwo]), ["2.9.0", "2.9.0"]);
  assert.deepEqual(await Promise.all([cliOne, cliTwo]), ["1.6.0", "1.6.0"]);
  assert.equal(ideCalls, 1);
  assert.equal(cliCalls, 1);
});

test("a refused version lookup is not retried on every request until the backoff passes", async () => {
  let calls = 0;
  const refusingFetch = async () => {
    calls += 1;
    return new Response("{}", { status: 403 });
  };
  let now = 1_000_000;
  Date.now = () => now;

  assert.equal(
    await resolveAntigravityCliVersion(refusingFetch as typeof fetch),
    ANTIGRAVITY_CLI_FALLBACK_VERSION
  );
  await resolveAntigravityCliVersion(refusingFetch as typeof fetch);
  await resolveAntigravityCliVersion(refusingFetch as typeof fetch);
  assert.equal(calls, 1, "rate-limited source must not be hit on every chat request");

  now += ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS + 1;
  await resolveAntigravityCliVersion(refusingFetch as typeof fetch);
  assert.equal(calls, 2, "lookup resumes after the backoff");
});
test("an oversized version response is rejected and the CLI keeps its floor (#20306)", async () => {
  let pulls = 0;
  const chunk = new Uint8Array(64 * 1024).fill(0x20);
  const oversizedFetch = async () =>
    new Response(
      new ReadableStream<Uint8Array>({
        pull(controller) {
          pulls += 1;
          controller.enqueue(chunk);
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  assert.equal(
    await resolveAntigravityCliVersion(oversizedFetch as typeof fetch),
    ANTIGRAVITY_CLI_FALLBACK_VERSION
  );
  assert.ok(
    pulls * chunk.byteLength <= ANTIGRAVITY_VERSION_MAX_RESPONSE_BYTES + 2 * chunk.byteLength,
    "the reader stops near the byte bound instead of draining the stream"
  );
});

test("a body that stalls after the headers is cut by the lookup deadline (#20306)", async (t) => {
  t.mock.timers.enable({ apis: ["setTimeout"] });
  let cancelled = false;
  const stalledFetch = async () =>
    new Response(
      new ReadableStream<Uint8Array>({
        start(controller) {
          controller.enqueue(new TextEncoder().encode('{"tag_name":'));
        },
        cancel() {
          cancelled = true;
        },
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  const pending = resolveAntigravityCliVersion(stalledFetch as typeof fetch);
  for (let i = 0; i < 5; i += 1) await Promise.resolve();
  t.mock.timers.tick(ANTIGRAVITY_VERSION_FETCH_TIMEOUT_MS + 1);
  assert.equal(await pending, ANTIGRAVITY_CLI_FALLBACK_VERSION);
  assert.equal(cancelled, true);
});

function captureLogs(t: { after: (fn: () => void) => void }): string[] {
  const lines: string[] = [];
  for (const method of ["log", "info", "warn", "error"] as const) {
    const original = console[method];
    console[method] = (...args: unknown[]) => {
      lines.push(
        args.map((arg) => (typeof arg === "string" ? arg : JSON.stringify(arg))).join(" ")
      );
    };
    t.after(() => {
      console[method] = original;
    });
  }
  return lines;
}

test("a lookup that started before a clear does not write its failure back (#20151)", async () => {
  let release: (() => void) | undefined;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  const slowFailingFetch = async () => {
    await gate;
    throw new Error("network down");
  };

  const stale = resolveAntigravityCliVersion(slowFailingFetch as typeof fetch);
  clearAntigravityVersionCaches();
  release?.();
  assert.equal(await stale, ANTIGRAVITY_CLI_FALLBACK_VERSION);

  let calls = 0;
  const recoveredFetch = async () => {
    calls += 1;
    return new Response(JSON.stringify({ tag_name: "v1.6.2" }), { status: 200 });
  };
  assert.equal(await resolveAntigravityCliVersion(recoveredFetch as typeof fetch), "1.6.2");
  assert.equal(calls, 1, "the cleared lookup must not leave a failure backoff behind");
});

test("an outage is reported once, re-armed after recovery, without the raw error (#20151)", async (t) => {
  const lines = captureLogs(t);
  let now = 1_000;
  Date.now = () => now;
  const secret = "upstream said: token=abc123";
  const failingFetch = async () => {
    throw new Error(secret);
  };
  const okFetch = async () => new Response(JSON.stringify({ tag_name: "v1.6.0" }), { status: 200 });

  await resolveAntigravityCliVersion(failingFetch as typeof fetch);
  now += ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS + 1;
  await resolveAntigravityCliVersion(failingFetch as typeof fetch);
  const outage = lines.filter((line) => line.includes("Antigravity release lookup failed"));
  assert.equal(outage.length, 1, "one warning per outage");
  assert.match(outage[0], /"product":"cli"/);
  assert.match(outage[0], /"reason":"network"/);
  assert.ok(!lines.join("\n").includes(secret), "the raw error message is never logged");

  now += ANTIGRAVITY_VERSION_FAILURE_BACKOFF_MS + 1;
  assert.equal(await resolveAntigravityCliVersion(okFetch as typeof fetch), "1.6.0");
  now += ANTIGRAVITY_VERSION_CACHE_TTL_MS + 1;
  await resolveAntigravityCliVersion(failingFetch as typeof fetch);
  assert.equal(
    lines.filter((line) => line.includes("Antigravity release lookup failed")).length,
    2,
    "a new outage after recovery is reported again"
  );
});
