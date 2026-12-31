// @vitest-environment node
import { beforeEach, expect, it, vi } from "vitest";

import { POST } from "@/app/api/skills/executions/route";
import { skillExecutor } from "@/lib/skills/executor";

vi.mock("@/shared/utils/apiAuth", () => ({ isAuthenticated: async () => true }));
vi.mock("@/lib/skills/executor", () => ({
  skillExecutor: { execute: vi.fn(async () => ({ id: "fixture" })) },
}));

beforeEach(() => {
  vi.clearAllMocks();
});

function submit(body: unknown) {
  return POST(
    new Request("http://localhost/api/skills/executions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    })
  );
}

const target = { skillName: "example", apiKeyId: "fixture" };

it.each([null, { ...target, input: [] }, { ...target, sessionId: 42 }])(
  "rejects an invalid execution body before invoking the executor: %j",
  async (body) => {
    const response = await submit(body);
    expect(response.status).toBe(400);
    expect(skillExecutor.execute).not.toHaveBeenCalled();
  }
);

it("forwards nested input values and the validated session id", async () => {
  const input = { options: { enabled: false }, items: [1, null] };
  const response = await submit({ ...target, input, sessionId: "example-session" });
  expect(response.status).toBe(200);
  expect(skillExecutor.execute).toHaveBeenCalledExactlyOnceWith(target.skillName, input, {
    apiKeyId: target.apiKeyId,
    sessionId: "example-session",
  });
});
