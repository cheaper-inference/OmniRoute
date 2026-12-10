import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { setImmediate as settle } from "node:timers/promises";
import { chromium, type Browser } from "playwright";

import "../_setup/isolateDataDir.ts";
import { resetDbInstance } from "../../src/lib/db/core.ts";
import { browserBackedChat } from "../../open-sse/services/browserBackedChat.ts";
import {
  acquireBrowserContext,
  getBrowserPoolStatus,
  openPage,
  shutdownPool,
} from "../../open-sse/services/browserPool.ts";
import { executeChatGptWebCleanRoom } from "../../open-sse/utils/chatgptWebExecutorAdapter.ts";

const MINUTE = 60_000;
const chatPageUrl = "https://example.test/";
const contextOptions = { cookieDomain: "example.test" };

test.after(() => resetDbInstance());

function fakePage() {
  let closed = false;
  return {
    isClosed: () => closed,
    async close() {
      closed = true;
    },
    async goto() {},
    on() {},
  };
}

function mockBrowser(t: TestContext, waitForRequestPage = Promise.resolve()) {
  const openedPages: ReturnType<typeof fakePage>[] = [];
  let connected = true;
  const browser = {
    isConnected: () => connected,
    async newContext() {
      const pages: ReturnType<typeof fakePage>[] = [];
      return {
        pages: () => pages.filter((page) => !page.isClosed()),
        async newPage() {
          const page = fakePage();
          pages.push(page);
          openedPages.push(page);
          if (pages.length > 1) await waitForRequestPage;
          return page;
        },
        async close() {
          await Promise.all(pages.map((page) => page.close()));
        },
      };
    },
    async close() {
      connected = false;
      await Promise.all(openedPages.map((page) => page.close()));
    },
  } as unknown as Browser;
  t.mock.method(chromium, "connectOverCDP", async () => browser);
  t.mock.method(chromium, "launch", async () => browser);
  return openedPages;
}

function setEnv(t: TestContext, name: string, value: string) {
  const previous = process.env[name];
  process.env[name] = value;
  t.after(() => {
    if (previous === undefined) delete process.env[name];
    else process.env[name] = previous;
  });
}

test.beforeEach((t: TestContext) => {
  t.mock.timers.enable({ apis: ["Date", "setTimeout", "setInterval"], now: 1 });
  setEnv(t, "OMNIROUTE_BROWSER_POOL", "on");
  setEnv(t, "OBSCURA_CDP_ENDPOINT", "http://127.0.0.1:1");
  setEnv(t, "DISPLAY", ":0");
});
test.afterEach(() => shutdownPool("test-cleanup"));

async function advance(t: TestContext, ms: number) {
  t.mock.timers.tick(ms);
  await settle();
}

async function acquireWithWarmup(t: TestContext, key: string) {
  const acquisition = acquireBrowserContext(key, { ...contextOptions, warmupUrl: chatPageUrl });
  await settle();
  await advance(t, 1500);
  return acquisition;
}

for (const headless of [true, false]) {
  test(`browser pool preserves active pages through idle and TTL checks (headless=${headless})`, async (t) => {
    mockBrowser(t);
    const idle = await acquireWithWarmup(t, "warmup-neighbor");
    const busy = await acquireBrowserContext("long-request", { ...contextOptions, headless });
    const page = await openPage(busy);

    await advance(t, 5 * MINUTE);
    assert.equal(page.isClosed(), false, "the pool idle timeout closed an active page");

    await advance(t, 5 * MINUTE);
    await advance(t, MINUTE);
    assert.equal(page.isClosed(), false, "the context TTL closed an active page");
    assert.equal(idle.warmupPage?.isClosed(), true, "a stale warmup-only context must expire");
    assert.equal(getBrowserPoolStatus().contexts, 1);

    await page.close();
    await advance(t, MINUTE);
    assert.equal(getBrowserPoolStatus().contexts, 0);
    assert.equal(getBrowserPoolStatus().browserRunning, false);
  });
}

test("a warmup page alone does not postpone pool idle shutdown", async (t) => {
  mockBrowser(t);
  const pooled = await acquireWithWarmup(t, "unused");
  assert.equal(pooled.warmupPage?.isClosed(), false);

  await advance(t, 5 * MINUTE);
  assert.equal(pooled.warmupPage?.isClosed(), true);
  assert.equal(getBrowserPoolStatus().browserRunning, false);
});

test("browserBackedChat closes the request page when preparation fails", async (t) => {
  const pages = mockBrowser(t);
  await acquireWithWarmup(t, "preparation-failure");
  const result = browserBackedChat({
    poolKey: "preparation-failure",
    chatPageUrl,
    chatUrl: `${chatPageUrl}chat`,
    chatUrlMatchDomain: "example.test",
    inputSelector: "textarea",
    userMessage: "hello",
    async beforeSubmit() {
      throw new Error("page preparation failed");
    },
  });
  await settle();
  await advance(t, 2500);
  const response = await result;
  assert.equal(response.status, 502);
  assert.match(response.body.toString(), /page preparation failed/);
  assert.equal(pages[1]?.isClosed(), true);

  await advance(t, 5 * MINUTE);
  assert.equal(getBrowserPoolStatus().browserRunning, false);
});

function startChatGptWebRequest(signal?: AbortSignal) {
  return executeChatGptWebCleanRoom({
    model: "gpt-5.6-luna-free",
    body: { messages: [{ role: "user", content: "hello" }] },
    stream: false,
    signal,
    credentials: {
      connectionId: "preparation-test",
      providerSpecificData: { storageState: { cookies: [], origins: [] } },
    },
  });
}

test("ChatGPT Web closes a page that arrives after session preparation times out", async (t) => {
  setEnv(t, "CHATGPT_WEB_HEADLESS", "true");
  setEnv(t, "CHATGPT_WEB_BROWSER_ACQUIRE_TIMEOUT_MS", "2000");
  const pendingPage = Promise.withResolvers<void>();
  const pages = mockBrowser(t, pendingPage.promise);
  const result = assert.rejects(startChatGptWebRequest(), /browser launch timed out/);
  await settle();
  await advance(t, 1500);
  assert.equal(pages.length, 2, "the request page must be pending when acquisition times out");
  await advance(t, 500);
  await result;

  pendingPage.resolve();
  await settle();
  assert.equal(pages[1].isClosed(), true, "the late page has no owning request");
  await advance(t, 5 * MINUTE);
  assert.equal(getBrowserPoolStatus().browserRunning, false);
});

test("ChatGPT Web closes its page when a request is aborted during preparation", async (t) => {
  setEnv(t, "CHATGPT_WEB_HEADLESS", "true");
  const pendingPage = Promise.withResolvers<void>();
  const pages = mockBrowser(t, pendingPage.promise);
  const controller = new AbortController();
  const result = assert.rejects(startChatGptWebRequest(controller.signal), /browser turn aborted/);
  await settle();
  await advance(t, 1500);
  assert.equal(pages.length, 2, "the request page must be pending when the request is aborted");

  controller.abort();
  pendingPage.resolve();
  await result;
  assert.equal(pages[1].isClosed(), true);
  await advance(t, 5 * MINUTE);
  assert.equal(getBrowserPoolStatus().browserRunning, false);
});
