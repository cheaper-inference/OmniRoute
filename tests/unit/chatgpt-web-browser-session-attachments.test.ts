import assert from "node:assert/strict";
import { Buffer } from "node:buffer";
import { test } from "node:test";
import type { Page } from "playwright";

import {
  PlaywrightChatGptWebBrowserSession,
  runChatGptWebBrowserTurn,
  type ChatGptWebBrowserSession,
} from "../../open-sse/utils/chatgptWebBrowserSession.ts";

const image = {
  kind: "image" as const,
  name: "sample.png",
  mimeType: "image/png",
  size: 3,
  data: Buffer.from([1, 2, 3]),
};
const documentFile = {
  kind: "file" as const,
  name: "notes.txt",
  mimeType: "text/plain",
  size: 5,
  data: Buffer.from("notes"),
};
const duplicateDocumentFile = {
  kind: "file" as const,
  name: "notes.txt",
  mimeType: "text/plain",
  size: 6,
  data: Buffer.from("second"),
};

type FakeChipLocator = {
  nth(index: number): { waitFor(wait: { state: string; timeout: number }): Promise<void> };
  count(): Promise<number>;
};

type FakeComposer = {
  first(): FakeComposer;
  isVisible(): Promise<boolean>;
  click(): Promise<void>;
  focus(): Promise<void>;
  textContent(): Promise<string>;
  locator(selector: string): {
    getByRole(role: string, options: { name: string; exact: boolean }): FakeChipLocator;
  };
};

function fakeSession(rejectedName?: string, chipCounts: Record<string, number> = {}) {
  const calls: unknown[] = [];
  let composerText = "";
  const composer: FakeComposer = {
    first: () => composer,
    async isVisible() {
      return true;
    },
    async click() {},
    async focus() {},
    async textContent() {
      return composerText;
    },
    locator(selector: string) {
      assert.equal(selector, "xpath=ancestor::form[1]");
      return {
        getByRole(role: string, options: { name: string; exact: boolean }) {
          return {
            nth(index: number) {
              return {
                async waitFor(wait: { state: string; timeout: number }) {
                  assert.equal(index, 0);
                  calls.push(["accept", role, options, wait]);
                  if (options.name === rejectedName) throw new Error("attachment timed out");
                },
              };
            },
            async count() {
              return chipCounts[options.name] ?? 1;
            },
          };
        },
      };
    },
  };
  const page = {
    url: () => "https://chatgpt.com/?temporary-chat=true",
    locator(selector: string) {
      if (selector === "#prompt-textarea") return composer;
      return {
        async waitFor(wait: { state: string; timeout: number }) {
          calls.push(["input", selector, wait]);
        },
        async setInputFiles(files: unknown) {
          calls.push(["upload", selector, files]);
        },
      };
    },
    async evaluate(_insert: unknown, text: string) {
      composerText = text;
    },
    async waitForTimeout() {},
    keyboard: {
      async press(key: string) {
        calls.push([key, composerText]);
        composerText = "";
      },
    },
  } as unknown as Page;
  return { calls, session: new PlaywrightChatGptWebBrowserSession(page) };
}

function enterWasPressed(calls: unknown[]): boolean {
  return calls.some((call) => Array.isArray(call) && call[0] === "Enter");
}

test("the composer sends each attachment to its input and waits for acceptance before Enter", async () => {
  const { calls, session } = fakeSession();
  const prompt = "Describe the image and the notes.";
  await session.submitPromptViaComposer({ prompt, attachments: [image, documentFile] });

  const photos = 'input[data-testid="upload-photos-input"]';
  const files = 'input[type="file"]#upload-files';
  assert.deepEqual(calls, [
    ["input", photos, { state: "attached", timeout: 20_000 }],
    ["upload", photos, [{ name: "sample.png", mimeType: "image/png", buffer: image.data }]],
    ["input", files, { state: "attached", timeout: 20_000 }],
    ["upload", files, [{ name: "notes.txt", mimeType: "text/plain", buffer: documentFile.data }]],
    ["accept", "group", { name: "sample.png", exact: true }, { state: "visible", timeout: 60_000 }],
    ["accept", "group", { name: "notes.txt", exact: true }, { state: "visible", timeout: 60_000 }],
    ["Enter", prompt],
  ]);
});

test("the composer rejects an attachment timeout without sending the prompt", async () => {
  const { calls, session } = fakeSession("notes.txt");
  await assert.rejects(
    session.submitPromptViaComposer({
      prompt: "Read these files.",
      attachments: [image, documentFile],
    }),
    /ChatGPT did not accept all prompt attachments/
  );
  assert.ok(!enterWasPressed(calls));
});

test("the composer fails before submit when no attachment chip appears", async () => {
  const { calls, session } = fakeSession("sample.png");
  await assert.rejects(
    session.submitPromptViaComposer({ prompt: "Describe this.", attachments: [image] }),
    /ChatGPT did not accept all prompt attachments/
  );
  assert.ok(!enterWasPressed(calls));
});

test("an aborted turn cannot reach Enter after the attachments upload", async () => {
  const { calls, session } = fakeSession();
  await assert.rejects(
    session.submitPromptViaComposer({
      prompt: "Describe the image.",
      attachments: [image],
      signal: AbortSignal.abort(),
    }),
    (error: unknown) => error instanceof Error && error.name === "AbortError"
  );
  assert.ok(!enterWasPressed(calls));
});

test("the composer sends a text-only prompt without checking upload controls", async () => {
  const { calls, session } = fakeSession();
  const prompt = "Hello";
  await session.submitPromptViaComposer({ prompt, attachments: [] });
  assert.deepEqual(calls, [["Enter", prompt]]);
});

test("duplicate attachment names submit once every same-named chip is present", async () => {
  const { calls, session } = fakeSession(undefined, { "notes.txt": 2 });
  const prompt = "Read both notes files.";
  await session.submitPromptViaComposer({
    prompt,
    attachments: [documentFile, duplicateDocumentFile],
  });

  const files = 'input[type="file"]#upload-files';
  assert.deepEqual(calls, [
    ["input", files, { state: "attached", timeout: 20_000 }],
    [
      "upload",
      files,
      [
        { name: "notes.txt", mimeType: "text/plain", buffer: documentFile.data },
        { name: "notes.txt", mimeType: "text/plain", buffer: duplicateDocumentFile.data },
      ],
    ],
    ["accept", "group", { name: "notes.txt", exact: true }, { state: "visible", timeout: 60_000 }],
    ["Enter", prompt],
  ]);
});

test("duplicate attachment names cannot pass with fewer chips than files", async () => {
  const { calls, session } = fakeSession(undefined, { "notes.txt": 1 });
  await assert.rejects(
    session.submitPromptViaComposer({
      prompt: "Read both notes files.",
      attachments: [documentFile, duplicateDocumentFile],
    }),
    /ChatGPT did not accept all prompt attachments/
  );
  assert.ok(!enterWasPressed(calls));
});

test("the turn runner cleans up the session when composer attachment acceptance fails", async () => {
  let cleanupCount = 0;
  const session = {
    url: () => "https://chatgpt.com/?temporary-chat=true",
    start: async () => {
      return async () => {
        cleanupCount += 1;
      };
    },
    submitPromptViaComposer: async () => {
      throw new Error("ChatGPT did not accept all prompt attachments");
    },
    awaitRenderedAssistantText: async () => null,
  } satisfies ChatGptWebBrowserSession;
  await assert.rejects(
    runChatGptWebBrowserTurn(session, {
      prompt: "Read this.",
      attachments: [image],
      timeoutMs: 1_000,
    }),
    /ChatGPT did not accept all prompt attachments/
  );
  assert.equal(cleanupCount, 1);
});
