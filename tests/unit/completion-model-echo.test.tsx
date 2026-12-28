// @vitest-environment node
import { expect, it, vi } from "vitest";
import { POST } from "@/app/api/v1/completions/route";

vi.mock("@/shared/middleware/withChatAdmission", () => ({
  withChatAdmission: (handler: (request: Request) => Promise<Response>) => handler,
}));
vi.mock("@/shared/utils/clientApiRouteAuth", () => ({
  enforceClientApiRouteAuth: async () => null,
}));
vi.mock("@/middleware/promptInjectionGuard", () => ({
  createInjectionGuard: () => () => ({ blocked: false }),
}));
vi.mock("@omniroute/open-sse/translator/index.ts", () => ({ initTranslators: vi.fn() }));
vi.mock("@/sse/handlers/chat", () => ({
  buildClientRawRequest: vi.fn(),
  handleChat: async () =>
    Response.json({
      model: "upstream",
      choices: [{ index: 0, message: { role: "assistant", content: "ok" } }],
    }),
}));

for (const input of [{ prompt: "hello" }, { messages: [{ role: "user", content: "hello" }] }]) {
  const format = "prompt" in input ? "prompt" : "messages";
  it.each([
    { model: " requested ", expected: " requested " },
    { model: "", expected: "" },
    { model: 42, expected: "upstream" },
    { model: undefined, expected: "upstream" },
  ])(
    format + " completion echoes only string model identifiers ($model)",
    async ({ model, expected }) => {
      const response = await POST(
        new Request("http://localhost/v1/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...input, model }),
        })
      );
      expect(await response.json()).toMatchObject({
        model: expected,
        object: "text_completion",
        choices: [{ text: "ok" }],
      });
    }
  );
}
