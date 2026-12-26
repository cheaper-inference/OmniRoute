import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { ChatGptWebExecutor } from "../../open-sse/executors/chatgpt-web.ts";
import {
  PlaywrightChatGptWebBrowserSession,
  type ChatGptWebBrowserCookie,
} from "../../open-sse/utils/chatgptWebBrowserSession.ts";
import { chatGptWebPoolDigest } from "../../open-sse/utils/chatgptWebExecutorAdapter.ts";

const cookie = (value: string, extra: Partial<ChatGptWebBrowserCookie> = {}) =>
  ({
    name: "__Secure-next-auth.session-token",
    value,
    domain: ".chatgpt.com",
    path: "/",
    expires: 1_900_000_000,
    httpOnly: true,
    secure: true,
    sameSite: "Lax",
    ...extra,
  }) as ChatGptWebBrowserCookie;

const login = (value: string) => ({ cookies: [cookie(value)], origins: [] });
let connections = 0;

async function runTurn({
  cookies,
  credentials = { apiKey: JSON.stringify(login("old")) },
  save,
  turn,
}: {
  cookies: ChatGptWebBrowserCookie[] | null;
  credentials?: Record<string, unknown>;
  save?: () => void;
  turn?: () => never;
}) {
  const saved: Array<Record<string, unknown>> = [];
  const connectionId = `keep-login-${(connections += 1)}`;
  const executor = new ChatGptWebExecutor({
    createSession: async () => ({ readCookies: async () => cookies }) as never,
    runTurn: async () => {
      turn?.();
      return {
        conversationId: "",
        turnExchangeId: "",
        text: "ok",
        status: "finished_successfully",
        endTurn: true,
      };
    },
  });
  const result = await executor.execute({
    model: "gpt-6",
    stream: false,
    body: { messages: [{ role: "user", content: "hi" }] },
    credentials: { connectionId, ...credentials },
    onCredentialsRefreshed: async (next: Record<string, unknown>) => {
      save?.();
      saved.push(next);
    },
  } as unknown as Parameters<ChatGptWebExecutor["execute"]>[0]);
  const response = result instanceof Response ? result : result.response;
  return { saved, response, connectionId };
}

describe("ChatGPT Web keeps its login", () => {
  test("saves a renewed session cookie and stays on the same browser context", async () => {
    const other = cookie("x", { name: "other", domain: ".example.com" });
    const { saved, connectionId } = await runTurn({ cookies: [cookie("new"), other] });
    assert.equal(saved.length, 1);
    assert.deepEqual(Object.keys(saved[0]), ["apiKey"]);
    const state = JSON.parse(saved[0].apiKey as string);
    assert.deepEqual(state, login("new"));
    const digest = (storageState: unknown) =>
      chatGptWebPoolDigest({ connectionId, storageState } as never);
    assert.equal(digest(state), digest(login("old")));
    assert.notEqual(digest(login("pasted by the user")), digest(login("old")));
  });

  test("writes back to where the login is stored", async () => {
    const { saved } = await runTurn({
      cookies: [cookie("new")],
      credentials: { providerSpecificData: { storageState: login("old"), locale: "en-GB" } },
    });
    assert.deepEqual(saved, [
      { providerSpecificData: { storageState: login("new"), locale: "en-GB" } },
    ]);
  });

  test("saves nothing when unchanged, signed out, or without a session cookie", async () => {
    for (const cookies of [[cookie("old")], null, [cookie("x", { name: "other" })]]) {
      assert.deepEqual((await runTurn({ cookies })).saved, []);
    }
  });

  test("keeps the renewed login when the turn fails", async () => {
    const { saved } = await runTurn({
      cookies: [cookie("new")],
      turn: () => {
        throw new Error("ChatGPT Web browser turn timed out");
      },
    });
    assert.equal(saved.length, 1);
  });

  test("a failed save does not fail the answer", async () => {
    const { response } = await runTurn({
      cookies: [cookie("new")],
      save: () => {
        throw new Error("database is locked");
      },
    });
    assert.equal(response.status, 200);
  });

  test("reports a signed-out page as an authentication failure", async () => {
    let url = "https://chatgpt.com/?temporary-chat=true";
    const page = {
      url: () => url,
      goto: async () => {},
      waitForTimeout: async () => {},
      locator: () => ({
        first: () => ({
          isVisible: async () => false,
          waitFor: async () => {
            url = "https://chatgpt.com/auth/login?next=%2F";
            throw new Error("locator.waitFor: Timeout 20000ms exceeded.");
          },
        }),
      }),
    };
    const session = new PlaywrightChatGptWebBrowserSession(page as never);
    const submit = session.submitPromptViaComposer({ prompt: "hi", attachments: [] });
    const error = await submit.then(
      () => assert.fail("must reject"),
      (reason: Error) => reason
    );
    assert.match(error.message, /is signed out/);
    assert.equal(await session.readCookies(), null);
    const { response } = await runTurn({
      cookies: null,
      turn: () => {
        throw error;
      },
    });
    assert.equal(response.status, 401);
  });
});
