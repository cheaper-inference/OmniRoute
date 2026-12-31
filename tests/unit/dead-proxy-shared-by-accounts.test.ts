/**
 * With the provider breaker closed for a dead proxy, nothing else stopped a request whose accounts
 * all use that proxy: it waited for every cooldown, each time. A proxy that an earlier attempt
 * already found down is neither retried nor waited for; a new outage still gets one retry. The
 * provider keeps its own failures, also behind a proxy that works.
 */
import net from "node:net";
import test from "node:test";
import assert from "node:assert/strict";
import pino from "pino";
import { createChatPipelineHarness } from "../integration/_chatPipelineHarness.ts";

const harness = await createChatPipelineHarness("dead-proxy-shared");
const { POST } = await import("../../src/app/api/v1/chat/completions/route.ts");
const proxiesDb = await import("../../src/lib/db/proxies.ts");
const { updateProviderConnection } = await import("../../src/lib/db/providers.ts");
const { getCircuitBreaker, STATE } = await import("../../src/shared/utils/circuitBreaker.ts");
const { isProxyPathFailure } = await import("../../src/sse/handlers/chatPredicates.ts");
const { describeCooldownRetryDecline, getCooldownAwareRetryDecision } =
  await import("../../src/sse/services/cooldownAwareRetry.ts");
const { shouldRetrySameAccountTransport } =
  await import("../../src/sse/services/sameAccountTransportRetry.ts");
const { proxyFastFailMessage } = await import("../../open-sse/utils/proxyFastFail.ts");
const { __resetProxyRefusalMemoryForTesting } =
  await import("../../open-sse/utils/proxyRefusalMemory.ts");
const { logger: rootLogger } = await import("../../src/shared/utils/logger.ts");
const realFetch = globalThis.fetch;
const originalDelayMs = harness.BaseExecutor.RETRY_CONFIG.delayMs;

function ask(content: string) {
  return POST(
    new Request("http://localhost/v1/chat/completions", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ model: "openai/gpt-4o-mini", messages: [{ role: "user", content }] }),
    })
  );
}

/** Sends one request and returns the answer with the waits that its log lines report. */
async function askAndReadWaits(content: string) {
  const stream = rootLogger[pino.symbols.streamSym];
  const originalWrite = stream.write;
  const lines: string[] = [];
  stream.write = function (chunk: unknown, ...rest: unknown[]) {
    lines.push(String(chunk));
    return originalWrite.call(this, chunk, ...rest);
  };
  try {
    const response = await ask(content);
    const text = await response.text();
    return {
      status: response.status,
      text,
      retries: lines.filter((line) => line.includes("retrying same account once")).length,
      waits: lines.filter((line) => /waiting \d+s before retry/.test(line)).length,
      declined: lines.filter((line) => line.includes("wait declined (proxy_unreachable)")).length,
    };
  } finally {
    stream.write = originalWrite;
  }
}

/** An account behind its own HTTP proxy. Port 9 (discard) has no listener: that proxy is dead. */
async function seedBehindProxy(name: string, port: number) {
  const account = await harness.seedConnection("openai", { name, apiKey: `sk-test-${name}` });
  const proxy = await proxiesDb.createProxy({ name, type: "http", host: "127.0.0.1", port });
  await proxiesDb.assignProxyToScope("account", String(account.id), String(proxy.id));
}

/** A proxy that is up and opens the tunnel, while the provider behind it drops the connection. */
async function startLiveProxy() {
  const sockets = new Set<net.Socket>();
  const server = net.createServer((socket) => {
    sockets.add(socket);
    socket.on("error", () => {});
    let opened = false;
    socket.on("data", () => {
      if (opened) return void socket.resetAndDestroy();
      opened = true;
      socket.write("HTTP/1.1 200 Connection Established\r\n\r\n");
    });
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  return {
    port: (server.address() as net.AddressInfo).port,
    close: async () => {
      for (const socket of sockets) socket.destroy();
      await new Promise((resolve) => server.close(resolve));
    },
  };
}

test.beforeEach(async () => {
  harness.BaseExecutor.RETRY_CONFIG.delayMs = 0;
  __resetProxyRefusalMemoryForTesting();
  await harness.resetStorage();
});
test.afterEach(() => {
  globalThis.fetch = realFetch;
  harness.BaseExecutor.RETRY_CONFIG.delayMs = originalDelayMs;
});
test.after(async () => await harness.cleanup());

test("a dead proxy shared by every account gets one retry, then requests fail at once", async () => {
  const proxy = await proxiesDb.createProxy({
    name: "shared",
    type: "http",
    host: "127.0.0.1",
    port: 9,
  });
  await proxiesDb.assignProxyToScope("global", null, String(proxy.id));
  const ids: string[] = [];
  for (const name of ["a", "b", "c"]) {
    const account = await harness.seedConnection("openai", { name, apiKey: `sk-test-${name}` });
    ids.push(String(account.id));
  }

  // One retry for a short outage. The other accounts, and the next request, know it is not short.
  for (const [content, retries] of [
    ["hi", 1],
    ["hi again", 0],
  ] as const) {
    const answer = await askAndReadWaits(content);
    assert.equal(answer.status, 503);
    assert.match(answer.text, /Proxy unreachable/);
    assert.equal(answer.retries, retries);
    assert.equal(answer.waits, 0);
    assert.equal(answer.declined, 1);
    // The next request tries the proxy again: its accounts are no longer cooling down.
    for (const id of ids) await updateProviderConnection(id, { rateLimitedUntil: null });
  }
  assert.equal(getCircuitBreaker("openai").getStatus().state, STATE.CLOSED);
});

test("a proxy pool is tried up to its live member", async () => {
  const live = await startLiveProxy();
  const closed = await startLiveProxy();
  await closed.close();
  try {
    const account = await harness.seedConnection("openai", { name: "a", apiKey: "sk-test-a" });
    for (const port of [9, closed.port, live.port]) {
      const member = { name: `port-${port}`, type: "http", host: "127.0.0.1", port };
      const proxy = await proxiesDb.createProxy(member);
      await proxiesDb.addProxyToScopePool("account", String(account.id), String(proxy.id));
    }
    globalThis.fetch = (async () => {
      // Slower than the probe of a dead proxy, as a real provider is.
      await new Promise((resolve) => setTimeout(resolve, 300));
      return harness.buildOpenAIResponse();
    }) as typeof fetch;
    const answer = await askAndReadWaits("hi");
    assert.equal(answer.status, 200);
    assert.equal(answer.declined, 0);
  } finally {
    await live.close();
  }
});

test("an account cooling down on a working path is still waited for", async () => {
  await seedBehindProxy("dead", 9);
  const direct = await harness.seedConnection("openai", {
    name: "direct",
    apiKey: "sk-test-direct",
  });
  // It comes back after the account of the dead proxy, so the first cooldown to end is not its own.
  await updateProviderConnection(String(direct.id), {
    testStatus: "unavailable",
    errorCode: 429,
    lastError: "Rate limited.",
    rateLimitedUntil: new Date(Date.now() + 6_000).toISOString(),
  });
  globalThis.fetch = (async () => harness.buildOpenAIResponse()) as typeof fetch;

  const answer = await askAndReadWaits("hi");
  assert.equal(answer.status, 200);
  assert.ok(answer.waits >= 1);
  assert.equal(answer.declined, 0);
});

test("an account behind a live proxy answers when another proxy is dead", async () => {
  const live = await startLiveProxy();
  try {
    await seedBehindProxy("dead", 9);
    await seedBehindProxy("live", live.port);
    globalThis.fetch = (async () => harness.buildOpenAIResponse()) as typeof fetch;
    const answer = await askAndReadWaits("hi");
    assert.equal(answer.status, 200);
    assert.equal(answer.waits, 0);
  } finally {
    await live.close();
  }
});

test("a provider that is down behind a live proxy still counts toward the breaker", async () => {
  await harness.settingsDb.updateSettings({ requestRetry: 0 });
  const live = await startLiveProxy();
  try {
    await seedBehindProxy("live", live.port);
    const response = await ask("hi");
    assert.equal(response.ok, false);
    await response.text();
    assert.equal(getCircuitBreaker("openai").getStatus().failureCount, 1);
  } finally {
    await live.close();
  }
});

test("only the probe of the proxy itself marks a proxy path failure", () => {
  const code = "PROXY_UNREACHABLE";
  const failure = (message: string) => Object.assign(new Error(message), { code });
  const probe = "[Proxy Fast-Fail] Proxy unreachable: http://192.0.2.1:8080";
  assert.equal(isProxyPathFailure(failure(probe)), true);
  assert.equal(isProxyPathFailure(probe), true);
  assert.equal(isProxyPathFailure(failure("connect ECONNREFUSED 192.0.2.1:443")), false);
  // The same text wraps a dead proxy and a provider that drops the tunnel of a live one.
  assert.equal(isProxyPathFailure(failure("Proxy request failed: read ECONNRESET")), false);
});

test("the same account is retried only while the proxy outage is news", () => {
  const retry = (knownDown: boolean) =>
    shouldRetrySameAccountTransport({
      provider: "openai",
      status: 503,
      errorText: proxyFastFailMessage("http://192.0.2.1:8080", knownDown),
      errorCode: "proxy_unreachable",
      attempt: 0,
    });
  assert.equal(retry(false), true);
  assert.equal(retry(true), false);
});

test("a wait is declined with its reason when every proxy is still down", () => {
  const settings = {
    enabled: true,
    maxRetries: 3,
    maxRetryWaitSec: 30,
    maxRetryWaitMs: 30_000,
    budgetMs: 60_000,
  };
  const decide = (proxyStillDown?: boolean) =>
    getCooldownAwareRetryDecision({
      retryAfter: new Date(Date.now() + 2_000).toISOString(),
      settings,
      attempt: 0,
      proxyStillDown,
    });
  assert.equal(decide().shouldRetry, true);
  assert.equal(decide(false).shouldRetry, true);
  const declined = decide(true);
  assert.equal(declined.shouldRetry, false);
  assert.equal(declined.declineReason, "proxy_unreachable");
  assert.equal(
    describeCooldownRetryDecline(declined, settings, { attempt: 0, budgetLeftMs: 60_000 }),
    "wait declined (proxy_unreachable): the proxy of every cooling account was already down"
  );
});
