import { afterEach, expect, it, vi } from "vitest";

import {
  loadPlaygroundMessages,
  playgroundMessagesStorageKey,
  savePlaygroundMessages,
} from "../../../src/app/(dashboard)/dashboard/media-providers/components/llmChatStorage.ts";

afterEach(() => {
  vi.unstubAllGlobals();
});

it("keeps the default conversation separate from named selections and other providers", () => {
  const key = playgroundMessagesStorageKey("alpha", "");
  expect(key).toBe("omniroute-playground-messages-alpha-default");
  expect(playgroundMessagesStorageKey("alpha", "second")).not.toBe(key);
  expect(playgroundMessagesStorageKey("beta", "")).not.toBe(key);
});

it("skips reading storage and evaluating message content without a browser window", () => {
  const storage = { getItem: vi.fn(), setItem: vi.fn(), removeItem: vi.fn() };
  vi.stubGlobal("localStorage", storage);
  vi.stubGlobal("window", undefined);
  const content = vi.fn(() => "sample");
  const key = playgroundMessagesStorageKey("alpha", "");
  savePlaygroundMessages(key, [
    {
      role: "user",
      get content() {
        return content();
      },
    },
  ]);
  savePlaygroundMessages(key, []);
  expect(loadPlaygroundMessages(key)).toEqual([]);
  expect(content).not.toHaveBeenCalled();
  expect(storage.getItem).not.toHaveBeenCalled();
  expect(storage.setItem).not.toHaveBeenCalled();
  expect(storage.removeItem).not.toHaveBeenCalled();
});

it("retries reading the same conversation after a transient storage error", () => {
  const key = playgroundMessagesStorageKey("alpha", "second");
  const messages = [{ role: "user", content: "sample" }];
  const getItem = vi
    .fn()
    .mockImplementationOnce(() => {
      throw new Error("Storage unavailable");
    })
    .mockReturnValue(JSON.stringify(messages));
  vi.stubGlobal("window", { localStorage: { getItem } });
  expect(loadPlaygroundMessages(key)).toEqual([]);
  expect(loadPlaygroundMessages(key)).toEqual(messages);
  expect(getItem.mock.calls).toEqual([[key], [key]]);
});
