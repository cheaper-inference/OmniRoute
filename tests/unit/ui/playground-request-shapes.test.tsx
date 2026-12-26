import { expect, it } from "vitest";

import {
  buildNativeCodexPlaygroundRequest,
  buildNonChatRequestBody,
  formatNonChatResponse,
  isChatCompletionsEndpoint,
  lastUserContent,
  resolveChatTabRequestPath,
} from "@/app/(dashboard)/dashboard/playground/components/tabs/chatTabEndpointRequest";

const turn = { model: "cgpt-codex/example", threadId: "thread", turnId: "current" };

it("combines instructions and marks only the latest user message in replayed history", () => {
  const request = buildNativeCodexPlaygroundRequest({
    ...turn,
    maxOutputTokens: 512,
    messages: [
      { role: "system", content: "First" },
      { role: "user", content: "Earlier" },
      { role: "system", content: "" },
      { role: "system", content: "Second" },
      { role: "user", content: "Latest" },
      { role: "assistant", content: "Draft" },
    ],
  });
  expect(request.instructions).toBe("First\n\nSecond");
  expect(request.max_output_tokens).toBe(512);
  expect(request.input).toEqual([
    { type: "message", role: "user", content: [{ type: "input_text", text: "Earlier" }] },
    {
      type: "message",
      role: "user",
      content: [{ type: "input_text", text: "Latest" }],
      internal_chat_message_metadata_passthrough: { turn_id: "current" },
    },
    { type: "message", role: "assistant", content: [{ type: "output_text", text: "Draft" }] },
  ]);
});

it("leaves assistant-only history unbound and omits nonpositive output limits", () => {
  const messages = [{ role: "assistant" as const, content: "Draft" }];
  expect(lastUserContent(messages)).toBe("");
  for (const maxOutputTokens of [0, -1]) {
    const request = buildNativeCodexPlaygroundRequest({ ...turn, messages, maxOutputTokens });
    expect(request).not.toHaveProperty("instructions");
    expect(request).not.toHaveProperty("max_output_tokens");
    expect(request.input).toEqual([
      { type: "message", role: "assistant", content: [{ type: "output_text", text: "Draft" }] },
    ]);
  }
});

it("defaults to chat and omits empty model selections from search and image requests", () => {
  expect(isChatCompletionsEndpoint(undefined)).toBe(true);
  expect(resolveChatTabRequestPath(undefined)).toBe("/api/v1/chat/completions");
  expect(buildNonChatRequestBody("search", "topic", "")).toEqual({ query: "topic" });
  expect(buildNonChatRequestBody("images", "sunrise", "")).toEqual({ prompt: "sunrise" });
  const raw = "  plain text\nsecond line  ";
  expect(formatNonChatResponse(raw)).toBe(raw);
});
